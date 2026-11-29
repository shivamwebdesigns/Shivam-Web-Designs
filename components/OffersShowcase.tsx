'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Tag, CheckCircle2, ShoppingBag } from 'lucide-react';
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
    <div className="my-6 sm:my-8">
      <Spatial3DCard
        intensity={6}
        glowColor="emerald"
        borderBeam={true}
        className="rounded-3xl bg-neutral-950/90 border border-neutral-800/90 p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/80 backdrop-blur-xl"
      >
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono uppercase tracking-[0.2em] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              {discount ? '10% Studio Offer Active' : 'Limited Studio Reward // -10% Off'}
            </div>

            {discount ? (
              <>
                <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white leading-tight">
                  Your{' '}
                  <span className="text-emerald-400 font-normal drop-shadow-[0_0_12px_rgba(52,211,153,0.3)]">
                    10% Review Discount
                  </span>{' '}
                  is automatically unlocked.
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-xl">
                  Applied cleanly for <span className="text-white font-mono">{discount.email}</span>. Add any website package or modular add-on to see instant 10% savings inside Your Orders.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openCart}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Open Cart ({discount.code})</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    Auto-Applied at Checkout
                  </span>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white leading-tight">
                  Review Us &amp; Unlock{' '}
                  <span className="text-emerald-400 font-normal drop-shadow-[0_0_12px_rgba(52,211,153,0.3)]">
                    10% Off
                  </span>{' '}
                  Instantly.
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-xl">
                  Leave a verified review with your Name and Email ID on our 3D endorsement studio. Your 10% discount unlocks immediately across every package and add-on in your cart.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/review-us"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-200 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all active:scale-95 shadow-xl shadow-white/5 group"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Claim 10% Review Offer</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="text-xs font-mono text-neutral-500">
                    Valid across all sprints &amp; add-ons
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Right Animated 3D Holographic Reward Pass */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[320px] rounded-2xl bg-black border border-neutral-800/90 p-5 sm:p-6 shadow-2xl shadow-black animate-card-3d overflow-hidden group">
              {/* Shimmer sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
              />

              <div className="flex items-center justify-between border-b border-neutral-900 pb-3 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 flex items-center gap-1.5">
                  <Tag className="w-3 h-3 text-emerald-400" />
                  SWD PASS
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 font-bold">
                  REVIEW10
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl sm:text-5xl font-extrabold font-mono text-white tracking-tighter">
                  10<span className="text-emerald-400">%</span>
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  Off Total Build
                </span>
              </div>

              <p className="text-[11px] font-mono text-neutral-500 leading-relaxed mb-4">
                Applies to Starter, Growth, Pro packages &amp; all modular add-ons.
              </p>

              <div className="pt-3 border-t border-neutral-900 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                <span>STATUS</span>
                <span className={discount ? 'text-emerald-400 font-bold' : 'text-neutral-300'}>
                  {discount ? '● ACTIVE IN CART' : '○ READY TO UNLOCK'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Spatial3DCard>
    </div>
  );
}
