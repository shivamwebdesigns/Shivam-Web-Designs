import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 overflow-hidden"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 relative z-10 text-center space-y-6 sm:space-y-7">
        <span className="inline-block text-[11px] font-mono uppercase tracking-[0.18em] text-[#777777]">
          {siteConfig.name} · {siteConfig.tagline}
        </span>

        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.03em] text-[#FFFFFF] leading-[1.06] text-balance animate-slide-up max-w-5xl mx-auto">
          {siteConfig.headline}
        </h1>

        <ScrollTextReveal
          text={siteConfig.supportingText}
          className="text-base sm:text-xl text-[#777777] max-w-xl mx-auto leading-relaxed font-normal text-balance"
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 text-sm font-medium text-[#080808] bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 rounded-xl transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
          >
            <span>Start a Project</span>
            <ArrowRightSymbol className="ml-2 h-4 w-4" />
          </Link>

          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 text-sm font-medium text-[#FFFFFF] bg-[#080808] hover:border-[#FFFFFF] border border-[#777777]/40 rounded-xl transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777777]"
          >
            <span>Explore Our Work</span>
            <ArrowUpRightSymbol className="ml-2 h-4 w-4 text-[#777777]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
