'use client';

import React, { useState } from 'react';
import { SectionChessPiece } from '@/components/chess/SectionChessPiece';

interface StrategyStage {
  step: string;
  piece: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    piece: 'Discover',
    title: 'Discover',
    subtitle: 'Positioning & board analysis',
    description:
      'Before writing a single line of code, we map your business objectives, audience expectations, competitive landscape, and conversion goals so every design decision has a clear purpose.',
    deliverables: ['Scope & architecture plan', 'Content hierarchy', 'Technical & SEO baseline'],
  },
  {
    step: '02',
    piece: 'Design',
    title: 'Design',
    subtitle: 'Visual restraint & interaction',
    description:
      'We compose clean, monochrome-disciplined interfaces with deliberate typography, balanced spacing, and purposeful motion that communicate credibility within seconds.',
    deliverables: ['Responsive layout system', 'Interactive prototypes', 'Accessible contrast & type'],
  },
  {
    step: '03',
    piece: 'Develop',
    title: 'Develop',
    subtitle: 'Precision execution & launch',
    description:
      'Every component is hand-built in lean, semantic code tuned for sub-second speed, touch ergonomics, clean SEO metadata, and complete source ownership.',
    deliverables: ['Sub-second frontend build', 'Domain, SSL & indexing', 'Full source ownership'],
  },
];

export const WorkingProcess: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STRATEGY_STAGES[activeIndex];

  return (
    <section
      id="strategy"
      className="relative py-20 sm:py-28 border-t border-white/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white leading-tight">
              Three deliberate moves from concept to launch
            </h2>
            <p className="text-base text-[#D0D0D0] leading-relaxed">
              Like a well-played opening, each stage sets up the next with precision and zero wasted motion.
            </p>
          </div>
          <SectionChessPiece piece="knight" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Stage Selector */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/10 border-y border-white/10">
            {STRATEGY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`w-full text-left py-5 px-4 sm:px-5 transition-colors flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isActive ? 'bg-[#111111]' : 'hover:bg-[#111111]/50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#777777]">{stage.step}</span>
                      <span className={`text-xl font-medium tracking-tight ${isActive ? 'text-white' : 'text-[#D0D0D0]'}`}>
                        {stage.title}
                      </span>
                    </div>
                    <p className="text-xs text-[#777777] pl-7">{stage.subtitle}</p>
                  </div>
                  <span
                    className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 transition-colors ${
                      isActive ? 'bg-white' : 'bg-[#1C1C1C]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <div className="lg:col-span-7 rounded-2xl bg-black/45 backdrop-blur-md border border-white/15 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#777777]">
                  Stage {active.step}: {active.subtitle}
                </span>
                <span className="text-xs font-mono text-[#D0D0D0]">Knight Move</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                {active.title}
              </h3>

              <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                {active.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777] mb-3">
                Key Outcomes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {active.deliverables.map((item) => (
                  <div
                    key={item}
                    className="px-3 py-2.5 rounded-lg bg-[#080808] border border-white/10 text-xs text-[#D0D0D0]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
