import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import logoStacked from '@/assets/characters/logo-stacked.webp';
import EdgeShooters from '@/components/EdgeShooters';

const READY_TIMEOUT_MS = 3000;
// Deterministic sparse stars hugging the side edges: [left%, top%, sizePx, delayS]
const EDGE_STARS: [number, number, number, number][] = [[2,30,3,1.7],[7,72,3,0.9],[13,92,2,2.4],[17,16,2.5,3.9],[83,22,2.5,2.7],[96,8,3,0.2],[92,76,2,4.4],[81,94,3,1.4],[3,4,2,3.1],[99,32,2.5,2.0],[14,56,2,0.5],[87,52,2,3.5],[3,14,3,0],[6,38,2.5,1.3],[2,62,3.5,2.6],[9,80,2.5,0.7],[12,24,2.5,3.4],[5,50,2,4.1],[95,18,3,1.9],[91,42,2.5,0.4],[97,66,3.5,3.0],[88,84,2.5,2.2],[85,10,2,4.6],[93,56,2,1.1],[20,8,2,2.9],[78,90,2,3.7],[8,10,2,1.2],[15,45,3,2.1],[4,89,2.5,0.3],[11,65,2,3.6],[90,28,3,2.8],[98,44,2,0.6],[86,71,2.5,1.6],[94,91,3,3.2]];
const STAR_TINTS = ['rgba(235,244,255,0.95)', 'rgba(160,200,255,0.95)', 'rgba(255,224,186,0.9)'];
type Status = 'loading' | 'playing' | 'blocked' | 'error';

export default function HeroVideo() {
  const BASE_URL = (import.meta as any).env.BASE_URL as string;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [showLoader, setShowLoader] = useState(true);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let done = false;
    const finish = (s: Status) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      setStatus(s);
      setShowLoader(false);
    };
    const tryPlay = () => {
      if (reduceMotion) { finish('blocked'); return; }
      const p = v.play();
      if (p) p.catch(() => finish('blocked'));
    };
    const onPlaying = () => finish('playing');
    const onError = () => finish('error');
    const timer = window.setTimeout(() => {
      // Never block longer than the timeout: reveal poster, show play if not running.
      if (!v.paused && v.readyState >= 3) finish('playing');
      else finish('blocked');
    }, READY_TIMEOUT_MS);

    v.addEventListener('playing', onPlaying);
    v.addEventListener('canplay', tryPlay);
    v.addEventListener('error', onError);
    if (v.readyState >= 3) tryPlay();
    return () => {
      done = true;
      window.clearTimeout(timer);
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('canplay', tryPlay);
      v.removeEventListener('error', onError);
    };
  }, [reduceMotion]);

  // Late recovery: if video starts after timeout, mark playing.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || status === 'playing') return;
    const onPlaying = () => setStatus('playing');
    v.addEventListener('playing', onPlaying);
    return () => v.removeEventListener('playing', onPlaying);
  }, [status]);

  const retry = () => {
    const v = videoRef.current;
    if (!v) return;
    if (status === 'error') v.load();
    v.play().then(() => setStatus('playing')).catch(() => setStatus('blocked'));
  };

  return (
    <section id="trailer" aria-busy={showLoader} className="relative w-full overflow-hidden border-b border-[hsl(var(--line)/0.2)]">
      <div className="relative w-full h-[62vh] md:h-[80vh] bg-[#050c22]">
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover [filter:brightness(0.95)_saturate(1.05)] transition-opacity duration-700 ${showLoader ? 'opacity-0' : 'opacity-100'}`}
          src={`${BASE_URL}sw-hero.mp4`}
          poster={`${BASE_URL}sw-hero-poster.jpg`}
          preload="auto"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,18,48,0.25)_0%,transparent_35%,transparent_60%,rgba(10,22,56,0.85)_100%)] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,24,64,0.4)_0%,transparent_20%,transparent_80%,rgba(10,24,64,0.4)_100%)] pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_42%_at_50%_52%,rgba(6,14,40,0.3)_0%,rgba(6,14,40,0.1)_55%,transparent_100%)] pointer-events-none" aria-hidden="true" />

        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-[5]">
          {EDGE_STARS.map(([x, y, r, d], i) => (
            <span key={i} className={`${r >= 3 ? 'sw-twinkle' : 'sw-star-far'} absolute rounded-full`} style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, animationDelay: `${d}s`, background: STAR_TINTS[i % 3], boxShadow: r >= 3 ? `0 0 ${r * 4}px ${STAR_TINTS[i % 3]}, 0 0 ${r * 1.5}px #fff` : `0 0 ${r * 2}px ${STAR_TINTS[i % 3]}`, opacity: r >= 3 ? 0.9 : 0.55 }} />
          ))}
        </div>
        <EdgeShooters className="z-[5]" />
        {/* Preloader */}
        <div
          role="status"
          aria-live="polite"
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_center,#0b1440_0%,#020108_70%)] transition-opacity duration-500 ${showLoader ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <div className="relative w-16 h-16" aria-hidden="true">
            <span className={`absolute inset-0 rounded-full border-2 border-[hsl(var(--ion)/0.2)] border-t-[hsl(var(--ion-hi))] ${reduceMotion ? '' : 'animate-spin'}`} />
            <span className="absolute inset-[38%] rounded-full bg-[hsl(var(--ion-hi))] shadow-[0_0_14px_hsl(var(--ion))]" />
          </div>
          <span className="font-mono text-xs tracking-[0.35em] uppercase text-[hsl(var(--dim))]">
            {showLoader ? 'Tuning transmission' : ''}
          </span>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-4 mt-4 md:mt-10">
          <h1 className="m-0 sw-hero-in">
            <span className="sr-only">Space Worms</span>
            <img
              src={logoStacked}
              alt=""
              aria-hidden="true"
              className="sw-logo-glow w-[min(92vw,780px)] h-auto"
              data-testid="img-hero-logo"
            />
          </h1>
          <p style={{ animationDelay: '0.35s' }} className="sw-hero-in mt-4 md:mt-6 font-display font-black uppercase text-center text-xl sm:text-2xl md:text-4xl tracking-[0.22em] sw-shine text-[hsl(var(--star))] drop-shadow-[0_0_18px_rgba(255,255,255,0.35)]" data-testid="text-hero-tagline">
            Bait from another world
          </p>
        </div>

        {(status === 'blocked' || status === 'error') && (
          <button
            onClick={retry}
            className="absolute top-4 right-4 z-20 flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-[hsl(var(--star))] bg-black/60 light:bg-white/60 backdrop-blur border border-white/20 light:border-black/20 rounded-lg px-4 py-2.5 hover:border-[hsl(var(--ion-hi))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[hsl(var(--ion-hi))]"
            aria-label={status === 'error' ? 'Retry loading hero video' : 'Play hero video'}
            data-testid="button-hero-play"
          >
            {status === 'error' ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {status === 'error' ? 'Retry video' : 'Play video'}
          </button>
        )}

      </div>
    </section>
  );
}
