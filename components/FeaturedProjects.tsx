import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol } from '@/components/ui/StudioSymbols';

export function FeaturedProjects() {
  return (
    <section
      id="projects-preview"
      className="relative py-16 sm:py-20 border-t border-white/[0.08]"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-white leading-tight">
            Client Case Studies Coming Soon
          </h2>
          <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            We publish only verified client builds. Active projects will appear here as NDAs clear.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl border border-white/15 hover:border-white/35 text-xs font-medium text-white transition-colors"
          >
            <span>Projects</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
          <Link
            href="/start-project"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
          >
            <span>Start Your Build</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
