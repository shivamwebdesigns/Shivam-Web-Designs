import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { StudioManifesto } from '@/components/StudioManifesto';
import { PackagesSection } from '@/components/PackagesSection';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { WorkingProcess } from '@/components/WorkingProcess';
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
        alt: `${siteConfig.name} — Digital Agency Banner`,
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
    <div className="flex flex-col">
      <Hero />
      <StudioManifesto />
      <PackagesSection />
      <WhyChooseUs />
      <WorkingProcess />
      <LiveReviewsSection />
      <InquiryCTA />
    </div>
  );
}
