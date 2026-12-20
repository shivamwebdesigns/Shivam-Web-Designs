import React from 'react';
import type { Metadata } from 'next';
import { PackagesSection } from '@/components/PackagesSection';
import { siteConfig } from '@/data/siteConfig';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Website Packages Starting at ₹999',
  description:
    'Website Packages Starting at ₹999. Flexible solutions for businesses, creators and growing brands. Choose a package that fits your goals.',
  path: '/packages',
  image: siteConfig.assets.socialPreview,
  imageAlt: 'ShivamWebDesigns Packages & Transparent Pricing',
  imageWidth: 1280,
  imageHeight: 640,
  keywords: [
    'website packages',
    'web design pricing',
    'affordable web development',
    'freelance web designer',
    'website redesign',
    'landing page development',
    'shivam web designs',
    'web design india',
  ],
});

export default function PackagesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'ShivamWebDesigns Website Packages & Transparent Pricing',
    description:
      'Hand-crafted website packages and modular add-ons with transparent, fixed pricing and zero hidden fees.',
    url: `${siteConfig.url}/packages`,
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Starter Package',
          description:
            'A digital profile page with 1 scrolling page, mobile-first custom design, live on free subdomain.',
        },
        price: '999',
        priceCurrency: 'INR',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth Package',
          description:
            'A complete one-page website with 4–5 sections, custom domain connection, inquiry form, and basic SEO.',
        },
        price: '1999',
        priceCurrency: 'INR',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Pro Package',
          description:
            'A high-performance multi-page website up to 3 pages with Next.js 15 architecture, analytics, and speed optimization.',
        },
        price: '2999',
        priceCurrency: 'INR',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Free Subdomain and Setup',
          description: 'Configure DNS, SSL, and launch on a free subdomain.',
        },
        price: '299',
        priceCurrency: 'INR',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Logo Design',
          description: 'A clean, modern brand logo and vector identity for your business.',
        },
        price: '199',
        priceCurrency: 'INR',
      },
    ],
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <div className="flex flex-col min-h-screen">
        <PackagesSection isPage={true} />
      </div>
    </>
  );
}
