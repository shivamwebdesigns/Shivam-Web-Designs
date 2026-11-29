
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StarSymbol,
  ShieldSealSymbol,
  ReviewQuillSymbol,
  CheckSymbol,
  CloseXSymbol,
  SendPlaneSymbol,
} from '@/components/ui/StudioSymbols';
import type { ClientReview } from '@/lib/review-store';
import { StarRadioRating } from '@/components/StarRadioRating';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

export function LiveReviewsSection() {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Review form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [packageName, setPackageName] = useState(
    'Growth Website Package (₹1,999)',
  );
  const [formError, setFormError] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews', {
        cache: 'no-store',
      });

      if (res.ok) {
        const data = await res.json();

        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      }
    } catch (err) {
      console.warn('Failed to poll live reviews', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Remove duplicate API entries using their review IDs.
  // Do not duplicate the array for the scrolling animation.
  const seenReviewIds = new Set<string>();

  const displayReviews = reviews.filter((review) => {
    const reviewId = String(review.id);

    if (seenReviewIds.has(reviewId)) {
      return false;
    }

    seenReviewIds.add(reviewId);
    return true;
  });

  useEffect(() => {
    fetchReviews();

    const interval = setInterval(fetchReviews, 4500);

    const handleLocalSubmit = () => {
      fetchReviews();
    };

    window.addEventListener(
      'swd-review-submitted',
      handleLocalSubmit,
    );

    return () => {
      clearInterval(interval);
      window.removeEventListener(
        'swd-review-submitted',
        handleLocalSubmit,
      );
    };
  }, [fetchReviews]);

  // Move through reviews once. Stop at the end instead of repeating.
  useEffect(() => {
    const el = scrollRef.current;

    if (!el || displayReviews.length <= 1) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced || isPaused || isModalOpen) return;

    let rafId = 0;
    let lastTime = performance.now();

    const speedPxPerSec = 24;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;

      if (maxScroll > 0 && el.scrollLeft < maxScroll - 1) {
        el.scrollLeft = Math.min(
          maxScroll,
          el.scrollLeft + speedPxPerSec * dt,
        );

        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafId);
  }, [displayReviews.length, isPaused, isModalOpen]);

  const handleSubmitReview = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }

    if (
      !email.trim() ||
      !/^\S+@\S+\.\S+$/.test(email.trim())
    ) {
      setFormError(
        'Please enter a valid Email ID to unlock your 10% cart discount.',
      );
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
        headers: {
          'Content-Type': 'application/json',
        },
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
        throw new Error(
          data.error || 'Failed to submit review',
        );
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
      setFormError(
        err instanceof Error
          ? err.message
          : 'Failed to publish review. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#141415] py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-2xl space-y-4 text-center sm:mb-12">
          <h2 className="text-3xl font-medium leading-tight tracking-[-0.025em] text-[#ededed] sm:text-4xl">
            What founders &amp; leaders say
          </h2>

          <p className="text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
            Verified experiences from founders and brands who launched with ShivamWebDesigns.
          </p>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#ededed] px-6 text-xs font-medium text-[#0f0f10] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98]"
            >
              <ReviewQuillSymbol className="h-3.5 w-3.5 text-[#0f0f10]" />
              <span>Write a review</span>
            </button>
          </div>
        </div>

        {/* Live reviews — each review appears only once */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => {
            window.setTimeout(() => setIsPaused(false), 1800);
          }}
          className={`-mx-6 flex gap-5 overflow-x-auto px-6 pb-4 pt-2 scrollbar-none sm:mx-0 sm:px-0 ${displayReviews.length <= 1 ? 'justify-center' : ''
            }`}
        >
          {loading && displayReviews.length === 0 ? (
            <div className="flex w-full items-center justify-center py-12 text-xs text-[#85858b]">
              Loading client reviews…
            </div>
          ) : displayReviews.length === 0 ? (
            <div className="w-full py-12 text-center text-xs text-[#85858b]">
              No reviews yet. Be the first to share your experience.
            </div>
          ) : (
            displayReviews.map((rev) => {
              const isAgencyFounder =
                rev.company?.trim().toLowerCase() ===
                'shivamwebdesigns';

              const reviewerDescription = isAgencyFounder
                ? 'Founder of ShivamWebDesigns'
                : rev.role && rev.company
                  ? `${rev.role}, ${rev.company}`
                  : rev.company || rev.role || 'Trusted Client';

              return (
                <article
                  key={rev.id}
                  className="flex w-[82vw] max-w-[340px] flex-shrink-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/[0.18] hover:bg-[#212124] hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:w-[370px] sm:max-w-none sm:p-7"
                >
                  <div>
                    {/* Star rating */}
                    <div className="mb-4 flex flex-col items-center justify-center gap-1.5 border-b border-white/[0.06] pb-4">
                      <div
                        className="flex items-center justify-center gap-1.5"
                        aria-label={`Rated ${rev.rating} out of 5 stars`}
                      >
                        {[...Array(5)].map((_, sIdx) => (
                          <StarSymbol
                            key={sIdx}
                            filled={sIdx < rev.rating}
                            className={`h-4 w-4 ${sIdx < rev.rating
                              ? 'text-[#34d399]'
                              : 'text-[#2e2e32]'
                              }`}
                          />
                        ))}
                      </div>

                      {rev.verified && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#34d399]">
                          <ShieldSealSymbol className="h-3.5 w-3.5" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>

                    {/* Review text */}
                    <blockquote className="mb-5 line-clamp-5 text-center text-sm leading-relaxed text-[#ededed] sm:text-left sm:text-[15px]">
                      &ldquo;{rev.comment}&rdquo;
                    </blockquote>
                  </div>

                  {/* Reviewer identity */}
                  <div className="border-t border-white/[0.06] pt-4 text-center sm:text-left">
                    <h3 className="truncate text-sm font-medium leading-tight tracking-tight text-[#ededed]">
                      {rev.name}
                    </h3>

                    <p className="mt-0.5 truncate text-xs text-[#85858b]">
                      {reviewerDescription}
                    </p>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share your review"
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div className="relative max-h-[90dvh] w-full max-w-lg space-y-5 overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.08] bg-[#141415] p-4 shadow-2xl shadow-black sm:p-8">

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="group absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-[#85858b] transition-colors hover:text-red-400 [perspective:800px]"
              aria-label="Close review modal"
            >
              <span className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:[transform:rotateY(360deg)]">
                <CloseXSymbol className="h-5 w-5" />
              </span>
            </button>

            <div className="space-y-1.5 pt-1 text-center">
              <h3 className="text-xl font-medium tracking-tight text-[#ededed] sm:text-2xl">
                Share your experience
              </h3>

              <p className="text-xs text-[#a1a1a6] sm:text-sm">
                Your review publishes live on the studio showcase.
              </p>
            </div>

            {submitSuccess ? (
              <div className="space-y-3 py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#34d399]/40 bg-[#142921] text-[#34d399]">
                  <CheckSymbol className="h-6 w-6" />
                </div>

                <h4 className="text-lg font-medium text-[#ededed]">
                  Review published · 10% discount unlocked
                </h4>

                <p className="text-xs text-[#a1a1a6] sm:text-sm">
                  Code{' '}
                  <span className="font-mono text-[#34d399]">
                    REVIEW10
                  </span>{' '}
                  is active for your email.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitReview}
                className="space-y-4"
              >
                {formError && (
                  <div className="rounded-xl border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-300">
                    {formError}
                  </div>
                )}

                {/* Rating */}
                <div className="flex flex-col items-center justify-center gap-2 border-b border-white/[0.08] pb-4 text-center">
                  <span className="text-xs font-medium text-[#ededed]">
                    Rate your experience
                  </span>

                  <StarRadioRating
                    value={rating}
                    onChange={setRating}
                    name="modal-rate"
                  />

                  <span className="text-xs text-[#34d399]">
                    Includes 10% off your next build with email
                  </span>
                </div>

                {/* Name and email */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-rev-name"
                      className="mb-1 block text-xs text-[#a1a1a6]"
                    >
                      Your name *
                    </label>

                    <input
                      id="modal-rev-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Liam Sterling"
                      className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 text-[16px] text-[#ededed] placeholder:text-[#66666d] focus:border-[#34d399] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-rev-email"
                      className="mb-1 block text-xs text-[#a1a1a6]"
                    >
                      Email ID (10% off) *
                    </label>

                    <input
                      id="modal-rev-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 text-[16px] text-[#ededed] placeholder:text-[#66666d] focus:border-[#34d399] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                {/* Company and role */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-rev-company"
                      className="mb-1 block text-xs text-[#a1a1a6]"
                    >
                      Company / brand
                    </label>

                    <input
                      id="modal-rev-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Dynamics"
                      className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 text-[16px] text-[#ededed] placeholder:text-[#66666d] focus:border-[#34d399] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-rev-role"
                      className="mb-1 block text-xs text-[#a1a1a6]"
                    >
                      Role / title
                    </label>

                    <input
                      id="modal-rev-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Founder"
                      className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 text-[16px] text-[#ededed] placeholder:text-[#66666d] focus:border-[#34d399] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                {/* Package */}
                <div>
                  <label
                    htmlFor="modal-rev-pkg"
                    className="mb-1 block text-xs text-[#a1a1a6]"
                  >
                    Package / project
                  </label>

                  <select
                    id="modal-rev-pkg"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 text-[16px] text-[#ededed] focus:border-[#34d399] focus:outline-none sm:text-sm"
                  >
                    <option value="Starter Flagship (₹999)">
                      Starter Flagship (₹999)
                    </option>

                    <option value="Growth Website Package (₹1,999)">
                      Growth Website Package (₹1,999)
                    </option>

                    <option value="Pro Website Bundle (₹2,999)">
                      Pro Website Bundle (₹2,999)
                    </option>

                    <option value="Spatial 3D Business Card">
                      Spatial 3D Business Card
                    </option>

                    <option value="Custom Enterprise Flagship">
                      Custom Enterprise Flagship
                    </option>
                  </select>
                </div>

                {/* Review */}
                <div>
                  <label
                    htmlFor="modal-rev-comment"
                    className="mb-1 block text-xs text-[#a1a1a6]"
                  >
                    Your review *
                  </label>

                  <textarea
                    id="modal-rev-comment"
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share how your website performs, response from clients, or speed of delivery..."
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 py-2.5 text-[16px] text-[#ededed] placeholder:text-[#66666d] focus:border-[#34d399] focus:outline-none sm:text-sm"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#ededed] text-sm font-medium text-[#0f0f10] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Publishing…</span>
                  ) : (
                    <>
                      <SendPlaneSymbol className="h-4 w-4 text-[#0f0f10]" />
                      <span>Publish review</span>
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
