import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldSealSymbol,
  SpeedWaveSymbol,
  FounderNodeSymbol,
  LayersStackSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Projects | ShivamWebDesigns',
  description:
    'Upcoming client builds engineered by ShivamWebDesigns. Client case studies release as NDAs clear.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects | ShivamWebDesigns',
    description:
      'Upcoming client builds engineered by ShivamWebDesigns.',
    url: `${siteConfig.url}/projects`,
    siteName: siteConfig.name,
  },
};

export default function ProjectsPage() {
  const standards = [
    {
      icon: SpeedWaveSymbol,
      title: 'Sub-Second Architecture',
      desc: 'Hand-built semantic code and lean asset pipelines tuned for real mobile connections.',
    },
    {
      icon: LayersStackSymbol,
      title: 'Zero Template Bloat',
      desc: 'Every layout is engineered from scratch without heavy page builders or cookie-cutter themes.',
    },
    {
      icon: ShieldSealSymbol,
      title: 'WCAG 2.2 AA & Security',
      desc: 'Keyboard-accessible navigation, clean contrast, server-validated forms, and zero third-party ad trackers.',
    },
    {
      icon: FounderNodeSymbol,
      title: '100% Source Ownership',
      desc: 'Complete codebase and domain ownership transferred directly to you upon launch.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-14 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-4">
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-white leading-tight">
            Built with purpose and precision
          </h1>
          <p className="text-base sm:text-lg text-[#D0D0D0] max-w-2xl leading-relaxed">
            We only showcase genuine, verifiable client work. Client case studies will be published as NDAs clear.
          </p>
        </div>
      </section>

      {/* Honest Coming Soon State */}
      <section className="py-14 sm:py-16 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">
          <article className="rounded-2xl bg-[#0B0B0D]/80 backdrop-blur-xl border border-white/15 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block px-2.5 py-1 rounded-md bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-mono">
                Projects Coming Soon
              </span>

              <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight">
                Client Case Studies Under NDA Review
              </h2>

              <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                Active commercial builds are undergoing final client sign-off and NDA clearance before public publication. We never publish fabricated case studies or placeholder metrics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-black text-xs font-medium transition-colors"
              >
                <span>Start Your Project</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
              <Link
                href="/packages"
                className="inline-flex items-center min-h-[46px] px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-medium text-white transition-colors"
              >
                View Packages &rarr;
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Standards */}
      <section className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              Standards across every build
            </h2>
            <p className="text-sm sm:text-base text-[#D0D0D0]">
              Every website delivered by ShivamWebDesigns adheres to these engineering baselines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {standards.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.title}
                  className="p-6 rounded-2xl bg-[#0B0B0D]/80 backdrop-blur-xl border border-white/10 hover:border-[#D4AF37]/30 space-y-3 transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-base font-medium text-white">{std.title}</h3>
                  <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">{std.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
