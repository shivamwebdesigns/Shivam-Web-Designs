'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Star,
  ShieldCheck,
  Send,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { StarRadioRating } from '@/components/StarRadioRating';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

const RATING_LABELS: Record<number, { label: string; tone: string }> = {
  5: { label: 'Exceptional Flagship', tone: 'text-emerald-400' },
  4: { label: 'Impressive Execution', tone: 'text-emerald-300' },
  3: { label: 'Solid Experience', tone: 'text-neutral-200' },
  2: { label: 'Room to Improve', tone: 'text-amber-300' },
  1: { label: 'Needs Attention', tone: 'text-rose-400' },
};

export function ReviewUsClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [packageName, setPackageName] = useState('Growth Website Package (₹1,998)');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const ratingMeta = RATING_LABELS[rating] || RATING_LABELS[5];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to publish your review.');
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid Email ID to unlock your 10% cart discount.');
      return;
    }
    if (!comment.trim()) {
      setError('Please write a brief note about your experience.');
      return;
    }

    setSubmitting(true);
    setError('');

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
        throw new Error(data.error || 'Could not submit your review.');
      }

      unlockLocalReviewDiscount({
        code: data.discount?.code || 'REVIEW10',
        percent: data.discount?.percent || 10,
        email: email.trim().toLowerCase(),
        name: name.trim(),
      });

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setRole('');
    setComment('');
    setRating(5);
    setError('');
  };

  return (
    <div className="flex flex-col bg-black min-h-screen">
      {/* Minimal 3D Hero Stage */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 border-b border-neutral-900 overflow-hidden [perspective:1200px]">
        {/* Ambient Emerald Focal Glow (10% Accent) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-emerald-500/[0.05] blur-[120px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Intro Header */}
          <div className="max-w-3xl mb-12 sm:mb-16 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 shadow-lg animate-card-3d">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-300">
                Client Endorsements // Live Sync
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.08] text-balance">
              Share your experience with{' '}
              <span className="text-emerald-400 font-normal drop-shadow-[0_0_12px_rgba(52,211,153,0.28)]">
                ShivamWebDesigns.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 font-light leading-relaxed max-w-2xl">
              Your honest feedback goes live immediately across our studio showcase and helps founders evaluate real-world speed, craft, and delivery.
            </p>
          </div>

          {/* Interactive 2-Column 3D Review Studio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Form Container */}
            <div className="lg:col-span-7 bg-neutral-950/75 border border-neutral-900 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/80 backdrop-blur-xl animate-slide-up">
              {submitted ? (
                <div className="py-10 text-center space-y-6 animate-scale-up">
                  <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-950/50">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
                      ✓ Published Live · 10% Off Unlocked (REVIEW10)
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
                      Thank you! Your 10% Discount is Ready.
                    </h2>
                    <p className="text-sm text-neutral-400 font-light max-w-md mx-auto">
                      Your endorsement is live below and <strong className="text-emerald-400">10% OFF</strong> is automatically applied to your order cart for <span className="text-white font-mono">{email}</span>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                    <Link
                      href="/packages"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-black hover:bg-emerald-400 text-xs font-mono uppercase tracking-wider font-bold transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
                    >
                      <span>Apply 10% Off in Packages</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href="/about#reviews"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-mono uppercase tracking-wider font-bold transition-all active:scale-95"
                    >
                      <span>View About Showcase</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-all active:scale-95"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Submit Another</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs font-mono">
                      {error}
                    </div>
                  )}

                  {/* Interactive Star Radio Rating */}
                  <div className="pb-5 border-b border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-1">
                        Overall Rating <span className="text-red-400">*</span>
                      </span>
                      <span className={`text-xs font-mono font-semibold transition-colors ${ratingMeta.tone}`}>
                        {rating}.0 / 5.0 — {ratingMeta.label}
                      </span>
                    </div>
                    <StarRadioRating value={rating} onChange={setRating} name="review-us-rate" />
                  </div>

                  {/* Name & Email ID (Required to unlock 10% Cart Discount & stored in Admin) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rev-name" className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="rev-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className="w-full px-4 py-3 rounded-xl bg-black/70 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="rev-email" className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                        Email ID (For 10% Discount) <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="rev-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/70 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rev-company" className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                        Company / Brand
                      </label>
                      <input
                        id="rev-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Solaria AI"
                        className="w-full px-4 py-3 rounded-xl bg-black/70 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="rev-role" className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                        Your Role
                      </label>
                      <input
                        id="rev-role"
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="e.g. Founder & CEO"
                        className="w-full px-4 py-3 rounded-xl bg-black/70 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Package */}
                  <div>
                    <label htmlFor="rev-package" className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Project / Sprint Package
                    </label>
                    <select
                      id="rev-package"
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/70 border border-neutral-800 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="Starter Flagship (₹998)">Starter Flagship (₹998)</option>
                      <option value="Growth Website Package (₹1,998)">Growth Website Package (₹1,998)</option>
                      <option value="Pro Website Bundle (₹2,998)">Pro Website Bundle (₹2,998)</option>
                      <option value="Spatial 3D Business Card">Spatial 3D Business Card</option>
                      <option value="Custom Enterprise Flagship">Custom Enterprise Flagship</option>
                    </select>
                  </div>

                  {/* Review Quote */}
                  <div>
                    <label htmlFor="rev-comment" className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Your Review <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="rev-comment"
                      required
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="How did the design quality, loading speed, and collaboration impact your business?"
                      className="w-full px-4 py-3 rounded-xl bg-black/70 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-xl bg-white hover:bg-neutral-200 disabled:opacity-50 text-black font-mono font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-[0.98] shadow-xl shadow-white/5"
                  >
                    {submitting ? (
                      <span>Publishing to Live Feed…</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-emerald-600" />
                        <span>Publish Review Live</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Live 3D Interactive Card Preview */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  Live 3D Card Preview
                </span>
                <span className="text-[10px] font-mono text-neutral-500">
                  Move pointer to tilt
                </span>
              </div>

              <Spatial3DCard
                intensity={10}
                glowColor="emerald"
                borderBeam={true}
                className="p-7 sm:p-8 rounded-3xl bg-neutral-950 border border-neutral-800/90 shadow-2xl shadow-black flex flex-col justify-between min-h-[290px]"
              >
                {/* Top glare beam */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent pointer-events-none" />

                <div className="relative z-20 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 transition-all duration-200 ${
                            idx < rating
                              ? 'text-emerald-400 fill-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.45)]'
                              : 'text-neutral-800 fill-neutral-800'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-950/60 border border-emerald-500/35 text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>

                  <blockquote className="text-base font-light text-neutral-200 leading-relaxed italic min-h-[96px]">
                    &ldquo;
                    {comment.trim() ||
                      'Your review will materialize here in real time inside our 60-30-10 spatial card showcase.'}
                    &rdquo;
                  </blockquote>
                </div>

                <div className="relative z-20 pt-5 mt-6 border-t border-neutral-900 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white truncate">
                      {name.trim() || 'Your Name'}
                    </div>
                    <div className="text-xs font-mono text-neutral-400 truncate mt-0.5">
                      {role.trim() && company.trim()
                        ? `${role.trim()}, ${company.trim()}`
                        : company.trim() || role.trim() || 'Founder / Client'}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 flex-shrink-0">
                    {packageName.split('(')[0].trim()}
                  </span>
                </div>
              </Spatial3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* Live Scrollable Client Reviews Wall */}
      <LiveReviewsSection />
    </div>
  );
}
