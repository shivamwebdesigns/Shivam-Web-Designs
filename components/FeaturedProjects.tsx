import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ShieldSealSymbol } from '@/components/ui/StudioSymbols';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export const FeaturedProjects: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-y border-white/[0.08] bg-[#141415]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono text-[#34d399] block">
              Client Case Studies &amp; Reputation
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#ededed] leading-tight">
              Built for real founders under active production standards
            </h2>
            <ScrollTextReveal
              text="While client case studies undergo formal NDA release, every flagship we deliver ships with verified sub-second performance, full source ownership, and public client reviews."
              className="text-base text-[#a1a1a6] leading-relaxed"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
            <Link
              href="/about#reviews"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
            >
              <ShieldSealSymbol className="w-4 h-4 text-[#16a34a]" />
              <span>Read client reviews</span>
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl border border-white/[0.08] bg-[#19191b] text-[#ededed] hover:bg-[#232325] text-sm font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.98]"
            >
              <span>View packages</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
