'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

type LenisInstance = {
  scrollTo: (target: number | string | HTMLElement, options?: { immediate?: boolean }) => void;
  destroy: () => void;
  raf: (time: number) => void;
};

/**
 * ScrollAnimationProvider
 * 1. Desktop Inertia Scrolling: Lenis dynamically loaded on desktop only (0KB for mobile).
 *    Mobile devices (touch screens) use native 120Hz touch scrolling.
 * 2. Route Navigation Scroll Reset: Instantly resets scroll position to top (0)
 *    when navigating between routes.
 * 3. Universal Section & Item Reveal Observer:
 *    - Observes sections and `[data-reveal-item]` elements across initial load,
 *      client-side route transitions, and Suspense-resolved mounts.
 *    - Defers DOM attribute writes to requestAnimationFrame to prevent hydration mismatches.
 *    - Hero section is strictly excluded from opacity animation for instant LCP.
 */
export function ScrollAnimationProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<LenisInstance | null>(null);

  useEffect(() => {
    let rafId = 0;
    const indicator = document.querySelector<HTMLElement>('.reading-progress');

    const updateProgress = () => {
      rafId = 0;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;
      if (indicator) {
        indicator.style.transform = `scaleX(${progress})`;
        indicator.style.opacity = progress > 0 ? '1' : '0';
      }
    };

    const scheduleProgressUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
    window.addEventListener('resize', scheduleProgressUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleProgressUpdate);
      window.removeEventListener('resize', scheduleProgressUpdate);
    };
  }, []);

  // Reset scroll to top on client-side route navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  // 1. Desktop-only Lenis Inertia (mounted once)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

    let rafId = 0;
    let cancelled = false;

    if (!prefersReducedMotion && !isTouch) {
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          duration: 0.92,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          wheelMultiplier: 1.0,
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

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      (window as unknown as { lenis?: unknown | null }).lenis = null;
    };
  }, []);

  // 2. Universal Section & Card Reveal Observer (runs on load, route change, and Suspense mount)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const observedElements = new WeakSet<Element>();
    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let scanRaf = 0;

    const registerElements = () => {
      if (!observer) return;
      const targets = document.querySelectorAll(
        'section:not(#hero):not([data-no-reveal]), [data-reveal-item]'
      );

      targets.forEach((el) => {
        if (observedElements.has(el)) return;
        observedElements.add(el);

        const isSection = el.tagName === 'SECTION';
        if (isSection) {
          el.setAttribute('data-reveal-section', 'true');
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
          el.setAttribute('data-revealed', 'true');
        } else {
          el.setAttribute('data-revealed', 'false');
        }

        observer?.observe(el);
      });
    };

    const scheduleScan = () => {
      if (scanRaf) cancelAnimationFrame(scanRaf);
      scanRaf = requestAnimationFrame(registerElements);
    };

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: [0, 0.02],
        rootMargin: '80px 0px -8px 0px',
      }
    );

    // Defer initial DOM scan until after hydration completes
    scanRaf = requestAnimationFrame(registerElements);

    const rootTarget = document.getElementById('main-content') || document.body;
    mutationObserver = new MutationObserver((mutations) => {
      const hasRelevantNodes = mutations.some((m) => m.addedNodes.length > 0);
      if (hasRelevantNodes) scheduleScan();
    });
    mutationObserver.observe(rootTarget, { childList: true, subtree: true });

    return () => {
      if (scanRaf) cancelAnimationFrame(scanRaf);
      mutationObserver?.disconnect();
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div
      className="reading-progress"
      aria-hidden="true"
    />
  );
}
