'use client';

import React, { useState } from 'react';

interface StrategyStage {
  step: string;
  title: string;
  description: string;
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Before writing a single line of code, we map your business objectives, audience expectations, content hierarchy, and conversion goals so every decision has a clear purpose.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We compose clean, disciplined interfaces with deliberate typography, balanced spacing, and purposeful motion that communicate credibility within seconds.',
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Every component is hand-built in lean, semantic code tuned for sub-second load speeds, mobile touch ergonomics, and smooth 60fps responsiveness.',
  },
  {
    step: '04',
    title: 'Launch & Ownership',
    description:
      'We deploy with your custom domain, SSL, XML sitemap, and search console indexing, then transfer 100% of the source code and credentials directly to you.',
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
        <div className="mb-8 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-white leading-tight">
            Four deliberate steps from concept to launch
          </h2>
          <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            Tap any step below to view how your build moves forward.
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
                  className="w-full py-4 px-2 flex items-center justify-between gap-4 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60"
                >
                  <div className="flex items-baseline gap-4">
                    <span className={`text-xs font-mono ${isOpen ? 'text-[#D4AF37]' : 'text-[#777777]'}`}>
                      {stage.step}
                    </span>
                    <span className={`text-lg font-medium tracking-tight ${isOpen ? 'text-white' : 'text-[#D0D0D0]'}`}>
                      {stage.title}
                    </span>
                  </div>
                  <span className="font-mono text-base text-[#D4AF37] flex-shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-2 pb-5 pt-1 pl-10">
                    <div className="p-4 sm:p-5 rounded-xl border border-white/10 bg-white/[0.03]">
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
