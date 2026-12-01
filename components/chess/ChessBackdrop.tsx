'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useRef } from 'react';

const ChessScene3D = dynamic(
  () => import('@/components/chess/ChessScene3D').then((m) => m.ChessScene3D),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center opacity-30"
      >
        <div className="w-56 h-56 rounded-full border border-white/10" />
      </div>
    ),
  }
);

/**
 * Fixed 3D Chess Backdrop with Scroll-Driven Progress
 * - Lazy-loads Three.js off the critical SSR path
 * - Never traps or hijacks scrolling
 * - Content remains 100% readable above with subtle dark vignette
 */
export function ChessBackdrop() {
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        scrollProgressRef.current = 0;
        return;
      }
      scrollProgressRef.current = Math.min(
        Math.max(window.scrollY / docHeight, 0),
        1
      );
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-55 sm:opacity-65"
    >
      <ChessScene3D scrollProgressRef={scrollProgressRef} />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.72) 65%, rgba(0,0,0,0.94) 100%)',
        }}
      />
    </div>
  );
}
