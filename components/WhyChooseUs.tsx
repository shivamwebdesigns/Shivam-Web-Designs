import React from 'react';
import { Shield, Zap, Sparkles, UserCheck } from 'lucide-react';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Sparkles,
      number: '01',
      title: 'Bespoke Craftsmanship',
      description:
        'Built custom from scratch with disciplined Swiss typography, balanced negative space, and purposeful 3D interactions.',
    },
    {
      icon: UserCheck,
      number: '02',
      title: 'Direct Founder Access',
      description:
        'Work directly with Shivam Purohit from concept architecture through final code release without agency bureaucracy.',
    },
    {
      icon: Zap,
      number: '03',
      title: 'Sub-Second Speed',
      description:
        'Lean Next.js applications stripped of heavy plugins for instant page loads and 99+ Core Web Vitals rankings.',
    },
    {
      icon: Shield,
      number: '04',
      title: 'Commercial Clarity',
      description:
        'Every layout, flow, and interaction is engineered to earn client credibility and drive measurable business inquiries.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-28 border-b border-neutral-900 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-3">
            The Studio Standard
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-4">
            Why Work With SWD
          </h2>
          <ScrollTextReveal
            text="Disciplined craftsmanship, direct founder ownership, and technical clarity—free of page-builder clutter."
            className="text-base text-neutral-400 font-light leading-relaxed"
          />
        </div>

        {/* Breathable 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Spatial3DCard
                key={pillar.number}
                intensity={6}
                glowColor="emerald"
                className="bg-neutral-950/70 border border-neutral-900 hover:border-neutral-700/80 rounded-2xl p-7 flex flex-col justify-between group"
              >
                <div className="relative z-20">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-mono text-neutral-500">
                      {pillar.number}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 group-hover:border-emerald-500/40 flex items-center justify-center text-neutral-300 group-hover:text-emerald-400 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-medium text-white mb-3 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Spatial3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
