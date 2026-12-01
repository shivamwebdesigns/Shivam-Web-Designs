import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldSealSymbol,
  SpeedWaveSymbol,
  FounderNodeSymbol,
  LayersStackSymbol,
  CreditCard3DSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Projects | ShivamWebDesigns',
  description:
    'Live studio flagships and upcoming client builds engineered by ShivamWebDesigns. Client case studies release as NDAs clear.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects | ShivamWebDesigns',
    description:
      'Live studio flagships and upcoming client builds engineered by ShivamWebDesigns.',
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
    <div className="flex flex-col bg-[#000000]">
      {/* Header */}
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-18 border-b border-white/10 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
            Portfolio &amp; Studio Work
          </p>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-white leading-tight">
            Built with purpose and precision
          </h1>
          <p className="text-base sm:text-lg text-[#D0D0D0] max-w-2xl leading-relaxed">
            We only showcase genuine, verifiable work. Explore our live interactive 3D flagship below while client case studies finalize NDA clearance.
          </p>
        </div>
      </section>

      {/* Real Live Work + Honest Coming Soon */}
      <section className="py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Live Product */}
          <article className="lg:col-span-7 rounded-2xl bg-[#111111] border border-white/15 p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-white text-black text-[11px] font-mono font-medium">
                  Live Product
                </span>
                <span className="text-xs font-mono text-[#777777]">Spatial 3D &middot; 2026</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight">
                3D Spatial Digital Business Card
              </h2>

              <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                An interactive dual-sided 3D digital identity card with smooth Euler tilt physics, front-and-back inspection, QR contact sharing, and instant vCard 3.0 download.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D0D0D0]">
                <CreditCard3DSymbol className="w-4 h-4 text-white" />
                <span>Route: /businesscard</span>
              </div>
              <Link
                href="/businesscard"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium transition-colors"
              >
                <span>Launch 3D Business Card</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            </div>
          </article>

          {/* Honest Coming Soon State */}
          <article className="lg:col-span-5 rounded-2xl bg-[#080808] border border-white/10 p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-2.5 py-1 rounded-md bg-[#1C1C1C] text-[#D0D0D0] text-[11px] font-mono">
                Projects Coming Soon
              </span>

              <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                Client Case Studies Under NDA Review
              </h2>

              <p className="text-sm text-[#777777] leading-relaxed">
                Active commercial builds are undergoing final client sign-off and NDA clearance before public publication. We never publish fabricated case studies or placeholder metrics.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 text-white text-xs font-medium transition-colors"
              >
                <span>Start Your Project</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
              <Link
                href="/packages"
                className="inline-flex items-center min-h-[44px] px-4 text-xs font-mono text-[#D0D0D0] hover:text-white transition-colors"
              >
                View Packages &rarr;
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Standards */}
      <section className="py-16 sm:py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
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
                  className="p-6 rounded-2xl bg-[#111111] border border-white/10 space-y-3"
                >
                  <Icon className="w-5 h-5 text-white" />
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
