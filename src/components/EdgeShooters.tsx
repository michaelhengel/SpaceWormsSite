// CSS-only streaks that travel along the page edges; masked so nothing crosses the center.
// [left%, top%, angleDeg, dxPx, dyPx, delayS]
const PATHS: [number, number, number, number, number, number][] = [
  [4, 6, 18, 260, 84, 0.6], [70, 3, 162, -240, 78, 3.4], [1, 70, 60, 70, 130, 5.8],
  [93, 40, 115, -60, 140, 2.1], [10, 90, -12, 280, -60, 7.3], [80, 86, -160, -260, -80, 4.7],
];

export default function EdgeShooters({ className = '', fixed = false }: { className?: string; fixed?: boolean }) {
  return (
    <div aria-hidden="true" className={`${fixed ? 'fixed' : 'absolute'} inset-0 pointer-events-none overflow-hidden sw-edge-mask ${className}`}>
      <div className="absolute inset-y-0 left-0 w-[14vw] bg-[radial-gradient(60%_40%_at_0%_30%,rgba(110,170,255,0.18),transparent_70%)]" />
      <div className="absolute inset-y-0 right-0 w-[14vw] bg-[radial-gradient(60%_40%_at_100%_68%,rgba(150,120,255,0.16),transparent_70%)]" />
      {PATHS.map(([x, y, a, dx, dy, d], i) => (
        <span key={i} className="sw-edge-shoot" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d + (fixed ? 1.5 : 0)}s`, ['--a' as string]: `${a}deg`, ['--dx' as string]: `${dx}px`, ['--dy' as string]: `${dy}px` }} />
      ))}
    </div>
  );
}
