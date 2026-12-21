import { useEffect, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const SECTIONS = [
  { id: 'trailer', label: 'Trailer' },
  { id: 'arsenal', label: 'Specimens' },
  { id: 'jigworm-tank', label: 'Tank Test' },
  { id: 'stands-alone', label: 'Stands Alone' },
  { id: 'eye-up', label: 'Eye-Up Design' },
  { id: 'jigworm-comparison', label: 'Comparison' },
  { id: 'deepcast', label: 'Deepcast' },
  { id: 'transmissions', label: 'Transmissions' },
  { id: 'comms', label: 'Join the Signal' },
  { id: 'daily-catch', label: 'Catch Game' },
  { id: 'universe', label: 'Universe' },
];

// Plain buttons that scroll to adjacent sections. Native scrolling stays untouched.
export default function SectionNav() {
  const [idx, setIdx] = useState(0);
  const [list, setList] = useState(SECTIONS);

  useEffect(() => {
    const present = SECTIONS.filter((s) => document.getElementById(s.id));
    setList(present);
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = 0;
      present.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) cur = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = present.length - 1;
      setIdx(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const go = (to: number) => {
    const s = list[to];
    const el = s && document.getElementById(s.id);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const y = el.getBoundingClientRect().top + window.scrollY - (to === 0 ? 0 : 80);
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' });
  };

  if (list.length < 2) return null;
  const first = idx <= 0, last = idx >= list.length - 1;
  const btn = 'w-11 h-11 flex items-center justify-center rounded-full text-[hsl(var(--star))] transition-colors disabled:opacity-30 disabled:cursor-not-allowed enabled:hover:bg-[hsl(var(--ion)/0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[hsl(var(--ion-hi))]';

  return (
    <nav aria-label="Section navigation" className="sw-nav-in fixed z-40 right-3 bottom-4 md:right-6 md:bottom-8 flex flex-col items-center gap-1 rounded-full border border-[hsl(var(--ion-hi)/0.35)] bg-[rgba(16,32,76,0.72)] backdrop-blur-md p-1 shadow-[0_10px_30px_-10px_rgba(40,100,255,0.6)]" data-testid="nav-sections">
      <button type="button" className={btn} disabled={first} onClick={() => go(idx - 1)} aria-label={first ? 'At first section' : `Previous section: ${list[idx - 1].label}`} data-testid="button-section-prev">
        <ChevronUp className="w-5 h-5" />
      </button>
      <span className="font-mono text-[10px] tabular-nums text-[hsl(var(--ion-hi))] select-none" aria-live="polite" data-testid="text-section-index">
        <span className="sr-only">Section {list[idx].label}, </span>{idx + 1}/{list.length}
      </span>
      <button type="button" className={btn} disabled={last} onClick={() => go(idx + 1)} aria-label={last ? 'At last section' : `Next section: ${list[idx + 1].label}`} data-testid="button-section-next">
        <ChevronDown className="w-5 h-5" />
      </button>
    </nav>
  );
}
