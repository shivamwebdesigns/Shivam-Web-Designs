import React, { Suspense } from 'react';
import { ContactReviewHub } from '@/components/ContactReviewHub';

export default function StartProjectPage() {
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
        showReviewsWall={false}
        hideReviewTab={true}
        heading="Start a project"
        description="Have a question or ready to build? Send a quick message below and Shivam will reply directly."
      />
    </Suspense>
  );
}
