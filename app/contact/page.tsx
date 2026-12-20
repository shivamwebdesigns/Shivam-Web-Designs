import React, { Suspense } from 'react';
import { ContactReviewHub } from '@/components/ContactReviewHub';
import { buildRoutePageJsonLd } from '@/lib/seo';

export default function ContactPage() {
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'ContactPage',
    name: 'Contact ShivamWebDesigns',
    description: 'Reach ShivamWebDesigns directly via email, WhatsApp, or the enquiry form.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    extra: {
      mainEntity: { '@id': 'https://shivamwebdesigns.online/#organization' },
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />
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
    </>
  );
}
