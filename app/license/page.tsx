import type { Metadata } from 'next';
import { LegalHub } from '@/components/LegalHub';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Legal Documentation',
  description:
    'Studio legal documentation, licensing terms (MIT), privacy policy, and terms of service for ShivamWebDesigns.',
  path: '/license',
  keywords: ['ShivamWebDesigns MIT license', 'studio legal documentation'],
});

export default function LicensePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Legal Documentation', path: '/license' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <LegalHub initialTab="license" />
    </>
  );
}
