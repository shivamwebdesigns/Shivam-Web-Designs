'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRightSymbol,
  CheckSealSymbol,
  OrdersBagSymbol,
} from '@/components/ui/StudioSymbols';
import { getLocalReviewDiscount, type ReviewDiscountInfo } from '@/lib/review-discount';

export function OffersShowcase() {
  const [discount, setDiscount] = useState<ReviewDiscountInfo | null>(null);

  useEffect(() => {
    setDiscount(getLocalReviewDiscount());
    const onUnlock = () => setDiscount(getLocalReviewDiscount());
    window.addEventListener('swd-discount-unlocked', onUnlock);
    return () => window.removeEventListener('swd-discount-unlocked', onUnlock);
  }, []);

  const openCart = () => {
    window.dispatchEvent(new CustomEvent('swd-open-cart'));
  };

  return (
    <div className="border-t border-white/10 pt-10 pb-2">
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
            <p className="text-sm text-[#777777]">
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
  );
}
