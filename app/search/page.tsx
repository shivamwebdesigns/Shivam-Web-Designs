import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { SiteSearch } from '@/components/SiteSearch';
import { buildPageMetadata, buildRoutePageJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Search Studio & Packages',
  description:
    'Search custom website packages starting at ₹999, NEWDOMAIN 40% off offer details, modular add-ons, FAQs, and projects on ShivamWebDesigns.',
  path: '/search',
  keywords: [
    'search ShivamWebDesigns',
    'website packages search',
    'NEWDOMAIN 40% off',
    'web development FAQ India',
  ],
  noIndex: true,
});

export default function SearchPage() {
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'WebPage',
    name: 'Search — ShivamWebDesigns',
    description:
      'Search website packages, pricing, promo vouchers, add-ons, FAQs, projects, and contact options.',
    path: '/search',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Search', path: '/search' },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen pt-32 text-center text-xs font-mono text-[#777777]">
            Loading search…
          </div>
        }
      >
        <SiteSearch />
      </Suspense>
    </>
  );
}
