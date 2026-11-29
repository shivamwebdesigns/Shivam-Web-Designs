'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';

type LenisInstance = {
  scrollTo: (target: number | string | HTMLElement, options?: { immediate?: boolean }) => void;
  destroy: () => void;
  raf: (time: number) => void;
};

/**
 * ScrollAnimationProvider
 * 1. Desktop Inertia Scrolling: Lenis dynamically loaded on desktop only (0KB for mobile).
 *    Mobile devices (touch screens) use 100% native 120Hz ProMotion touch scrolling.
 * 2. Route Navigation Scroll Reset: Instantly resets scroll position to top (0)
 *    when navigating to pages like /contact so user never lands clamped at footer.
 * 3. Hairline Scroll Progress Bar: 2px top indicator with smooth scaleX.
 * 4. Section Reveal Observer:
 *    - Threshold [0, 0.05] with 40px rootMargin so sections reveal immediately upon entering view.
 *    - Hero section is strictly excluded from opacity animation for instant sub-second LCP.
 *    - Immediate check on load to prevent any initial blank state.
 */
export function ScrollAnimationProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<LenisInstance | null>(null);

  // Reset scroll to top on client-side route navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

    // 1. Desktop-only Lenis Inertia — dynamically imported (0KB bundle on mobile)
    let rafId: number;

    if (!prefersReducedMotion && !isTouch) {
      import('lenis').then(({ default: Lenis }) => {
        const lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          smoothWheel: true,
        });

        lenisRef.current = lenis as unknown as LenisInstance;
        (window as unknown as { lenis?: unknown | null }).lenis = lenis;

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      });
    }

    // Section Reveal IntersectionObserver (Hero is excluded for instant LCP)
    let observer: IntersectionObserver | null = null;

    if (!prefersReducedMotion) {
      const sections = document.querySelectorAll('section:not(#hero):not([data-no-reveal])');

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-revealed', 'true');
            } else if (entry.boundingClientRect.top > window.innerHeight) {
              entry.target.setAttribute('data-revealed', 'false');
            }
          });
        },
        {
          threshold: [0, 0.05],
          rootMargin: '0px 0px 40px 0px',
        }
      );

      sections.forEach((section) => {
        section.setAttribute('data-reveal-section', 'true');

        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.05 && rect.bottom > 0) {
          section.setAttribute('data-revealed', 'true');
        } else {
          section.setAttribute('data-revealed', 'false');
        }

        observer?.observe(section);
      });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      (window as unknown as { lenis?: unknown | null }).lenis = null;
      observer?.disconnect();
    };
  }, []);

  return null;
}
