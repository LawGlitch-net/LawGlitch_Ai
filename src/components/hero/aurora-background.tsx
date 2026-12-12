import { useEffect, useRef } from 'react';

export function AuroraBackground({ paused = false }: { paused?: boolean }) {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    if (media.matches || !finePointer.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * 16;
      targetY = ny * 16;
    };

    const tick = () => {
      if (!document.hidden && glowRef.current) {
        currentX += (targetX - currentX) * 0.04;
        currentY += (targetY - currentY) * 0.04;
        glowRef.current.style.transform = `translate3d(calc(-50% + ${currentX.toFixed(2)}px), ${currentY.toFixed(2)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0a0907]"
      aria-hidden="true"
    >
      {/* Subtle vertical vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 45%, rgba(255, 240, 215, 0.03), transparent 70%)',
        }}
      />

      {/* Precision 64px hairline grid, masked around hero centre */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f3eee6 1px, transparent 1px), linear-gradient(to bottom, #f3eee6 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 65% 55% at 50% 45%, black 20%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 55% at 50% 45%, black 20%, transparent 75%)',
        }}
      />

      {/* Single 1px brass light pulse traveling along grid lines */}
      <div
        className="absolute left-0 top-[32%] h-px w-[120px]"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(212, 165, 90, 0.8), transparent)',
          animation: 'grid-pulse-h 6s ease-in-out infinite',
        }}
      />
      <div
        className="hidden md:block absolute top-0 left-[62%] w-px h-[120px]"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(212, 165, 90, 0.7), transparent)',
          animation: 'grid-pulse-v 8s ease-in-out 3s infinite',
        }}
      />

      {/* Single soft brass light source behind and slightly below composer */}
      <div
        ref={glowRef}
        className="absolute left-1/2 top-[48%] h-[520px] w-[900px] max-w-[120vw] -translate-x-1/2 rounded-full opacity-80"
        style={{
          background:
            'radial-gradient(closest-side, rgba(212, 165, 90, 0.20), rgba(138, 74, 28, 0.08) 55%, transparent)',
          animation: 'aurora-breathe 12s ease-in-out infinite',
        }}
      />

      {/* Static 3% SVG noise grain to prevent banding */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="brass-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#brass-grain)" />
      </svg>
    </div>
  );
}
