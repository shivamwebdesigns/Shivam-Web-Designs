'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Ambient3DStage - Global low-overhead 3D spatial depth canvas & pointer light field.
 * Creates subtle 3D horizon architecture and smooth emerald spotlight tracking
 * without layout shift or heavy WebGL bundle cost.
 */
export function Ambient3DStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    if (reduced) return;

    const handlePointerMove = (e: PointerEvent) => {
      el.style.setProperty('--cx', `${e.clientX}px`);
      el.style.setProperty('--cy', `${e.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Cursor-Reactive Ambient Spotlight */}
      <div
        className="hidden md:block absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(650px circle at var(--cx, 50vw) var(--cy, 30vh), rgba(52, 211, 153, 0.045), transparent 55%)',
        }}
      />

      {/* Top Subtle 3D Tilted Architectural Grid */}
      <div
        className="absolute -top-24 inset-x-0 h-[480px] opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          transform: 'perspective(900px) rotateX(48deg) scale(1.25)',
          transformOrigin: 'top center',
          maskImage: 'radial-gradient(ellipse 75% 75% at 50% 0%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 50% 0%, #000 35%, transparent 100%)',
        }}
      />
    </div>
  );
}
