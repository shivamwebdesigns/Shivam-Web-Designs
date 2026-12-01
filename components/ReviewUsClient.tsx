'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  StarSymbol,
  ShieldSealSymbol,
  SendPlaneSymbol,
  CheckSealSymbol,
  ArrowRightSymbol,
  BespokeDiamondSymbol,
  ResetArcSymbol,
} from '@/components/ui/StudioSymbols';
import { StarRadioRating } from '@/components/StarRadioRating';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

const RATING_LABELS: Record<number, { label: string; tone: string }> = {
  5: { label: 'Exceptional flagship', tone: 'text-[#FFFFFF]' },
  4: { label: 'Impressive execution', tone: 'text-[#6ee7b7]' },
  3: { label: 'Solid experience', tone: 'text-[#ededed]' },
  2: { label: 'Room to improve', tone: 'text-[#FFFFFF]' },
  1: { label: 'Needs attention', tone: 'text-rose-400' },
};

export function ReviewUsClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [packageName, setPackageName] = useState('Growth Website Package (₹1,999)');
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
    <div className="flex flex-col bg-[#080808] min-h-screen">
      {/* Clean Review Studio Header */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          {/* Intro Header (Centered on Mobile, Balanced Left on Desktop) */}
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left mb-10 sm:mb-12 space-y-3">
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] leading-[1.1] text-balance">
              Share your experience with ShivamWebDesigns
            </h1>

            <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
              Your review publishes live to our studio showcase and automatically unlocks a{' '}
              <span className="text-[#FFFFFF] font-medium">10% discount</span> across your next order in the cart.
            </p>
          </div>

          {/* Interactive 2-Column 3D Review Studio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Form Container */}
            <div className="lg:col-span-7 bg-[#141415] border border-white/[0.08] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              {submitted ? (
                <div className="py-10 text-center space-y-6">
                  <div className="w-14 h-14 rounded-full bg-[#080808] border border-[#777777]/40 text-[#FFFFFF] flex items-center justify-center mx-auto">
                    <CheckSealSymbol className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-[#FFFFFF] font-medium block">
                      Published live · 10% off unlocked (REVIEW10)
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-medium text-[#ededed] tracking-tight">
                      Thank you — your 10% discount is ready
                    </h2>
                    <p className="text-sm text-[#a1a1a6] max-w-md mx-auto">
                      Your endorsement is live below and <strong className="text-[#FFFFFF]">10% OFF</strong> is automatically applied to your order cart for <span className="text-[#ededed] font-mono">{email}</span>.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-4">
                    <Link
                      href="/packages"
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FFFFFF] text-[#080808] hover:bg-[#FFFFFF]/90 text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
                    >
                      <span>Apply 10% off in packages</span>
                      <ArrowRightSymbol className="w-4 h-4" />
                    </Link>

                    <Link
                      href="/about#reviews"
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
                    >
                      <span>View about showcase</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-sm font-medium text-[#a1a1a6] hover:text-[#ededed] transition-[background-color,color,transform] duration-150 active:scale-[0.98]"
                    >
                      <ResetArcSymbol className="w-4 h-4" />
                      <span>Submit another</span>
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

                  {/* Centered Interactive Star Radio Rating */}
                  <div className="pb-6 border-b border-white/[0.08] flex flex-col items-center justify-center text-center gap-2.5">
                    <span className="text-xs font-mono text-[#a1a1a6] block">
                      Overall rating
                    </span>
                    <StarRadioRating value={rating} onChange={setRating} name="review-us-rate" size={30} />
                    <span className={`text-xs font-mono font-medium transition-colors tabular-nums ${ratingMeta.tone}`}>
                      {rating} {rating === 1 ? 'star' : 'stars'} · {ratingMeta.label}
                    </span>
                  </div>

                  {/* Name & Email ID */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rev-name" className="block text-xs text-[#a1a1a6] mb-1.5">
                        Your name *
                      </label>
                      <input
                        id="rev-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="rev-email" className="block text-xs text-[#a1a1a6] mb-1.5">
                        Email ID (for 10% discount) *
                      </label>
                      <input
                        id="rev-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rev-company" className="block text-xs text-[#a1a1a6] mb-1.5">
                        Company / brand
                      </label>
                      <input
                        id="rev-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Solaria AI"
                        className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="rev-role" className="block text-xs text-[#a1a1a6] mb-1.5">
                        Your role
                      </label>
                      <input
                        id="rev-role"
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="e.g. Founder & CEO"
                        className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Package */}
                  <div>
                    <label htmlFor="rev-package" className="block text-xs text-[#a1a1a6] mb-1.5">
                      Project / sprint package
                    </label>
                    <select
                      id="rev-package"
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value)}
                      className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm focus:outline-none focus:border-[#FFFFFF] transition-colors"
                    >
                      <option value="Starter Flagship (₹999)">Starter Flagship (₹999)</option>
                      <option value="Growth Website Package (₹1,999)">Growth Website Package (₹1,999)</option>
                      <option value="Pro Website Bundle (₹2,999)">Pro Website Bundle (₹2,999)</option>
                      <option value="Spatial 3D Business Card">Spatial 3D Business Card</option>
                      <option value="Custom Enterprise Flagship">Custom Enterprise Flagship</option>
                    </select>
                  </div>

                  {/* Review Quote */}
                  <div>
                    <label htmlFor="rev-comment" className="block text-xs text-[#a1a1a6] mb-1.5">
                      Your review *
                    </label>
                    <textarea
                      id="rev-comment"
                      required
                      rows={4}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="How did the design quality, loading speed, and collaboration impact your business?"
                      className="w-full px-4 py-3 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 px-6 rounded-xl bg-[#ededed] hover:bg-white disabled:opacity-50 text-[#0f0f10] font-medium text-sm flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
                  >
                    {submitting ? (
                      <span>Publishing to live showcase…</span>
                    ) : (
                      <>
                        <SendPlaneSymbol className="w-4 h-4 text-[#0f0f10]" />
                        <span>Publish your review</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Live 3D Interactive Card Preview */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-mono text-[#a1a1a6] flex items-center gap-1.5">
                  <BespokeDiamondSymbol className="w-3.5 h-3.5 text-[#FFFFFF]" />
                  <span>Live 3D card preview</span>
                </span>
                <span className="text-xs font-mono text-[#85858b] hidden sm:inline">
                  Move pointer to tilt
                </span>
              </div>

              <Spatial3DCard
                intensity={6}
                glowColor="white"
                className="p-7 sm:p-8 rounded-2xl bg-[#19191b] border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between min-h-[290px]"
              >
                <div className="relative z-20 space-y-5">
                  {/* Centered 5 Stars Header */}
                  <div className="flex flex-col items-center justify-center gap-2 pb-4 border-b border-white/[0.06]">
                    <div className="flex items-center justify-center gap-1.5" aria-label={`Preview rating ${rating} out of 5`}>
                      {[...Array(5)].map((_, idx) => (
                        <StarSymbol
                          key={idx}
                          filled={idx < rating}
                          className={`w-4 h-4 transition-colors duration-150 ${
                            idx < rating ? 'text-[#FACC15]' : 'text-[#777777]/40'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#FFFFFF]">
                      <ShieldSealSymbol className="w-3.5 h-3.5" />
                      <span>Verified client</span>
                    </span>
                  </div>

                  <blockquote className="text-sm sm:text-base text-[#ededed] leading-relaxed min-h-[88px] text-center sm:text-left">
                    &ldquo;
                    {comment.trim() ||
                      'Your review will materialize here in real time inside our studio showcase card.'}
                    &rdquo;
                  </blockquote>
                </div>

                <div className="relative z-20 pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#ededed] truncate">
                      {name.trim() || 'Your Name'}
                    </div>
                    <div className="text-xs text-[#85858b] truncate mt-0.5">
                      {role.trim() && company.trim()
                        ? `${role.trim()}, ${company.trim()}`
                        : company.trim() || role.trim() || 'Founder / Client'}
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#141415] border border-white/[0.08] text-[#a1a1a6] flex-shrink-0 max-w-[140px] truncate">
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
