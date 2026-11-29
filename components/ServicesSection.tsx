import React from 'react';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { ArrowUpRight } from 'lucide-react';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export function ServicesSection() {
  return (
    <section
      className="py-16 sm:py-24 lg:py-28 bg-black border-t border-neutral-900"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase tracking-widest font-mono text-emerald-400 block">
              01 // Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white leading-tight">
              Digital Engineering Services
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
              Six focused disciplines crafted cleanly from first wireframe to sub-second production edge launch.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-colors group"
          >
            <span>Explore Full Specs</span>
            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 text-emerald-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Uncrowded 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesData.map((service, index) => (
            <Spatial3DCard
              key={service.id}
              as="article"
              intensity={6}
              glowColor="emerald"
              className="bg-neutral-950/75 border border-neutral-900 hover:border-neutral-700/90 rounded-2xl p-7 sm:p-8 flex flex-col justify-between group"
            >
              <div className="space-y-4 relative z-20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-500 tracking-widest">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400/90">
                    {service.timeline}
                  </span>
                </div>

                <h3 className="text-xl font-medium text-white tracking-tight group-hover:text-white transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-neutral-400 font-light leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-900 flex items-center justify-between relative z-20">
                <span className="text-[11px] font-mono text-neutral-500">
                  {service.techStack[0]}
                </span>

                <Link
                  href={`/start-project?service=${service.slug}`}
                  aria-label={`Inquire about ${service.title}`}
                  className="text-xs font-mono text-white hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </Link>
              </div>
            </Spatial3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
