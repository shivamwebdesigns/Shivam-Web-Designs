import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[86svh] flex items-center justify-center pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-10 relative z-10 text-center space-y-8">
        <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-medium tracking-[-0.025em] text-white leading-[1.03] text-balance animate-slide-up drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          {siteConfig.headline}
        </h1>

        <ScrollTextReveal
          text={siteConfig.supportingText}
          className="text-base sm:text-xl text-[#D0D0D0] max-w-xl mx-auto leading-relaxed font-normal text-balance"
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 text-sm font-medium text-black bg-[#D4AF37] hover:bg-[#E5C158] rounded-xl shadow-[0_8px_24px_rgba(212,175,55,0.25)] transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <span>Start a Project</span>
            <ArrowRightSymbol className="ml-2 h-4 w-4" />
          </Link>

          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 text-sm font-medium text-white bg-[#0B0B0D]/75 backdrop-blur-xl hover:bg-white/[0.12] border border-white/[0.18] rounded-xl transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <span>Explore Our Work</span>
            <ArrowUpRightSymbol className="ml-2 h-4 w-4 text-[#D0D0D0]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
