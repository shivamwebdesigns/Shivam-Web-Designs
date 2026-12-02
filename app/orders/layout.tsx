import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Your Orders',
  description:
    'Review your selected website package, modular add-ons, and promo code summary before dispatching your build.',
  path: '/orders',
  noIndex: true,
});

export default function OrdersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
