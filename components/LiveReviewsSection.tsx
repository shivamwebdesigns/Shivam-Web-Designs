'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  StarSymbol,
  ArrowRightSymbol,
  CheckSymbol,
  CloseXSymbol,
  SendPlaneSymbol,
} from '@/components/ui/StudioSymbols';
import type { ClientReview } from '@/lib/review-store';
import { StarRadioRating } from '@/components/StarRadioRating';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

interface LiveReviewsSectionProps {
  /** On homepage show up to 6 latest reviews; on /reviews show all */
  limit?: number;
}

export function LiveReviewsSection({ limit = 3 }: LiveReviewsSectionProps) {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [packageName, setPackageName] = useState('Growth Website Package (₹1,999)');
  const [formError, setFormError] = useState('');

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      }
    } catch {
      // Keep existing state on transient error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
    const handleLocalSubmit = () => fetchReviews();
    window.addEventListener('swd-review-submitted', handleLocalSubmit);
    return () => window.removeEventListener('swd-review-submitted', handleLocalSubmit);
  }, [fetchReviews]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen]);

  const uniqueReviews = Array.from(
    new Map(reviews.map((r) => [String(r.id), r])).values()
  );
  const visibleReviews = limit > 0 ? uniqueReviews.slice(0, limit) : uniqueReviews;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (comment.trim().length < 5) {
      setFormError('Please share at least a short sentence in your review.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          role: role.trim(),
          rating,
          comment: comment.trim(),
          packageName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Could not submit review.');
        return;
      }

      unlockLocalReviewDiscount({
        email: email.trim().toLowerCase(),
        code: data.discount?.code || 'REVIEW10',
        percent: data.discount?.percent || 10,
      });

      setSubmitSuccess(true);
      window.dispatchEvent(new Event('swd-review-submitted'));
      await fetchReviews();
    } catch {
      setFormError('Network error while submitting your review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews-wall"
      className="relative py-16 sm:py-24 border-t border-[#777777]/25"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono text-[#777777] uppercase tracking-wider block">
              Verified Feedback
            </span>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
              Client &amp; studio reviews
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Share your experience. Every honest review unlocks a single-use 10% reward regardless of rating.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitSuccess(false);
                setFormError('');
                setIsModalOpen(true);
              }}
              className="min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
            >
              Share your experience
            </button>

            {limit > 0 && (
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] hover:border-[#FFFFFF] border border-[#777777]/40 text-xs font-medium text-[#FFFFFF] transition-colors"
              >
                <span>Show all reviews</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-56 rounded-2xl bg-[#080808] border border-[#777777]/25 animate-pulse p-7"
              />
            ))}
          </div>
        ) : visibleReviews.length === 0 ? (
          <div className="rounded-2xl bg-[#080808] border border-[#777777]/30 p-12 text-center space-y-3">
            <p className="text-base font-medium text-[#FFFFFF]">No published reviews yet</p>
            <p className="text-sm text-[#777777] max-w-md mx-auto">
              Be the first to share your honest experience working with ShivamWebDesigns.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl bg-[#080808] border border-[#777777]/30 hover:border-[#FFFFFF]/45 p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 text-center"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-center">
                    <div
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF]/[0.03] border border-[#777777]/25"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <StarSymbol
                          key={idx}
                          filled={idx < (review.rating || 5)}
                          className={`w-4 h-4 ${
                            idx < (review.rating || 5) ? 'text-[#FACC15]' : 'text-[#777777]/35'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#FFFFFF]/90 leading-[1.7]">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-5 border-t border-[#777777]/25 flex flex-col items-center gap-1.5">
                  <p className="text-sm font-medium text-[#FFFFFF] truncate max-w-full">{review.name}</p>
                  <p className="text-xs text-[#777777] truncate max-w-full">
                    {[review.role, review.company].filter(Boolean).join(' · ') || 'Client'}
                  </p>
                  {review.packageName && (
                    <span className="mt-1 text-[11px] font-mono text-[#777777] truncate max-w-full">
                      {review.packageName}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Review Submission Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#080808] border border-white/15 p-6 sm:p-8 shadow-2xl max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <h3 id="review-modal-title" className="text-xl font-medium text-white">
                  Share your experience
                </h3>
                <p className="text-xs text-[#777777] mt-0.5">
                  Any honest rating unlocks a single-use 10% promo code.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white"
                aria-label="Close review modal"
              >
                <CloseXSymbol className="w-4 h-4" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-white text-black mx-auto flex items-center justify-center">
                  <CheckSymbol className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-medium text-white">Thank you for your feedback</h4>
                <p className="text-sm text-[#D0D0D0]">
                  Your review is published and <span className="font-mono text-white">REVIEW10</span> (10% off) is unlocked for <span className="font-mono">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="min-h-[44px] px-6 rounded-xl bg-white text-black text-xs font-medium"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 pt-5">
                {formError && (
                  <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-xs text-red-200">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="rev-name" className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#111111] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-email" className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="rev-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#111111] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="rev-company" className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                      Company (optional)
                    </label>
                    <input
                      id="rev-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#111111] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-role" className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                      Role (optional)
                    </label>
                    <input
                      id="rev-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#111111] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center text-center py-2">
                  <label className="block text-xs font-mono text-[#D0D0D0] mb-2">
                    Your Rating
                  </label>
                  <StarRadioRating value={rating} onChange={setRating} />
                </div>

                <div>
                  <label htmlFor="rev-pkg" className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                    Package / Service
                  </label>
                  <select
                    id="rev-pkg"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#111111] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-white/50"
                  >
                    <option value="Starter Website Package (₹999)">Starter Website Package (₹999)</option>
                    <option value="Growth Website Package (₹1,999)">Growth Website Package (₹1,999)</option>
                    <option value="Pro Website Package (₹2,999)">Pro Website Package (₹2,999)</option>
                    <option value="Custom / Consultation">Custom / Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rev-comment" className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    id="rev-comment"
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your honest experience..."
                    className="w-full p-3.5 rounded-xl bg-[#111111] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-white/50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] rounded-xl bg-white hover:bg-[#F5F5F5] disabled:opacity-50 text-black text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <SendPlaneSymbol className="w-4 h-4" />
                  <span>{submitting ? 'Publishing...' : 'Publish Review'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
