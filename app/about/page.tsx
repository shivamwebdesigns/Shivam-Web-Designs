import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightSymbol, CheckSealSymbol } from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';

export const metadata: Metadata = {
  title: 'About Us — ShivamWebDesigns',
  description:
    'Why ShivamWebDesigns was created, our mission, vision, design philosophy, working principles, and why founders partner with us.',
  alternates: { canonical: '/about' },
};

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
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-14 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-tight max-w-3xl">
            Why ShivamWebDesigns was created
          </h1>
          <p className="text-base sm:text-lg text-[#D0D0D0] max-w-2xl leading-relaxed">
            Too many businesses settle for slow, cookie-cutter templates that look identical to their competitors. ShivamWebDesigns was built as an independent studio focused on strategic design, monochrome-gold clarity, and sub-second frontend craft.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 sm:py-16 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.1] space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#D4AF37]">Mission</p>
            <h2 className="text-2xl font-medium text-white tracking-tight">
              Build digital flagships that earn trust immediately
            </h2>
            <p className="text-sm text-[#D0D0D0] leading-relaxed">
              Engineer lightning-fast, custom-designed websites that communicate credibility from the first visit and convert visitor attention into meaningful business inquiries.
            </p>
            <ul className="space-y-2 pt-3 border-t border-white/[0.08] text-xs font-mono text-[#D0D0D0]">
              <li className="flex items-center gap-2">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                <span>Hand-built code for every engagement</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                <span>Sub-second mobile performance</span>
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.1] space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#D4AF37]">Vision</p>
            <h2 className="text-2xl font-medium text-white tracking-tight">
              An independent standard for clarity and ownership
            </h2>
            <p className="text-sm text-[#D0D0D0] leading-relaxed">
              Set a clear, honest benchmark for independent web studios—where refined aesthetic restraint, transparent pricing, and 100% client source ownership are the default.
            </p>
            <ul className="space-y-2 pt-3 border-t border-white/[0.08] text-xs font-mono text-[#D0D0D0]">
              <li className="flex items-center gap-2">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                <span>Long-term technical reliability</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSealSymbol className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                <span>100% source code &amp; domain ownership</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Design Philosophy & Guiding Principles */}
      <section className="py-14 sm:py-16 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#D4AF37]">
              Design Philosophy
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight leading-snug">
              No templates. No page builders. No bloat. Just hand-built, lightning-fast websites that turn visitors into clients worth keeping.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founderData.philosophy.principles.map((p, idx) => (
              <div
                key={p.headline}
                className="p-6 rounded-2xl border border-white/[0.1] space-y-2"
              >
                <span className="text-xs font-mono text-[#D4AF37]">0{idx + 1}</span>
                <h3 className="text-lg font-medium text-white">{p.headline}</h3>
                <p className="text-sm text-[#D0D0D0] leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Choose SWD */}
      <section className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            Why clients choose ShivamWebDesigns
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="p-5 rounded-2xl border border-white/[0.1] space-y-2"
              >
                <h3 className="text-base font-medium text-white">{r.title}</h3>
                <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/founder"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-black text-xs font-medium transition-colors"
            >
              <span>Meet the Founder</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl border border-white/15 hover:border-white/35 text-white text-xs font-medium transition-colors"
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
