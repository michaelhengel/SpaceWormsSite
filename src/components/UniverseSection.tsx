import { useEffect, useRef } from 'react';
import posterImg from '@/assets/universe/universe-poster.webp';

export default function UniverseSection() {
  const BASE_URL = (import.meta as any).env.BASE_URL as string;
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
    <section id="universe" aria-label="Space Worms universe" className="sw-section-glow relative py-20 md:py-32 overflow-hidden">
      <div aria-hidden="true" className="sw-nebula-drift absolute -inset-[20%] pointer-events-none bg-[radial-gradient(40%_35%_at_30%_40%,rgba(120,80,220,0.16),transparent_70%),radial-gradient(35%_30%_at_72%_62%,rgba(50,110,255,0.18),transparent_70%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="sw-video-frame relative rounded-3xl overflow-hidden bg-[#040a1e] shadow-[0_30px_90px_-30px_rgba(60,120,255,0.75)]">
          <video
            ref={videoRef}
            className="w-full aspect-video block bg-[#040a1e]"
            src={`${BASE_URL}sw-universe.mp4`}
            poster={posterImg}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Space Worms universe clip featuring Nebula, Void, Terra and Eclipse"
            data-testid="video-universe"
          />
        </div>
      </div>
    </section>
  );
}
