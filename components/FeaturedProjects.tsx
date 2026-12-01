import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol } from '@/components/ui/StudioSymbols';

export function FeaturedProjects() {
  return (
    <section
      id="projects-preview"
      className="relative py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-white leading-tight">
              Built for permanence and speed
            </h2>
            <p className="text-base text-[#D0D0D0] leading-relaxed">
              We publish only verified, live client builds. Case studies are released as NDAs clear.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#0B0B0D]/80 backdrop-blur-xl hover:bg-white/[0.1] border border-white/[0.14] text-xs font-medium text-white transition-colors self-start md:self-auto"
          >
            <span>View Projects Page</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
        </div>

        <article className="rounded-2xl bg-[#0B0B0D]/80 backdrop-blur-xl border border-white/[0.12] hover:border-[#D4AF37]/35 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 transition-all shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block px-2.5 py-1 rounded-md bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-mono">
              Coming Soon
            </span>

            <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              Client Case Studies Coming Soon
            </h3>

            <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
              We never fabricate portfolio entries or mock case studies. Verified client launches will appear here as each build completes NDA clearance.
            </p>
          </div>

          <Link
            href="/start-project"
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-black text-xs font-medium transition-colors"
          >
            <span>Start Your Build</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
        </article>
      </div>
    </section>
  );
}
