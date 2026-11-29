'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckSealSymbol,
  CloseXSymbol,
  ChatBubbleSymbol,
  GlobeGridSymbol,
  SendPlaneSymbol,
  StarSymbol,
  ResetArcSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { StarRadioRating } from '@/components/StarRadioRating';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';

const RATING_LABELS: Record<number, { label: string; tone: string }> = {
  5: { label: 'Exceptional flagship', tone: 'text-[#34d399]' },
  4: { label: 'Impressive execution', tone: 'text-[#6ee7b7]' },
  3: { label: 'Solid experience', tone: 'text-[#ededed]' },
  2: { label: 'Room to improve', tone: 'text-amber-300' },
  1: { label: 'Needs attention', tone: 'text-rose-400' },
};

interface ContactReviewHubProps {
  defaultTab?: 'contact' | 'review';
  showReviewsWall?: boolean;
  hideReviewTab?: boolean;
  heading?: string;
  description?: string;
}

export function ContactReviewHub({
  defaultTab = 'contact',
  showReviewsWall = true,
  hideReviewTab = false,
  heading = "Let's start a conversation",
  description = 'Send a direct inquiry or share feedback on working with ShivamWebDesigns.',
}: ContactReviewHubProps) {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  const serviceParam = searchParams.get('service');

  const [activeTab, setActiveTab] = useState<'contact' | 'review'>(
    !hideReviewTab && tabParam === 'review' ? 'review' : defaultTab
  );

  useEffect(() => {
    if (!hideReviewTab && tabParam === 'review') {
      setActiveTab('review');
    }
  }, [tabParam, hideReviewTab]);

  // Contact Inquiry Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: serviceParam ? `${serviceParam.replace(/-/g, ' ')} inquiry` : '',
    message: '',
    honeypot: '',
  });
  const [contactStatus, setContactStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [contactError, setContactError] = useState('');

  // Review Form State
  const [revName, setRevName] = useState('');
  const [revEmail, setRevEmail] = useState('');
  const [revCompany, setRevCompany] = useState('');
  const [revRole, setRevRole] = useState('');
  const [revPackage, setRevPackage] = useState('Growth Website Package (₹1,999)');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revSubmitted, setRevSubmitted] = useState(false);
  const [revError, setRevError] = useState('');

  const ratingMeta = RATING_LABELS[revRating] || RATING_LABELS[5];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (contactForm.honeypot) {
      setContactStatus('success');
      return;
    }

    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setContactStatus('error');
      setContactError('Please fill in all required fields.');
      return;
    }

    setContactStatus('loading');
    setContactError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          subject: contactForm.subject.trim() || 'General Inquiry via SWD',
          message: contactForm.message.trim(),
          honeypot: contactForm.honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send inquiry. Please try again.');
      }

      setContactStatus('success');
      setContactForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch (err: unknown) {
      setContactStatus('error');
      setContactError(
        err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
      );
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim()) {
      setRevError('Please enter your name to publish your review.');
      return;
    }
    if (!revEmail.trim() || !/^\S+@\S+\.\S+$/.test(revEmail.trim())) {
      setRevError('Please enter a valid Email ID to unlock your 10% cart discount.');
      return;
    }
    if (!revComment.trim()) {
      setRevError('Please write a brief note about your experience.');
      return;
    }

    setRevSubmitting(true);
    setRevError('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: revName.trim(),
          email: revEmail.trim().toLowerCase(),
          company: revCompany.trim(),
          role: revRole.trim(),
          rating: revRating,
          comment: revComment.trim(),
          packageName: revPackage.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit your review.');
      }

      unlockLocalReviewDiscount({
        code: data.discount?.code || 'REVIEW10',
        percent: data.discount?.percent || 10,
        email: revEmail.trim().toLowerCase(),
        name: revName.trim(),
      });

      setRevSubmitted(true);
    } catch (err: unknown) {
      setRevError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setRevSubmitting(false);
    }
  };

  const resetReviewForm = () => {
    setRevSubmitted(false);
    setRevName('');
    setRevEmail('');
    setRevCompany('');
    setRevRole('');
    setRevComment('');
    setRevRating(5);
    setRevError('');
  };

  return (
    <div className="flex flex-col bg-[#0f0f10]">
      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 border-b border-white/[0.08] bg-[#141415]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] leading-tight">
              {heading}
            </h1>
            <p className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* Minimal 2-Column Interactive Grid */}
      <section className="py-12 sm:py-20 border-b border-white/[0.08] bg-[#0f0f10]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Direct Contact Channels Column */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-medium text-[#ededed] tracking-tight mb-1.5">
                  Direct channels
                </h2>
                <p className="text-sm text-[#a1a1a6]">
                  Reach Shivam Purohit directly by email or WhatsApp.
                </p>
              </div>

              <div className="space-y-3.5">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-[#141415] border border-white/[0.08] hover:border-white/[0.16] hover:bg-[#19191b] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#19191b] border border-white/[0.08] flex items-center justify-center text-[#ededed] flex-shrink-0">
                    <SendPlaneSymbol className="w-4 h-4 text-[#34d399]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[#85858b] mb-0.5">
                      Direct email
                    </div>
                    <div className="text-sm font-medium text-[#ededed] group-hover:text-white truncate">
                      {siteConfig.contact.email}
                    </div>
                  </div>
                </a>

                {siteConfig.social.whatsapp && (
                  <a
                    href={siteConfig.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-5 rounded-2xl bg-[#141415] border border-white/[0.08] hover:border-white/[0.16] hover:bg-[#19191b] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#19191b] border border-white/[0.08] flex items-center justify-center text-[#34d399] flex-shrink-0">
                      <ChatBubbleSymbol className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-[#85858b] mb-0.5">
                        WhatsApp chat
                      </div>
                      <div className="text-sm font-medium text-[#ededed] group-hover:text-white">
                        Message founder directly
                      </div>
                    </div>
                  </a>
                )}

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#141415] border border-white/[0.08]">
                  <div className="w-10 h-10 rounded-xl bg-[#19191b] border border-white/[0.08] flex items-center justify-center text-[#a1a1a6] flex-shrink-0">
                    <GlobeGridSymbol className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#85858b] mb-0.5">
                      Location
                    </div>
                    <div className="text-sm font-medium text-[#ededed]">
                      {siteConfig.contact.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Unified Inquiry & Review Form Panel */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/[0.08] bg-[#141415] p-6 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                {/* Clean Switcher when both Contact & Review are enabled */}
                {!hideReviewTab && (
                  <div
                    role="tablist"
                    aria-label="Contact or review mode"
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0f0f10] border border-white/[0.08] mb-8"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'contact'}
                      onClick={() => setActiveTab('contact')}
                      className={`h-10 rounded-lg text-xs font-medium transition-[background-color,color] duration-150 ${
                        activeTab === 'contact'
                          ? 'bg-[#ededed] text-[#0f0f10]'
                          : 'text-[#a1a1a6] hover:text-[#ededed]'
                      }`}
                    >
                      Send a message
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'review'}
                      onClick={() => setActiveTab('review')}
                      className={`h-10 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-[background-color,color] duration-150 ${
                        activeTab === 'review'
                          ? 'bg-[#ededed] text-[#0f0f10]'
                          : 'text-[#a1a1a6] hover:text-[#ededed]'
                      }`}
                    >
                      <StarSymbol
                        filled={activeTab === 'review'}
                        className={`w-3.5 h-3.5 ${
                          activeTab === 'review' ? 'text-[#0f0f10]' : 'text-[#34d399]'
                        }`}
                      />
                      <span>Write a review (10% off)</span>
                    </button>
                  </div>
                )}

                {/* TAB 1: Minimal "Send a message" / "General Contact & Inquiries" */}
                {activeTab === 'contact' && (
                  <>
                    <div className="mb-7 space-y-1">
                      <span className="text-xs font-mono text-[#34d399] block">
                        Send a message
                      </span>
                      <h2 className="text-2xl font-medium text-[#ededed] tracking-tight">
                        General Contact &amp; Inquiries
                      </h2>
                    </div>

                    {contactStatus === 'success' ? (
                      <div className="p-8 rounded-2xl bg-[#0f0f10] border border-white/[0.08] text-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-[#142921] border border-[#34d399]/40 text-[#34d399] flex items-center justify-center mx-auto">
                          <CheckSealSymbol className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-medium text-[#ededed]">
                          Enquiry received
                        </h3>
                        <p className="text-sm text-[#a1a1a6] max-w-md mx-auto">
                          Thank you for reaching out. Your enquiry has been saved and Shivam will respond shortly.
                        </p>
                        <button
                          type="button"
                          onClick={() => setContactStatus('idle')}
                          className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-xs font-medium text-[#ededed] transition-colors"
                        >
                          Send another enquiry
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-5">
                        {/* Honeypot anti-spam */}
                        <div className="hidden" aria-hidden="true">
                          <label htmlFor="website_hp">Do not fill this</label>
                          <input
                            id="website_hp"
                            type="text"
                            value={contactForm.honeypot}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, honeypot: e.target.value })
                            }
                            tabIndex={-1}
                            autoComplete="off"
                          />
                        </div>

                        {contactStatus === 'error' && (
                          <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-start gap-2">
                            <CloseXSymbol className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>{contactError}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="block text-xs text-[#a1a1a6] mb-1.5"
                            >
                              Your name *
                            </label>
                            <input
                              id="contact-name"
                              name="name"
                              type="text"
                              required
                              autoComplete="name"
                              inputMode="text"
                              value={contactForm.name}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, name: e.target.value })
                              }
                              placeholder="Your name"
                              className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block text-xs text-[#a1a1a6] mb-1.5"
                            >
                              Email address *
                            </label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              inputMode="email"
                              value={contactForm.email}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, email: e.target.value })
                              }
                              placeholder="you@example.com"
                              className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="block text-xs text-[#a1a1a6] mb-1.5"
                          >
                            Subject
                          </label>
                          <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            autoComplete="off"
                            value={contactForm.subject}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, subject: e.target.value })
                            }
                            placeholder="e.g. Website project / Consultation"
                            className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-message"
                            className="block text-xs text-[#a1a1a6] mb-1.5"
                          >
                            Message *
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            required
                            rows={5}
                            value={contactForm.message}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, message: e.target.value })
                            }
                            placeholder="Tell us about your question, goals, or what you want to build..."
                            className="w-full px-4 py-3 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={contactStatus === 'loading'}
                          className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-[background-color,transform] duration-150 text-sm font-medium active:scale-[0.98] disabled:opacity-50"
                        >
                          {contactStatus === 'loading' ? (
                            <span>Sending enquiry…</span>
                          ) : (
                            <>
                              <span>Send enquiry</span>
                              <SendPlaneSymbol className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </>
                )}

                {/* TAB 2: Integrated Verified Review Form */}
                {!hideReviewTab && activeTab === 'review' && (
                  <>
                    <div className="mb-6 space-y-1 text-center">
                      <h2 className="text-2xl font-medium text-[#ededed] tracking-tight">
                        Share your experience
                      </h2>
                      <p className="text-xs sm:text-sm text-[#a1a1a6]">
                        Publishes live and unlocks a{' '}
                        <span className="text-[#34d399] font-medium">10% discount</span> in your cart.
                      </p>
                    </div>

                    {revSubmitted ? (
                      <div className="py-8 text-center space-y-5">
                        <div className="w-12 h-12 rounded-full bg-[#142921] border border-[#34d399]/40 text-[#34d399] flex items-center justify-center mx-auto">
                          <CheckSealSymbol className="w-6 h-6" />
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="text-xl font-medium text-[#ededed]">
                            Review published · 10% discount ready
                          </h3>
                          <p className="text-sm text-[#a1a1a6] max-w-md mx-auto">
                            Code <span className="text-[#34d399] font-mono">REVIEW10</span> is now applied to your cart for{' '}
                            <span className="text-[#ededed] font-mono">{revEmail}</span>.
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
                          <Link
                            href="/packages"
                            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#34d399] text-[#0f0f10] hover:bg-[#4cc38a] text-xs font-medium"
                          >
                            <span>View packages</span>
                            <ArrowRightSymbol className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={resetReviewForm}
                            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-xs font-medium text-[#ededed] hover:bg-[#232325]"
                          >
                            <ResetArcSymbol className="w-4 h-4" />
                            <span>Submit another</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleReviewSubmit} className="space-y-5">
                        {revError && (
                          <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs font-mono">
                            {revError}
                          </div>
                        )}

                        <div className="pb-5 border-b border-white/[0.08] flex flex-col items-center justify-center text-center gap-2">
                          <span className="text-xs font-mono text-[#a1a1a6]">
                            Overall rating
                          </span>
                          <StarRadioRating
                            value={revRating}
                            onChange={setRevRating}
                            name="hub-rate"
                            size={28}
                          />
                          <span className={`text-xs font-mono font-medium ${ratingMeta.tone}`}>
                            {revRating} {revRating === 1 ? 'star' : 'stars'} · {ratingMeta.label}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="hub-rev-name" className="block text-xs text-[#a1a1a6] mb-1.5">
                              Your name *
                            </label>
                            <input
                              id="hub-rev-name"
                              type="text"
                              required
                              value={revName}
                              onChange={(e) => setRevName(e.target.value)}
                              placeholder="Your name"
                              className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                            />
                          </div>
                          <div>
                            <label htmlFor="hub-rev-email" className="block text-xs text-[#a1a1a6] mb-1.5">
                              Email ID (for 10% off) *
                            </label>
                            <input
                              id="hub-rev-email"
                              type="email"
                              required
                              value={revEmail}
                              onChange={(e) => setRevEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="hub-rev-company" className="block text-xs text-[#a1a1a6] mb-1.5">
                              Company / brand
                            </label>
                            <input
                              id="hub-rev-company"
                              type="text"
                              value={revCompany}
                              onChange={(e) => setRevCompany(e.target.value)}
                              placeholder="e.g. Acme Co."
                              className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                            />
                          </div>
                          <div>
                            <label htmlFor="hub-rev-role" className="block text-xs text-[#a1a1a6] mb-1.5">
                              Your role
                            </label>
                            <input
                              id="hub-rev-role"
                              type="text"
                              value={revRole}
                              onChange={(e) => setRevRole(e.target.value)}
                              placeholder="e.g. Founder"
                              className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399]"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="hub-rev-pkg" className="block text-xs text-[#a1a1a6] mb-1.5">
                            Package / project
                          </label>
                          <select
                            id="hub-rev-pkg"
                            value={revPackage}
                            onChange={(e) => setRevPackage(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm focus:outline-none focus:border-[#34d399]"
                          >
                            <option value="Starter Flagship (₹999)">Starter Flagship (₹999)</option>
                            <option value="Growth Website Package (₹1,999)">Growth Website Package (₹1,999)</option>
                            <option value="Pro Website Bundle (₹2,999)">Pro Website Bundle (₹2,999)</option>
                            <option value="Spatial 3D Business Card">Spatial 3D Business Card</option>
                            <option value="Custom Website Build">Custom Website Build</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="hub-rev-comment" className="block text-xs text-[#a1a1a6] mb-1.5">
                            Your review *
                          </label>
                          <textarea
                            id="hub-rev-comment"
                            required
                            rows={4}
                            value={revComment}
                            onChange={(e) => setRevComment(e.target.value)}
                            placeholder="Share how the design quality, speed, and collaboration worked for your business..."
                            className="w-full px-4 py-3 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={revSubmitting}
                          className="w-full h-12 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] font-medium text-sm flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98] disabled:opacity-50"
                        >
                          {revSubmitting ? (
                            <span>Publishing review…</span>
                          ) : (
                            <>
                              <SendPlaneSymbol className="w-4 h-4 text-[#0f0f10]" />
                              <span>Publish review live</span>
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {showReviewsWall && <LiveReviewsSection />}
    </div>
  );
}
