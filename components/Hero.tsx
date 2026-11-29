import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-36 pb-16 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28 overflow-hidden [perspective:1200px]"
    >
      {/* Subtle 3D Spatial Depth Ambient Backdrop (60% Black Canvas + 10% Emerald Focal Glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[320px] rounded-full bg-emerald-500/[0.04] blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-10 pt-2 sm:pt-6">
          {/* Minimal 3D Floating Agency Identifier Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-neutral-950/90 border border-neutral-800/90 shadow-xl shadow-black/60 animate-card-3d mx-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-300">
              Web Architecture &amp; Spatial UI
            </span>
          </div>

          {/* Minimal High-Contrast Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.06] text-balance">
            {siteConfig.headline}
          </h1>

          {/* Supporting 3D Reveal Copy */}
          <ScrollTextReveal
            text={siteConfig.supportingText}
            className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed text-balance"
          />

          {/* Clean Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/start-project"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-[0.16em] font-mono font-bold text-black bg-white hover:bg-neutral-200 rounded-xl transition-all duration-300 shadow-xl shadow-white/5 hover:-translate-y-0.5 active:scale-95 group"
            >
              <span>Start a Project</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/packages"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-[0.16em] font-mono font-semibold text-white bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-emerald-500/40 rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 group"
            >
              <span>View Packages</span>
              <ArrowUpRight className="ml-2 h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Breathable Minimal Proof Row (60-30-10 Harmony) */}
          <div className="pt-10 sm:pt-14 border-t border-neutral-900/90 grid grid-cols-2 sm:grid-cols-4 gap-8 text-left">
            <div className="space-y-1.5">
              <span className="text-2xl sm:text-3xl font-light font-mono text-white tracking-tight block">
                100<span className="text-emerald-400">%</span>
              </span>
              <p className="text-xs text-neutral-400 font-light">Bespoke Design &amp; Code</p>
            </div>
            <div className="space-y-1.5">
              <span className="text-2xl sm:text-3xl font-light font-mono text-white tracking-tight block">
                &lt; 1.2<span className="text-emerald-400">s</span>
              </span>
              <p className="text-xs text-neutral-400 font-light">Core Web Vitals Load</p>
            </div>
            <div className="space-y-1.5">
              <span className="text-2xl sm:text-3xl font-light font-mono text-white tracking-tight block">
                Direct
              </span>
              <p className="text-xs text-neutral-400 font-light">Founder Collaboration</p>
            </div>
            <div className="space-y-1.5">
              <span className="text-2xl sm:text-3xl font-light font-mono text-white tracking-tight block">
                Zero
              </span>
              <p className="text-xs text-neutral-400 font-light">Template &amp; Plugin Bloat</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
