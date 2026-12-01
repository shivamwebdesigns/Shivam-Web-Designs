import React from 'react';
import type { Metadata } from 'next';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';

export const metadata: Metadata = {
  title: 'Reviews | ShivamWebDesigns',
  description:
    'Read genuine published client reviews and share your honest feedback to unlock 10% off (REVIEW10).',
  alternates: { canonical: '/reviews' },
};

export default function ReviewsPage() {
  return (
    <div className="flex flex-col bg-[#000000] pt-16 sm:pt-20">
      <LiveReviewsSection limit={0} />
    </div>
  );
}
