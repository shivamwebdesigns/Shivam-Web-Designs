'use client';

import React, { useState } from 'react';

interface StrategyStage {
  step: string;
  title: string;
  hook: string;
  outcome: string;
  description: string;
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    title: 'Map the Edge',
    hook: 'Find what makes visitors stay',
    outcome: 'Positioning & Flow',
    description:
      'We strip away guesswork—studying your audience, sharpest positioning, and fastest conversion path before a single pixel is drawn.',
  },
  {
    step: '02',
    title: 'Sculpt the Interface',
    hook: 'Clarity that commands trust',
    outcome: 'Bespoke UI System',
    description:
      'Bespoke typography, disciplined contrast, and tactile micro-interactions crafted from scratch so your brand feels unmistakable in the first three seconds.',
  },
  {
    step: '03',
    title: 'Engineer for Speed',
    hook: 'Zero bloat, sub-second response',
    outcome: 'Sub-Second Code',
    description:
      'Hand-written semantic code tuned for instant mobile loads, fluid 60fps motion, and effortless navigation across every screen size.',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    hook: 'Live, indexed, and 100% yours',
    outcome: 'Full Ownership',
    description:
      'Custom domain, SSL, and search indexing go live—followed by complete source code and credential ownership transferred directly to you.',
  },
];

export const WorkingProcess: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const activeStage = STRATEGY_STAGES[activeIndex ?? 0];

  return (
    <section
      id="strategy"
      className="relative py-12 sm:py-16 lg:py-24 border-t border-[#777777]/25 scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="mb-8 sm:mb-12 space-y-2.5 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] block">
            Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
            How your flagship comes to life
          </h2>
          <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
            Tap any phase to explore how your build moves from concept to launch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
          {/* Interactive Phase Cards */}
          <div className="lg:col-span-7 space-y-3">
            {STRATEGY_STAGES.map((stage, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={stage.step}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#FFFFFF]/[0.04] border-[#FFFFFF]/60'
                      : 'bg-[#080808] border-[#777777]/30 hover:border-[#777777]/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 rounded-2xl"
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                      <span
                        className={`text-xs font-mono pt-1 flex-shrink-0 transition-colors ${
                          isOpen ? 'text-[#FFFFFF]' : 'text-[#777777]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <h3
                          className={`text-base sm:text-lg font-medium tracking-tight transition-colors ${
                            isOpen ? 'text-[#FFFFFF]' : 'text-[#FFFFFF]/85'
                          }`}
                        >
                          {stage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#777777] leading-snug">
                          {stage.hook}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-base w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen
                          ? 'border-[#FFFFFF]/40 text-[#FFFFFF] bg-[#FFFFFF]/10'
                          : 'border-[#777777]/30 text-[#777777]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Expansion */}
                  {isOpen && (
                    <div className="lg:hidden px-4 pb-5 pt-1 sm:px-5">
                      <div className="pt-3.5 border-t border-[#777777]/25 space-y-3">
                        <p className="text-sm text-[#FFFFFF]/90 leading-relaxed">
                          {stage.description}
                        </p>
                        <span className="inline-block px-2.5 py-1 rounded-md border border-[#777777]/35 text-[11px] font-mono text-[#777777]">
                          {stage.outcome}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Spotlight Detail Panel */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="rounded-2xl bg-[#080808] border border-[#777777]/35 p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#777777]/25">
                <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
                  Phase {activeStage.step} / 04
                </span>
                <span className="px-2.5 py-1 rounded-md border border-[#777777]/35 text-[11px] font-mono text-[#FFFFFF]">
                  {activeStage.outcome}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-medium text-[#FFFFFF] tracking-tight">
                  {activeStage.title}
                </h3>
                <p className="text-sm font-mono text-[#777777]">
                  {activeStage.hook}
                </p>
                <p className="text-base text-[#FFFFFF]/90 leading-relaxed pt-2">
                  {activeStage.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
