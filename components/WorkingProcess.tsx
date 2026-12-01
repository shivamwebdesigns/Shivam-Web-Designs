'use client';

import React, { useState } from 'react';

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
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="strategy"
      className="relative py-16 sm:py-22 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <div className="mb-10 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-white leading-tight">
            How your flagship comes to life
          </h2>
          <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            Tap any phase to see what happens behind the scenes.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {STRATEGY_STAGES.map((stage, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={stage.step}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-5 px-2 flex items-center justify-between gap-4 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`text-xs font-mono transition-colors ${
                          isOpen ? 'text-[#D4AF37]' : 'text-[#777777]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span
                        className={`text-lg font-medium tracking-tight transition-colors ${
                          isOpen ? 'text-white' : 'text-[#D0D0D0]'
                        }`}
                      >
                        {stage.title}
                      </span>
                    </div>
                    <span className="text-xs text-[#777777] sm:pl-1 truncate">
                      {stage.hook}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-base flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'text-[#D4AF37] rotate-180' : 'text-[#777777]'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-2 pb-5 pt-1 sm:pl-10">
                    <div className="p-4 sm:p-5 rounded-xl border border-[#D4AF37]/25 bg-white/[0.03]">
                      <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
