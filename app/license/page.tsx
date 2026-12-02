import type { Metadata } from 'next';
import { LegalHub } from '@/components/LegalHub';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Legal Documentation',
  description:
    'Studio legal documentation, licensing terms (MIT), privacy policy, and terms of service for ShivamWebDesigns.',
  path: '/license',
});

export default function LicensePage() {
  return <LegalHub initialTab="license" />;
}
