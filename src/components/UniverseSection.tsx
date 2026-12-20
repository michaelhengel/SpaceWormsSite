import { useEffect, useRef, type ReactNode } from 'react';
import posterImg from '@/assets/universe/universe-poster.webp';
import tankPosterImg from '@/assets/universe/tank-poster.webp';
import standsAlonePosterImg from '@/assets/universe/stands-alone-poster.webp';

const BASE_URL = (import.meta as any).env.BASE_URL as string;

function AlwaysOnVideoSection({ id, ariaLabel, src, poster, videoLabel, testId, title, frameClass = '', videoAspect = 'aspect-video', children }: {
  id: string;
  ariaLabel: string;
  title?: string;
  frameClass?: string;
  videoAspect?: string;
  src: string;
  poster: string;
  videoLabel: string;
  testId: string;
  children?: ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Always playing: muted autoplay loop, restarted if the browser pauses it.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const play = () => { v.play().catch(() => {}); };
    play();
    v.addEventListener('pause', play);
    document.addEventListener('visibilitychange', play);
    return () => {
      v.removeEventListener('pause', play);
      document.removeEventListener('visibilitychange', play);
    };
  }, []);

  return (
    <section id={id} aria-label={ariaLabel} className="sw-section-glow relative py-20 md:py-32 overflow-hidden">
      <div aria-hidden="true" className="sw-nebula-drift absolute -inset-[20%] pointer-events-none bg-[radial-gradient(40%_35%_at_30%_40%,rgba(120,80,220,0.16),transparent_70%),radial-gradient(35%_30%_at_72%_62%,rgba(50,110,255,0.18),transparent_70%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        {title && (
          <h2 className="text-center font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl sw-shine tracking-widest text-[hsl(var(--star))] leading-[1.1] mb-8 md:mb-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] uppercase">
            {title}
          </h2>
        )}
        <div className={`sw-video-frame relative rounded-3xl overflow-hidden bg-[#040a1e] shadow-[0_30px_90px_-30px_rgba(60,120,255,0.75)] ${frameClass}`}>
          <video
            ref={videoRef}
            className={`w-full ${videoAspect} block bg-[#040a1e]`}
            src={`${BASE_URL}${src}`}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label={videoLabel}
            data-testid={testId}
          />
          {children}
        </div>
      </div>
    </section>
  );
}

// Label chip sitting in the empty glass above each half's waterline, so it never covers a bait.
function TankLabel({ x, children }: { x: string; children: ReactNode }) {
  return (
    <div className="absolute top-[11%] -translate-x-1/2 flex flex-col items-center pointer-events-none" style={{ left: x }}>
      <span className="whitespace-nowrap rounded-md md:rounded-lg border border-white/35 bg-[rgba(4,10,30,0.62)] backdrop-blur-md px-2 py-1 md:px-5 md:py-2.5 font-display font-black uppercase text-white text-[9px] sm:text-xs md:text-lg lg:text-xl tracking-[0.14em] md:tracking-[0.18em] shadow-[0_6px_24px_rgba(0,0,0,0.45)] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
        {children}
      </span>
      <span aria-hidden="true" className="w-px h-3 sm:h-5 md:h-9 bg-gradient-to-b from-white/70 to-transparent" />
    </div>
  );
}

export function JigwormTankSection() {
  return (
    <AlwaysOnVideoSection
      id="jigworm-tank"
      ariaLabel="Head up versus tail up jigworms in a tank"
      src="sw-tank-jigworm.mp4"
      poster={tankPosterImg}
      videoLabel="Fish tank split in two: head up jigworms on the left, tail up jigworms on the right"
      testId="video-jigworm-tank"
    >
      <TankLabel x="26.5%">Head Up Jigworm</TankLabel>
      <TankLabel x="73%">Tail Up Jigworm</TankLabel>
    </AlwaysOnVideoSection>
  );
}

export function StandsAloneSection() {
  return (
    <AlwaysOnVideoSection
      id="stands-alone"
      ariaLabel="The Space Worm Stands Alone"
      title="The Space Worm Stands Alone"
      src="sw-stands-alone.mp4"
      poster={standsAlonePosterImg}
      videoLabel="Baits dropped into an aquarium: the others fall flat on the sand while the Space Worm lands and stands upright"
      testId="video-stands-alone"
      frameClass="max-w-[720px] mx-auto"
      videoAspect="aspect-[4/3]"
    />
  );
}

export default function UniverseSection() {
  return (
    <AlwaysOnVideoSection
      id="universe"
      ariaLabel="Space Worms universe"
      src="sw-universe.mp4"
      poster={posterImg}
      videoLabel="Space Worms universe clip featuring Nebula, Void, Terra and Eclipse"
      testId="video-universe"
    />
  );
}
