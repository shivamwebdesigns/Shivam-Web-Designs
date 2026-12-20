import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactReviewHub } from '@/components/ContactReviewHub';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Reviews',
  description:
    'Read genuine published client reviews and share your honest feedback to unlock 10% off (REVIEW10).',
  path: '/reviews',
  keywords: [
    'ShivamWebDesigns reviews',
    'verified client feedback',
    'REVIEW10 voucher',
    'web design testimonials India',
  ],
});

export default function ReviewsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Reviews', path: '/reviews' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen pt-32 text-center text-xs font-mono text-[#777777]">
            Loading…
          </div>
        }
      >
        <ContactReviewHub
          defaultTab="review"
          hideContactSection={true}
          showReviewsWall={true}
          reviewsLimit={0}
          heading="Reviews"
          description="Read verified client feedback or publish your review below to unlock a 10% discount in your cart."
        />
      </Suspense>
    </>
  );
}
