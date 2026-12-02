import React from 'react';

interface StrategyStage {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    phase: 'Discovery & Architecture',
    title: 'Map the Edge',
    description:
      'We strip away guesswork—mapping your audience, sharpest market angle, and highest-leverage conversion path before a single pixel is drawn.',
    deliverables: ['Site Architecture', 'Conversion Flow', 'Content Hierarchy'],
  },
  {
    step: '02',
    phase: 'Visual Direction',
    title: 'Sculpt the Interface',
    description:
      'Bespoke typography, disciplined monochrome contrast, and tactile micro-interactions crafted from scratch so your brand feels unmistakable in three seconds.',
    deliverables: ['Custom Design System', 'Responsive Layouts', 'Motion Spec'],
  },
  {
    step: '03',
    phase: 'Full-Stack Engineering',
    title: 'Engineer for Speed',
    description:
      'Hand-written semantic code tuned for instant mobile loads, fluid 60fps transitions, accessible keyboard navigation, and stability across every viewport.',
    deliverables: ['Hand-Coded Frontend', 'Edge Optimization', 'WCAG 2.2 AA'],
  },
  {
    step: '04',
    phase: 'Deployment & Transfer',
    title: 'Launch & Handover',
    description:
      'Custom domain routing, SSL hardening, metadata, and search indexing go live—followed by complete source code and credential ownership transferred directly to you.',
    deliverables: ['Edge Deployment', 'SEO & Metadata', 'Full Repo Ownership'],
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
          {STRATEGY_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="snap-start flex-shrink-0 w-[84vw] max-w-[330px] sm:w-[340px] sm:max-w-none lg:w-[calc((100%-3rem)/4)] flex flex-col justify-between gap-6 rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30 hover:border-[#FFFFFF]/60 p-5 sm:p-6 transition-colors"
            >
              <div className="space-y-4">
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
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {stage.deliverables.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#080808] border border-[#777777]/25 text-[11px] font-mono text-[#FFFFFF]/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
