import { useEffect } from 'react';

/** Keep decorative work local to the visible section, not the whole page. */
export function useAmbientVisibility() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = Array.from(document.querySelectorAll('section'));
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video[autoplay]'));
    const visible = new Set<Element>();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncVideo = (video: HTMLVideoElement) => {
      if (document.hidden || !visible.has(video)) video.pause();
      else if (!reduced.matches && video.paused) {
        // Autoplay rejection keeps the existing poster and manual play control.
        void video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        if (entry.target instanceof HTMLVideoElement) syncVideo(entry.target);
        else entry.target.toggleAttribute('data-ambient-paused', !entry.isIntersecting);
      }
    }, { rootMargin: '100px 0px' });
    sections.forEach((section) => observer.observe(section));
    videos.forEach((video) => observer.observe(video));
    const onVisibility = () => {
      document.documentElement.toggleAttribute('data-ambient-hidden', document.hidden);
      videos.forEach(syncVideo);
    };
    // A late canplay/autoplay event must not restart an off-screen video.
    const onPlay = (event: Event) => {
      const video = event.currentTarget as HTMLVideoElement;
      const rect = video.getBoundingClientRect();
      if (document.hidden || rect.bottom < -100 || rect.top > innerHeight + 100) video.pause();
    };
    videos.forEach((video) => video.addEventListener('play', onPlay));
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      videos.forEach((video) => video.removeEventListener('play', onPlay));
      sections.forEach((section) => section.removeAttribute('data-ambient-paused'));
      document.documentElement.removeAttribute('data-ambient-hidden');
    };
  }, []);
}
