import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';
import { ContactReviewHub } from '@/components/ContactReviewHub';

export const metadata: Metadata = {
  title: 'Review Us | Verified Client Reviews & Endorsements',
  description:
    'Share your experience working with ShivamWebDesigns. Read live verified founder endorsements and submit your review directly to our studio wall.',
  keywords: [
    'ShivamWebDesigns reviews',
    'Shivam Web Designs client testimonials',
    'web design agency India reviews',
    'leave a review ShivamWebDesigns',
    'verified client feedback',
  ],
  alternates: {
    canonical: '/review-us',
  },
  openGraph: {
    title: 'Review Us | ShivamWebDesigns',
    description:
      'Submit live feedback and read verified founder endorsements for ShivamWebDesigns bespoke websites and 3D digital experiences.',
    url: `${siteConfig.url}/review-us`,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.assets.bannerDesktop,
        width: 1920,
        height: 640,
        alt: `${siteConfig.name} — Client Reviews`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shivamwebdesigns',
    creator: '@shivamwebdesigns',
    title: 'Review Us | ShivamWebDesigns',
    description:
      'Rate your website sprint and read live verified client reviews for ShivamWebDesigns.',
    images: [siteConfig.assets.bannerDesktop],
  },
};

export default function ReviewUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${siteConfig.url}/review-us#webpage`,
            url: `${siteConfig.url}/review-us`,
            name: 'Review Us | ShivamWebDesigns',
            description:
              'Verified client reviews and live review submission studio for ShivamWebDesigns.',
            isPartOf: {
              '@id': `${siteConfig.url}/#website`,
            },
            about: {
              '@id': `${siteConfig.url}/#organization`,
            },
          }),
        }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen pt-32 text-center text-xs font-mono text-[#85858b]">
            Loading…
          </div>
        }
      >
        <ContactReviewHub
          defaultTab="review"
          showReviewsWall={true}
          heading="Reviews &amp; Contact"
          description="Share a verified review to unlock 10% off your next order, or switch to message ShivamWebDesigns directly."
        />
      </Suspense>
    </>
  );
}
