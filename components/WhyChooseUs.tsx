import React from 'react';
import {
  ShieldSealSymbol,
  SpeedWaveSymbol,
  BespokeDiamondSymbol,
  FounderNodeSymbol,
} from '@/components/ui/StudioSymbols';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: BespokeDiamondSymbol,
      number: '01',
      title: 'Bespoke design craft',
      description:
        'Custom designed from scratch with clean type scales, calibrated spacing, and purposeful 3D motion.',
    },
    {
      icon: FounderNodeSymbol,
      number: '02',
      title: 'Direct founder access',
      description:
        'Collaborate directly with Shivam Purohit from concept architecture to production launch without middlemen.',
    },
    {
      icon: SpeedWaveSymbol,
      number: '03',
      title: 'Sub-second load speed',
      description:
        'Lean semantic builds stripped of bloated plugins for fast mobile browsing and stronger SEO rankings.',
    },
    {
      icon: ShieldSealSymbol,
      number: '04',
      title: 'Built to earn trust',
      description:
        'Clear client journeys, verified proof signals, and direct WhatsApp funnels engineered for inquiries.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#0f0f10]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono text-[#34d399] block mb-3">
            Studio Standard
          </span>
          <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#ededed] mb-4">
            Why brands choose SWD
          </h2>
          <ScrollTextReveal
            text="Disciplined craftsmanship, direct founder accountability, and clarity built to convert."
            className="text-base text-[#a1a1a6] leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Spatial3DCard
                key={pillar.number}
                intensity={5}
                glowColor="white"
                className="bg-[#19191b] border border-white/[0.08] hover:border-white/[0.16] rounded-2xl p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] group"
              >
                <div className="relative z-20">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#85858b] tabular-nums">
                      {pillar.number}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#232325] border border-white/[0.08] flex items-center justify-center text-[#a1a1a6] group-hover:text-[#34d399] transition-colors duration-150">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-medium text-[#ededed] mb-2 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#a1a1a6] leading-relaxed">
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
