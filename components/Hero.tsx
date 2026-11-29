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
      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10 text-center space-y-7">
        {/* Clean Editorial Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.03em] text-[#ededed] leading-[1.05] text-balance">
          {siteConfig.headline.replace(/\.$/, '')}
        </h1>

        {/* Concise Supporting Description */}
        <ScrollTextReveal
          text={siteConfig.supportingText}
          className="text-base sm:text-xl text-[#a1a1a6] max-w-xl mx-auto leading-relaxed font-normal text-balance"
        />

        {/* Primary & Secondary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-sm font-medium text-[#0f0f10] bg-[#ededed] hover:bg-white rounded-xl transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
          >
            <span>Start a project</span>
            <ArrowRightSymbol className="ml-2 h-4 w-4" />
          </Link>

          <Link
            href="/packages"
            className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-sm font-medium text-[#ededed] bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
          >
            <span>Explore packages</span>
            <ArrowUpRightSymbol className="ml-2 h-4 w-4 text-[#34d399]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
