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
    'Production client builds and digital flagships engineered by ShivamWebDesigns. Case studies currently updating under NDA clearance.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects | ShivamWebDesigns',
    description:
      'Production client builds and digital flagships engineered by ShivamWebDesigns. Case studies currently updating under NDA clearance.',
    url: `${siteConfig.url}/projects`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/assets/github-social-preview.png`,
        width: 1280,
        height: 640,
        alt: 'ShivamWebDesigns Projects',
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#0f0f10]">
      {/* Header Section */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 border-b border-white/[0.08] bg-[#141415]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.025em] text-[#ededed] mb-4 leading-tight">
              Client work &amp; active builds
            </h1>
            <p className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
              Our production client builds and flagship case studies are released as each NDA clears. Every build ships with Core Web Vitals verification, bespoke architecture, and full source ownership.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 sm:py-20 bg-[#0f0f10] flex-1">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          {/* Engineering Standards We Guarantee */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed]">
              Standard across every build
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-6 rounded-2xl bg-[#19191b] border border-white/[0.08] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <LayersStackSymbol className="w-5 h-5 text-[#34d399] mb-1" />
                <span className="text-sm font-medium text-[#ededed] block">100% Bespoke Code</span>
                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  Handwritten semantic HTML5, Next.js 15, and Tailwind CSS. Never templates or site builder baggage.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#19191b] border border-white/[0.08] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <SpeedWaveSymbol className="w-5 h-5 text-[#34d399] mb-1" />
                <span className="text-sm font-medium text-[#ededed] block">&lt; 1.2s Core Web Vitals</span>
                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  Sub-second LCP and tuned performance scores built directly for organic search discovery.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#19191b] border border-white/[0.08] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <FounderNodeSymbol className="w-5 h-5 text-[#34d399] mb-1" />
                <span className="text-sm font-medium text-[#ededed] block">Direct Founder Access</span>
                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  Shivam Purohit personally directs and builds your project without intermediary account managers.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#19191b] border border-white/[0.08] space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <ShieldSealSymbol className="w-5 h-5 text-[#34d399] mb-1" />
                <span className="text-sm font-medium text-[#ededed] block">Transparent Milestones</span>
                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  Fixed pricing starting from ₹999 with clear deliverables, guaranteed timelines, and zero surprises.
                </p>
              </div>
            </div>
          </div>

          {/* Intake Call to Action */}
          <div className="p-8 sm:p-12 rounded-2xl border border-white/[0.08] bg-[#19191b] text-center space-y-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed]">
              Ready to commission your website
            </h2>
            <p className="text-sm text-[#a1a1a6] max-w-lg mx-auto leading-relaxed">
              Explore our transparent packages starting from ₹999 or submit a custom project brief.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <Link
                href="/packages"
                className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#ededed] text-[#0f0f10] text-sm font-medium hover:bg-white transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <span>View packages &amp; pricing</span>
              </Link>
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl border border-white/[0.1] bg-[#232325] text-[#ededed] text-sm font-medium hover:bg-[#2a2a2d] transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <span>Start a project brief</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
