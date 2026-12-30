import React from 'react';
import type { Metadata } from 'next';
import { PackagesSection } from '@/components/PackagesSection';
import { ADDONS, FAQS, PACKAGES } from '@/data/packages';
import { siteConfig } from '@/data/siteConfig';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Website Packages Starting at ₹999',
  description:
    'Compare Starter (₹999), Growth (₹1,999), and Pro (₹2,999) website packages, delivery times, and optional add-ons from a founder-led studio in India.',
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
    '@graph': [
      {
        '@type': 'OfferCatalog',
        '@id': `${siteConfig.url}/packages/#catalog`,
        name: 'ShivamWebDesigns Website Packages & Transparent Pricing',
        description:
          'Website packages and modular add-ons with clear prices, scopes, and delivery estimates.',
        url: `${siteConfig.url}/packages`,
        itemListElement: [
          ...PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            name: `${pkg.name} Website Package`,
            itemOffered: {
              '@type': 'Service',
              name: `${pkg.name} Website Package`,
              description: `${pkg.tagline}. ${pkg.scope}; delivery in ${pkg.delivery}.`,
            },
            price: String(pkg.price),
            priceCurrency: 'INR',
            url: `${siteConfig.url}/packages`,
          })),
          ...ADDONS.map((addon) => ({
            '@type': 'Offer',
            name: addon.name,
            itemOffered: {
              '@type': 'Service',
              name: addon.name,
              description: addon.desc,
            },
            price: String(addon.price),
            priceCurrency: 'INR',
            url: `${siteConfig.url}/packages`,
          })),
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteConfig.url}/packages/#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };
  const jsonLdString = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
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
