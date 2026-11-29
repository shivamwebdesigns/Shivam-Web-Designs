import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 pt-4 sm:pt-8">
          {/* Calm High-Contrast Editorial Headline (400/500 unslopped weight scale) */}
          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.03em] text-[#ededed] leading-[1.04] text-balance">
            {siteConfig.headline.replace(/\.$/, '')}
          </h1>

          {/* Calm Readable Subhead */}
          <ScrollTextReveal
            text={siteConfig.supportingText}
            className="text-base sm:text-xl text-[#a1a1a6] max-w-xl mx-auto leading-relaxed font-normal text-balance"
          />

          {/* Primary + Quiet Secondary Action (Unslopped Hero Spec) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/start-project"
              className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-sm font-medium text-[#0f0f10] bg-[#ededed] hover:bg-white rounded-xl transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            >
              <span>Start a project</span>
              <ArrowRightSymbol className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="#showcase"
              className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-sm font-medium text-[#ededed] bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            >
              <span>See how we work</span>
              <ArrowUpRightSymbol className="ml-2 h-4 w-4 text-[#34d399]" />
            </Link>
          </div>

          {/* Minimal Proof Row (Tabular Figures, Sentence Case, 60-30-10 Harmony) */}
          <div className="pt-12 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-8 text-left tabular-nums">
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-medium font-mono text-[#ededed] tracking-tight block">
                100<span className="text-[#34d399]">%</span>
              </span>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">Bespoke design &amp; code</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-medium font-mono text-[#ededed] tracking-tight block">
                &lt; 1.2<span className="text-[#34d399]">s</span>
              </span>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">Mobile load speed</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-medium font-mono text-[#ededed] tracking-tight block">
                Direct
              </span>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">Founder collaboration</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl sm:text-3xl font-medium font-mono text-[#ededed] tracking-tight block">
                Full
              </span>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">Code &amp; domain ownership</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
