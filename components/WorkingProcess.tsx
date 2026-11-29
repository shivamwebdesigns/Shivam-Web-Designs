import React from 'react';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export const WorkingProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discovery & brief',
      timeline: 'Days 1–2',
      summary:
        'Align on business goals, target audience benchmarks, content hierarchy, and sprint architecture.',
    },
    {
      step: '02',
      title: 'Interface design',
      timeline: 'Days 3–5',
      summary:
        'Craft bespoke dark-luxury layouts, readable typography scales, and responsive interactive previews.',
    },
    {
      step: '03',
      title: 'Clean engineering',
      timeline: 'Week 2',
      summary:
        'Build semantic code tuned for sub-second Core Web Vitals, mobile touch speed, and 3D interactions.',
    },
    {
      step: '04',
      title: 'Launch & ownership',
      timeline: 'Launch',
      summary:
        'Deploy on edge infrastructure with custom domain, SSL, SEO indexing, and full source ownership.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#141415]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono text-[#34d399] block mb-3">
            Methodology
          </span>
          <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#ededed] mb-4">
            Our working process
          </h2>
          <p className="text-[#a1a1a6] text-sm sm:text-base leading-relaxed">
            A clear four-stage delivery sprint designed for predictability, speed, and zero surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <Spatial3DCard
              key={item.step}
              intensity={5}
              glowColor="white"
              className="border border-white/[0.08] hover:border-white/[0.16] bg-[#19191b] rounded-2xl p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] group"
            >
              <div className="relative z-20">
                <div className="flex items-baseline justify-between mb-6 tabular-nums">
                  <span className="text-2xl font-medium font-mono text-[#ededed] group-hover:text-[#34d399] transition-colors duration-150">
                    {item.step}
                  </span>
                  <span className="text-xs font-mono text-[#85858b]">
                    {item.timeline}
                  </span>
                </div>

                <h3 className="text-lg font-medium text-[#ededed] mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#a1a1a6] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </Spatial3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};
