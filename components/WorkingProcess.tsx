import React from 'react';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export const WorkingProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discovery & Brief',
      timeline: 'Days 1 – 2',
      summary:
        'Align on business objectives, visual benchmarks, content structure, and technical sprint architecture.',
    },
    {
      step: '02',
      title: 'Spatial UI Design',
      timeline: 'Days 3 – 5',
      summary:
        'Craft bespoke dark-luxury layouts, typography scales, and responsive interactive prototypes before engineering.',
    },
    {
      step: '03',
      title: 'Next.js Engineering',
      timeline: 'Week 2',
      summary:
        'Build clean, semantic TypeScript interfaces tuned for sub-second Core Web Vitals and seamless 3D motion.',
    },
    {
      step: '04',
      title: 'Launch & SEO Index',
      timeline: 'Launch',
      summary:
        'Deploy globally on edge infrastructure with custom domains, SSL, JSON-LD schema, and full source ownership.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-28 border-b border-neutral-900 bg-neutral-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-3">
            Methodology
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-4">
            Our Working Process
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            A clear four-stage engineering sprint engineered for speed, transparency, and zero guesswork.
          </p>
        </div>

        {/* Minimal 3D Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {steps.map((item) => (
            <Spatial3DCard
              key={item.step}
              intensity={6}
              glowColor="white"
              className="border border-neutral-900 hover:border-neutral-700/80 bg-black/80 rounded-2xl p-7 flex flex-col justify-between group"
            >
              <div className="relative z-20">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="text-3xl font-light font-mono text-white group-hover:text-emerald-400 transition-colors">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-mono text-neutral-400 bg-neutral-950 px-2.5 py-0.5 rounded-full border border-neutral-800">
                    {item.timeline}
                  </span>
                </div>

                <h3 className="text-lg font-medium text-white mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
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
