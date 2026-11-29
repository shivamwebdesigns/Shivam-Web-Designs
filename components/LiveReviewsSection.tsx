'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Check,
  X,
  Send,
} from 'lucide-react';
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
  const [packageName, setPackageName] = useState('Growth Website Package (₹1,998)');
  const [formError, setFormError] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch reviews from live API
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
    // Live real-time polling every 4.5 seconds
    const interval = setInterval(fetchReviews, 4500);

    // Listen to local post-order review events
    const handleLocalSubmit = () => {
      fetchReviews();
    };
    window.addEventListener('swd-review-submitted', handleLocalSubmit);

    return () => {
      clearInterval(interval);
      window.removeEventListener('swd-review-submitted', handleLocalSubmit);
    };
  }, [fetchReviews]);

  // Scroll controls
  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -380 : 380;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  // Submit review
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-medium tracking-wide text-[#85858b]">
                Client Endorsements
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs bg-[#19191b] border border-white/[0.08] text-[#34d399] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
                Live feed
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#ededed] mb-3">
              What founders &amp; leaders say
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
              Feedback from founders, partners, and organizations who commissioned bespoke flagships with Shivam Web Designs.
            </p>
          </div>

          {/* Action Row & Carousel Navigation */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Average Rating Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#19191b] border border-white/[0.08] text-xs tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#34d399] text-[#34d399]" />
              <span className="font-medium text-[#ededed]">{averageRating.toFixed(1)}</span>
              <span className="text-[#85858b]">/ 5.0</span>
            </div>

            {/* Write a Review Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.16] text-xs font-medium text-[#ededed] transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#34d399]" />
              <span>Write a review</span>
            </button>

            {/* Scroll Navigation Arrows */}
            <div className="flex items-center gap-1.5 pl-2 border-l border-white/[0.08]">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="w-9 h-9 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.16] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96]"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="w-9 h-9 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.16] text-[#a1a1a6] hover:text-[#ededed] flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96]"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Reviews Cards Track */}
        <div
          ref={scrollRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none overscroll-x-contain -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollBehavior: 'smooth' }}
        >
          {loading && reviews.length === 0 ? (
            <div className="w-full py-16 flex items-center justify-center text-xs text-[#85858b]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] mr-2" />
              Loading client reviews…
            </div>
          ) : (
            reviews.map((rev) => (
              <Spatial3DCard
                key={rev.id}
                intensity={4}
                className="w-[320px] sm:w-[380px] lg:w-[420px] flex-shrink-0 snap-start p-6 sm:p-7 rounded-2xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.14] flex flex-col justify-between group shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color] duration-200"
              >
                {/* Rating Stars & Verified Pill */}
                <div className="relative z-20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < rev.rating
                              ? 'text-[#34d399] fill-[#34d399]'
                              : 'text-[#2e2e32] fill-[#2e2e32]'
                          }`}
                        />
                      ))}
                    </div>

                    {rev.verified && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs bg-[#141415] border border-white/[0.08] text-[#34d399] font-medium">
                        <ShieldCheck className="w-3 h-3 text-[#34d399]" />
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Review Quote */}
                  <blockquote className="text-sm sm:text-[15px] text-[#ededed] leading-relaxed mb-6 line-clamp-5">
                    &ldquo;{rev.comment}&rdquo;
                  </blockquote>
                </div>

                {/* Reviewer & Commission Tier */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4 relative z-20">
                  <div>
                    <h4 className="text-sm font-medium text-[#ededed] tracking-tight leading-tight">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-[#85858b] mt-0.5 truncate max-w-[200px]">
                      {rev.role && rev.company
                        ? `${rev.role}, ${rev.company}`
                        : rev.company || rev.role || 'Client Founder'}
                    </p>
                  </div>

                  <span className="text-xs px-2.5 py-1 rounded-md bg-[#141415] border border-white/[0.08] text-[#a1a1a6] flex-shrink-0">
                    {rev.packageName || 'Web Commission'}
                  </span>
                </div>
              </Spatial3DCard>
            ))
          )}
        </div>

        {/* Scroll Helper Hint on Mobile */}
        <div className="flex items-center justify-between pt-3 text-xs text-[#85858b] sm:hidden">
          <span>Swipe horizontally to explore</span>
          <span className="text-[#34d399] font-medium tabular-nums">{reviews.length} verified</span>
        </div>
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-[#141415] border border-white/[0.08] p-6 sm:p-8 shadow-2xl shadow-black space-y-5">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
                Public Review Submission
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Share Your Experience
              </h3>
              <p className="text-xs text-neutral-400 font-light">
                Your feedback publishes live on the studio showcase and directly informs future sprint iterations.
              </p>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
                <h4 className="text-lg font-bold text-white">Review Published · 10% Off Unlocked!</h4>
                <p className="text-xs text-neutral-400">
                  Your 10% cart discount (<span className="text-emerald-400 font-mono">REVIEW10</span>) is now active for your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                {formError && (
                  <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs">
                    {formError}
                  </div>
                )}

                {/* Rating Stars Selection (Interactive CSS Star Radio Pattern) */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-900">
                  <div>
                    <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Rating (1–5 Stars)
                    </label>
                    <span className="text-[11px] font-mono text-emerald-400">
                      ★ Unlocks 10% Cart Discount
                    </span>
                  </div>
                  <StarRadioRating value={rating} onChange={setRating} name="modal-rate" />
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Liam Sterling"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs font-mono placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Email ID (10% Off) *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs font-mono placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Company & Role */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Dynamics"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs font-mono placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                      Role / Title
                    </label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Founder & CTO"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs font-mono placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Commission Package */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                    Package / Project
                  </label>
                  <select
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Starter Flagship (₹998)">Starter Flagship (₹998)</option>
                    <option value="Growth Website Package (₹1,998)">Growth Website Package (₹1,998)</option>
                    <option value="Pro Website Bundle (₹2,998)">Pro Website Bundle (₹2,998)</option>
                    <option value="Spatial 3D Business Card">Spatial 3D Business Card</option>
                    <option value="Custom Enterprise Commission">Custom Enterprise Commission</option>
                  </select>
                </div>

                {/* Review Text */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share how your website performs, response from clients/investors, or the speed of delivery..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs font-mono placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98 disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Publishing Live…</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-black" />
                      <span>Publish Review Live</span>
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
