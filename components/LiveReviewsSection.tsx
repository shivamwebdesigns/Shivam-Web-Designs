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
      className="py-16 sm:py-20 lg:py-24 border-b border-neutral-900 bg-black relative overflow-hidden"
    >
      {/* 60% Black Canvas with subtle dark-radial backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-950 via-black to-black opacity-80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div className="max-w-2xl">
            {/* 10% Emerald Accent Badge & Telemetry */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                06 // Client Endorsements
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Feed
              </span>
            </div>

            {/* 30% Crisp White Typography */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white mb-3">
              What Founders & Leaders Say.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
              Unfiltered feedback from ambitious founders, partners, and enterprises who commissioned bespoke flagships with Shivam Web Designs.
            </p>
          </div>

          {/* Action Row & Carousel Navigation */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Average Rating Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-950 border border-neutral-800 text-xs font-mono">
              <div className="flex items-center text-emerald-400">
                <Star className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
              </div>
              <span className="font-bold text-white">{averageRating.toFixed(1)}</span>
              <span className="text-neutral-500">/ 5.0</span>
            </div>

            {/* Write a Review Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-emerald-500/50 text-xs font-mono text-white transition-all duration-200 active:scale-95 shadow-sm group"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>Write a Review</span>
            </button>

            {/* Scroll Navigation Arrows */}
            <div className="flex items-center gap-1.5 pl-2 border-l border-neutral-800">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="w-9 h-9 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-90"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="w-9 h-9 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-90"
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
            <div className="w-full py-16 flex items-center justify-center text-xs font-mono text-neutral-500">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-2" />
              Connecting to live review stream…
            </div>
          ) : (
            reviews.map((rev) => (
              <Spatial3DCard
                key={rev.id}
                intensity={5}
                glowColor="emerald"
                className="w-[320px] sm:w-[380px] lg:w-[420px] flex-shrink-0 snap-start p-6 sm:p-7 rounded-2xl bg-neutral-950/80 hover:bg-neutral-950 border border-neutral-800/80 hover:border-neutral-700 flex flex-col justify-between group shadow-xl shadow-black/40"
              >
                {/* Top Telemetry: Rating Stars & Verified Pill */}
                <div className="relative z-20">
                  <div className="flex items-center justify-between mb-4">
                    {/* 10% Emerald Accent Stars */}
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${
                            idx < rev.rating
                              ? 'text-emerald-400 fill-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.4)]'
                              : 'text-neutral-800 fill-neutral-800'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Verified Client Badge */}
                    {rev.verified && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 font-semibold">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        Verified
                      </span>
                    )}
                  </div>

                  {/* 30% White Body: Review Quote */}
                  <blockquote className="text-sm sm:text-[15px] font-light text-neutral-200 leading-relaxed mb-6 line-clamp-5 group-hover:text-white transition-colors">
                    &ldquo;{rev.comment}&rdquo;
                  </blockquote>
                </div>

                {/* Bottom Metadata: Reviewer & Commission Tier */}
                <div className="pt-4 border-t border-neutral-900/90 flex items-center justify-between gap-4 relative z-20">
                  <div>
                    <h4 className="text-sm font-medium text-white tracking-tight leading-tight">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-neutral-400 font-mono mt-0.5 truncate max-w-[200px]">
                      {rev.role && rev.company
                        ? `${rev.role}, ${rev.company}`
                        : rev.company || rev.role || 'Client Founder'}
                    </p>
                  </div>

                  {/* Package Pill */}
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 flex-shrink-0">
                    {rev.packageName || 'Web Commission'}
                  </span>
                </div>
              </Spatial3DCard>
            ))
          )}
        </div>

        {/* Scroll Helper Hint on Mobile */}
        <div className="flex items-center justify-between pt-3 text-[11px] font-mono text-neutral-500 sm:hidden">
          <span>← Swipe horizontally to explore →</span>
          <span className="text-emerald-400 font-semibold">{reviews.length} Verified Reviews</span>
        </div>
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-8 shadow-2xl shadow-black space-y-5 animate-in fade-in zoom-in-95 duration-200">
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
