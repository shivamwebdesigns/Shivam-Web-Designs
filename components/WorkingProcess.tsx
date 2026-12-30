import React from 'react';

interface StrategyStage {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    phase: 'Discovery & Architecture',
    title: 'Map the Edge',
    description:
      'We strip away guesswork—mapping your audience, sharpest market angle, and highest-leverage conversion path before a single pixel is drawn.',
  },
  {
    step: '02',
    phase: 'Visual Direction',
    title: 'Sculpt the Interface',
    description:
      'Bespoke typography, disciplined monochrome contrast, and tactile micro-interactions crafted from scratch so your brand feels unmistakable in three seconds.',
  },
  {
    step: '03',
    phase: 'Full-Stack Engineering',
    title: 'Engineer for Speed',
    description:
      'Hand-written semantic code tuned for instant mobile loads, fluid 60fps transitions, accessible keyboard navigation, and stability across every viewport.',
  },
  {
    step: '04',
    phase: 'Deployment & Transfer',
    title: 'Launch & Handover',
    description:
      'Custom domain routing, SSL hardening, metadata, and search indexing go live—followed by complete source code and credential ownership transferred directly to you.',
  },
];

export const WorkingProcess: React.FC = () => {
  return (
    <section
      id="strategy"
      className="relative py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25 scroll-mt-20 overflow-x-clip"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 space-y-6 sm:space-y-8">
        {/* Section Title */}
        <div className="max-w-2xl space-y-2">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
            Working Steps
          </h2>
          <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
            How every flagship goes from initial positioning to a fast, client-owned launch.
          </p>
        </div>

        {/* Edge-to-Edge Card Window Track */}
        <div className="-mx-5 px-5 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14 flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 sm:scroll-px-10 lg:scroll-px-14 overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STRATEGY_STAGES.map((stage, idx) => (
            <article
              key={stage.step}
              data-reveal-item
              style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
              className="snap-start flex-shrink-0 w-[84vw] max-w-[330px] sm:w-[340px] sm:max-w-none lg:w-[calc((100%-3rem)/4)] flex flex-col gap-4 rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30 hover:border-[#FFFFFF]/60 p-5 sm:p-6 transition-colors active:scale-[0.99]"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#777777]/20">
                <span className="text-xs font-mono tracking-[0.12em] text-[#FFFFFF]">
                  {stage.step}
                </span>
                <span className="text-xs font-mono text-[#777777] truncate">
                  {stage.phase}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-medium tracking-tight text-[#FFFFFF]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#777777] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
