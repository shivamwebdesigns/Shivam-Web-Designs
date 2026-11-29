import React, { Suspense } from 'react';
import { ContactReviewHub } from '@/components/ContactReviewHub';

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-xs font-mono text-[#85858b]">
          Loading…
        </div>
      }
    >
      <ContactReviewHub
        defaultTab="contact"
        showReviewsWall={true}
        heading="Contact & Reviews"
        description="Send a direct enquiry to ShivamWebDesigns or share a review about your build."
      />
    </Suspense>
  );
}
