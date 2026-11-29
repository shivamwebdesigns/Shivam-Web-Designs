'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  XCircle,
  MessageSquare,
  Home,
  RotateCcw,
  ExternalLink,
  X,
  Star,
  Send,
} from 'lucide-react';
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
            className="absolute top-4 right-4 w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* ================= LOADING STATE ================= */}
        {status === 'loading' && (
          <div className="py-8 space-y-6 flex flex-col items-center">
            {/* Smooth Circling Status Spinner */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-2 border-neutral-800 border-t-white animate-spin" />
              <div className="absolute w-8 h-8 rounded-full bg-white/10 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Reviewing Your Order…
              </h3>
              <p className="text-sm text-neutral-400 max-w-sm mx-auto leading-relaxed">
                Preparing your package configuration and opening WhatsApp for direct founder kickoff.
              </p>
            </div>

            <button
              type="button"
              onClick={onCancelOrder}
              className="text-xs font-mono text-neutral-400 hover:text-white transition-colors underline pt-2"
            >
              Cancel request
            </button>
          </div>
        )}

        {/* ================= SUCCESS STATE ================= */}
        {status === 'success' && (
          <div className="space-y-6 pt-2">
            {/* Animated Tick Symbol with Spring Bounce */}
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-950/50">
              <CheckCircle2 className="w-9 h-9 text-emerald-400" />
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                Order Placed Successfully
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Your Order was Placed Successfully
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-sm mx-auto">
                Thank you for choosing ShivamWebDesigns! Wait for 24–48 hours, we&apos;ll be reaching out soon.
              </p>
            </div>

            {/* 24-48 Hours Contact Commitment Card */}
            <div className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 text-left space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-white font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Next Step: 24–48 Hours Review</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                We will review your requirements and contact you within <strong>24–48 hours</strong> to confirm scope, milestones, and start the kickoff process.
              </p>
            </div>

            {/* Direct WhatsApp Contact Button (Bypasses popup blocker) */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-950/50 active:scale-98 transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Send Message on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* Post-Order Client Review Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 text-left space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
                  ★ Rate &amp; Unlock 10% Off Next Order
                </span>
                <span className="text-[10px] font-mono text-neutral-500">Live Studio Feed</span>
              </div>
              <p className="text-xs text-neutral-300 font-light">
                Leave a quick review with your Email ID to unlock <strong className="text-emerald-400">10% OFF (REVIEW10)</strong> in your cart!
              </p>

              {reviewSubmitted ? (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>✓ Review live! 10% Discount (REVIEW10) unlocked for {reviewEmail}.</span>
                </div>
              ) : (
                <div className="space-y-2.5 pt-1">
                  {reviewError && (
                    <p className="text-[11px] font-mono text-rose-400">{reviewError}</p>
                  )}

                  {/* Star Rating Selection (Interactive CSS Star Radio Pattern) */}
                  <div className="flex items-center gap-3">
                    <StarRadioRating value={reviewRating} onChange={setReviewRating} name="order-rate" />
                    <span className="text-xs font-mono text-neutral-400">
                      {reviewRating} of 5 Stars
                    </span>
                  </div>

                  {/* Name & Email Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full px-3 py-2 rounded-xl bg-black/60 border border-neutral-800 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                    <input
                      type="email"
                      value={reviewEmail}
                      onChange={(e) => setReviewEmail(e.target.value)}
                      placeholder="Email ID (10% Off) *"
                      className="w-full px-3 py-2 rounded-xl bg-black/60 border border-neutral-800 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>

                  {/* Comment input */}
                  <textarea
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share a quick note about your order or expectations..."
                    className="w-full px-3 py-2 rounded-xl bg-black/60 border border-neutral-800 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-emerald-500 resize-none font-mono"
                  />

                  <button
                    type="button"
                    disabled={submittingReview || !reviewComment.trim()}
                    onClick={handleSubmitReview}
                    className="w-full py-2.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 disabled:opacity-40 border border-neutral-700 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98"
                  >
                    {submittingReview ? (
                      <span>Publishing…</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Publish Review &amp; Unlock 10% Off</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Social Media Links as Buttons */}
            <div className="space-y-2 pt-1 border-t border-neutral-900">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">
                Connect Directly Across Our Channels
              </span>
              <div className="flex items-center justify-center gap-2">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 text-xs font-mono text-neutral-300 hover:text-white transition-all flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 text-xs font-mono text-neutral-300 hover:text-white transition-all flex items-center gap-1.5"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 text-xs font-mono text-neutral-300 hover:text-white transition-all flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Footer Navigation Buttons: Buy Again & Go to Home */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-neutral-900">
              <button
                type="button"
                onClick={onBuyAgain}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-neutral-800 bg-neutral-900/80 hover:bg-neutral-800 text-xs font-mono text-neutral-300 hover:text-white transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Buy Again</span>
              </button>

              <button
                type="button"
                onClick={handleGoHome}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 active:scale-98 shadow-md shadow-white/10"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Go to Home</span>
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={onCancelOrder}
                className="text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
              >
                Cancel or discard this order
              </button>
            </div>
          </div>
        )}

        {/* ================= CANCELLED STATE ================= */}
        {status === 'cancelled' && (
          <div className="space-y-6 pt-2">
            <div className="w-16 h-16 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 flex items-center justify-center mx-auto">
              <XCircle className="w-9 h-9 text-neutral-400" />
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                Order Dismissed
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Order Cancelled
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-sm mx-auto leading-relaxed">
                Your order was cancelled and no commitment was made. Your selected items remain saved as an active draft in your browser.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 text-xs text-neutral-400">
              You can reopen your cart to adjust packages, edit add-ons, or proceed whenever you are ready.
            </div>

            {/* Actions for Cancelled State */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onResumeCart}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-xs font-mono text-white transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <span>Resume Cart</span>
              </button>

              <button
                type="button"
                onClick={handleGoHome}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Go to Home</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}