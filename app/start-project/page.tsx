import React, { Suspense } from 'react';
import Link from 'next/link';
import { ContactReviewHub } from '@/components/ContactReviewHub';
import { buildRoutePageJsonLd } from '@/lib/seo';
import {
  ShieldSealSymbol,
  SpeedWaveSymbol,
  FounderNodeSymbol,
  LayersStackSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';

const STANDARDS = [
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

export default function StartProjectPage() {
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'WebPage',
    name: 'Start a Project — ShivamWebDesigns',
    description: 'Share your project goals with ShivamWebDesigns through the project inquiry form.',
    path: '/start-project',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Start a Project', path: '/start-project' },
    ],
    extra: {
      potentialAction: {
        '@type': 'OrderAction',
        target: 'https://shivamwebdesigns.online/start-project',
      },
    },
  });

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen pt-32 text-center text-xs font-mono text-[#777777]">
            Loading…
          </div>
        }
      >
        <ContactReviewHub
          defaultTab="contact"
          showReviewsWall={false}
          hideReviewTab={true}
          heading="Start a project"
          description="Have a question or ready to build? Send a quick message below and Shivam will reply directly."
        />
      </Suspense>

      {/* Standards across every build */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
              Standards across every build
            </h2>
            <p className="text-sm sm:text-base text-[#777777]">
              Every website delivered by ShivamWebDesigns adheres to these engineering baselines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STANDARDS.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.title}
                  className="p-6 rounded-2xl bg-[#080808] border border-[#777777]/30 hover:border-[#777777] space-y-3 transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#FFFFFF]" />
                  <h3 className="text-base font-medium text-[#FFFFFF]">{std.title}</h3>
                  <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">{std.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <Link
              href="/packages"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
            >
              <span>Check Packages</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
