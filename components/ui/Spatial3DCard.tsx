'use client';

import React, { useRef, useEffect } from 'react';

interface Spatial3DCardProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glowColor?: 'emerald' | 'white';
  borderBeam?: boolean;
  as?: 'div' | 'article';
  id?: string;
  style?: React.CSSProperties;
  'data-reveal-item'?: boolean | string;
}

/**
 * Spatial3DCard - Unslopped GPU 3D Euler Tilt & Subtle Metallic Rim Sheen Card.
 * Applies pointer tilt directly to the DOM and promotes only the active card.
 */
export function Spatial3DCard({
  children,
  className = '',
  intensity = 5,
  glowColor = 'white',
  as: Component = 'div',
  id,
  style,
  ...rest
}: Spatial3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(false);
  const isTouchRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    isTouchRef.current = window.matchMedia('(pointer: coarse)').matches;
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || isTouchRef.current) return;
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

    el.style.willChange = 'transform';
    el.style.transformStyle = 'preserve-3d';
    el.style.transform = `perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(var(--tz, 0px))`;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--tz', '4px');
    el.style.setProperty('--mx', `${px.toFixed(1)}%`);
    el.style.setProperty('--my', `${py.toFixed(1)}%`);
    el.style.setProperty('--glare-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;

    el.style.removeProperty('transform');
    el.style.removeProperty('transform-style');
    el.style.removeProperty('will-change');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tz', '0px');
    el.style.setProperty('--glare-opacity', '0');
  };

  const glareGradient =
    glowColor === 'emerald'
      ? 'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(52, 211, 153, 0.07), transparent 60%)'
      : 'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.05), transparent 60%)';

  return (
    <Component
      ref={cardRef}
      id={id}
      {...rest}
      onPointerDown={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onPointerLeave={handlePointerLeave}
      style={{
        transition:
          'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.16s cubic-bezier(0.22, 1, 0.36, 1)',
        ...style,
      }}
      className={`relative overflow-hidden active:scale-[0.985] ${className}`}
    >
      {/* Subtle Light Rim Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
        style={{
          background: glareGradient,
          opacity: 'var(--glare-opacity, 0)',
        }}
      />
      {children}
    </Component>
  );
}
