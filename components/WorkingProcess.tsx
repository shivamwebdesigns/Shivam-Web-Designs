'use client';

import React, { useState } from 'react';

interface StrategyStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Positioning & scope architecture',
    description:
      'Before writing a single line of code, we map your business objectives, audience expectations, content hierarchy, and conversion goals so every decision has a clear purpose.',
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'Visual restraint & interaction',
    description:
      'We compose clean, disciplined interfaces with deliberate typography, balanced spacing, and purposeful motion that communicate credibility within seconds.',
  },
  {
    step: '03',
    title: 'Develop',
    subtitle: 'Precision frontend engineering',
    description:
      'Every component is hand-built in lean, semantic code tuned for sub-second load speeds, mobile touch ergonomics, and smooth 60fps responsiveness.',
  },
  {
    step: '04',
    title: 'Launch & Ownership',
    subtitle: 'Deployment & full handover',
    description:
      'We deploy with your custom domain, SSL, XML sitemap, and search console indexing, then transfer 100% of the source code and credentials directly to you.',
  },
];

export const WorkingProcess: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STRATEGY_STAGES[activeIndex];

  return (
    <section
      id="strategy"
      className="relative py-20 sm:py-28 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="max-w-2xl mb-12 space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-white leading-tight">
            Four steps from concept to launch
          </h2>
          <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            A structured workflow built for clarity, speed, and zero wasted motion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Minimal 4-Step List */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {STRATEGY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left py-4 px-2 transition-colors flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 ${
                    isActive ? 'text-white' : 'text-[#777777] hover:text-[#D0D0D0]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className={`text-xs font-mono ${isActive ? 'text-[#D4AF37]' : 'text-[#777777]'}`}>
                      {stage.step}
                    </span>
                    <span className="text-lg font-medium tracking-tight">{stage.title}</span>
                  </div>
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${
                      isActive ? 'bg-[#D4AF37]' : 'bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Minimal Stage Description */}
          <div className="lg:col-span-7 pt-1 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              {active.title}
            </h3>
            <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed max-w-xl">
              {active.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
