import { useEffect, useRef, useState } from 'react';
import nebulaImg from '@/assets/characters/nebula.webp';
import voidImg from '@/assets/characters/void.webp';
import terraImg from '@/assets/characters/terra.webp';
import eclipseImg from '@/assets/characters/eclipse.webp';
import groupImg from '@/assets/universe/universe-group.webp';
import posterImg from '@/assets/universe/universe-poster.webp';

// Left-to-right order as they stand in the group image.
const CREW = [
  { name: 'Nebula', field: 'Fishing Techniques', role: 'Hands-on expert and team leader', tint: '#c08cf0', x: '22%', img: nebulaImg,
    lore: 'Smart, calm and precise. Nebula keeps the mission on track, tests real retrieves and presentations, and uploads every finding to DeepCast.' },
  { name: 'Void', field: 'Monster Fish and World Records', role: 'Intense competitor', tint: '#6ea8ff', x: '41%', img: voidImg,
    lore: 'Hotheaded and passionate. His fire comes from fear of the dangerous fish back home, so he hunts down legendary catches and record giants.' },
  { name: 'Terra', field: 'Bass Biology', role: 'Wise scientist', tint: '#b5c46a', x: '60%', img: terraImg,
    lore: 'Kind, gentle and protective. Terra studies how bass hunt, feed, sense prey and survive, with real care for the fish and the water.' },
  { name: 'Eclipse', field: 'Underwater Mysteries', role: 'Enthusiastic explorer', tint: '#b6f05a', x: '78%', img: eclipseImg,
    lore: 'Cheerful and easily confused, but always first to look. Eclipse chases strange creatures and what lurks beneath the weeds.' },
];

function CrewCard({ c }: { c: typeof CREW[number] }) {
  const [flipped, setFlipped] = useState(false);
  const id = c.name.toLowerCase();
  return (
    <li className="list-none">
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${c.name}, ${c.field}. ${flipped ? 'Show portrait' : 'Show lore'}`}
        onClick={() => setFlipped((f) => !f)}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setFlipped(true); }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setFlipped(false); }}
        onKeyDown={(e) => { if (e.key === 'Escape') setFlipped(false); }}
        onBlur={() => setFlipped(false)}
        data-flipped={flipped}
        className="sw-flip group block w-full aspect-[3/4.3] min-h-[340px] sm:min-h-[380px] text-left rounded-[1.25rem] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--ion-hi))]"
        data-testid={`card-crew-${id}`}
      >
        <span className="sw-flip-inner block">
          <span aria-hidden={flipped} className="sw-face flex flex-col border bg-[rgba(6,14,40,0.4)]" style={{ borderColor: `${c.tint}55`, boxShadow: `0 24px 60px -28px ${c.tint}` }}>
            <img src={c.img} alt={`${c.name} portrait`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" data-testid={`img-crew-${id}`} />
            <span className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,rgba(4,10,30,0.92))]" />
            <span className="sw-card-sheen" />
            <span className="relative mt-auto p-4">
              <span className="block font-display font-black uppercase text-lg tracking-[0.16em]" style={{ color: c.tint, textShadow: `0 0 18px ${c.tint}88` }} data-testid={`text-crew-${id}`}>{c.name}</span>
              <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-white/75 mt-1">{c.field}</span>
              <span className="block font-mono text-[9px] tracking-[0.3em] uppercase text-[hsl(var(--ion-hi))] mt-3 opacity-80">Flip for lore</span>
            </span>
          </span>
          <span aria-hidden={!flipped} className="sw-face sw-face-back flex flex-col p-4 sm:p-5 border bg-[linear-gradient(160deg,rgba(14,28,72,0.92),rgba(4,10,30,0.96))]" style={{ borderColor: `${c.tint}77`, boxShadow: `inset 0 0 50px -20px ${c.tint}` }}>
            <span className="flex items-center gap-3">
              <img src={c.img} alt="" className="w-11 h-11 rounded-xl object-cover border border-white/10 shrink-0" />
              <span className="min-w-0">
                <span className="block font-display font-black uppercase tracking-[0.14em] text-base" style={{ color: c.tint }}>{c.name}</span>
                <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-white/70">{c.role}</span>
              </span>
            </span>
            <span className="block h-px my-3 sm:my-4" style={{ background: `linear-gradient(90deg, ${c.tint}, transparent)` }} />
            <span className="block font-display font-bold uppercase text-[11px] tracking-[0.16em] text-[hsl(var(--star))]">{c.field}</span>
            <span className="block mt-2 font-sans text-sm leading-relaxed text-[hsl(var(--dim))]">{c.lore}</span>
          </span>
        </span>
      </button>
    </li>
  );
}

export default function UniverseSection() {
  const BASE_URL = (import.meta as any).env.BASE_URL as string;
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [playError, setPlayError] = useState(false);

  // Blur/rise reveal; content is visible by default and only enhanced when JS + motion allowed.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-rise]'));
    items.forEach((n) => n.classList.add('sw-rise-pending'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('sw-rise-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach((n) => io.observe(n));
    // Safety: never keep content hidden.
    const t = window.setTimeout(() => items.forEach((n) => n.classList.add('sw-rise-in')), 4000);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);

  return (
    <section ref={rootRef} id="universe" aria-labelledby="universe-title" className="sw-section-glow relative py-20 md:py-32 overflow-hidden">
      <div aria-hidden="true" className="sw-nebula-drift absolute -inset-[20%] pointer-events-none bg-[radial-gradient(40%_35%_at_30%_40%,rgba(120,80,220,0.16),transparent_70%),radial-gradient(35%_30%_at_72%_62%,rgba(50,110,255,0.18),transparent_70%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10 md:mb-14" data-rise>
          <p className="font-mono text-[11px] md:text-xs tracking-[0.4em] uppercase text-[hsl(var(--ion-hi))] mb-4">Refugees from a world of dangerous fish</p>
          <h2 id="universe-title" className="font-display font-black uppercase text-3xl sm:text-5xl lg:text-6xl tracking-[0.12em] leading-[1.1] sw-shine text-[hsl(var(--star))] drop-shadow-[0_0_24px_rgba(110,168,255,0.35)]">
            Enter the Space Worms Universe
          </h2>
          <p className="font-sans text-base md:text-lg text-[hsl(var(--dim))] max-w-2xl mx-auto mt-5 leading-relaxed">
            Their home world is ruled by fish that eat worms. So four of them fled to Earth to study the one fish they could learn from first: bass. Everything they find gets uploaded to DeepCast. Hover or tap a card to read their file.
          </p>
        </div>

        {/* Primary transmission */}
        <div className="sw-video-frame relative rounded-3xl overflow-hidden bg-[#040a1e] shadow-[0_30px_90px_-30px_rgba(60,120,255,0.75)]" data-rise>
          <video
            ref={videoRef}
            onPlay={() => { setPlaying(true); setPlayError(false); }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            className="w-full aspect-video block bg-[#040a1e]"
            src={`${BASE_URL}sw-universe.mp4`}
            poster={posterImg}
            controls
            playsInline
            preload="metadata"
            aria-label="Space Worms universe clip featuring Nebula, Void, Terra and Eclipse"
            data-testid="video-universe"
          />
          {!playing && (
            <button type="button" aria-label="Play Space Worms universe video"
              onClick={() => { videoRef.current?.play().catch(() => setPlayError(true)); }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-blue-100 bg-blue-950/80 text-white shadow-[0_0_45px_rgba(90,170,255,0.9)] flex items-center justify-center hover:scale-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white transition-transform">
              <svg viewBox="0 0 24 24" className="w-9 h-9 ml-1" fill="currentColor" aria-hidden="true"><path d="M7 3v18l15-9z" /></svg>
            </button>
          )}
          {playError && <p role="alert" className="absolute bottom-14 inset-x-4 text-center text-white bg-blue-950/90 p-2">Playback could not start. Try the video controls below.</p>}
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mt-12 md:mt-16 p-0" data-rise data-testid="list-crew">
          {CREW.map((c) => <CrewCard key={c.name} c={c} />)}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-12 items-center mt-14 md:mt-20">
          <figure className="relative rounded-2xl overflow-hidden border border-[hsl(var(--ion)/0.3)] shadow-[0_20px_60px_-25px_rgba(60,110,255,0.7)]" data-rise>
            <img src={groupImg} alt="Nebula, Void, Terra and Eclipse standing together on a starlit stage" width={1320} height={720} loading="lazy" decoding="async" className="w-full h-auto block" data-testid="img-universe-group" />
          </figure>
          <div data-rise>
            <p className="font-mono text-xs tracking-[0.35em] uppercase text-[hsl(var(--ion-hi))] mb-3">Incoming transmission</p>
            <h3 className="sw-shine font-display font-black uppercase text-2xl md:text-3xl tracking-[0.1em] text-[hsl(var(--star))] mb-4">Field notes, incoming</h3>
            <p className="font-sans text-[hsl(var(--dim))] leading-relaxed mb-6">Bass biology, technique, record giants and the strange things below the weeds. Each worm covers its own corner of the mission.</p>
            <a href="#arsenal" className="inline-flex mt-6 font-display font-black text-xs tracking-[0.22em] uppercase text-[hsl(var(--star))] border border-white/25 rounded-xl px-6 py-3 hover:border-[hsl(var(--ion-hi))] hover:shadow-[0_0_25px_hsl(var(--ion)/0.5)] transition-all" data-testid="link-universe-specimens">Back to the specimens</a>
          </div>
        </div>
      </div>
    </section>
  );
}
