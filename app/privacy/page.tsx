import type { Metadata } from 'next';
import { LegalHub } from '@/components/LegalHub';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for ShivamWebDesigns covering inquiry handling, Google AdSense advertising cookies, opt-out choices, and DPDP Act 2023 / GDPR rights.',
  path: '/privacy',
  keywords: [
    'ShivamWebDesigns privacy policy',
    'Google AdSense privacy disclosure',
    'DPDP Act 2023 compliance',
  ],
});

export default function PrivacyPage() {
  return <LegalHub initialTab="privacy" />;
}
