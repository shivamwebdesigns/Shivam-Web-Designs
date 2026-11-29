'use client';

import React, { useRef, useEffect } from 'react';

interface Spatial3DCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glowColor?: 'emerald' | 'white';
  borderBeam?: boolean;
  as?: 'div' | 'article';
  id?: string;
  style?: React.CSSProperties;
}

/**
 * Spatial3DCard - Zero-bloat GPU-accelerated 3D Euler Tilt & Specular Sheen Card.
 * Updates CSS custom properties directly on the DOM ref to achieve 120fps
 * hardware-composited 3D perspective motion with zero React re-renders.
 */
export function Spatial3DCard({
  children,
  className = '',
  intensity = 7,
  glowColor = 'white',
  borderBeam = false,
  as: Component = 'div',
  id,
  style,
}: Spatial3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    reducedMotionRef.current =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || reducedMotionRef.current) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rx = -((y - centerY) / centerY) * intensity;
    const ry = ((x - centerX) / centerX) * intensity;

    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--tz', '8px');
    el.style.setProperty('--mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--my', `${py.toFixed(1)}%`);
    el.style.setProperty('--glare-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;

    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tz', '0px');
    el.style.setProperty('--glare-opacity', '0');
  };

  const glareGradient =
    glowColor === 'emerald'
      ? 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(52, 211, 153, 0.14), transparent 60%)'
      : 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.08), transparent 60%)';

  return (
    <Component
      ref={cardRef}
      id={id}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform:
          'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(var(--tz, 0px))',
        transition:
          'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.3s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
      className={`relative overflow-hidden transform-gpu active:scale-[0.985] ${
        borderBeam ? 'border-beam-card' : ''
      } ${className}`}
    >
      {/* Dynamic Cursor Specular Glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          background: glareGradient,
          opacity: 'var(--glare-opacity, 0)',
        }}
      />
      {children}
    </Component>
  );
}
