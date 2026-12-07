import { Starfield } from '@/components/Starfield';
import { CursorEffects } from '@/components/CursorEffects';
import { TacticalOverlay } from '@/components/TacticalOverlay';

export function SpaceBackground() {
  return (
    <>
      {/* Shade overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none mix-blend-multiply light:mix-blend-normal"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(120% 90% at 50% 42%, transparent 42%, var(--shade-1) 74%, var(--shade-2) 100%),
            linear-gradient(180deg, var(--shade-3) 0%, var(--shade-4) 24%, var(--shade-5) 48%, var(--shade-6) 80%, var(--shade-7) 100%)
          `,
        }}
      />

      {/* Nebula glow */}
      <div
        className="fixed inset-0 z-0 pointer-events-none mix-blend-screen light:mix-blend-multiply light:opacity-50"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(900px 640px at 18% 8%, hsl(var(--ion) / var(--nebula-opacity, 0.09)), transparent 60%),
            radial-gradient(1000px 760px at 86% 90%, hsl(var(--ion-deep) / var(--nebula-opacity, 0.10)), transparent 60%)
          `,
          animation: 'nebPulse 12s ease-in-out infinite',
        }}
      />

      {/* Starfield */}
      <div className="fixed inset-0 z-20 pointer-events-none" style={{ maskImage: 'linear-gradient(to right, black 0%, black 12%, transparent 30%, transparent 70%, black 88%, black 100%)' }}>
        <Starfield />
      </div>

      {/* Grain */}
      <div
        className="fixed inset-0 z-[3] pointer-events-none opacity-[0.05] light:opacity-[0.15] mix-blend-overlay light:mix-blend-color-burn"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='.7'/></svg>")`,
        }}
      />

      {/* Tactical HUD overlay */}
      <div className="">
        <TacticalOverlay />
      </div>

      {/* CursorEffects */}
      <CursorEffects />
    </>
  );
}
