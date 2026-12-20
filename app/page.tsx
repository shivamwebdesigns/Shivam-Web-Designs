import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { WorkingProcess } from '@/components/WorkingProcess';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { PackagesSection } from '@/components/PackagesSection';
import { FounderPreview } from '@/components/FounderPreview';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';
import { InquiryCTA } from '@/components/InquiryCTA';
import { siteConfig } from '@/data/siteConfig';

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
  alternates: {
    canonical: '/',
    languages: {
      'en-IN': '/',
      'en-US': '/',
      'x-default': '/',
    },
  },
};

export default function HomePage() {
  return (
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
  );
}
