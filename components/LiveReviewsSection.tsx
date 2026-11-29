'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StarSymbol,
  ChevronLeftSymbol,
  ChevronRightSymbol,
  ShieldSealSymbol,
  ReviewQuillSymbol,
  CheckSymbol,
  CloseXSymbol,
  SendPlaneSymbol,
} from '@/components/ui/StudioSymbols';
import type { ClientReview } from '@/lib/review-store';
import { StarRadioRating } from '@/components/StarRadioRating';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

export function LiveReviewsSection() {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(5.0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // New review form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [packageName, setPackageName] = useState('Growth Website Package (₹1,999)');
  const [formError, setFormError] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
          if (data.averageRating) setAverageRating(data.averageRating);
        }
      }
    } catch (err) {
      console.warn('Failed to poll live reviews', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
    const interval = setInterval(fetchReviews, 4500);

    const handleLocalSubmit = () => {
      fetchReviews();
    };
    window.addEventListener('swd-review-submitted', handleLocalSubmit);

    return () => {
      clearInterval(interval);
      window.removeEventListener('swd-review-submitted', handleLocalSubmit);
    };
  }, [fetchReviews]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const step = Math.min(380, scrollRef.current.clientWidth * 0.85);
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setFormError('Please enter a valid Email ID to unlock your 10% cart discount.');
      return;
    }
    if (!comment.trim()) {
      setFormError('Please enter your review feedback.');
      return;
    }

    setSubmitting(true);
    setFormError('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          company: company.trim(),
          role: role.trim(),
          rating,
          comment: comment.trim(),
          packageName: packageName.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit review');
      }

      unlockLocalReviewDiscount({
        code: data.discount?.code || 'REVIEW10',
        percent: data.discount?.percent || 10,
        email: email.trim().toLowerCase(),
        name: name.trim(),
      });

      setSubmitSuccess(true);
      await fetchReviews();

      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitSuccess(false);
        setName('');
        setEmail('');
        setCompany('');
        setRole('');
        setComment('');
      }, 2200);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to publish review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#141415] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Centered Header, Stars & Review Action Layout */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.025em] text-[#ededed] leading-tight">
            What founders &amp; leaders say
          </h2>
          <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed max-w-2xl mx-auto">
            Feedback from founders, partners, and organizations who commissioned bespoke flagships with Shivam Web Designs.
          </p>

          {/* Centered Stars Rating + Action Controls */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            {/* Centered 5-Star Rating Summary */}
            <div className="inline-flex items-center justify-center gap-2.5 h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-center gap-1" aria-label={`Rated ${averageRating.toFixed(1)} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <StarSymbol key={i} filled className="w-3.5 h-3.5 text-[#34d399]" />
                ))}
              </div>
              <span className="h-3.5 w-px bg-white/[0.1]" aria-hidden="true" />
              <span className="text-xs font-mono">
                <strong className="text-[#ededed] font-medium">{averageRating.toFixed(1)}</strong>{' '}
                <span className="text-[#85858b]">/ 5.0</span>
              </span>
            </div>

            {/* Write a Review Button & Scroll Controls */}
            <div className="flex items-center justify-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] text-xs font-medium transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              >
                <ReviewQuillSymbol className="w-3.5 h-3.5 text-[#0f0f10]" />
                <span>Write a review</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleScroll('left')}
                  className="w-11 h-11 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.16] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.96]"
                  aria-label="Scroll reviews left"
                >
                  <ChevronLeftSymbol className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll('right')}
                  className="w-11 h-11 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.16] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.96]"
                  aria-label="Scroll reviews right"
                >
                  <ChevronRightSymbol className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Reviews Cards Track */}
        <div
          ref={scrollRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none overscroll-x-contain -mx-6 px-6 sm:mx-0 sm:px-0"
          style={{ scrollBehavior: 'smooth' }}
        >
          {loading && reviews.length === 0 ? (
            <div className="w-full py-16 flex items-center justify-center text-xs text-[#85858b]">
              Loading client reviews…
            </div>
          ) : (
            reviews.map((rev) => (
              <Spatial3DCard
                key={rev.id}
                intensity={4}
                className="w-[85vw] max-w-[360px] sm:w-[380px] lg:w-[410px] sm:max-w-none flex-shrink-0 snap-start p-6 sm:p-7 rounded-2xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.14] flex flex-col justify-between group shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color] duration-200"
              >
                <div className="relative z-20">
                  {/* Centered 5 Stars Header */}
                  <div className="flex flex-col items-center justify-center gap-2 pb-4 mb-5 border-b border-white/[0.06]">
                    <div
                      className="flex items-center justify-center gap-1.5"
                      aria-label={`Rated ${rev.rating} out of 5 stars`}
                    >
                      {[...Array(5)].map((_, idx) => (
                        <StarSymbol
                          key={idx}
                          filled={idx < rev.rating}
                          className={`w-4 h-4 ${
                            idx < rev.rating ? 'text-[#34d399]' : 'text-[#2e2e32]'
                          }`}
                        />
                      ))}
                    </div>

                    {rev.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#34d399]">
                        <ShieldSealSymbol className="w-3.5 h-3.5" />
                        <span>Verified client</span>
                      </span>
                    )}
                  </div>

                  {/* Review Quote */}
                  <blockquote className="text-sm sm:text-[15px] text-[#ededed] leading-relaxed mb-6 line-clamp-5 text-center sm:text-left">
                    &ldquo;{rev.comment}&rdquo;
                  </blockquote>
                </div>

                {/* Reviewer & Package */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 relative z-20">
                  <div className="min-w-0">
                    <h4 className="text-sm font-medium text-[#ededed] tracking-tight leading-tight truncate">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-[#85858b] mt-0.5 truncate">
                      {rev.role && rev.company
                        ? `${rev.role}, ${rev.company}`
                        : rev.company || rev.role || 'Client Founder'}
                    </p>
                  </div>

                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#141415] border border-white/[0.08] text-[#a1a1a6] flex-shrink-0 max-w-[140px] truncate">
                    {rev.packageName?.split('(')[0].trim() || 'Web Build'}
                  </span>
                </div>
              </Spatial3DCard>
            ))
          )}
        </div>

        {/* Scroll Helper Hint on Mobile */}
        <div className="flex items-center justify-between pt-3 text-xs text-[#85858b] sm:hidden">
          <span>Swipe horizontally to explore</span>
          <span className="text-[#34d399] font-medium tabular-nums">{reviews.length} reviews</span>
        </div>
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share your review"
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#141415] border border-white/[0.08] p-6 sm:p-8 shadow-2xl shadow-black space-y-5">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="group absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#85858b] hover:text-red-400 transition-colors rounded-lg [perspective:800px]"
              aria-label="Close review modal"
            >
              <span className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:[transform:rotateY(360deg)]">
                <CloseXSymbol className="w-5 h-5" />
              </span>
            </button>

            <div className="space-y-1.5 text-center pt-1">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#ededed]">
                Share your experience
              </h3>
              <p className="text-xs sm:text-sm text-[#a1a1a6]">
                Your review publishes live on the studio showcase.
              </p>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#142921] border border-[#34d399]/40 text-[#34d399] flex items-center justify-center mx-auto">
                  <CheckSymbol className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-medium text-[#ededed]">
                  Review published · 10% discount unlocked
                </h4>
                <p className="text-xs sm:text-sm text-[#a1a1a6]">
                  Code <span className="text-[#34d399] font-mono">REVIEW10</span> is active for your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                {formError && (
                  <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs">
                    {formError}
                  </div>
                )}

                {/* Centered Rating Stars Selection */}
                <div className="flex flex-col items-center justify-center text-center gap-2 pb-4 border-b border-white/[0.08]">
                  <span className="text-xs font-medium text-[#ededed]">
                    Rate your experience ({rating}.0 / 5.0)
                  </span>
                  <StarRadioRating value={rating} onChange={setRating} name="modal-rate" />
                  <span className="text-xs text-[#34d399]">
                    Includes 10% off your next build with email
                  </span>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="modal-rev-name" className="block text-xs text-[#a1a1a6] mb-1">
                      Your name *
                    </label>
                    <input
                      id="modal-rev-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Liam Sterling"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-rev-email" className="block text-xs text-[#a1a1a6] mb-1">
                      Email ID (10% off) *
                    </label>
                    <input
                      id="modal-rev-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                </div>

                {/* Company & Role */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="modal-rev-company" className="block text-xs text-[#a1a1a6] mb-1">
                      Company / brand
                    </label>
                    <input
                      id="modal-rev-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Dynamics"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-rev-role" className="block text-xs text-[#a1a1a6] mb-1">
                      Role / title
                    </label>
                    <input
                      id="modal-rev-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Founder"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                    />
                  </div>
                </div>

                {/* Commission Package */}
                <div>
                  <label htmlFor="modal-rev-pkg" className="block text-xs text-[#a1a1a6] mb-1">
                    Package / project
                  </label>
                  <select
                    id="modal-rev-pkg"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm focus:outline-none focus:border-[#34d399]"
                  >
                    <option value="Starter Flagship (₹999)">Starter Flagship (₹999)</option>
                    <option value="Growth Website Package (₹1,999)">Growth Website Package (₹1,999)</option>
                    <option value="Pro Website Bundle (₹2,999)">Pro Website Bundle (₹2,999)</option>
                    <option value="Spatial 3D Business Card">Spatial 3D Business Card</option>
                    <option value="Custom Enterprise Flagship">Custom Enterprise Flagship</option>
                  </select>
                </div>

                {/* Review Text */}
                <div>
                  <label htmlFor="modal-rev-comment" className="block text-xs text-[#a1a1a6] mb-1">
                    Your review *
                  </label>
                  <textarea
                    id="modal-rev-comment"
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share how your website performs, response from clients, or speed of delivery..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] resize-none"
                  />
                </div>

                {/* Centered Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] font-medium text-sm flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98] disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Publishing…</span>
                  ) : (
                    <>
                      <SendPlaneSymbol className="w-4 h-4 text-[#0f0f10]" />
                      <span>Publish review live</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
