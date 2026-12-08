import { useCallback, useEffect, useRef, useState } from 'react';
import { Timer, Trophy, Fish, Play, RotateCcw, Users, Radar } from 'lucide-react';
import CharacterSelect from './bass-rush/CharacterSelect';
import SonarArena, { SLOT_POS, type Bass } from './bass-rush/SonarArena';
import { CHARACTERS, RANKS, rankFor, type Character } from './bass-rush/characters';

const ROUND_MS = 10_000;
const ON_SCREEN = 4;
const RESPAWN_MS = 1500;

export default function CharacterCatchGame() {
  const [phase, setPhase] = useState<'select' | 'playing' | 'done'>('select');
  const [charId, setCharId] = useState<Character['id']>('eclipse');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [msLeft, setMsLeft] = useState(ROUND_MS);
  const [bass, setBass] = useState<Bass[]>([]);
  const [pops, setPops] = useState<{ id: number; slot: number }[]>([]);
  const endAt = useRef(0);
  const live = useRef(false);
  const keyCounter = useRef(1);
  const caughtKeys = useRef<Set<number>>(new Set());
  const timers = useRef<number[]>([]);
  const arenaWrap = useRef<HTMLDivElement>(null);

  const character = CHARACTERS.find((c) => c.id === charId) ?? CHARACTERS[0];

  const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  useEffect(() => () => { live.current = false; clearTimers(); }, []);

  const refill = useCallback((list: Bass[]) => {
    const next = [...list];
    const used = new Set(next.map((b) => b.slot));
    const free = SLOT_POS.map((_, i) => i).filter((i) => !used.has(i));
    while (next.filter((b) => !b.caught).length < ON_SCREEN && free.length) {
      const slot = free.splice(Math.floor(Math.random() * free.length), 1)[0];
      next.push({ key: keyCounter.current++, slot, flip: SLOT_POS[slot].x < 50, caught: false });
    }
    return next;
  }, []);

  // Wall-clock timer + slow target rotation
  useEffect(() => {
    if (phase !== 'playing') return;
    let raf = 0;
    const tick = () => {
      const left = Math.max(0, endAt.current - performance.now());
      setMsLeft(left);
      if (left <= 0) { live.current = false; setPhase('done'); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const rot = window.setInterval(() => {
      setBass((prev) => {
        const open = prev.filter((b) => !b.caught);
        if (!open.length) return refill(prev);
        const drop = open[Math.floor(Math.random() * open.length)].key;
        return refill(prev.filter((b) => b.key !== drop));
      });
    }, RESPAWN_MS);
    return () => { cancelAnimationFrame(raf); window.clearInterval(rot); };
  }, [phase, refill]);

  useEffect(() => {
    if (phase === 'done') { clearTimers(); setBest((b) => Math.max(b, score)); }
  }, [phase, score]);

  // Number keys 1-8 while playing
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const n = Number(e.key);
      if (n >= 1 && n <= SLOT_POS.length) { e.preventDefault(); catchRef.current(n - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  const start = () => {
    clearTimers();
    caughtKeys.current = new Set();
    setScore(0);
    setPops([]);
    setBass(refill([]));
    endAt.current = performance.now() + ROUND_MS;
    live.current = true;
    setMsLeft(ROUND_MS);
    setPhase('playing');
    timers.current.push(window.setTimeout(() => {
      arenaWrap.current?.focus({ preventScroll: true });
      arenaWrap.current?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, 30));
  };

  const onCatch = (slot: number) => {
    if (!live.current || performance.now() >= endAt.current) return;
    const b = bass.find((x) => x.slot === slot && !x.caught);
    if (!b || caughtKeys.current.has(b.key)) return;
    caughtKeys.current.add(b.key);
    setScore((v) => v + 1);
    setBass((prev) => prev.map((x) => (x.key === b.key ? { ...x, caught: true } : x)));
    setPops((p) => [...p, { id: b.key, slot }]);
    timers.current.push(window.setTimeout(() => {
      setPops((p) => p.filter((x) => x.id !== b.key));
      setBass((prev) => refill(prev.filter((x) => x.key !== b.key)));
    }, 280));
  };
  const catchRef = useRef(onCatch);
  catchRef.current = onCatch;

  const rank = rankFor(score);
  const nextRank = RANKS.find((r) => score < r.at);
  const pct = msLeft / ROUND_MS;

  return (
    <section id="daily-catch" className="relative py-24 md:py-32 overflow-hidden bg-[radial-gradient(ellipse_at_top,#0d3a62_0%,#0a1a3c_70%)]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(90,200,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(90,200,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-10">
          <p className="font-mono text-sm tracking-[0.3em] uppercase text-[rgba(120,220,255,0.9)] mb-3 flex items-center justify-center gap-2"><Radar className="w-4 h-4" /> Tactical sonar drill</p>
          <h2 className="font-display font-black text-4xl md:text-6xl tracking-widest text-[hsl(var(--star))] uppercase">Bass Rush</h2>
          <p className="mt-4 font-sans text-base md:text-lg text-[hsl(var(--dim))] max-w-xl mx-auto">
            Pick your worm. Bass light up on sonar. Tap them, or press 1 to 8, to collect as many as you can in 10 seconds.
          </p>
        </div>

        {phase === 'select' && (
          <div>
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-[hsl(var(--dim))] mb-4 text-center">Step 1 · Choose your worm</p>
            <CharacterSelect selected={charId} onSelect={setCharId} />
            <div className="mt-8 flex justify-center">
              <button onClick={start} data-testid="button-game-start" className="flex items-center gap-2 font-display font-black text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-xl text-[#050310] hover:scale-[1.03] motion-reduce:hover:scale-100 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ backgroundColor: character.accent, boxShadow: `0 0 28px ${character.accent}88` }}>
                <Play className="w-4 h-4" /> Deploy {character.name} · 10s
              </button>
            </div>
          </div>
        )}

        {phase !== 'select' && (
          <div ref={arenaWrap} tabIndex={-1}>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-4 font-mono text-sm uppercase tracking-[0.15em]">
              <span className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/50 border border-white/10" style={{ color: character.accent }} data-testid="text-player-character">
                <img src={character.img} alt="" className="w-6 h-6 object-contain" /> {character.name}
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/50 border border-white/10 text-[hsl(var(--star))]" data-testid="text-game-time">
                <Timer className="w-4 h-4 text-[rgba(120,220,255,0.9)]" /> <span className="tabular-nums w-[3.2ch] text-right">{(msLeft / 1000).toFixed(1)}</span>s
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/50 border border-white/10 text-[hsl(var(--star))]" data-testid="text-game-score">
                <Fish className="w-4 h-4 text-[#ffe36e]" /> <span className="tabular-nums">{score}</span> bass
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/50 border border-white/10 text-[hsl(var(--dim))]">
                <Trophy className="w-4 h-4 text-[#ffe36e]" /> Best <span className="tabular-nums">{best}</span>
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-4" aria-hidden="true">
              <div className="h-full origin-left" style={{ transform: `scaleX(${pct})`, backgroundColor: pct < 0.3 ? '#ff7a59' : character.accent }} />
            </div>

            <div className="relative">
              <SonarArena character={character} bass={bass} pops={pops} active={phase === 'playing'} onCatch={onCatch} />

              {phase === 'done' && (
                <div className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center gap-3 bg-[rgba(2,8,21,0.86)] backdrop-blur-sm text-center px-6">
                  <img src={character.img} alt={`${character.name}, your worm`} className="h-24 md:h-32 w-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.7)]" />
                  <p className="font-mono text-xs tracking-[0.3em] uppercase text-[hsl(var(--dim))]">Drill complete · {character.name}</p>
                  <p className="font-display font-black text-5xl md:text-6xl text-[hsl(var(--star))]" data-testid="text-final-score">{score} <span className="text-2xl md:text-3xl">bass</span></p>
                  <p className="font-display text-lg tracking-widest uppercase" style={{ color: character.accent }} data-testid="text-final-rank">Rank: {rank.label}</p>
                  {nextRank && <p className="font-sans text-sm text-[hsl(var(--dim))]">Collect {nextRank.at} to reach {nextRank.label}.</p>}
                  <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <button onClick={start} data-testid="button-game-replay" className="flex items-center gap-2 font-display font-black text-xs tracking-[0.2em] uppercase px-6 py-3 rounded-xl text-[#050310] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" style={{ backgroundColor: character.accent }}>
                      <RotateCcw className="w-4 h-4" /> Play again
                    </button>
                    <button onClick={() => setPhase('select')} data-testid="button-game-change" className="flex items-center gap-2 font-display font-black text-xs tracking-[0.2em] uppercase px-6 py-3 rounded-xl border border-white/25 text-[hsl(var(--star))] hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      <Users className="w-4 h-4" /> Change worm
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <p className="sr-only" aria-live="polite">{phase === 'done' ? `Time. ${character.name} collected ${score} bass. Rank ${rank.label}.` : ''}</p>
      </div>
    </section>
  );
}
