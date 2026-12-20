import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[100svh] pt-24 pb-28 sm:pt-28 sm:pb-24 md:py-24 overflow-hidden"
    >
      {/* Subtle 3D orbital depth stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="hero-3d-orbit hidden sm:block w-[760px] h-[760px] rounded-full border border-white/[0.06] [mask-image:radial-gradient(circle,black_30%,transparent_72%)]" />
      </div>

      <div className="w-full px-5 sm:px-10 lg:px-14 relative z-10 text-center flex flex-col items-center [perspective:1200px]">
        <div className="w-full max-w-5xl mx-auto space-y-5 sm:space-y-7">
          <h1 data-speakable="true" className="text-[clamp(2.15rem,9vw,4.25rem)] font-medium tracking-[-0.03em] text-[#FFFFFF] leading-[1.06] text-balance">
            {siteConfig.headline}
          </h1>

          <div data-speakable="true">
            <ScrollTextReveal
              text={siteConfig.supportingText}
              immediate={true}
              enable3D={false}
              className="text-[15px] sm:text-xl text-[#777777] max-w-md sm:max-w-xl mx-auto leading-relaxed font-normal text-balance"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 pt-2 sm:pt-3 w-full max-w-[320px] sm:max-w-none mx-auto">
            <Link
              href="/start-project"
              className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 sm:px-8 text-sm font-medium text-[#080808] bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 rounded-xl transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <span>Start a Project</span>
              <ArrowRightSymbol className="ml-2 h-4 w-4 flex-shrink-0" />
            </Link>

            <Link
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 sm:px-8 text-sm font-medium text-[#FFFFFF] bg-[#080808] hover:border-[#FFFFFF] border border-[#777777]/40 rounded-xl transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#777777]"
            >
              <span>Explore Our Work</span>
              <ArrowUpRightSymbol className="ml-2 h-4 w-4 flex-shrink-0 text-[#777777]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
