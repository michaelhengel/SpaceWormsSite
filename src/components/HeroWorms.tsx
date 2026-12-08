import { useEffect, useRef, useState } from 'react';
import logoStacked from '@/assets/characters/logo-stacked.webp';
import bassImg from '@/assets/science/bass-plain-right-cut.png';
import terraBait from '@/assets/baits/terra.webp';
import eclipseBait from '@/assets/baits/eclipse.webp';
import voidBait from '@/assets/baits/void.webp';
import nebulaBait from '@/assets/baits/nebula.webp';
import EdgeShooters from '@/components/EdgeShooters';

// Deterministic sparse stars: [left%, top%, sizePx, delayS]
const STARS: [number, number, number, number][] = [[2,30,3,1.7],[7,72,3,0.9],[13,92,2,2.4],[17,16,2.5,3.9],[83,22,2.5,2.7],[96,8,3,0.2],[92,76,2,4.4],[81,94,3,1.4],[3,4,2,3.1],[99,32,2.5,2.0],[14,56,2,0.5],[87,52,2,3.5],[3,14,3,0],[6,38,2.5,1.3],[2,62,3.5,2.6],[9,80,2.5,0.7],[12,24,2.5,3.4],[5,50,2,4.1],[95,18,3,1.9],[91,42,2.5,0.4],[97,66,3.5,3.0],[88,84,2.5,2.2],[85,10,2,4.6],[93,56,2,1.1],[20,8,2,2.9],[78,90,2,3.7],[8,10,2,1.2],[15,45,3,2.1],[4,89,2.5,0.3],[11,65,2,3.6],[90,28,3,2.8],[98,44,2,0.6],[86,71,2.5,1.6],[94,91,3,3.2],[30,12,2,1.5],[42,6,1.5,2.2],[58,9,2,0.8],[70,14,1.5,3.3],[35,88,2,2.6],[64,92,1.5,1.0],[26,40,1.5,4.2],[74,36,1.5,0.2]];
const STAR_TINTS = ['rgba(235,244,255,0.95)', 'rgba(160,200,255,0.95)', 'rgba(255,224,186,0.9)'];

// [top%, widthPx, durationS, delayS, direction]
const BASS: [number, number, number, number, 1 | -1][] = [
  [14, 260, 46, -8, 1],
  [58, 340, 58, -30, -1],
  [32, 200, 40, -22, -1],
  [74, 230, 52, -4, 1],
];

const LEFT = [terraBait, eclipseBait];
const RIGHT = [voidBait, nebulaBait];

// Shared clock so every bait swims in exactly the same rhythm.
const SWIM_SPEED = 2.4; // radians per second
const STRIPS = 120;
// Side room for the tail sweep, as a multiple of the bait's width.
const SWEEP = 1.3;

function SwimmingWorm({ src, running }: { src: string; running: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    let raf = 0;
    let cancelled = false;

    const draw = (now: number) => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const pad = Math.round(w * SWEEP);
      const time = (now / 1000) * SWIM_SPEED;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const sh = h / STRIPS;
      // Eye head (top ~12%) barely moves; the swing grows down the body to the tail.
      const neck = 0.12;
      for (let i = 0; i < STRIPS; i++) {
        const t = i / STRIPS;
        const k = Math.min(1, Math.max(0, (t - neck) / (1 - neck)));
        const reach = 0.08 + 0.92 * Math.pow(k, 1.4);
        const dx = Math.sin(time - t * 6.2) * pad * 0.92 * reach;
        ctx.drawImage(img, 0, i * sh, w, sh + 1, pad + dx, i * sh, w, sh + 1);
      }
    };

    const loop = (now: number) => {
      if (cancelled) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    img.onload = () => {
      if (cancelled) return;
      canvas.width = img.naturalWidth + Math.round(img.naturalWidth * SWEEP) * 2;
      canvas.height = img.naturalHeight;
      if (running) raf = requestAnimationFrame(loop);
      else draw(0);
    };
    if (img.complete && img.naturalWidth) img.onload?.(new Event('load'));

    return () => { cancelled = true; cancelAnimationFrame(raf); };
  }, [src, running]);

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-auto" />;
}

function WormPair({ worms, running }: { worms: string[]; running: boolean }) {
  return (
    <div className="flex items-end">
      {worms.map((src, i) => (
        <div
          key={src}
          className={`sw-worm-bob h-[22vh] md:h-[48vh] drop-shadow-[0_0_18px_rgba(90,150,255,0.4)] ${i === 0 ? 'md:mb-[3vh]' : '-ml-[8vh] md:-ml-[18vh]'}`}
        >
          <SwimmingWorm src={src} running={running} />
        </div>
      ))}
    </div>
  );
}

export default function HeroWorms() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !reduceMotion;

  return (
    <section ref={sectionRef} id="trailer" className="relative w-full overflow-hidden border-b border-[hsl(var(--line)/0.2)]">
      <div className="relative w-full h-[62vh] md:h-[80vh] bg-[#050c22]">
        {/* Nebula backdrop */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_45%_at_70%_30%,rgba(150,60,170,0.38),transparent_70%),radial-gradient(45%_40%_at_25%_75%,rgba(70,40,150,0.35),transparent_70%),radial-gradient(35%_30%_at_55%_55%,rgba(200,80,160,0.18),transparent_70%),linear-gradient(160deg,#060a1f_0%,#0b0b2a_45%,#070818_100%)]" />
        <div aria-hidden="true" className="sw-nebula-drift absolute -inset-[15%] bg-[radial-gradient(30%_22%_at_62%_38%,rgba(255,120,200,0.12),transparent_70%),radial-gradient(28%_20%_at_35%_30%,rgba(110,90,255,0.12),transparent_70%)]" />

        {/* Drifting bass silhouettes */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {BASS.map(([top, width, dur, delay, dir], i) => (
            <div
              key={i}
              className={dir === 1 ? 'sw-bass-right' : 'sw-bass-left'}
              style={{ top: `${top}%`, width, animationDuration: `${dur}s`, animationDelay: `${delay}s`, animationPlayState: running ? 'running' : 'paused' }}
            >
              <img src={bassImg} alt="" className={`sw-bass-silhouette w-full h-auto ${dir === -1 ? '-scale-x-100' : ''}`} />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,18,48,0.25)_0%,transparent_35%,transparent_60%,rgba(10,22,56,0.85)_100%)] pointer-events-none" aria-hidden="true" />

        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-[5]">
          {STARS.map(([x, y, r, d], i) => (
            <span key={i} className={`${r >= 3 ? 'sw-twinkle' : 'sw-star-far'} absolute rounded-full`} style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, animationDelay: `${d}s`, background: STAR_TINTS[i % 3], boxShadow: r >= 3 ? `0 0 ${r * 4}px ${STAR_TINTS[i % 3]}, 0 0 ${r * 1.5}px #fff` : `0 0 ${r * 2}px ${STAR_TINTS[i % 3]}`, opacity: r >= 3 ? 0.9 : 0.55 }} />
          ))}
        </div>
        <EdgeShooters className="z-[5]" />

        {/* Two worms on each side of the logo */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-[2%] md:bottom-[12%] z-[8] flex justify-between items-end px-0 md:px-[1vw] pointer-events-none">
          <WormPair worms={LEFT} running={running} />
          <WormPair worms={RIGHT} running={running} />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-4 -mt-[14vh] md:mt-10">
          <h1 className="m-0 sw-hero-in">
            <span className="sr-only">Space Worms</span>
            <img
              src={logoStacked}
              alt=""
              aria-hidden="true"
              className="sw-logo-glow w-[min(58vw,640px)] h-auto"
              data-testid="img-hero-logo"
            />
          </h1>
          <p style={{ animationDelay: '0.35s' }} className="sw-hero-in mt-4 md:mt-6 font-display font-black uppercase text-center text-base sm:text-2xl md:text-3xl tracking-[0.22em] sw-shine text-[hsl(var(--star))] drop-shadow-[0_0_18px_rgba(255,255,255,0.35)]" data-testid="text-hero-tagline">
            Bait from another world
          </p>
        </div>
      </div>
    </section>
  );
}
