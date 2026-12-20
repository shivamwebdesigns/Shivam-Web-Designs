'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  StarSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';
import type { ClientReview } from '@/lib/review-store';

interface LiveReviewsSectionProps {
  /** On homepage show up to 3 latest reviews; on /reviews show all */
  limit?: number;
}

export function LiveReviewsSection({ limit = 3 }: LiveReviewsSectionProps) {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);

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

  const uniqueReviews = Array.from(
    new Map(reviews.map((r) => [String(r.id), r])).values()
  );
  const visibleReviews = limit > 0 ? uniqueReviews.slice(0, limit) : uniqueReviews;

  return (
    <section
      id="reviews-wall"
      className="relative py-16 sm:py-24 border-t border-[#777777]/25"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
              Client &amp; studio reviews
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Share your experience. Every honest review unlocks a single-use 10% reward regardless of rating.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {limit > 0 ? (
              <Link
                href="/reviews#write-review"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
              >
                Share your experience
              </Link>
            ) : (
              <a
                href="#write-review"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
              >
                Share your experience
              </a>
            )}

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
                className="min-h-[256px] rounded-2xl bg-[#080808] border border-[#777777]/25 animate-pulse p-7"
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
            {visibleReviews.map((review, idx) => (
              <article
                key={review.id}
                data-reveal-item
                style={{ '--reveal-delay': `${(idx % 3) * 70}ms` } as React.CSSProperties}
                className="rounded-2xl bg-[#080808] border border-[#777777]/30 hover:border-[#FFFFFF]/45 p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 text-center"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-center">
                    <div
                      role="img"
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
    </section>
  );
}
