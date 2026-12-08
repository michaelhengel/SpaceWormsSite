import { useEffect, useRef } from 'react';

// Depth-layered starfield: far/mid/near layers, blue/white/warm tints,
// slow forward drift from the center, twinkle, and rare cross glints.
interface Star { x: number; y: number; z: number; tw: number; ph: number; c: number; }
interface Glint { x: number; y: number; life: number; size: number; }
interface Shoot { x: number; y: number; vx: number; vy: number; life: number; }

const DARK_TINTS = ['233,240,255', '170,200,255', '255,226,190', '205,222,255'];
const LIGHT_TINTS = ['30,70,150', '40,90,180', '120,90,60', '50,80,160'];

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1;
    let stars: Star[] = [];
    let glints: Glint[] = [];
    let shoots: Shoot[] = [];
    let raf = 0;
    let running = true;

    const pick = () => { const r = Math.random(); return r < 0.55 ? 0 : r < 0.8 ? 1 : r < 0.9 ? 2 : 3; };
    const makeStar = (spread = true): Star => ({
      x: (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.5),
      y: (Math.random() - 0.5) * 1.8,
      z: spread ? Math.random() : 0.02 + Math.random() * 0.1,
      tw: 0.3 + Math.random() * 1.3,
      ph: Math.random() * Math.PI * 2,
      c: pick(),
    });

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.width = window.innerWidth * dpr;
      H = canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const mobile = window.innerWidth < 768;
      const count = mobile ? 340 : Math.min(760, Math.floor(window.innerWidth / 1.9));
      stars = Array.from({ length: count }, () => makeStar());
    };
    size();
    window.addEventListener('resize', size);

    let isLight = document.documentElement.classList.contains('light');
    const obs = new MutationObserver(() => { isLight = document.documentElement.classList.contains('light'); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onVis = () => {
      running = !document.hidden;
      if (running && !RM) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
    };
    document.addEventListener('visibilitychange', onVis);

    let last = performance.now();
    let nextGlint = 1800, nextShoot = 4200;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const tints = isLight ? LIGHT_TINTS : DARK_TINTS;
      const cx = W / 2, cy = H / 2;
      for (const s of stars) {
        // perspective: z 0 = far, 1 = near
        const persp = 0.55 + s.z * 1.1;
        const px = cx + s.x * W * persp;
        const py = cy + s.y * H * persp;
        if (px < -10 || px > W + 10 || py < -10 || py > H + 10) continue;
        const r = (0.75 + s.z * s.z * 1.6) * dpr;
        const twinkle = RM ? 1 : 0.85 + 0.15 * Math.sin((t / 1000) * s.tw + s.ph);
        const ex = (px - cx) / (W * 0.5), ey = (py - cy) / (H * 0.5);
        const edge = Math.min(1, Math.max(0.12, (Math.sqrt(ex * ex + ey * ey) - 0.35) * 1.6));
        const a = Math.min(1, (0.7 + s.z * 0.6) * twinkle * edge * (isLight ? 0.55 : 1.4));
        ctx.fillStyle = `rgba(${tints[s.c]},${a})`;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        if (s.z > 0.7 && !isLight && edge > 0.6) {
          ctx.fillStyle = `rgba(${tints[s.c]},${a * 0.2})`;
          ctx.beginPath();
          ctx.arc(px, py, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const g of glints) {
        const k = Math.sin(g.life * Math.PI);
        const L = g.size * k * dpr;
        const col = isLight ? `rgba(30,70,150,${0.5 * k})` : `rgba(235,244,255,${0.85 * k})`;
        const grd = ctx.createLinearGradient(g.x - L, g.y, g.x + L, g.y);
        grd.addColorStop(0, 'transparent'); grd.addColorStop(0.5, col); grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.fillRect(g.x - L, g.y - 0.6 * dpr, L * 2, 1.2 * dpr);
        const grv = ctx.createLinearGradient(g.x, g.y - L, g.x, g.y + L);
        grv.addColorStop(0, 'transparent'); grv.addColorStop(0.5, col); grv.addColorStop(1, 'transparent');
        ctx.fillStyle = grv;
        ctx.fillRect(g.x - 0.6 * dpr, g.y - L * 0.7, 1.2 * dpr, L * 1.4);
      }

      for (const m of shoots) {
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 10, m.y - m.vy * 10);
        g.addColorStop(0, isLight ? `rgba(30,80,160,${0.5 * m.life})` : `rgba(220,235,255,${0.8 * m.life})`);
        g.addColorStop(1, 'transparent');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 10, m.y - m.vy * 10); ctx.stroke();
      }
    };

    const loop = (t: number) => {
      if (!running) return;
      // The slow ambient field needs only 30fps, even on 120Hz screens.
      if (t - last < 1000 / 30) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const dt = Math.min(50, t - last); last = t;
      // forward drift
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z += dt * 0.000018 * (0.4 + s.z);
        if (s.z > 1) stars[i] = makeStar(false);
      }
      nextGlint -= dt;
      if (nextGlint <= 0) {
        const s = stars[Math.floor(Math.random() * stars.length)];
        const persp = 0.55 + s.z * 1.1;
        const gx = W / 2 + s.x * W * persp, gy = H / 2 + s.y * H * persp; const ex0 = (gx - W / 2) / (W / 2), ey0 = (gy - H / 2) / (H / 2); if (ex0 * ex0 + ey0 * ey0 > 0.5) glints.push({ x: W / 2 + s.x * W * persp, y: H / 2 + s.y * H * persp, life: 0, size: 7 + Math.random() * 9 });
        nextGlint = 700 + Math.random() * 1400;
      }
      glints = glints.filter((g) => (g.life += dt / 900) < 1);
      nextShoot -= dt;
      if (nextShoot <= 0) {
        const top = Math.random() < 0.5; shoots.push({ x: top ? Math.random() * W * 0.7 : (Math.random() < 0.5 ? W * 0.02 : W * 0.86), y: top ? (Math.random() < 0.5 ? H * 0.04 : H * 0.88) : Math.random() * H * 0.6, vx: (5 + Math.random() * 4) * dpr, vy: (1.6 + Math.random() * 1.6) * dpr, life: 1 });
        nextShoot = 2400 + Math.random() * 3000;
      }
      shoots = shoots.filter((m) => { m.x += m.vx * dt / 16.67; m.y += m.vy * dt / 16.67; m.life -= dt / 1100; const ex = (m.x - W / 2) / (W / 2), ey = (m.y - H / 2) / (H / 2); return m.life > 0 && ex * ex + ey * ey > 0.45; });
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    if (RM) draw(0);
    else raf = requestAnimationFrame(loop);
    const onResizeStatic = () => { if (RM) draw(0); };
    window.addEventListener('resize', onResizeStatic);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('resize', onResizeStatic);
      document.removeEventListener('visibilitychange', onVis);
      obs.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} id="stars" aria-hidden="true" className="fixed inset-0 z-[2] pointer-events-none" />;
}
