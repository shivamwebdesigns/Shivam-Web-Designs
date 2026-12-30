import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { WorkingProcess } from '@/components/WorkingProcess';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { PackagesSection } from '@/components/PackagesSection';
import { FounderPreview } from '@/components/FounderPreview';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';
import { InquiryCTA } from '@/components/InquiryCTA';
import { STRATEGY_STAGES } from '@/components/WorkingProcess';
import { siteConfig } from '@/data/siteConfig';
import { buildRoutePageJsonLd } from '@/lib/seo';

const homePageJsonLd = buildRoutePageJsonLd({
  pageType: 'WebPage',
  name: siteConfig.seo.title,
  description: siteConfig.seo.description,
  path: '/',
  breadcrumbs: [{ name: 'Home', path: '/' }],
  extra: {
    mainEntity: { '@id': `${siteConfig.url}/#organization` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#hero h1', '#strategy h2', '[data-speakable="true"]'],
    },
  },
});

const homeProcessJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${siteConfig.url}/#process`,
  name: 'How ShivamWebDesigns Builds a Custom Website',
  description:
    'A four-step process from business positioning and interface design through engineering, launch, and source-code handover.',
  inLanguage: 'en-IN',
  step: STRATEGY_STAGES.map((stage, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: stage.title,
    text: stage.description,
  })),
}).replace(/</g, '\\u003c');

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.ogTitle,
    description: siteConfig.seo.ogDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.assets.bannerDesktop,
        width: 1920,
        height: 640,
        alt: `${siteConfig.name} — Web Agency`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shivamwebdesigns',
    creator: '@shivamwebdesigns',
    title: siteConfig.seo.twitterTitle,
    description: siteConfig.seo.twitterDescription,
    images: [siteConfig.assets.bannerDesktop],
  },
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homePageJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeProcessJsonLd }}
      />
      <div className="relative flex flex-col">
        <div className="relative z-10 flex flex-col">
          <Hero />
          <WorkingProcess />
          <FeaturedProjects />
          <PackagesSection />
          <FounderPreview />
          <LiveReviewsSection limit={3} />
          <InquiryCTA />
        </div>
      </div>
    </>
  );
}
