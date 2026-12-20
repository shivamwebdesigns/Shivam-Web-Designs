import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description: 'Contact ShivamWebDesigns about website design, development, or a general inquiry.',
  path: '/contact',
  keywords: [
    'contact ShivamWebDesigns',
    'hire web developer India',
    'custom website inquiry',
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}