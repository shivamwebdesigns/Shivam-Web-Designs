'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SectionChessPiece } from '@/components/chess/SectionChessPiece';

export function StudioManifesto() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const [displayProgress, setDisplayProgress] = useState(0);

  const manifestoText =
    'No templates. No page builders. No bloat. Just hand-built, lightning-fast websites that turn visitors into clients worth keeping.';
  const words = manifestoText.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayProgress(1);
      return;
    }

    let rafId: number;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      const start = windowHeight * 0.92;
      const end = windowHeight * 0.22;
      const rawProgress = (start - rect.top) / (start - end);
      targetProgressRef.current = Math.min(Math.max(rawProgress, 0), 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    const updateLerp = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0005) {
        currentProgressRef.current = current + diff * 0.12;
        setDisplayProgress(currentProgressRef.current);
      } else if (current !== target) {
        currentProgressRef.current = target;
        setDisplayProgress(target);
      }

      rafId = requestAnimationFrame(updateLerp);
    };

    rafId = requestAnimationFrame(updateLerp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="py-20 sm:py-28 w-full border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6">
        <div className="flex justify-center">
          <SectionChessPiece piece="queen" />
        </div>

        <p className="scroll-scrub-text text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.24] text-balance">
          {words.map((word, i) => {
            const wordStart = i / words.length;
            const wordEnd = (i + 1) / words.length;
            const wordProgress = Math.min(
              Math.max((displayProgress - wordStart) / (wordEnd - wordStart), 0),
              1
            );

            const opacity = 0.18 + 0.82 * wordProgress;
            const translateY = 6 * (1 - wordProgress);

            return (
              <React.Fragment key={`${word}-${i}`}>
                <span
                  className={`scroll-scrub-word inline-block transform-gpu ${
                    wordProgress > 0.55 ? 'text-white' : 'text-[#777777]'
                  }`}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
                  }}
                >
                  {word}
                </span>
                {i < words.length - 1 ? ' ' : null}
              </React.Fragment>
            );
          })}
        </p>
      </div>
    </section>
  );
}
