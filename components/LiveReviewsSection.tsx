'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  StarSymbol,
  ShieldSealSymbol,
  ArrowRightSymbol,
  CheckSymbol,
  CloseXSymbol,
  SendPlaneSymbol,
} from '@/components/ui/StudioSymbols';
import type { ClientReview } from '@/lib/review-store';
import { StarRadioRating } from '@/components/StarRadioRating';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';
import { SectionChessPiece } from '@/components/chess/SectionChessPiece';

interface LiveReviewsSectionProps {
  /** On homepage show up to 6 latest reviews; on /reviews show all */
  limit?: number;
}

export function LiveReviewsSection({ limit = 6 }: LiveReviewsSectionProps) {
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
      id="reviews"
      className="relative py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex items-center gap-5 max-w-2xl">
            <SectionChessPiece piece="pawn" />
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white leading-tight">
                Client &amp; studio reviews
              </h2>
              <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                Genuine published reviews only. Every honest review unlocks 10% off (<span className="font-mono text-white">REVIEW10</span>) regardless of rating.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitSuccess(false);
                setFormError('');
                setIsModalOpen(true);
              }}
              className="min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium transition-colors"
            >
              Write a Review
            </button>

            {limit > 0 && (
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 text-xs font-medium text-white transition-colors"
              >
                <span>View All Reviews</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-48 rounded-2xl bg-[#111111] border border-white/10 animate-pulse p-6"
              />
            ))}
          </div>
        ) : visibleReviews.length === 0 ? (
          <div className="rounded-2xl bg-[#080808] border border-white/10 p-10 text-center space-y-3">
            <p className="text-base font-medium text-white">No published reviews yet</p>
            <p className="text-sm text-[#777777] max-w-md mx-auto">
              Be the first to share your honest experience working with ShivamWebDesigns.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl bg-black/45 backdrop-blur-md border border-white/15 hover:border-white/30 p-6 flex flex-col justify-between space-y-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <StarSymbol
                          key={idx}
                          filled={idx < (review.rating || 5)}
                          className={`w-3.5 h-3.5 ${
                            idx < (review.rating || 5) ? 'text-white' : 'text-[#1C1C1C]'
                          }`}
                        />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#D0D0D0]">
                        <ShieldSealSymbol className="w-3.5 h-3.5 text-white" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#F5F5F5] leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{review.name}</p>
                    <p className="text-xs text-[#777777] truncate">
                      {[review.role, review.company].filter(Boolean).join(' · ') || 'Client'}
                    </p>
                  </div>
                  {review.packageName && (
                    <span className="text-[10px] font-mono text-[#777777] truncate max-w-[120px]">
                      {review.packageName.split(' ')[0]}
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#080808] border border-white/15 p-6 sm:p-8 shadow-2xl max-h-[90dvh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <h3 id="review-modal-title" className="text-xl font-medium text-white">
                  Submit a Review
                </h3>
                <p className="text-xs text-[#777777] mt-0.5">
                  Any honest rating unlocks 10% off (REVIEW10) in Your Orders.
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

                <div>
                  <label className="block text-xs font-mono text-[#D0D0D0] mb-1.5">
                    Rating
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
