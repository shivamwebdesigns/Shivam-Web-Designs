'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ChatBubbleSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

const MANIFESTO_TEXT =
  'No templates. No page builders. No bloat. Just hand-built, lightning-fast websites that turn visitors into clients worth keeping.';

export const InquiryCTA: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const [displayProgress, setDisplayProgress] = useState(0);

  const words = MANIFESTO_TEXT.split(/\s+/).filter(Boolean);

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
      const start = windowHeight * 0.95;
      const end = windowHeight * 0.48;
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
      id="final-move"
      className="relative py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25 scroll-mt-24"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="rounded-3xl border border-[#777777]/30 bg-[#FFFFFF]/[0.02] px-5 py-10 sm:px-12 sm:py-16 lg:py-20 text-center space-y-6 sm:space-y-8">
          <h2 className="scroll-scrub-text text-2xl sm:text-3xl lg:text-[2.75rem] max-w-4xl mx-auto font-medium tracking-[-0.025em] leading-[1.24] text-balance">
            {words.map((word, i) => {
              const wordStart = i / words.length;
              const wordEnd = (i + 1) / words.length;
              const wordProgress = Math.min(
                Math.max((displayProgress - wordStart) / (wordEnd - wordStart), 0),
                1
              );

              const opacity = 0.22 + 0.78 * wordProgress;
              const translateY = 6 * (1 - wordProgress);

              return (
                <React.Fragment key={`${word}-${i}`}>
                  <span
                    className={`scroll-scrub-word inline-block transform-gpu ${
                      wordProgress > 0.55 ? 'text-[#FFFFFF]' : 'text-[#777777]'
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
          </h2>

          <p className="text-sm sm:text-base text-[#777777] max-w-xl mx-auto leading-relaxed">
            Share your goals and timeline—every build is scoped clearly, engineered from scratch, and handed over with full source ownership.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
            <Link
              href="/start-project"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#FFFFFF] text-[#080808] hover:bg-[#FFFFFF]/90 transition-colors text-sm font-medium active:scale-[0.98]"
            >
              <span>Start a Project</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>

            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#080808] border border-[#777777]/40 text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors text-sm font-medium active:scale-[0.98]"
            >
              <ChatBubbleSymbol className="w-4 h-4 text-[#777777]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
