'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRightSymbol,
  CheckSealSymbol,
  OfferTagSymbol,
  OrdersBagSymbol,
} from '@/components/ui/StudioSymbols';
import { getLocalReviewDiscount, type ReviewDiscountInfo } from '@/lib/review-discount';

export function OffersShowcase() {
  const [discount, setDiscount] = useState<ReviewDiscountInfo | null>(null);
  const [copiedNewDomain, setCopiedNewDomain] = useState(false);

  useEffect(() => {
    setDiscount(getLocalReviewDiscount());
    const onUnlock = () => setDiscount(getLocalReviewDiscount());
    window.addEventListener('swd-discount-unlocked', onUnlock);
    return () => window.removeEventListener('swd-discount-unlocked', onUnlock);
  }, []);

  const openCart = () => {
    window.dispatchEvent(new CustomEvent('swd-open-cart'));
  };

  const applyNewDomainOffer = async () => {
    try {
      await navigator.clipboard?.writeText('NEWDOMAIN');
      setCopiedNewDomain(true);
      window.setTimeout(() => setCopiedNewDomain(false), 2000);
    } catch {
      // Clipboard optional
    }

    try {
      const saved = localStorage.getItem('swd-cart');
      const parsed = saved ? JSON.parse(saved) : null;
      const hasItems =
        Boolean(parsed?.pkg) ||
        Object.values(parsed?.add || {}).some((qty) => Number(qty) > 0);
      if (!hasItems) {
        localStorage.setItem(
          'swd-cart',
          JSON.stringify({ ...(parsed || {}), pkg: 'growth', add: parsed?.add || {} })
        );
        window.dispatchEvent(new Event('swd-cart-change'));
      }
    } catch {
      // Ignore storage error
    }

    window.dispatchEvent(new CustomEvent('swd-apply-coupon', { detail: { code: 'NEWDOMAIN' } }));
    window.dispatchEvent(new CustomEvent('swd-open-cart'));
  };

  return (
    <div className="space-y-6 mt-6">
      {/* New Domain 40% Launch Offer */}
      <div className="rounded-2xl bg-[#19191b] border border-white/[0.1] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#232325] border border-white/[0.1] text-xs font-mono font-medium text-[#ededed]">
              <OfferTagSymbol className="w-3.5 h-3.5" />
              <span>NEWDOMAIN</span>
            </span>
            <span className="text-xs font-mono text-[#a1a1a6] tabular-nums">40% off launch offer</span>
          </div>
          <p className="text-base sm:text-lg font-medium text-white leading-snug">
            We shifted to shivamwebdesigns.online — claim 40% off
          </p>
          <p className="text-xs sm:text-sm text-[#a1a1a6]">
            Valid on your existing website redesign or first custom website build. One promo code per order.
          </p>
        </div>

        <button
          type="button"
          onClick={applyNewDomainOffer}
          className="flex-shrink-0 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#ededed] text-[#0f0f10] text-xs sm:text-sm font-medium transition-colors active:scale-[0.98]"
        >
          <span>{copiedNewDomain ? 'Applied NEWDOMAIN' : 'Claim 40% Off'}</span>
          <ArrowRightSymbol className="w-4 h-4" />
        </button>
      </div>

      {/* Review Reward Section */}
      <div className="border-t border-white/10 pt-8 pb-2">
        {discount ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-lg font-medium text-white leading-snug">
                Your 10% review reward ({discount.code}) is active
              </p>
              <p className="text-sm text-[#D0D0D0]">
                Verified for <span className="text-white font-mono">{discount.email}</span>. One promo code may be applied per order.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-sm font-medium transition-colors active:scale-[0.98]"
              >
                <OrdersBagSymbol className="w-4 h-4" />
                <span>Open Orders</span>
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D0D0D0]">
                <CheckSealSymbol className="w-4 h-4 text-white" />
                <span>Unlocked</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-lg font-medium text-white leading-snug">
                Share honest feedback to receive a 10% single-use reward
              </p>
              <p className="text-sm text-[#85858b]">
                Submit a genuine review (any rating) to unlock a single-use 10% promo code for your order.
              </p>
            </div>
            <Link
              href="/reviews#submit"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-sm font-medium transition-colors active:scale-[0.98]"
            >
              <span>Submit a Review</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
