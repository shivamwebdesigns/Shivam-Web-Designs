import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightSymbol, CheckSealSymbol } from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Why ShivamWebDesigns was created, our mission, vision, design philosophy, working principles, and why founders partner with us.',
  path: '/about',
});

export default function AboutPage() {
  const reasons = [
    {
      title: 'Direct Founder Execution',
      desc: 'Strategy, interface design, and frontend engineering are executed directly without account middlemen or junior handoffs.',
    },
    {
      title: 'Zero Template Bloat',
      desc: 'Every website is hand-built for your brand from scratch—delivering sub-second load times and genuine visual distinction.',
    },
    {
      title: 'Transparent Fixed Pricing',
      desc: 'Clear scope, clear timelines, and full source code ownership from day one with zero surprise retainers.',
    },
    {
      title: 'Purposeful Strategy',
      desc: 'Like chess, every element on the page exists to guide attention, establish trust, and drive real client inquiries.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Agency Journey Header */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-14 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-4">
          <h1 className="text-[clamp(1.18rem,5.1vw,3.15rem)] font-medium tracking-[-0.03em] text-[#FFFFFF] leading-tight whitespace-nowrap">
            Why ShivamWebDesigns was created
          </h1>
          <p className="text-base sm:text-lg text-[#777777] max-w-4xl leading-relaxed">
            Too many businesses settle for slow, cookie-cutter templates that look identical to their competitors. ShivamWebDesigns was built as an independent studio focused on strategic design, crisp monochrome clarity, and sub-second frontend craft.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-medium text-[#FFFFFF] tracking-tight">
                Build digital flagships that earn trust immediately
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Engineer lightning-fast, custom-designed websites that communicate credibility from the first visit and convert visitor attention into meaningful business inquiries.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-[#777777]/20 text-xs font-mono text-[#FFFFFF]/85">
              <li className="flex items-center gap-2.5">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#FFFFFF] flex-shrink-0" />
                <span>Hand-built code for every engagement</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#FFFFFF] flex-shrink-0" />
                <span>Sub-second mobile performance</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-medium text-[#FFFFFF] tracking-tight">
                An independent standard for clarity and ownership
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Set a clear, honest benchmark for independent web studios—where refined aesthetic restraint, transparent pricing, and 100% client source ownership are the default.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-[#777777]/20 text-xs font-mono text-[#FFFFFF]/85">
              <li className="flex items-center gap-2.5">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#FFFFFF] flex-shrink-0" />
                <span>Long-term technical reliability</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#FFFFFF] flex-shrink-0" />
                <span>100% source code &amp; domain ownership</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Design Philosophy & Guiding Principles */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8 sm:space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight leading-snug">
              No templates. No page builders. No bloat. Just hand-built, lightning-fast websites that turn visitors into clients worth keeping.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {founderData.philosophy.principles.map((p, idx) => (
              <div
                key={p.headline}
                className="p-6 rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30 space-y-2.5"
              >
                <span className="text-xs font-mono text-[#777777] block">0{idx + 1}</span>
                <h3 className="text-lg font-medium text-[#FFFFFF]">{p.headline}</h3>
                <p className="text-sm text-[#777777] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Choose SWD */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8 sm:space-y-10">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
            Why clients choose ShivamWebDesigns
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30 space-y-2"
              >
                <h3 className="text-base font-medium text-[#FFFFFF]">{r.title}</h3>
                <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              href="/founder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors active:scale-[0.98]"
            >
              <span>Meet the Founder</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
            <Link
              href="/start-project"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-[#FFFFFF] text-xs font-medium transition-colors active:scale-[0.98]"
            >
              <span>Start a Project</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
