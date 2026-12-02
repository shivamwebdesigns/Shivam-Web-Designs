import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol } from '@/components/ui/StudioSymbols';

export function FeaturedProjects() {
  return (
    <section
      id="projects-preview"
      className="relative py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
        <div className="max-w-2xl space-y-2.5">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] block">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
            FeelPod 3D &amp; AnimeSenpai
          </h2>
          <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
            Explore our live builds—from tactile Three.js 3D hardware simulations to full-stack GraphQL discovery platforms.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors"
          >
            <span>Projects</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
          <Link
            href="/start-project"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
          >
            <span>Start Your Build</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
