import { Check } from 'lucide-react';
import { CHARACTERS, type Character } from './characters';

export default function CharacterSelect({ selected, onSelect }: { selected: Character['id']; onSelect: (id: Character['id']) => void }) {
  return (
    <div role="radiogroup" aria-label="Choose your worm" className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {CHARACTERS.map((c) => {
        const active = c.id === selected;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(event) => {
              const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0;
              if (!direction) return;
              event.preventDefault();
              const index = (CHARACTERS.indexOf(c) + direction + CHARACTERS.length) % CHARACTERS.length;
              onSelect(CHARACTERS[index].id);
              const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
              buttons?.[index]?.focus();
            }}
            onClick={() => onSelect(c.id)}
            data-testid={`button-select-${c.id}`}
            className={`group relative text-left rounded-2xl border p-3 pt-2 bg-[rgba(4,10,30,0.75)] overflow-hidden transition-[transform,border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ion-hi))] ${active ? 'motion-safe:-translate-y-1' : 'border-white/10 hover:border-white/30'}`}
            style={active ? { borderColor: c.accent, boxShadow: `0 0 0 1px ${c.accent}, 0 12px 40px -12px ${c.accent}` } : undefined}
          >
            <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: `radial-gradient(circle at 50% 70%, ${c.accent}55, transparent 65%)` }} />
            <div className="relative h-32 md:h-40 flex items-end justify-center">
              <img src={c.img} alt="" className="h-full w-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]" draggable={false} />
            </div>
            <div className="relative mt-2">
              <p className="font-display font-black text-lg tracking-widest uppercase" style={{ color: c.accent }}>{c.name}</p>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[hsl(var(--dim))]">{c.role}</p>
              <p className="font-sans text-xs text-[hsl(var(--faint))] mt-1 leading-snug">{c.perk}</p>
            </div>
            {active && (
              <span className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-[#050310]" style={{ backgroundColor: c.accent }} aria-hidden="true">
                <Check className="w-4 h-4" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
