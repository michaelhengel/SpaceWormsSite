import { useState, useEffect, useRef } from 'react';
import { useAmbientVisibility } from '@/hooks/useAmbientVisibility';
import { Play, ArrowRight, Activity, Crosshair, Instagram, Youtube, Music2, Twitter, ShieldAlert, MessageSquare, ChevronLeft, ChevronRight, Pause, Volume2, VolumeX, Maximize2, X, Zap, Target, Clock3, MapPin } from 'lucide-react';

import baitTerra from '@assets/generated_images/sw-bait-terra-toodle.png';
import baitNova from '@assets/generated_images/sw-bait-nova-noodle.png';
import baitNebula from '@assets/generated_images/sw-bait-nebula-niblet.png';
import baitVoid from '@assets/generated_images/sw-bait-void-vibbles.png';

import { SPECIMEN_SHAPES, SPECIMEN_VIEWS, specimenPhotos, type SpecimenShape } from '@/lib/specimens';

import eyeMacro from '@/assets/eye-macro.webp';
import nebulaCharacter from '@/assets/characters/nebula.webp';
import eclipseCharacter from '@/assets/characters/eclipse.webp';
import terraCharacter from '@/assets/characters/terra.webp';
import voidCharacter from '@/assets/characters/void.webp';
import deepcastDemo1 from '@/assets/deepcast-demo/deepcast-1.jpg';
import deepcastDemo2 from '@/assets/deepcast-demo/feature-bite-score.jpg';
import deepcastDemo3 from '@/assets/deepcast-demo/feature-forecast.jpg';
import deepcastDemo4 from '@/assets/deepcast-demo/feature-map-upload.jpg';

import curlyTailBait from '@/assets/science/curly-tail-bait.png';
import novaNoodleTransparent from '@/assets/science/nova-noodle-transparent.png';
import bassScanning from '@/assets/science/bass-plain-right-cut.png';
import straightTailBait from '@/assets/science/straight-tail-bait.png';
import CharacterCatchGame from '@/components/CharacterCatchGame';
import HeroVideo from '@/components/HeroVideo';
import UniverseSection from '@/components/UniverseSection';
import SectionNav from '@/components/SectionNav';

const BASE_URL = import.meta.env.BASE_URL;

const BAITS = [
  {
    id: 'nebula-niblet',
    name: 'Nebula',
    colorway: 'Purple',
    code: 'NB-7X19',
    condition: 'Stained water · Low light',
    src: baitNebula,
    glow: 'rgba(150,80,220,0.5)',
    accent: '#c08cf0',
    copy: "The ultimate deep-water weapon. When bass push deep, Cosmic Purple creates a dark, defined profile in the reduced light below."
  },
  {
    id: 'nova-noodle',
    name: 'Eclipse',
    colorway: 'Light Green',
    code: 'NV-0091',
    condition: 'Clear water · High sun',
    src: baitNova,
    glow: 'rgba(150,230,60,0.5)',
    accent: '#b6f05a',
    copy: "Built for the grass. Light green mimics the natural tones of the forage bass hunt around vegetation, creating a familiar profile that triggers confident strikes."
  },
  {
    id: 'terra-toodle',
    name: 'Terra',
    colorway: 'Swamp Camo',
    code: 'TT-4402',
    condition: 'Pressured lakes · Natural look',
    src: baitTerra,
    glow: 'rgba(140,160,60,0.55)',
    accent: '#b5c46a',
    copy: "The stealth bomber. Swamp Camo blends perfectly in heavily pressured waters, mimicking natural forage. When they've seen every bait in the tackle box, give them the one that looks like dinner."
  },
  {
    id: 'void-vibbles',
    name: 'Void',
    colorway: 'Black & Blue',
    code: 'VV-0000',
    condition: 'Night · Deep · Muddy water',
    src: baitVoid,
    glow: 'rgba(60,110,255,0.55)',
    accent: '#6ea8ff',
    copy: "The dirty-water assassin. Black and blue creates a bold, high-contrast silhouette in stained water, helping bass detect and track the bait when visibility is limited."
  },
];

function BaitCard({ bait: details, sharedIndex, shape }: { bait: typeof BAITS[0]; sharedIndex: number; shape: SpecimenShape }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => setFlipped(false), [shape]);
  const characters: Record<string, string> = { Nebula: nebulaCharacter, Eclipse: eclipseCharacter, Terra: terraCharacter, Void: voidCharacter };
  const bait = { ...details, photos: specimenPhotos(shape, details.name) };
  const shapeName = SPECIMEN_SHAPES.find((option) => option.id === shape)!.name;
  const activePhotoIndex = sharedIndex % bait.photos.length;

  return (
    <div
      className="flex flex-col min-w-0 border border-[hsl(var(--line)/0.3)] bg-[rgba(9,5,24,0.7)] light:bg-[rgba(255,255,255,0.6)] backdrop-blur-xl rounded-2xl md:rounded-3xl overflow-hidden group md:hover:-translate-y-2 transition-all duration-500 shadow-2xl relative"
      style={{ boxShadow: `0 20px 50px -20px ${bait.glow}` }}
      data-testid={`card-bait-${bait.id}`}
    >
      <div className="absolute top-0 left-0 w-full h-1 z-10" style={{ backgroundColor: bait.accent }} />
      <button
        type="button"
        data-flipped={flipped}
        aria-pressed={flipped}
        aria-label={`${bait.name}: ${flipped ? 'show bait photo' : 'show character'}`}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setFlipped(true); }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setFlipped(false); }}
        onClick={() => setFlipped((value) => !value)}
        onBlur={() => setFlipped(false)}
        onKeyDown={(e) => { if (e.key === 'Escape') setFlipped(false); }}
        className="sw-flip block w-full shrink-0 aspect-[4/3] md:aspect-[765/1024] bg-[#07152c] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-200"
      >
        <span className="sw-flip-inner">
        <span className="sw-face" aria-hidden={flipped}>
        <span className="absolute inset-0 opacity-20 mix-blend-screen pointer-events-none" style={{ backgroundColor: bait.accent }} />
        {bait.photos.map((photo, i) => (
          <img
            key={i}
            src={photo}
            alt={`${bait.name} — ${shapeName} — ${SPECIMEN_VIEWS[i]} view`}
            loading="lazy"
            decoding="async"
            aria-hidden={i !== activePhotoIndex}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${i === activePhotoIndex ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <span className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.8)]" />
        </span>
        <span className="sw-face sw-face-back" aria-hidden={!flipped} style={{ background: `radial-gradient(ellipse at center, ${bait.accent}35, #07152c 75%)` }}>
          <img src={characters[bait.name]} alt={`${bait.name} character`} loading="lazy" decoding="async" className="w-full h-full object-contain p-3 md:p-5 drop-shadow-[0_0_14px_rgba(120,180,255,0.5)]" />
        </span>
        </span>
        <span className="absolute bottom-2 inset-x-0 pointer-events-none text-center text-[8px] md:text-[10px] font-mono uppercase tracking-[0.18em] text-white/90">
          <span className="bg-blue-950/80 px-2 py-1 rounded">{flipped ? 'Flip back to bait' : 'Flip to meet the character'}</span>
        </span>
      </button>

      <div className="p-2 md:p-6 flex flex-col flex-1 relative bg-[linear-gradient(160deg,rgba(20,28,48,0.65),rgba(5,7,16,0.95))]">
        <div className="flex justify-between items-center mb-2 md:mb-5 gap-1 md:gap-3">
          <div className="min-w-0">
            <h2 className="font-display font-black text-[10px] sm:text-sm md:text-xl tracking-[0.05em] drop-shadow-md leading-tight truncate" style={{ color: bait.accent }}>
              {bait.name.toUpperCase()}
            </h2>
            <p className="font-sans text-[10px] md:text-sm text-[hsl(var(--dim))] mt-1 md:mt-2 truncate">{bait.colorway}</p>
          </div>
          <div className="px-1.5 md:px-3 py-1 md:py-2 rounded-lg md:rounded-xl border shrink-0" style={{ borderColor: `${bait.accent}55`, backgroundColor: `${bait.accent}12`, boxShadow: `0 0 24px -10px ${bait.glow}` }}>
            <p className="font-sans text-sm md:text-3xl font-black tracking-tight" style={{ color: bait.accent }} data-testid={`text-price-${bait.id}`}>$9.99</p>
          </div>
        </div>

        <details className="sw-specimen-details mb-3 md:mb-5 flex-1 group/det md:open:mb-5">
          <summary className="flex items-center gap-1.5 bg-black/30 light:bg-white/30 rounded-lg px-2 py-1.5 border border-white/5 light:border-black/5" data-testid={`button-details-${bait.id}`}>
            <Crosshair className="w-3.5 h-3.5 shrink-0" style={{ color: bait.accent }} />
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.1em] text-[hsl(var(--dim))] uppercase leading-tight flex-1"><span className="md:hidden">Details</span><span className="hidden md:inline">{bait.condition}</span></span>
            <ChevronRight className="w-3.5 h-3.5 text-[hsl(var(--dim))] transition-transform group-open/det:rotate-90 shrink-0" />
          </summary>
          <p className="md:hidden text-xs text-[hsl(var(--dim))] mt-3">{bait.condition}</p>
          <p className="font-sans text-xs md:text-sm text-[hsl(var(--faint))] leading-relaxed mt-3">{bait.copy}</p>
        </details>

        <a
          href="/storefront/"
          className="mt-auto w-full relative overflow-hidden flex items-center justify-center gap-2 text-[#050310] light:text-white font-display font-black text-[10px] md:text-xs tracking-[0.16em] md:tracking-[0.2em] uppercase py-2.5 md:py-3 rounded-lg md:rounded-xl transition-all hover:scale-[1.02] group/btn"
          style={{ backgroundColor: bait.accent, boxShadow: `0 0 20px ${bait.glow}` }}
          data-testid={`link-order-${bait.id}`}
        >
          <span className="relative z-10 flex items-center gap-1.5">
            Order<span className="hidden sm:inline"> Now</span> <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover/btn:translate-x-1" />
          </span>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)] -translate-x-full group-hover/btn:animate-[tick_0.5s_ease-in-out]" />
        </a>
      </div>
    </div>
  );
}

const DEEPCAST_DEMO = [
  { src: deepcastDemo1, caption: "Enter your ZIP to scan any lake" },
  { src: deepcastDemo2, caption: "Read the live bite score" },
  { src: deepcastDemo3, caption: "Pick your strike window from the 24H forecast" },
  { src: deepcastDemo4, caption: "Upload a depth map or satellite view to pin the best spots" },
];

function DeepcastDemo() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIdx((curr) => (curr + 1) % DEEPCAST_DEMO.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (e: React.MouseEvent, next: number) => {
    e.preventDefault();
    e.stopPropagation();
    setPaused(true);
    setIdx((next + DEEPCAST_DEMO.length) % DEEPCAST_DEMO.length);
  };

  return (
    <div className="relative w-full bg-[#020108] light:bg-[hsl(var(--card))] border border-[hsl(var(--line)/0.3)] rounded-2xl overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] light:shadow-[inset_0_0_50px_rgba(255,255,255,0.8)] group/dc">
      <div className="flex justify-between items-center border-b border-white/10 light:border-black/10 px-6 py-4 bg-black/60 light:bg-white/60 relative z-20">
        <span className="font-display text-base tracking-widest text-[hsl(var(--pink))]">DEEPCAST OS</span>
        <span className="font-mono text-xs tracking-wider text-[hsl(var(--pink))] px-3 py-1 bg-[hsl(var(--pink)/0.15)] rounded-full border border-[hsl(var(--pink)/0.4)] font-bold uppercase">How it works</span>
      </div>
      <a href="/deepcast/" className="block relative aspect-[10/7] bg-black light:bg-[hsl(var(--card))]">
        {DEEPCAST_DEMO.map((slide, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <img src={slide.src} alt={slide.caption} loading="lazy" decoding="async" className="w-full h-full object-contain" />
            <div className="absolute bottom-10 left-4 right-4 bg-black/80 light:bg-white/80 backdrop-blur border border-white/10 light:border-black/10 p-3 rounded-lg text-center shadow-xl">
              <p className="font-mono text-xs md:text-sm text-[hsl(var(--star))] tracking-widest uppercase">{slide.caption}</p>
            </div>
          </div>
        ))}

        <div className="absolute inset-y-0 left-0 flex items-center px-2 z-30 pointer-events-none">
          <button onClick={(e) => go(e, idx - 1)} aria-label="Previous feature" className="p-2 rounded-full bg-black/50 light:bg-white/50 text-[hsl(var(--star))] hover:bg-black light:hover:bg-[hsl(var(--card))] border border-white/10 light:border-black/10 hover:border-white/30 light:hover:border-black/30 backdrop-blur pointer-events-auto opacity-0 group-hover/dc:opacity-100 transition-opacity">
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 z-30 pointer-events-none">
          <button onClick={(e) => go(e, idx + 1)} aria-label="Next feature" className="p-2 rounded-full bg-black/50 light:bg-white/50 text-[hsl(var(--star))] hover:bg-black light:hover:bg-[hsl(var(--card))] border border-white/10 light:border-black/10 hover:border-white/30 light:hover:border-black/30 backdrop-blur pointer-events-auto opacity-0 group-hover/dc:opacity-100 transition-opacity">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-30">
          {DEEPCAST_DEMO.map((_, i) => (
            <button
              key={i}
              onClick={(e) => go(e, i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === idx ? 'bg-[hsl(var(--pink))] scale-125 shadow-[0_0_8px_hsl(var(--pink))]' : 'bg-white/30 hover:bg-white/60'}`}
              aria-label={`View feature ${i + 1}`}
            />
          ))}
        </div>
      </a>
    </div>
  );
}

const VIDEOS = [
  { src: 'sw-transmission-1.mp4', title: 'FIELD TEST 01' },
  { src: 'sw-transmission-2.mp4', title: 'REACTION BITE' },
  { src: 'sw-transmission-3.mp4', title: 'GALAXY IN A BAG' },
  { src: 'sw-transmission-4.mp4', title: 'SPIRAL FALL' },
  { src: 'sw-transmission-5.mp4', title: 'DEEP CONTACT' },
  { src: 'sw-transmission-6.mp4', title: 'TRANSMISSION 06' },
  { src: 'sw-transmission-7.mp4', title: 'TRANSMISSION 07' },
  { src: 'sw-transmission-8.mp4', title: 'METEOR' },
];

function FullscreenTheater({ startIdx, onClose }: { startIdx: number, onClose: () => void }) {
  const [idx, setIdx] = useState(startIdx);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const fmt = (s: number) => {
    if (!isFinite(s)) return '0:00';
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
  };

  const video = VIDEOS[idx];

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 light:bg-white/95 backdrop-blur flex flex-col items-center justify-center">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-4 z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.8),transparent)] light:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.8),transparent)]">
        <span className="font-mono text-sm tracking-widest text-[hsl(var(--star))] uppercase">
          {video.title} <span className="text-[hsl(var(--dim))] ml-2">{idx + 1} / {VIDEOS.length}</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { if (videoRef.current) { videoRef.current.muted = !videoRef.current.muted; setIsMuted(videoRef.current.muted); } }}
            className="bg-black/50 light:bg-white/50 p-2.5 rounded-md border border-white/10 light:border-black/10 text-[hsl(var(--star))] hover:text-[hsl(var(--ion))] transition-colors"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <button
            onClick={onClose}
            className="bg-black/50 light:bg-white/50 p-2.5 rounded-md border border-white/10 light:border-black/10 text-[hsl(var(--star))] hover:text-[hsl(var(--pink))] transition-colors"
            aria-label="Close fullscreen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <video
        key={video.src}
        ref={videoRef}
        src={`${(import.meta as any).env.BASE_URL}${video.src}`}
        className="max-h-full max-w-full h-full object-contain"
        autoPlay
        muted={isMuted}
        playsInline
        onTimeUpdate={() => videoRef.current && setProgress(videoRef.current.currentTime)}
        onLoadedMetadata={() => videoRef.current && setDuration(videoRef.current.duration || 0)}
        onEnded={() => { setProgress(0); setDuration(0); setIdx((i) => (i + 1) % VIDEOS.length); }}
        onClick={() => {
          if (!videoRef.current) return;
          if (videoRef.current.paused) videoRef.current.play().catch(() => {});
          else videoRef.current.pause();
        }}
      />

      {/* Bottom seek bar */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),transparent)] light:bg-[linear-gradient(to_top,rgba(255,255,255,0.85),transparent)]">
        <div className="flex items-center gap-4 max-w-4xl mx-auto">
          <span className="font-mono text-xs text-[hsl(var(--star))]/80 tabular-nums w-10 text-right">{fmt(progress)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={progress}
            onChange={(e) => {
              const t = Number(e.target.value);
              if (videoRef.current) videoRef.current.currentTime = t;
              setProgress(t);
            }}
            aria-label="Seek"
            className="flex-1 h-1.5 appearance-none cursor-pointer rounded-full bg-white/20 accent-[hsl(var(--ion))]"
            style={{
              background: duration
                ? `linear-gradient(to right, hsl(var(--ion)) ${(progress / duration) * 100}%, rgba(255,255,255,0.2) ${(progress / duration) * 100}%)`
                : undefined,
            }}
          />
          <span className="font-mono text-xs text-[hsl(var(--star))]/80 tabular-nums w-10">{fmt(duration)}</span>
        </div>
        <p className="text-center font-mono text-[10px] tracking-[0.2em] text-[hsl(var(--dim))] uppercase mt-3">
          Auto-plays next transmission · ESC to exit
        </p>
      </div>
    </div>
  );
}

function VideoPlayer({ video, onPlayChange, onMaximize }: { video: typeof VIDEOS[0], onPlayChange: (playing: boolean) => void, onMaximize: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTimeUpdate = () => {
    if (videoRef.current) setProgress(videoRef.current.currentTime);
  };
  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration || 0);
  };
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = Number(e.target.value);
    if (videoRef.current) videoRef.current.currentTime = t;
    setProgress(t);
  };
  const fmt = (s: number) => {
    if (!isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
        onPlayChange(false);
      } else {
        // Catch rejection (e.g. codec unsupported or autoplay blocked) so it
        // doesn't surface as an unhandled runtime error.
        videoRef.current.play().catch(() => {
          setIsPlaying(false);
          onPlayChange(false);
        });
        setIsPlaying(true);
        onPlayChange(true);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="shrink-0 w-[72vw] sm:w-[320px] md:w-[360px] snap-center flex flex-col gap-4 group">
      <div 
        className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 light:border-black/10 group-hover:border-[hsl(var(--ion)/0.6)] transition-all duration-500 bg-[rgba(10,15,30,0.5)] light:bg-[rgba(240,245,255,0.6)] shadow-xl group-hover:shadow-[0_0_30px_rgba(30,60,160,0.4)] cursor-pointer"
        onClick={togglePlay}
      >
        <video 
          ref={videoRef}
          src={`${(import.meta as any).env.BASE_URL}${video.src}`}
          className={`w-full h-full object-cover mix-blend-screen transition-opacity duration-500 ${isPlaying ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}
          autoPlay={false}
          preload="metadata"
          muted={isMuted}
          loop
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
        />
        <div className={`absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,rgba(0,0,0,0.9))] light:bg-[linear-gradient(to_bottom,transparent_60%,rgba(255,255,255,0.9))] pointer-events-none transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`} />
        
        {/* Center Play Button Overlay */}
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
           <div className="w-16 h-16 rounded-full bg-black/60 light:bg-white/60 backdrop-blur border border-white/20 light:border-black/20 flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <Play className="w-8 h-8 text-[hsl(var(--ion))] ml-1" />
           </div>
        </div>

        {/* Seek / playback bar (visible while playing) */}
        <div
          className={`absolute bottom-0 left-0 right-0 px-4 pb-3 pt-8 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),transparent)] light:bg-[linear-gradient(to_top,rgba(255,255,255,0.85),transparent)] transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-[hsl(var(--star))]/80 tabular-nums w-8 text-right">{fmt(progress)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={progress}
              onChange={handleSeek}
              aria-label={`Seek ${video.title}`}
              className="flex-1 h-1.5 appearance-none cursor-pointer rounded-full bg-white/20 accent-[hsl(var(--ion))]"
              style={{
                background: duration
                  ? `linear-gradient(to right, hsl(var(--ion)) ${(progress / duration) * 100}%, rgba(255,255,255,0.2) ${(progress / duration) * 100}%)`
                  : undefined,
              }}
            />
            <span className="font-mono text-[10px] text-[hsl(var(--star))]/80 tabular-nums w-8">{fmt(duration)}</span>
          </div>
        </div>

        <div className={`absolute bottom-5 left-4 right-4 flex items-center justify-between pointer-events-none transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs md:text-sm tracking-widest text-[hsl(var(--star))] uppercase px-3 py-2 bg-black/60 light:bg-white/60 border border-white/10 light:border-black/10 rounded-lg backdrop-blur">
              {video.title}
            </span>
          </div>
        </div>

        {/* Top bar controls */}
        <div className="absolute top-5 right-4 flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="bg-black/50 light:bg-white/50 p-2 rounded-md border border-white/10 light:border-black/10 backdrop-blur text-[hsl(var(--star))] hover:text-[hsl(var(--ion))] hover:bg-black/80 light:hover:bg-white/80 transition-colors pointer-events-auto"
            aria-label={`Maximize ${video.title}`}
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          {isPlaying && (
            <button 
              onClick={toggleMute}
              className="bg-black/50 light:bg-white/50 p-2 rounded-md border border-white/10 light:border-black/10 backdrop-blur text-[hsl(var(--star))] hover:text-[hsl(var(--ion))] hover:bg-black/80 light:hover:bg-white/80 transition-colors pointer-events-auto"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}
          <div className="flex items-center gap-2 bg-black/50 light:bg-white/50 px-3 py-1.5 rounded-md border border-white/10 light:border-black/10 backdrop-blur pointer-events-none">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_red]" />
            <span className="font-mono text-xs tracking-widest text-[hsl(var(--star))] uppercase font-bold">REC</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  useAmbientVisibility();
  const chartRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      chart.classList.toggle('is-visible', entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);
  // Scroll to the section named in the URL hash (e.g. /#jigworm-comparison)
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const t = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView();
    }, 400);
    return () => clearTimeout(t);
  }, []);

  // One shared timer so all four bait photo carousels advance in sync.
  const [baitPhotoIndex, setBaitPhotoIndex] = useState(0);
  const [specimenShape, setSpecimenShape] = useState<SpecimenShape>('standard');
  useEffect(() => {
    const timer = setInterval(() => setBaitPhotoIndex((i) => i + 1), 5000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotating video bar: advance to the next clip every 8s,
  // pausing while the user is interacting with the strip.
  const videoStripRef = useRef<HTMLDivElement>(null);
  const videoPausedRef = useRef(false);
  const [theaterIdx, setTheaterIdx] = useState<number | null>(null);
  const isVideoPlayingRef = useRef(false);

  useEffect(() => {
    const strip = videoStripRef.current;
    if (!strip) return;
    const pause = () => { videoPausedRef.current = true; };
    const resume = () => { videoPausedRef.current = false; };
    strip.addEventListener('pointerenter', pause);
    strip.addEventListener('pointerleave', resume);
    strip.addEventListener('touchstart', pause, { passive: true });
    strip.addEventListener('touchend', resume);
    const timer = window.setInterval(() => {
      if (videoPausedRef.current || isVideoPlayingRef.current) return;
      const children = Array.from(strip.children) as HTMLElement[];
      if (children.length === 0) return;
      const next = children.find(
        (c) => c.offsetLeft > strip.scrollLeft + strip.clientWidth * 0.25,
      );
      strip.scrollTo({ left: next ? next.offsetLeft : 0, behavior: 'smooth' });
    }, 8000);
    return () => {
      window.clearInterval(timer);
      strip.removeEventListener('pointerenter', pause);
      strip.removeEventListener('pointerleave', resume);
      strip.removeEventListener('touchstart', pause);
      strip.removeEventListener('touchend', resume);
    };
  }, []);

  return (
    <div className="w-full flex flex-col overflow-x-hidden">
      {/* TRAILER SECTION — first thing the viewer sees */}
      <HeroVideo />

      {/* ARSENAL SECTION */}
      <section 
        id="arsenal" 
        className="relative py-16 md:py-32 overflow-hidden sw-section-glow bg-[rgba(6,14,40,0.18)] light:bg-[hsl(var(--card))]"
      >
        {/* Background tactical elements */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-[10%] left-[5%] w-[800px] h-[800px] border border-[hsl(var(--ion)/0.2)] rounded-full border-dashed flex items-center justify-center animate-[radarSpin_30s_linear_infinite]">
            <div className="w-full h-[1px] bg-[hsl(var(--ion)/0.1)] absolute" />
            <div className="h-full w-[1px] bg-[hsl(var(--ion)/0.1)] absolute" />
          </div>
          <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-[radial-gradient(ellipse_at_center,rgba(30,60,160,0.15)_0%,transparent_70%)]" />
        </div>

        <div className="max-w-[1600px] mx-auto px-4 md:px-6 w-full relative z-10">
          
          {/* Section Header */}
          <div className="text-center mb-8 md:mb-16 fade-up">
            <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl sw-shine tracking-widest text-[hsl(var(--star))] leading-[1.1] mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] uppercase">
              The Specimens
            </h2>
            <p className="font-sans text-sm sm:text-lg md:text-xl text-[hsl(var(--dim))] max-w-2xl mx-auto leading-relaxed">
              Big eye. Better target. Built for the strike zone. The oversized, upward-facing eye stays exposed as the bait swims — a bold visual target bass can't ignore.
            </p>
          </div>

          {/* Grid of Baits */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-6 fade-up" style={{ animationDelay: '0.2s' }}>
            {BAITS.map((bait) => (
              <BaitCard key={bait.id} bait={bait} shape={specimenShape} sharedIndex={baitPhotoIndex} />
            ))}
          </div>

          <p className="text-center font-mono uppercase tracking-[0.25em] text-blue-200 text-xs mt-8 md:mt-12 mb-3">Choose your shape</p>
          <div id="specimen-shapes" role="group" aria-label="Specimen head shape" className="grid grid-cols-3 mx-auto max-w-2xl border border-blue-300/60 bg-[#0b2045]/90 shadow-[0_0_30px_rgba(70,140,255,0.3)]">
            {SPECIMEN_SHAPES.map((shape) => (
              <button
                key={shape.id}
                type="button"
                aria-pressed={specimenShape === shape.id}
                onClick={() => { setSpecimenShape(shape.id); setBaitPhotoIndex(0); }}
                className={`relative min-h-16 px-2 sm:px-6 py-4 font-mono text-[11px] sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 ${specimenShape === shape.id ? 'bg-blue-300 text-blue-950 shadow-[0_0_24px_rgba(110,180,255,0.55)]' : 'text-blue-100 hover:text-white hover:bg-blue-400/20'}`}
              >
                {shape.name}
                <span aria-hidden="true" className={`absolute bottom-0 left-4 right-4 h-px transition-opacity ${specimenShape === shape.id ? 'bg-blue-300 opacity-100 shadow-[0_0_8px_rgba(147,197,253,0.6)]' : 'opacity-0'}`} />
              </button>
            ))}
          </div>

        </div>
      </section>

      <UniverseSection />

      {/* EYE-UP DESIGN SECTION */}
      <section id="eye-up" className="sw-section-glow relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,60,160,0.08)_0%,transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-14 items-center">
            {/* Eye visual — macro photo of the bait's eye, with analytical callouts ON the image */}
            <div className="relative flex items-center justify-center fade-up order-2 lg:order-1 py-10 lg:py-16">
              <div className="relative w-full max-w-[620px]">
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-[hsl(var(--ion)/0.35)] shadow-[0_0_60px_rgba(30,60,160,0.4)]">
                  <video src={`${BASE_URL}sw-eye-target.mp4`} poster={eyeMacro} autoPlay muted loop playsInline preload="metadata" aria-label="Macro footage of the Space Worms bait eye underwater" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.7)] light:shadow-[inset_0_0_80px_rgba(255,255,255,0.7)]" />

                  {/* Callout: top-left — pupil contrast */}
                  <div className="absolute top-[15%] left-[10%] z-20 flex flex-col items-start pointer-events-none">
                    <div className="bg-black/60 light:bg-white/60 backdrop-blur px-3 py-2 rounded-lg border border-white/10 light:border-black/10 mb-2">
                      <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.1em] text-[hsl(var(--ion-hi))] whitespace-nowrap">High-contrast pupil</p>
                      <p className="font-mono text-[9px] md:text-[10px] text-[hsl(var(--dim))] whitespace-nowrap">Trackable at low light</p>
                    </div>
                    <div className="relative">
                      <span aria-hidden="true" className="absolute top-0 left-4 h-12 w-px bg-[hsl(var(--ion)/0.8)]" />
                      <span aria-hidden="true" className="absolute top-12 left-4 w-1.5 h-1.5 -translate-x-1/2 rounded-full bg-[hsl(var(--ion-hi))] shadow-[0_0_8px_rgba(80,140,255,1)]" />
                    </div>
                  </div>

                  {/* Callout: top-right — upward-facing angle */}
                  <div className="absolute top-[10%] right-[10%] z-20 flex flex-col items-end pointer-events-none">
                    <div className="bg-black/60 light:bg-white/60 backdrop-blur px-3 py-2 rounded-lg border border-white/10 light:border-black/10 mb-2 text-right">
                      <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.1em] text-[hsl(var(--ion-hi))] whitespace-nowrap">Upward-facing angle</p>
                      <p className="font-mono text-[9px] md:text-[10px] text-[hsl(var(--dim))] whitespace-nowrap">Aligned to strike zone</p>
                    </div>
                    <div className="relative">
                      <span aria-hidden="true" className="absolute top-0 right-4 h-16 w-px bg-[hsl(var(--ion)/0.8)] rotate-45 transform origin-top" />
                      <span aria-hidden="true" className="absolute top-[56px] right-[72px] w-1.5 h-1.5 -translate-x-1/2 rounded-full bg-[hsl(var(--ion-hi))] shadow-[0_0_8px_rgba(80,140,255,1)]" />
                    </div>
                  </div>

                  {/* Callout: bottom — oversized diameter */}
                  <div className="absolute bottom-[10%] right-[15%] z-20 flex flex-col items-end pointer-events-none">
                    <div className="relative h-12 w-full mb-2">
                      <span aria-hidden="true" className="absolute bottom-0 right-10 h-12 w-px bg-[hsl(var(--ion)/0.8)]" />
                      <span aria-hidden="true" className="absolute bottom-12 right-10 w-1.5 h-1.5 -translate-x-1/2 rounded-full bg-[hsl(var(--ion-hi))] shadow-[0_0_8px_rgba(80,140,255,1)]" />
                    </div>
                    <div className="bg-black/60 light:bg-white/60 backdrop-blur px-3 py-2 rounded-lg border border-white/10 light:border-black/10 text-right">
                      <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.1em] text-[hsl(var(--ion-hi))] whitespace-nowrap">Oversized diameter</p>
                      <p className="font-mono text-[9px] md:text-[10px] text-[hsl(var(--dim))] whitespace-nowrap">Visible beyond profile</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div className="fade-up order-1 lg:order-2">
              <p className="font-mono text-sm tracking-[0.3em] uppercase text-[hsl(var(--ion))] mb-4 flex items-center gap-3">
                <Crosshair className="w-5 h-5" /> Eye-Up Design
              </p>
              <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-widest text-[hsl(var(--star))] mb-8 leading-[1.1]">
                GIVE BASS A TARGET THEY CAN'T MISS
              </h2>
              <div className="space-y-6 border-l-2 border-[hsl(var(--ion)/0.5)] pl-6 md:pl-8">
                <p className="font-sans text-lg md:text-xl text-[hsl(var(--dim))] leading-relaxed">
                  Bass are visual predators — a lure's eye acts as a high-contrast target that helps them identify, track, and commit. Space Worms take that instinct one step further with an oversized, upward-facing eye positioned directly in the bass's strike zone.
                </p>
                <p className="font-sans text-lg md:text-xl text-[hsl(var(--dim))] leading-relaxed">
                  Instead of hiding beneath the bait or outside the attack angle, the Eye-Up Design keeps the target exposed as the lure swims — completing the baitfish profile and giving approaching bass a clear place to attack.
                </p>
              </div>
              
              <div className="border border-[hsl(var(--ion)/0.4)] bg-[rgba(30,60,160,0.1)] rounded-xl px-6 md:px-8 py-5 md:py-6 mt-10 backdrop-blur-md shadow-[inset_0_0_20px_rgba(30,60,160,0.2)]">
                <p className="font-display font-bold text-base md:text-lg tracking-[0.15em] text-[hsl(var(--ion-hi))] uppercase">
                  Oversized visibility. Strategic placement. One unmistakable target.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JIGWORM COMPARISON SECTION */}
      <section id="jigworm-comparison" className="sw-section-glow relative py-32 overflow-hidden">

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-16 items-center">
            {/* Copy — left */}
            <div className="fade-up lg:col-span-2">
              <p className="font-mono text-sm tracking-[0.3em] uppercase text-[hsl(var(--ion-hi))] mb-4 flex items-center gap-3">
                <Crosshair className="w-5 h-5" /> Never Seen · Unique Action
              </p>
              <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-widest text-[hsl(var(--star))] mb-8 leading-[1.1] drop-shadow-[0_0_25px_hsl(var(--ion)/0.5)]">
                A JIGWORM DESIGN THEY'VE NEVER SEEN BEFORE
              </h2>
              <div className="space-y-6 border-l-2 border-[hsl(var(--ion)/0.5)] pl-6 md:pl-8">
                <p className="font-sans text-lg md:text-xl text-[hsl(var(--dim))] leading-relaxed">
                  Bass remember a lure for <span className="text-[hsl(var(--star))] font-medium">three months after just one catch</span>. This one breaks the pattern — the buoyant eye floats up as the body sinks, a fall no bass has ever tracked.
                </p>
              </div>
            </div>

            {/* Visual — right: futuristic bar graph */}
            <div className="relative fade-up lg:col-span-3">
              <div ref={chartRef} className="sw-jig-chart relative bg-[rgba(8,16,48,0.3)] border border-[hsl(var(--ion)/0.55)] rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(30,60,160,0.35)] overflow-hidden">
                <div className="sw-chart-scan" aria-hidden="true" />
                {/* Holo grid + scan overlays */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.14] bg-[linear-gradient(hsl(var(--ion))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--ion))_1px,transparent_1px)] bg-[size:28px_28px]" />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,hsl(var(--ion)/0.15)_0%,transparent_60%)]" />
                <div className="relative mb-6">
                  <p className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-[hsl(var(--ion-hi))] text-center">Jigworm Types</p>
                </div>

                {/* Plot area with gridlines — shifted right to leave a lane for the bass */}
                <div className="relative ml-20 md:ml-28">
                  <div className="absolute inset-x-0 top-0 bottom-[118px] flex flex-col justify-between pointer-events-none">
                    {[500, 375, 250, 125, 0].map((v) => (
                      <div key={v} className="flex items-center gap-2">
                        <span className="font-mono text-[9px] text-[hsl(var(--dim))] w-8 text-right shrink-0">{v}</span>
                        <div className="flex-1 h-px bg-[hsl(var(--ion)/0.2)]" />
                      </div>
                    ))}
                  </div>

                  <div className="sw-chart-bars relative grid grid-cols-3 gap-4 md:gap-8 items-end h-[360px] md:h-[420px] pl-10 pb-[118px]">
                    {/* Bar 1 — Curly Tail (crowded = red) */}
                    <div className="flex flex-col items-center justify-end h-full gap-2">
                      <p className="font-display font-black text-xl md:text-2xl text-[hsl(var(--star))]">~500</p>
                      <div className="w-full max-w-[96px] rounded-t-xl bg-[linear-gradient(to_top,rgba(220,50,50,0.2),rgba(255,80,80,0.7))] border border-[rgba(255,100,100,0.75)] border-b-0 shadow-[inset_0_0_24px_rgba(255,70,70,0.35),0_0_25px_rgba(255,60,60,0.25)] backdrop-blur" style={{ height: '78%' }} />
                    </div>
                    {/* Bar 2 — Straight Tail (crowded = red) */}
                    <div className="flex flex-col items-center justify-end h-full gap-2">
                      <p className="font-display font-black text-xl md:text-2xl text-[hsl(var(--star))]">~300</p>
                      <div className="w-full max-w-[96px] rounded-t-xl bg-[linear-gradient(to_top,rgba(220,50,50,0.2),rgba(255,80,80,0.7))] border border-[rgba(255,100,100,0.75)] border-b-0 shadow-[inset_0_0_24px_rgba(255,70,70,0.35),0_0_25px_rgba(255,60,60,0.25)] backdrop-blur" style={{ height: '48%' }} />
                    </div>
                    {/* Bar 3 — Head Up (Space Worm = green, wide open) */}
                    <div className="flex flex-col items-center justify-end h-full gap-1.5">
                      <p className="font-display font-black text-[11px] md:text-sm tracking-[0.12em] uppercase text-[rgb(120,255,170)] drop-shadow-[0_0_12px_rgba(80,255,150,0.8)] text-center leading-snug">Space Worm<br />is here</p>
                      <svg className="w-4 h-6 text-[rgb(120,255,170)] drop-shadow-[0_0_8px_rgba(80,255,150,0.8)] shrink-0" viewBox="0 0 20 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 2v24M4 20l6 8 6-8" />
                      </svg>
                      <p className="font-display font-black text-xl md:text-2xl text-[rgb(120,255,170)] drop-shadow-[0_0_15px_rgba(80,255,150,0.9)]">1</p>
                      <div className="w-full max-w-[96px] rounded-full bg-[linear-gradient(to_right,rgba(90,255,160,0.6),rgba(90,255,160,0.95),rgba(90,255,160,0.6))] shadow-[0_0_25px_rgba(80,255,150,0.9),0_0_55px_rgba(80,255,150,0.5)] animate-pulse" style={{ height: '10px' }} />
                    </div>
                  </div>

                  {/* X-axis labels */}
                  <div className="absolute bottom-0 left-10 right-0 grid grid-cols-3 gap-4 md:gap-8 border-t border-[hsl(var(--ion)/0.4)] pt-3">
                    <div className="flex flex-col items-center gap-2">
                      <img src={curlyTailBait} alt="Curly tail jigworm" className="w-16 md:w-20 h-10 md:h-12 object-contain drop-shadow-[0_0_14px_rgba(255,80,80,0.55)]" />
                      <p className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-[hsl(var(--dim))] text-center leading-relaxed">Curly Tail<br/>Jigworm</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <img src={straightTailBait} alt="Straight tail jigworm" className="w-16 md:w-20 h-10 md:h-12 object-contain drop-shadow-[0_0_14px_rgba(255,80,80,0.55)]" />
                      <p className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-[hsl(var(--dim))] text-center leading-relaxed">Straight Tail<br/>Jigworm</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <img src={novaNoodleTransparent} alt="Space Worm Nova Noodle head up jigworm" className="w-16 md:w-20 h-10 md:h-12 object-contain drop-shadow-[0_0_16px_rgba(80,255,150,0.7)]" />
                      <p className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-[hsl(var(--ion-hi))] text-center leading-relaxed">Head Up<br/>Jigworm</p>
                    </div>
                  </div>
                </div>

                {/* Bass inside the card, bottom-left lane, scanning the bait lineup */}
                <img
                  src={bassScanning}
                  alt=""
                  aria-hidden
                  className="absolute bottom-[78px] md:bottom-[80px] left-4 w-24 md:w-28 z-20 pointer-events-none drop-shadow-[0_0_18px_rgba(0,229,255,0.35)]"
                />
                {/* Visible cyan scan beam from the bass's eye across the bait row */}
                <div
                  aria-hidden
                  className="absolute bottom-[71px] md:bottom-[73px] left-[100px] md:left-[116px] right-4 h-14 md:h-16 z-10 pointer-events-none animate-pulse bg-[linear-gradient(to_right,rgba(0,240,255,0.65),rgba(0,229,255,0.3),rgba(0,229,255,0.06))]"
                  style={{ clipPath: 'polygon(0 44%, 100% 0, 100% 100%, 0 56%)' }}
                />
              </div>

              <p className="font-sans text-base md:text-lg text-[hsl(var(--star))] font-medium leading-relaxed text-center mt-6">
                Give them a bait they've never seen, and the clock resets to zero.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEEPCAST ANALYTICS */}
      <section id="deepcast" className="sw-section-glow relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(30,60,160,0.12)_0%,transparent_70%)]" />
        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          <div className="border-2 border-[hsl(var(--line)/0.4)] bg-[rgba(5,12,36,0.5)] backdrop-blur-md rounded-3xl p-10 md:p-16 shadow-[0_0_60px_rgba(30,60,160,0.3)] overflow-hidden relative fade-up">
            
            {/* Glow overlay inside card */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,hsl(var(--pink)/0.15)_0%,transparent_50%)] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <p className="font-mono text-sm tracking-[0.3em] uppercase text-[hsl(var(--pink))] mb-4 flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5" /> Mission Support
                </p>
                <h2 className="font-display font-black text-5xl md:text-6xl tracking-widest text-[hsl(var(--star))] mb-4 drop-shadow-[0_0_15px_hsl(var(--pink)/0.4)]">
                  DEEPCAST
                </h2>
                <p className="font-display font-black text-xl md:text-2xl tracking-[0.15em] uppercase text-[hsl(var(--ion-hi))] mb-6 drop-shadow-[0_0_12px_hsl(var(--ion)/0.5)]">
                  Stop guessing. Start intercepting.
                </p>
                <p className="font-sans text-lg md:text-xl text-[hsl(var(--dim))] mb-8 leading-relaxed">
                  Deepcast answers the only three questions that matter:{' '}
                  <span className="text-[hsl(var(--star))] font-medium">How are they biting? How should you fish? Where are they biting?</span>
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
                  <div className="bg-black/50 light:bg-white/50 border border-[hsl(var(--ion)/0.3)] rounded-xl p-4 text-center">
                    <Target className="w-5 h-5 text-[hsl(var(--ion-hi))] mx-auto mb-2" />
                    <p className="font-display font-black text-lg md:text-xl text-[hsl(var(--star))] leading-none">LIVE</p>
                    <p className="font-mono text-[10px] md:text-xs text-[hsl(var(--dim))] uppercase tracking-widest mt-1.5">Bite Score</p>
                  </div>
                  <div className="bg-black/50 light:bg-white/50 border border-[hsl(var(--ion)/0.3)] rounded-xl p-4 text-center">
                    <Clock3 className="w-5 h-5 text-[hsl(var(--ion-hi))] mx-auto mb-2" />
                    <p className="font-display font-black text-lg md:text-xl text-[hsl(var(--star))] leading-none">24H</p>
                    <p className="font-mono text-[10px] md:text-xs text-[hsl(var(--dim))] uppercase tracking-widest mt-1.5">Strike Forecast</p>
                  </div>
                  <div className="bg-black/50 light:bg-white/50 border border-[hsl(var(--pink)/0.3)] rounded-xl p-4 text-center">
                    <Zap className="w-5 h-5 text-[hsl(var(--pink))] mx-auto mb-2" />
                    <p className="font-display font-black text-lg md:text-xl text-[hsl(var(--star))] leading-none">ANY</p>
                    <p className="font-mono text-[10px] md:text-xs text-[hsl(var(--dim))] uppercase tracking-widest mt-1.5">Lake by ZIP</p>
                  </div>
                  <div className="bg-black/50 light:bg-white/50 border border-[hsl(var(--ion)/0.3)] rounded-xl p-4 text-center">
                    <MapPin className="w-5 h-5 text-[hsl(var(--ion-hi))] mx-auto mb-2" />
                    <p className="font-display font-black text-lg md:text-xl text-[hsl(var(--star))] leading-none">MAP</p>
                    <p className="font-mono text-[10px] md:text-xs text-[hsl(var(--dim))] uppercase tracking-widest mt-1.5">Best Spots</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <a 
                    href="/deepcast/"
                    className="w-full sm:w-auto relative overflow-hidden text-center bg-[hsl(var(--pink))] text-[#050310] light:text-white font-display font-black text-lg tracking-[0.2em] uppercase px-10 py-5 rounded-xl transition-all hover:bg-white hover:scale-105 shadow-[0_0_20px_hsl(var(--pink)/0.4)] hover:shadow-[0_0_40px_hsl(var(--pink)/0.8)] group/dcbtn"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Launch Deepcast <ArrowRight className="w-5 h-5 transition-transform group-hover/dcbtn:translate-x-1" />
                    </span>
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)] -translate-x-full group-hover/dcbtn:animate-[tick_0.5s_ease-in-out]" />
                  </a>
                  <p className="font-mono text-sm text-[hsl(var(--faint))] text-center leading-relaxed">
                    Unlock Pro — $3.99/mo <br className="hidden sm:block" />
                    <span className="text-[hsl(var(--ion-hi))] font-bold">or buy bait for a free code</span>
                  </p>
                </div>
              </div>

              {/* Deepcast Demo Carousel */}
              <DeepcastDemo />


            </div>
          </div>
        </div>
      </section>

      {/* VIDEO / ENTERTAINMENT SECTION */}
      <section id="transmissions" className="sw-section-glow relative py-32 bg-[rgba(6,14,40,0.2)] light:bg-[rgba(255,255,255,0.6)] border-t border-[hsl(var(--line)/0.2)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16 fade-up">
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-widest text-[hsl(var(--star))] mb-4">
              FIELD TRANSMISSIONS
            </h2>
            <p className="font-mono text-base md:text-lg tracking-[0.2em] text-[hsl(var(--dim))] uppercase">
              Encrypted Footage Recovered
            </p>
          </div>

          <div ref={videoStripRef} className="flex overflow-x-auto pb-12 gap-6 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {VIDEOS.map((video, idx) => (
              <VideoPlayer 
                key={idx} 
                video={video} 
                onPlayChange={(playing) => {
                  isVideoPlayingRef.current = playing;
                }} 
                onMaximize={() => setTheaterIdx(idx)}
              />
            ))}
          </div>
        </div>

        {theaterIdx !== null && (
          <FullscreenTheater startIdx={theaterIdx} onClose={() => setTheaterIdx(null)} />
        )}
      </section>

      {/* SOCIALS / COMMS SECTION */}
      <section id="comms" className="relative py-32 overflow-hidden border-t border-[hsl(var(--line)/0.2)] sw-section-glow bg-[rgba(6,14,40,0.16)] light:bg-[rgba(240,245,255,0.4)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,60,160,0.1)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16 fade-up">
            <p className="font-mono text-sm md:text-base tracking-[0.3em] uppercase text-[hsl(var(--ion))] mb-4 flex items-center justify-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--ion))] animate-pulse shadow-[0_0_10px_hsl(var(--ion))]" />
              Open Comms Channels
            </p>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-widest text-[hsl(var(--star))] mb-6">
              JOIN THE SIGNAL
            </h2>
            <p className="font-mono text-base md:text-lg tracking-[0.2em] text-[hsl(var(--dim))] uppercase">
              Field footage · Drop alerts · Catch reports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { name: 'INSTAGRAM', handle: '@spaceworms', desc: 'Specimen drops & catch photos', Icon: Instagram, accent: '#c08cf0', glow: 'rgba(150,80,220,0.5)' },
              { name: 'TIKTOK', handle: '@spaceworms', desc: 'Field tests & strike clips', Icon: Music2, accent: '#6ea8ff', glow: 'rgba(60,110,255,0.55)' },
              { name: 'YOUTUBE', handle: 'Space Worms', desc: 'Full transmissions & tutorials', Icon: Youtube, accent: '#ff6e6e', glow: 'rgba(255,80,80,0.45)' },
              { name: 'X', handle: '@spaceworms', desc: 'Drop alerts & mission intel', Icon: Twitter, accent: '#b6d4ff', glow: 'rgba(150,190,255,0.5)' },
            ].map((s, i) => (
              <a
                key={s.name}
                href="#"
                className="group border border-[hsl(var(--line)/0.3)] bg-[rgba(9,5,24,0.7)] light:bg-[rgba(255,255,255,0.6)] backdrop-blur-md rounded-2xl p-8 md:p-10 flex flex-col items-center text-center gap-4 transition-all duration-500 hover:-translate-y-2 hover:border-[hsl(var(--ion)/0.8)] shadow-lg fade-up"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 15px 40px -10px ${s.glow}`; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'var(--panel-shadow, 0 10px 15px -3px rgba(0,0,0,0.5))'; }}
              >
                <span
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center border-2 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
                  style={{ borderColor: `${s.accent}55`, background: 'var(--panel-bg, rgba(0,0,0,0.5))', boxShadow: `inset 0 0 20px ${s.glow}, 0 0 24px ${s.glow}` }}
                >
                  <s.Icon className="w-10 h-10 md:w-12 md:h-12" style={{ color: s.accent }} />
                </span>
                <p className="font-display font-black text-lg md:text-xl tracking-[0.2em] mt-4" style={{ color: s.accent }}>
                  {s.name}
                </p>
                <p className="font-mono text-sm tracking-[0.2em] uppercase text-[hsl(var(--star))]/80 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 light:border-black/10">{s.handle}</p>
                <p className="font-sans text-base text-[hsl(var(--dim))] leading-relaxed mt-2">{s.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CharacterCatchGame />
      <SectionNav />
    </div>
  );
}
