'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRightSymbol,
  OfferTagSymbol,
  CheckSealSymbol,
  OrdersBagSymbol,
} from '@/components/ui/StudioSymbols';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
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
    <div className="my-8">
      <div className="rounded-2xl bg-[#19191b] border border-white/[0.08] p-6 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & Action */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono text-[#34d399] block">
              {discount ? 'Client Reward Active' : 'Client Referral Reward'}
            </span>

            {discount ? (
              <>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed] leading-snug">
                  Your 10% review discount is active in your cart
                </h3>
                <p className="text-sm text-[#a1a1a6] leading-relaxed max-w-xl">
                  Verified for <span className="text-[#ededed] font-mono">{discount.email}</span>. Every package and modular add-on is automatically reduced by 10% at checkout.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={openCart}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#34d399] hover:bg-[#4cc38a] text-[#0f0f10] text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
                  >
                    <OrdersBagSymbol className="w-4 h-4" />
                    <span>Open cart ({discount.code})</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34d399]">
                    <CheckSealSymbol className="w-4 h-4" />
                    <span>Auto-applied on total</span>
                  </span>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed] leading-snug">
                  Leave a quick review and take <span className="text-[#34d399]">10% off</span> your build
                </h3>
                <p className="text-sm text-[#a1a1a6] leading-relaxed max-w-xl">
                  Submit a verified review with your Name and Email ID. Your 10% reward applies directly across every website package and add-on in your cart.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                  <Link
                    href="/review-us"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98] group"
                  >
                    <span>Claim 10% review offer</span>
                    <ArrowRightSymbol className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                  <span className="text-xs font-mono text-[#85858b]">
                    Applies to all sprints &amp; add-ons
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Right Tactile Weighted 3D Metal Pass */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Spatial3DCard
              intensity={7}
              glowColor="white"
              className="w-full max-w-[320px] rounded-2xl bg-[#0f0f10] border border-white/[0.12] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              <div className="relative z-20 space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <span className="text-xs font-mono text-[#a1a1a6] flex items-center gap-1.5">
                    <OfferTagSymbol className="w-3.5 h-3.5 text-[#34d399]" />
                    <span>Studio Pass</span>
                  </span>
                  <span className="text-xs font-mono text-[#34d399] font-medium">
                    REVIEW10
                  </span>
                </div>

                <div>
                  <div className="text-4xl font-medium font-mono text-[#ededed] tracking-tight tabular-nums">
                    10<span className="text-[#34d399]">%</span> Off
                  </div>
                  <p className="text-xs text-[#85858b] mt-1.5 leading-relaxed">
                    Valid on Starter, Growth, Pro tiers and modular add-ons.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#85858b]">Status</span>
                  <span className={discount ? 'text-[#34d399] font-medium' : 'text-[#ededed]'}>
                    {discount ? 'Active in cart' : 'Ready to claim'}
                  </span>
                </div>
              </div>
            </Spatial3DCard>
          </div>
        </div>
      </div>
    </div>
  );
}
