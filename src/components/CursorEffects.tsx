import { useEffect, useRef } from 'react';

export function CursorEffects() {
  const lightRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isTouch) return;

    const light = lightRef.current;
    const dot = dotRef.current;
    if (!light || !dot) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const handleMouseMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        light.style.transform = `translate3d(${x - 310}px, ${y - 310}px, 0)`;
        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      });
    };

    const handleMouseEnter = () => {
      dot.classList.add('grow');
    };

    const handleMouseLeave = () => {
      dot.classList.remove('grow');
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interactiveElements = document.querySelectorAll('a, button, input');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={lightRef}
        className="cursor-light hidden md:block"
      />
      <div
        ref={dotRef}
        className="cursor-dot hidden md:block"
      />
      <style>{`
        @media (hover: none), (pointer: coarse) {
          body { cursor: auto; }
          .cursor-dot, .cursor-light { display: none !important; }
          a, button, input { cursor: pointer !important; }
          input { cursor: text !important; }
        }
        
        @media (hover: hover) and (pointer: fine) {
          body { cursor: none; }
          a, button, input { cursor: none; }
        }

        .cursor-light {
          position: fixed;
          top: 0;
          left: 0;
          width: 620px;
          height: 620px;
          pointer-events: none;
          z-index: 4;
          transform: translate(-50%, -50%);
          mix-blend-mode: screen;
          background: radial-gradient(
            circle,
            hsl(var(--ion) / 0.08) 0%,
            hsl(var(--ion) / 0.035) 32%,
            transparent 65%
          );
          filter: blur(2px);
        }
        
        html.light .cursor-light {
          mix-blend-mode: multiply;
          background: radial-gradient(
            circle,
            hsl(var(--ion-deep) / 0.05) 0%,
            hsl(var(--ion-deep) / 0.02) 32%,
            transparent 65%
          );
        }

        .cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: hsl(var(--ion-hi));
          box-shadow: 0 0 8px 2px hsl(var(--ion) / 0.5);
          pointer-events: none;
          z-index: 1000;
          transform: translate(-50%, -50%);
          transition: width 0.18s, height 0.18s, background 0.18s;
        }

        html.light .cursor-dot {
          background: hsl(var(--ion-deep));
          box-shadow: 0 0 8px 2px hsl(var(--ion-deep) / 0.5);
        }

        .cursor-dot.grow {
          width: 36px;
          height: 36px;
          background: hsl(var(--ion-hi) / 0.2);
          border: 1px solid hsl(var(--ion-hi));
        }

        html.light .cursor-dot.grow {
          background: hsl(var(--ion-deep) / 0.2);
          border: 1px solid hsl(var(--ion-deep));
        }
      `}</style>
    </>
  );
}
