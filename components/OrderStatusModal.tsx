'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckSealSymbol,
  CloseXSymbol,
  ChatBubbleSymbol,
  StudioFrameSymbol,
  ResetArcSymbol,
  ArrowUpRightSymbol,
  SendPlaneSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { StarRadioRating } from '@/components/StarRadioRating';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

/**
 * Locks background page scroll while `locked` is true.
 * The page stays visible; only elements with their own overflow-y-auto scroll.
 */
function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - html.clientWidth;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;

    lenis?.stop?.();

    const prev = {
      htmlOverflow: html.style.overflow,
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };

    if (isTouch) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
    } else {
      body.style.overflow = 'hidden';
    }
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      html.style.overflow = prev.htmlOverflow;
      body.style.overflow = prev.overflow;
      if (isTouch) {
        body.style.position = prev.position;
        body.style.top = prev.top;
        body.style.left = prev.left;
        body.style.right = prev.right;
        body.style.width = prev.width;
        window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
      }
      body.style.paddingRight = prev.paddingRight;
      lenis?.start?.();
    };
  }, [locked]);
}

export interface OrderStatusModalProps {
  isOpen: boolean;
  status: 'loading' | 'success' | 'cancelled';
  waUrl: string;
  clientName?: string;
  clientEmail?: string;
  packageName?: string;
  onClose: () => void;
  onBuyAgain: () => void;
  onCancelOrder: () => void;
  onResumeCart: () => void;
}

export function OrderStatusModal({
  isOpen,
  status,
  waUrl,
  clientName = '',
  clientEmail = '',
  packageName = 'Bespoke Web Package',
  onClose,
  onBuyAgain,
  onCancelOrder,
  onResumeCart,
}: OrderStatusModalProps) {
  const router = useRouter();

  // Post-order review form state (Name & Email fillable + synced)
  const [reviewName, setReviewName] = useState(clientName);
  const [reviewEmail, setReviewEmail] = useState(clientEmail);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    if (clientName && !reviewName) setReviewName(clientName);
    if (clientEmail && !reviewEmail) setReviewEmail(clientEmail);
  }, [clientName, clientEmail, reviewName, reviewEmail]);

  const handleSubmitReview = async () => {
    const finalName = reviewName.trim();
    const finalEmail = reviewEmail.trim().toLowerCase();

    if (!finalName) {
      setReviewError('Please enter your name.');
      return;
    }
    if (!finalEmail || !/^\S+@\S+\.\S+$/.test(finalEmail)) {
      setReviewError('Please enter a valid Email ID to unlock 10% off.');
      return;
    }
    if (!reviewComment.trim()) {
      setReviewError('Please enter your review.');
      return;
    }

    setReviewError('');
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: finalName,
          email: finalEmail,
          rating: reviewRating,
          comment: reviewComment.trim(),
          packageName,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        unlockLocalReviewDiscount({
          code: data.discount?.code || 'REVIEW10',
          percent: data.discount?.percent || 10,
          email: finalEmail,
          name: finalName,
        });
        setReviewSubmitted(true);
      } else {
        setReviewError(data.error || 'Could not publish review.');
      }
    } catch {
      setReviewError('Network error submitting review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  // Lock background scroll while the modal is open
  useScrollLock(isOpen);

  // Close on Escape key (only when not in the loading state)
  useEffect(() => {
    if (!isOpen || status === 'loading') return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, status, onClose]);

  if (!isOpen) return null;

  const handleGoHome = () => {
    onClose();
    router.push('/?order=success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Order Status"
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto overscroll-contain bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black text-center"
      >
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        {/* Close button for non-loading state */}
        {status !== 'loading' && (
          <button
            type="button"
            onClick={onClose}
            className="group absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#85858b] hover:text-red-400 transition-colors [perspective:800px] rounded-lg"
            aria-label="Close dialog"
          >
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:[transform:rotateY(360deg)]">
              <CloseXSymbol className="w-5 h-5" />
            </span>
          </button>
        )}

        {/* ================= LOADING STATE ================= */}
        {status === 'loading' && (
          <div className="py-8 space-y-6 flex flex-col items-center">
            {/* Smooth Circling Status Spinner */}
            <div className="relative w-14 h-14 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full border-2 border-white/[0.1] border-t-[#34d399] animate-spin" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#ededed]">
                Reviewing your order…
              </h3>
              <p className="text-sm text-[#a1a1a6] max-w-sm mx-auto leading-relaxed">
                Preparing your package configuration and opening WhatsApp for direct founder kickoff.
              </p>
            </div>

            <button
              type="button"
              onClick={onCancelOrder}
              className="min-h-[40px] px-4 text-xs font-mono text-[#85858b] hover:text-[#ededed] transition-colors underline pt-2"
            >
              Cancel request
            </button>
          </div>
        )}

        {/* ================= SUCCESS STATE ================= */}
        {status === 'success' && (
          <div className="space-y-6 pt-2">
            {/* Animated Tick Symbol */}
            <div className="w-14 h-14 rounded-full bg-[#142921] border border-[#34d399]/40 text-[#34d399] flex items-center justify-center mx-auto">
              <CheckSealSymbol className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-mono text-[#34d399] font-medium">
                Order placed successfully
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed]">
                Your order is confirmed
              </h3>
              <p className="text-xs sm:text-sm text-[#a1a1a6] max-w-sm mx-auto">
                Thank you for choosing ShivamWebDesigns. Expect a response within 24–48 hours.
              </p>
            </div>

            {/* 24-48 Hours Contact Commitment Card */}
            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-left space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#ededed] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#34d399]" />
                <span>Next step: 24–48 hours review</span>
              </div>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                We will review your requirements and contact you within <strong>24–48 hours</strong> to confirm scope, milestones, and kickoff.
              </p>
            </div>

            {/* Direct WhatsApp Contact Button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 px-6 rounded-xl bg-[#34d399] hover:bg-[#4cc38a] text-[#0f0f10] font-medium text-sm flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98]"
            >
              <ChatBubbleSymbol className="w-4 h-4" />
              <span>Send message on WhatsApp</span>
              <ArrowUpRightSymbol className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* Post-Order Client Review Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-center space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#34d399] font-medium block">
                  Rate &amp; unlock 10% off next order
                </span>
                <p className="text-xs text-[#a1a1a6]">
                  Leave a quick review with your Email ID to unlock <strong className="text-[#34d399]">10% OFF (REVIEW10)</strong> in your cart.
                </p>
              </div>

              {reviewSubmitted ? (
                <div className="p-3 rounded-xl bg-[#142921] border border-[#34d399]/35 text-[#34d399] text-xs font-mono flex items-center justify-center gap-2">
                  <CheckSealSymbol className="w-4 h-4 flex-shrink-0" />
                  <span>Review live · 10% discount unlocked for {reviewEmail}</span>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  {reviewError && (
                    <p className="text-xs font-mono text-rose-400">{reviewError}</p>
                  )}

                  {/* Centered Star Rating Selection */}
                  <div className="flex flex-col items-center justify-center gap-1.5 pb-1">
                    <StarRadioRating value={reviewRating} onChange={setReviewRating} name="order-rate" size={26} />
                    <span className="text-xs font-mono text-[#a1a1a6] tabular-nums">
                      {reviewRating}.0 of 5.0 stars
                    </span>
                  </div>

                  {/* Name & Email Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                    <input
                      type="text"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="Your name *"
                      className="w-full h-11 px-3 rounded-xl bg-[#141415] border border-white/[0.08] text-[16px] sm:text-xs text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] font-mono"
                    />
                    <input
                      type="email"
                      value={reviewEmail}
                      onChange={(e) => setReviewEmail(e.target.value)}
                      placeholder="Email ID (10% off) *"
                      className="w-full h-11 px-3 rounded-xl bg-[#141415] border border-white/[0.08] text-[16px] sm:text-xs text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] font-mono"
                    />
                  </div>

                  {/* Comment input */}
                  <textarea
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share a quick note about your order or expectations..."
                    className="w-full px-3 py-2.5 rounded-xl bg-[#141415] border border-white/[0.08] text-[16px] sm:text-xs text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] resize-none font-mono"
                  />

                  <button
                    type="button"
                    disabled={submittingReview || !reviewComment.trim()}
                    onClick={handleSubmitReview}
                    className="w-full h-11 px-4 rounded-xl bg-[#ededed] hover:bg-white disabled:opacity-40 text-[#0f0f10] text-xs font-medium flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98]"
                  >
                    {submittingReview ? (
                      <span>Publishing…</span>
                    ) : (
                      <>
                        <SendPlaneSymbol className="w-3.5 h-3.5 text-[#0f0f10]" />
                        <span>Publish review &amp; unlock 10% off</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Social Media Links */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <span className="text-xs font-mono text-[#85858b] block">
                Studio channels
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3 py-1.5 rounded-lg border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] text-xs font-mono text-[#a1a1a6] hover:text-[#ededed] transition-colors flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightSymbol className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3 py-1.5 rounded-lg border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] text-xs font-mono text-[#a1a1a6] hover:text-[#ededed] transition-colors flex items-center gap-1.5"
                >
                  <span>Instagram</span>
                  <ArrowUpRightSymbol className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3 py-1.5 rounded-lg border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] text-xs font-mono text-[#a1a1a6] hover:text-[#ededed] transition-colors flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRightSymbol className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Footer Navigation Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
              <button
                type="button"
                onClick={onBuyAgain}
                className="w-full sm:w-1/2 h-11 px-4 rounded-xl border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] text-xs font-medium text-[#a1a1a6] hover:text-[#ededed] transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <ResetArcSymbol className="w-3.5 h-3.5" />
                <span>Buy again</span>
              </button>

              <button
                type="button"
                onClick={handleGoHome}
                className="w-full sm:w-1/2 h-11 px-4 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] text-xs font-medium transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <StudioFrameSymbol className="w-3.5 h-3.5" />
                <span>Go to home</span>
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={onCancelOrder}
                className="min-h-[36px] text-xs font-mono text-[#85858b] hover:text-[#ededed] transition-colors"
              >
                Cancel or discard this order
              </button>
            </div>
          </div>
        )}

        {/* ================= CANCELLED STATE ================= */}
        {status === 'cancelled' && (
          <div className="space-y-6 pt-2">
            <div className="w-14 h-14 rounded-full bg-[#19191b] border border-white/[0.08] text-[#a1a1a6] flex items-center justify-center mx-auto">
              <CloseXSymbol className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-mono text-[#85858b]">
                Order dismissed
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed]">
                Order cancelled
              </h3>
              <p className="text-xs sm:text-sm text-[#a1a1a6] max-w-sm mx-auto leading-relaxed">
                Your order was cancelled and no commitment was made. Your selected items remain saved in your browser.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-xs text-[#a1a1a6]">
              You can reopen your cart to adjust packages, edit add-ons, or proceed whenever you are ready.
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onResumeCart}
                className="w-full sm:w-1/2 h-11 px-4 rounded-xl border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] text-xs font-medium text-[#ededed] transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <span>Resume cart</span>
              </button>

              <button
                type="button"
                onClick={handleGoHome}
                className="w-full sm:w-1/2 h-11 px-4 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] text-xs font-medium transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <StudioFrameSymbol className="w-3.5 h-3.5" />
                <span>Go to home</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}