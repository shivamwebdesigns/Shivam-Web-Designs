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
    <div className="border-t border-white/[0.08] pt-10 pb-2">
      {discount ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-lg font-medium text-[#ededed] leading-snug">
              Your 10% review discount is active
            </p>
            <p className="text-sm text-[#a1a1a6]">
              Verified for <span className="text-[#ededed] font-mono">{discount.email}</span>. Auto-applied at checkout.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-[#34d399] hover:bg-[#4cc38a] text-[#0f0f10] text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
            >
              <OrdersBagSymbol className="w-4 h-4" />
              <span>Open cart ({discount.code})</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34d399]">
              <CheckSealSymbol className="w-4 h-4" />
              <span>Applied</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-lg font-medium text-[#ededed] leading-snug">
              Leave a review — take <span className="text-[#34d399]">10% off</span> your build
            </p>
            <p className="text-sm text-[#a1a1a6]">
              A verified review unlocks a 10% discount directly in your cart.
            </p>
          </div>
          <Link
            href="/review-us"
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98] group"
          >
            <span>Claim 10% offer</span>
            <ArrowRightSymbol className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
