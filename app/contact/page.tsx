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
        showReviewsWall={false}
        hideReviewTab={true}
        heading="Contact"
        description="Reach ShivamWebDesigns directly via email, WhatsApp, or the enquiry form below."
      />
    </Suspense>
  );
}
