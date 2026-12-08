import { useEffect, useRef, useState } from 'react';
import logoStacked from '@/assets/characters/logo-stacked.webp';
import spacePlate from '@/assets/hero/space-plate.webp';
import bassRim from '@/assets/hero/bass-rim.webp';
import terraBait from '@/assets/baits/terra.webp';
import eclipseBait from '@/assets/baits/eclipse.webp';
import voidBait from '@/assets/baits/void.webp';
import nebulaBait from '@/assets/baits/nebula.webp';
import EdgeShooters from '@/components/EdgeShooters';

// Deterministic sparse stars: [left%, top%, sizePx, delayS]
const STARS: [number, number, number, number][] = [[2,30,3,1.7],[7,72,3,0.9],[17,16,2.5,3.9],[83,22,2.5,2.7],[96,8,3,0.2],[92,76,2,4.4],[3,4,2,3.1],[99,32,2.5,2.0],[87,52,2,3.5],[6,38,2.5,1.3],[9,80,2.5,0.7],[95,18,3,1.9],[97,66,3.5,3.0],[85,10,2,4.6],[20,8,2,2.9],[15,45,3,2.1],[90,28,3,2.8]];
const STAR_TINTS = ['rgba(235,244,255,0.95)', 'rgba(160,200,255,0.95)', 'rgba(255,224,186,0.9)'];

// Bass silhouettes drifting through: [top%, widthPx, durationS, delayS, direction, blurPx]
const BASS: [number, number, number, number, 1 | -1, number][] = [
  [8, 300, 54, -10, -1, 0],
  [30, 190, 70, -38, 1, 1.2],
  [52, 380, 62, -24, -1, 0],
  [70, 240, 76, -6, 1, 0.8],
];

/*
 * The baits are real footage from the original hero render: one gold worm lifted out of the video
 * and recoloured into all four baits, packed side by side in a single H.264 video so every bait
 * makes the identical movement. Top half = colour (premultiplied), bottom half = alpha.
 */
const BAIT_CELLS = 4; // terra | eclipse | void | nebula
const CELL_ASPECT = 388 / 512;

type Slot = { cell: number; cx: number; bottom: number; h: number };

function layout(w: number, h: number): Slot[] {
  if (w < 768) {
    const hh = h * 0.4;
    return [0, 1, 2, 3].map((cell, i) => ({ cell, cx: w * [0.13, 0.33, 0.67, 0.87][i], bottom: h, h: hh }));
  }
  const hh = Math.min(h * 0.74, 600);
  const xs = [0.1, 0.205, 0.8, 0.905];
  const lift = [0.02, 0, 0.02, 0];
  return [0, 1, 2, 3].map((cell, i) => ({ cell, cx: w * xs[i], bottom: h * (0.98 - lift[i]), h: hh }));
}

const VERT = `
attribute vec2 aPos; attribute vec2 aUv; varying vec2 vUv;
void main() { vUv = aUv; gl_Position = vec4(aPos, 0.0, 1.0); }`;
const FRAG = `
precision mediump float; varying vec2 vUv; uniform sampler2D uTex;
void main() {
  vec3 c = texture2D(uTex, vec2(vUv.x, vUv.y * 0.5)).rgb;
  float a = texture2D(uTex, vec2(vUv.x, 0.5 + vUv.y * 0.5)).r;
  gl_FragColor = vec4(c, a);
}`;

function useBaitRenderer(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  videoRef: React.RefObject<HTMLVideoElement | null>,
  running: boolean,
  onFail: () => void,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: true });
    if (!gl) { onFail(); return; }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { onFail(); return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const aPos = gl.getAttribLocation(prog, 'aPos');
    const aUv = gl.getAttribLocation(prog, 'aUv');
    gl.enableVertexAttribArray(aPos);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let raf = 0;
    let cancelled = false;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (!cw || !ch) return;
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (video.readyState < 2) return;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      const verts: number[] = [];
      for (const s of layout(cw, ch)) {
        const wpx = s.h * CELL_ASPECT;
        const l = ((s.cx - wpx / 2) / cw) * 2 - 1, r = ((s.cx + wpx / 2) / cw) * 2 - 1;
        const t = 1 - ((s.bottom - s.h) / ch) * 2, b = 1 - (s.bottom / ch) * 2;
        const u0 = s.cell / BAIT_CELLS, u1 = (s.cell + 1) / BAIT_CELLS;
        verts.push(l, t, u0, 0, r, t, u1, 0, l, b, u0, 1, r, t, u1, 0, r, b, u1, 1, l, b, u0, 1);
      }
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, verts.length / 4);
    };
    const loop = () => {
      if (cancelled) return;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const onData = () => draw();
    if (running) {
      video.play().catch(() => {});
      raf = requestAnimationFrame(loop);
    } else {
      video.pause();
      video.addEventListener('loadeddata', onData);
      draw();
    }
    window.addEventListener('resize', onData);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      video.removeEventListener('loadeddata', onData);
      window.removeEventListener('resize', onData);
    };
  }, [canvasRef, videoRef, running, onFail]);
}

export default function HeroWorms() {
  const BASE_URL = (import.meta as any).env.BASE_URL as string;
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [visible, setVisible] = useState(true);
  const [glFailed, setGlFailed] = useState(false);
  const failRef = useRef(() => setGlFailed(true));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !reduceMotion;
  useBaitRenderer(canvasRef, videoRef, running, failRef.current);

  return (
    <section ref={sectionRef} id="trailer" className="relative w-full overflow-hidden border-b border-[hsl(var(--line)/0.2)]">
      <div className="relative w-full h-[62vh] md:h-[80vh] bg-[#03040c]">
        {/* Deep-space plate with a slow camera drift, like the original render */}
        <img src={spacePlate} alt="" aria-hidden="true" className="sw-hero-drift absolute inset-0 w-full h-full object-cover" style={{ animationPlayState: running ? 'running' : 'paused' }} />
        <div aria-hidden="true" className="sw-nebula-drift absolute -inset-[15%] bg-[radial-gradient(30%_22%_at_70%_28%,rgba(170,90,220,0.10),transparent_70%),radial-gradient(28%_20%_at_22%_70%,rgba(90,70,220,0.10),transparent_70%)]" />

        {/* Rim-lit bass silhouettes drifting through */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {BASS.map(([top, width, dur, delay, dir, blur], i) => (
            <div
              key={i}
              className={dir === 1 ? 'sw-bass-right' : 'sw-bass-left'}
              style={{ top: `${top}%`, width, animationDuration: `${dur}s`, animationDelay: `${delay}s`, animationPlayState: running ? 'running' : 'paused', filter: blur ? `blur(${blur}px)` : undefined, opacity: blur ? 0.6 : 0.9 }}
            >
              <img src={bassRim} alt="" className={`w-full h-auto ${dir === -1 ? '-scale-x-100' : ''}`} />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(3,6,20,0.35)_0%,transparent_30%,transparent_70%,rgba(6,12,36,0.85)_100%)] pointer-events-none" aria-hidden="true" />

        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-[5]">
          {STARS.map(([x, y, r, d], i) => (
            <span key={i} className={`${r >= 3 ? 'sw-twinkle' : 'sw-star-far'} absolute rounded-full`} style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, animationDelay: `${d}s`, background: STAR_TINTS[i % 3], boxShadow: r >= 3 ? `0 0 ${r * 4}px ${STAR_TINTS[i % 3]}, 0 0 ${r * 1.5}px #fff` : `0 0 ${r * 2}px ${STAR_TINTS[i % 3]}`, opacity: r >= 3 ? 0.9 : 0.55 }} />
          ))}
        </div>
        <EdgeShooters className="z-[5]" />

        {/* The four baits, two each side of the logo */}
        <video ref={videoRef} src={`${BASE_URL}hero/hero-baits.mp4`} muted loop playsInline autoPlay={!reduceMotion} preload="auto" aria-hidden="true" className="hidden" />
        {!glFailed ? (
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full z-[8] pointer-events-none" />
        ) : (
          <div aria-hidden="true" className="absolute inset-x-0 bottom-[4%] z-[8] flex justify-between px-[3vw] pointer-events-none">
            <div className="flex gap-[3vw]">{[terraBait, eclipseBait].map((s) => <img key={s} src={s} alt="" className="h-[22vh] md:h-[46vh] w-auto" />)}</div>
            <div className="flex gap-[3vw]">{[voidBait, nebulaBait].map((s) => <img key={s} src={s} alt="" className="h-[22vh] md:h-[46vh] w-auto" />)}</div>
          </div>
        )}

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
