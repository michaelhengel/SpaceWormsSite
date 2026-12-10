export function TacticalOverlay() {
  return (
    <div className="fixed inset-0 z-[4] pointer-events-none" aria-hidden="true">
      {/* Tactical grid */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 'var(--tactical-bg-opacity, 0.07)',
          backgroundImage: `
            linear-gradient(hsl(var(--ion) / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--ion) / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(80% 70% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(80% 70% at 50% 50%, black 30%, transparent 100%)',
        }}
      />

      {/* Edge tick marks */}
      <div
        className="absolute top-0 left-0 right-0 h-2 opacity-30 light:opacity-50"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, hsl(var(--ion)) 0 1px, transparent 1px 40px)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-2 opacity-30 light:opacity-50"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, hsl(var(--ion)) 0 1px, transparent 1px 40px)',
        }}
      />

      {/* Radar sweep, bottom-left */}
      <div
        className="absolute hidden lg:block"
        style={{ left: 34, bottom: 42, width: 110, height: 110 }}
      >
        <div
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: 'hsl(var(--ion) / 0.35)' }}
        />
        <div
          className="absolute inset-[24%] rounded-full border"
          style={{ borderColor: 'hsl(var(--ion) / 0.25)' }}
        />
        <div
          className="absolute inset-[46%] rounded-full border"
          style={{ borderColor: 'hsl(var(--ion) / 0.2)' }}
        />
        <div
          className="absolute inset-0 rounded-full overflow-hidden"
          style={{ animation: 'radarSpin 5s linear infinite' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'conic-gradient(from 0deg, hsl(var(--ion) / 0.55), transparent 70deg, transparent 360deg)',
            }}
          />
        </div>
        <span
          className="absolute rounded-full"
          style={{
            left: '62%',
            top: '34%',
            width: 4,
            height: 4,
            background: 'hsl(var(--pink))',
            boxShadow: '0 0 8px hsl(var(--pink))',
            animation: 'blink 2.2s ease-in-out infinite',
          }}
        />
        <span
          className="absolute left-1/2 -bottom-5 -translate-x-1/2 font-mono text-[0.48rem] tracking-[0.3em] uppercase whitespace-nowrap"
          style={{ color: 'hsl(var(--ion) / 0.6)' }}
        >
          SONAR ACTIVE
        </span>
      </div>
    </div>
  );
}
