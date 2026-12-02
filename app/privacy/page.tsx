import type { Metadata } from 'next';
import { LegalHub } from '@/components/LegalHub';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for ShivamWebDesigns. Minimal, honest data collection with zero third-party advertising tracking.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return <LegalHub initialTab="privacy" />;
}
