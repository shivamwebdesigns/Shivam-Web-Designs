import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Start a Project',
  description: 'Share your project goals with ShivamWebDesigns through the project inquiry form.',
  path: '/start-project',
});

export default function StartProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}