import type { Metadata } from 'next';
import { LegalHub } from '@/components/LegalHub';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description:
    'Terms of Service for ShivamWebDesigns. Direct studio engagements, milestone delivery, full IP transfer, and post-launch warranty.',
  path: '/terms',
  keywords: ['ShivamWebDesigns terms of service', 'website development contract terms'],
});

export default function TermsPage() {
  return <LegalHub initialTab="terms" />;
}
