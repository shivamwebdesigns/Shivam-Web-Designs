'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeftSymbol, ChevronRightSymbol } from '@/components/ui/StudioSymbols';

interface StrategyStage {
  step: string;
  title: string;
  hook: string;
  description: string;
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    title: 'Map the Edge',
    hook: 'Find what makes visitors stay',
    description:
      'We strip away guesswork—studying your audience, sharpest positioning, and fastest conversion path before a single pixel is drawn.',
  },
  {
    step: '02',
    title: 'Sculpt the Interface',
    hook: 'Clarity that commands trust',
    description:
      'Bespoke typography, disciplined contrast, and tactile micro-interactions crafted from scratch so your brand feels unmistakable in the first three seconds.',
  },
  {
    step: '03',
    title: 'Engineer for Speed',
    hook: 'Zero bloat, sub-second response',
    description:
      'Hand-written semantic code tuned for instant mobile loads, fluid 60fps motion, and effortless navigation across every screen size.',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    hook: 'Live, indexed, and 100% yours',
    description:
      'Custom domain, SSL, and search indexing go live—followed by complete source code and credential ownership transferred directly to you.',
  },
];

export const WorkingProcess: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeStage = STRATEGY_STAGES[activeIndex];

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="strategy"
      className="relative py-12 sm:py-16 lg:py-24 border-t border-[#777777]/25 scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 space-y-6 sm:space-y-8">
        {/* Header + Desktop Scroll Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] block">
              Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
              How your flagship comes to life
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Swipe or tap any phase card to explore how your build moves forward.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll process cards left"
              className="w-10 h-10 rounded-xl bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF] text-[#FFFFFF] inline-flex items-center justify-center transition-colors"
            >
              <ChevronLeftSymbol className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll process cards right"
              className="w-10 h-10 rounded-xl bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF] text-[#FFFFFF] inline-flex items-center justify-center transition-colors"
            >
              <ChevronRightSymbol className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Phase Cards */}
        <div
          ref={trackRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STRATEGY_STAGES.map((stage, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`snap-start flex-shrink-0 w-[80%] sm:w-[300px] lg:w-[320px] p-5 sm:p-6 rounded-2xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 ${
                  isActive
                    ? 'bg-[#FFFFFF]/[0.05] border-[#FFFFFF]'
                    : 'bg-[#080808] border-[#777777]/30 hover:border-[#777777]/75'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`text-xs font-mono ${
                      isActive ? 'text-[#FFFFFF]' : 'text-[#777777]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      isActive ? 'bg-[#FFFFFF]' : 'bg-[#777777]/30'
                    }`}
                  />
                </div>
                <h3 className="text-lg font-medium text-[#FFFFFF] tracking-tight">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#777777] leading-snug mt-1.5">
                  {stage.hook}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Card */}
        <div className="rounded-2xl bg-[#080808] border border-[#777777]/35 p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#777777]/25">
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
              Phase {activeStage.step} / 04
            </span>
            <h3 className="text-lg sm:text-xl font-medium text-[#FFFFFF] tracking-tight">
              {activeStage.title}
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed max-w-3xl">
            {activeStage.description}
          </p>
        </div>
      </div>
    </section>
  );
};
