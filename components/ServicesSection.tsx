import React from 'react';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export function ServicesSection() {
  return (
    <section
      className="py-20 sm:py-28 bg-[#0f0f10] border-t border-white/[0.08]"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono text-[#34d399] block">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#ededed] leading-tight">
              End-to-end digital craftsmanship
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
              Six core disciplines built cleanly from initial concept through production edge deployment.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center min-h-[40px] text-sm font-medium text-[#ededed] hover:text-[#34d399] transition-colors duration-150 group"
          >
            <span>All service specifications</span>
            <ArrowUpRightSymbol className="ml-1.5 h-4 w-4 text-[#34d399] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Uncrowded Aligned 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <Spatial3DCard
              key={service.id}
              as="article"
              intensity={5}
              glowColor="white"
              className="bg-[#19191b] border border-white/[0.08] hover:border-white/[0.16] rounded-2xl p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] group"
            >
              <div className="space-y-3 relative z-20">
                <div className="flex items-center justify-between tabular-nums">
                  <span className="text-xs font-mono text-[#85858b]">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs font-mono text-[#34d399]">
                    {service.timeline}
                  </span>
                </div>

                <h3 className="text-lg font-medium text-[#ededed] tracking-tight">
                  {service.title}
                </h3>

                <p className="text-sm text-[#a1a1a6] leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between relative z-20">
                <span className="text-xs font-mono text-[#85858b]">
                  {service.techStack[0]}
                </span>

                <Link
                  href={`/start-project?service=${service.slug}`}
                  aria-label={`Inquire about ${service.title}`}
                  className="text-xs font-medium text-[#ededed] hover:text-[#34d399] transition-colors duration-150 inline-flex items-center gap-1 min-h-[36px] px-2 -mr-2 rounded-lg"
                >
                  <span>Inquire</span>
                  <ArrowUpRightSymbol className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Spatial3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
