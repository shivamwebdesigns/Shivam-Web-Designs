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
      className="relative py-24 sm:py-32 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="max-w-2xl mb-14 space-y-3">
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white leading-tight">
            Four deliberate steps from concept to launch
          </h2>
          <p className="text-base text-[#D0D0D0] leading-relaxed">
            A clear, structured engineering workflow designed for speed, precision, and zero wasted motion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive 4-Step Selector */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/[0.08] border border-white/[0.1] rounded-2xl bg-[#0B0B0D]/80 backdrop-blur-xl overflow-hidden">
            {STRATEGY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left py-4 sm:py-5 px-5 sm:px-6 transition-colors flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 ${
                    isActive ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono ${isActive ? 'text-[#D4AF37]' : 'text-[#777777]'}`}>
                        {stage.step}
                      </span>
                      <span className={`text-lg sm:text-xl font-medium tracking-tight ${isActive ? 'text-white' : 'text-[#D0D0D0]'}`}>
                        {stage.title}
                      </span>
                    </div>
                    <p className="text-xs text-[#777777] pl-7">{stage.subtitle}</p>
                  </div>
                  <span
                    className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 transition-colors ${
                      isActive ? 'bg-[#D4AF37]' : 'bg-white/15'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B0B0D]/85 backdrop-blur-xl border border-white/[0.1] hover:border-[#D4AF37]/30 p-6 sm:p-10 flex flex-col justify-center space-y-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-colors">
            <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              {active.title}
            </h3>

            <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
              {active.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
