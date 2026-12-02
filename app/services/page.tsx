import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRightSymbol,
  CheckSealSymbol,
  ClockRingSymbol,
  LayersStackSymbol,
} from '@/components/ui/StudioSymbols';
import { servicesData } from '@/data/services';
import { InquiryCTA } from '@/components/InquiryCTA';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services',
  description:
    'Explore the design and engineering services offered by ShivamWebDesigns — Website Design, Frontend Development, UI/UX Architecture, Redesigns, and Maintenance.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Services Header */}
      <section className="pt-32 pb-20 border-b border-neutral-900 bg-neutral-950/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white mb-6 leading-tight">
              Bespoke digital disciplines tailored to ambitious brands.
            </h1>
            <p className="text-lg text-neutral-400 font-light leading-relaxed">
              We provide six focused services that cover the full lifecycle of a digital flagship—from strategic interface design and user psychology to sub-second Next.js engineering and ongoing evolution.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detailed Breakdown */}
      <section className="py-14 sm:py-20 lg:py-24 border-b border-neutral-900 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {servicesData.map((service, index) => (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-28 border border-neutral-900 bg-neutral-950/40 p-8 md:p-12 transition-all hover:border-neutral-800"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Service Meta Left */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono text-[#FFFFFF]">
                          0{index + 1} · {service.subtitle}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#19191b] border border-white/[0.08] text-xs font-mono text-[#a1a1a6]">
                          <ClockRingSymbol className="w-3.5 h-3.5 text-[#FFFFFF]" />
                          {service.timeline}
                        </span>
                      </div>

                      <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-[#ededed] mb-4">
                        {service.title}
                      </h2>

                      <p className="text-sm text-[#a1a1a6] leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] mb-6">
                        <div className="text-xs font-mono text-[#85858b] mb-1">
                          Ideal for
                        </div>
                        <p className="text-xs text-[#ededed]">
                          {service.idealFor}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/[0.08]">
                      <Link
                        href={`/start-project?service=${service.slug}`}
                        className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-colors text-sm font-medium w-full sm:w-auto active:scale-[0.98]"
                      >
                        <span>Inquire about {service.title}</span>
                        <ArrowRightSymbol className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Deliverables & Stack Right */}
                  <div className="lg:col-span-7 flex flex-col justify-between lg:border-l lg:border-white/[0.08] lg:pl-10">
                    <div>
                      <div className="text-xs font-mono text-[#a1a1a6] mb-4 flex items-center gap-2">
                        <LayersStackSymbol className="w-4 h-4 text-[#FFFFFF]" />
                        <span>Included deliverables</span>
                      </div>

                      <div className="space-y-3 mb-8">
                        {service.deliverables.map((item, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-start gap-3 p-3.5 rounded-xl bg-[#19191b] border border-white/[0.08]"
                          >
                            <CheckSealSymbol className="w-4 h-4 text-[#FFFFFF] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-[#ededed]">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
                        Technologies & Methodologies
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry CTA */}
      <InquiryCTA />
    </div>
  );
}
