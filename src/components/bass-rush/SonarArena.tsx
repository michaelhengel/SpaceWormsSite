import bassImg from '@/assets/characters/full-bass.png';
import type { Character } from './characters';

export type Bass = { key: number; slot: number; flip: boolean; caught: boolean };
export const SLOT_POS = [
  { x: 18, y: 22 }, { x: 50, y: 16 }, { x: 82, y: 22 },
  { x: 16, y: 52 }, { x: 84, y: 52 },
  { x: 20, y: 82 }, { x: 50, y: 86 }, { x: 80, y: 82 },
];

type Props = {
  character: Character;
  bass: Bass[];
  pops: { id: number; slot: number }[];
  active: boolean;
  onCatch: (slot: number) => void;
};

export default function SonarArena({ character, bass, pops, active, onCatch }: Props) {
  return (
    <div className="relative w-full aspect-[4/5] sm:aspect-[16/11] rounded-3xl overflow-hidden border border-[hsl(var(--ion)/0.45)] bg-[radial-gradient(circle_at_50%_50%,#08304a_0%,#041a33_45%,#020815_100%)] select-none touch-manipulation">
      {/* sonar rings + grid */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {[22, 40, 58, 76].map((r) => (
          <div key={r} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(90,200,255,0.18)]" style={{ width: `${r * 1.3}%`, aspectRatio: '1' }} />
        ))}
        <div className="absolute left-0 right-0 top-1/2 h-px bg-[rgba(90,200,255,0.18)]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[rgba(90,200,255,0.18)]" />
        <div className="absolute left-1/2 top-1/2 w-[150%] aspect-square -translate-x-1/2 -translate-y-1/2">
          <div className="sw-sweep absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, rgba(90,220,255,0.28), transparent 55deg, transparent 360deg)' }} />
        </div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_4px)]" />
      </div>

      {/* HUD corners */}
      <div aria-hidden="true" className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[rgba(140,220,255,0.75)]">Sonar · 40 ft</div>
      <div aria-hidden="true" className="absolute bottom-3 right-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[rgba(140,220,255,0.75)]">Lure: {character.name}</div>

      {/* player identity at center */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[24%] max-w-[150px] aspect-square pointer-events-none" data-testid="img-player-character">
        <div className="sw-ping absolute inset-0 rounded-full border-2" style={{ borderColor: character.accent }} aria-hidden="true" />
        <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${character.accent}40, transparent 70%)` }} aria-hidden="true" />
        <img src={character.img} alt={`You are playing as ${character.name}`} className="relative h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.7)]" draggable={false} />
      </div>

      {/* bass targets */}
      {SLOT_POS.map((p, i) => {
        const b = bass.find((x) => x.slot === i);
        return (
          <button
            key={i}
            type="button"
            disabled={!active || !b || b.caught}
            onClick={() => onCatch(i)}
            aria-label={b && !b.caught ? `Bass on sonar, sector ${i + 1}. Collect` : `Sector ${i + 1} clear`}
            data-testid={`button-bass-${i}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[30%] sm:w-[22%] aspect-[3/2] rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[hsl(var(--ion-hi))] disabled:cursor-default"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <span className="absolute -top-1 -left-1 font-mono text-[10px] text-[rgba(140,220,255,0.7)]" aria-hidden="true">{i + 1}</span>
            {b && (
              <span className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ${b.caught ? 'opacity-0 scale-125' : 'opacity-100 scale-100'}`}>
                <span className="absolute inset-[12%] rounded-full blur-xl opacity-40" style={{ backgroundColor: character.accent }} aria-hidden="true" />
                <img src={bassImg} alt="" draggable={false} className="relative w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]" style={{ transform: b.flip ? 'scaleX(-1)' : undefined }} />
              </span>
            )}
            {pops.filter((x) => x.slot === i).map((x) => (
              <span key={x.id} className="sw-float absolute left-1/2 top-0 font-display font-black text-2xl text-[#ffe36e] drop-shadow-[0_0_10px_rgba(255,220,90,0.9)] pointer-events-none">+1</span>
            ))}
          </button>
        );
      })}
    </div>
  );
}
