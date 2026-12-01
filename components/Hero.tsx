import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 sm:pt-44 sm:pb-28 lg:pt-48 lg:pb-32 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10 text-center space-y-8">
        <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#777777]">
          Opening Move &middot; {siteConfig.name}
        </p>

        <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.035em] text-white leading-[1.04] text-balance animate-slide-up">
          {siteConfig.headline}
        </h1>

        <ScrollTextReveal
          text={siteConfig.supportingText}
          className="text-base sm:text-xl text-[#D0D0D0] max-w-xl mx-auto leading-relaxed font-normal text-balance"
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-sm font-medium text-black bg-white hover:bg-[#F5F5F5] rounded-xl transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span>Start a Project</span>
            <ArrowRightSymbol className="ml-2 h-4 w-4" />
          </Link>

          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-sm font-medium text-white bg-[#111111]/90 hover:bg-[#1C1C1C] border border-white/15 hover:border-white/30 rounded-xl transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <span>Explore Our Work</span>
            <ArrowUpRightSymbol className="ml-2 h-4 w-4 text-[#D0D0D0]" />
          </Link>
        </div>

        <div className="pt-8 flex items-center justify-center gap-6 text-[11px] font-mono uppercase tracking-[0.16em] text-[#777777]">
          <span>Every move has a purpose</span>
          <span aria-hidden="true">&middot;</span>
          <span className="hidden sm:inline">Every detail has a strategy</span>
          <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
          <span>Every website has a goal</span>
        </div>
      </div>
    </section>
  );
}
