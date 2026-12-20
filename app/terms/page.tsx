import type { Metadata } from 'next';
import { LegalHub } from '@/components/LegalHub';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description:
    'Terms of Service for ShivamWebDesigns. Direct studio engagements, milestone delivery, full IP transfer, and post-launch warranty.',
  path: '/terms',
  keywords: ['ShivamWebDesigns terms of service', 'website development contract terms'],
});

export default function TermsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms of Service', path: '/terms' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <LegalHub initialTab="terms" />
    </>
  );
}
