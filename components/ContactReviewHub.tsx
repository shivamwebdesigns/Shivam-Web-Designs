'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckSealSymbol,
  CloseXSymbol,
  SendPlaneSymbol,
  ResetArcSymbol,
  ArrowRightSymbol,
  ArrowUpRightSymbol,
  CreditCard3DSymbol,
} from '@/components/ui/StudioSymbols';
import { Linkedin, Github, Instagram, Mail, MessageCircle, MapPin } from 'lucide-react';
import { StarRadioRating } from '@/components/StarRadioRating';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';
import { unlockLocalReviewDiscount } from '@/lib/review-discount';
import { siteConfig } from '@/data/siteConfig';

const RATING_LABELS: Record<number, { label: string; tone: string }> = {
  5: { label: 'Exceptional flagship', tone: 'text-[#FACC15]' },
  4: { label: 'Impressive execution', tone: 'text-[#FACC15]' },
  3: { label: 'Solid experience', tone: 'text-[#FFFFFF]' },
  2: { label: 'Room to improve', tone: 'text-[#777777]' },
  1: { label: 'Needs attention', tone: 'text-rose-400' },
};

interface ContactReviewHubProps {
  defaultTab?: 'contact' | 'review';
  showReviewsWall?: boolean;
  hideReviewTab?: boolean;
  hideContactSection?: boolean;
  reviewsLimit?: number;
  heading?: string;
  description?: string;
}

export function ContactReviewHub({
  defaultTab = 'contact',
  showReviewsWall = true,
  hideReviewTab = false,
  hideContactSection = false,
  reviewsLimit = 3,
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
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
                {heading}
              </h1>
              <p className="text-base sm:text-lg text-[#777777] leading-relaxed">
                {description}
              </p>
            </div>

            {!hideReviewTab && !hideContactSection && (
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#send-enquiry"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#FFFFFF] text-[#080808] hover:bg-[#FFFFFF]/90 text-xs font-medium transition-colors"
                >
                  <span className="font-mono text-[#777777]">01</span>
                  <span>Enquiry &amp; Contact</span>
                </a>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#080808] border border-[#777777]/40 text-[#FFFFFF] hover:border-[#FFFFFF] text-xs font-medium transition-colors"
                >
                  <span className="font-mono text-[#777777]">02</span>
                  <span>Reviews &amp; Messages</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Enquiry with Direct Contact Links */}
      {!hideContactSection && (
        <section id="send-enquiry" className="py-14 sm:py-20 border-b border-[#777777]/25 scroll-mt-20">
        <div className="w-full px-5 sm:px-10 lg:px-14">
          <div className="mb-8 sm:mb-10 space-y-1.5">
            {!hideReviewTab && (
              <span className="text-xs font-mono text-[#777777] uppercase tracking-wider block">
                01 · Enquiry
              </span>
            )}
            <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
              Direct Contact &amp; Enquiry
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Contact Links Column */}
            <aside className="lg:col-span-5 rounded-2xl bg-[#080808] border border-[#777777]/30 p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-[#777777] uppercase tracking-wider block">
                  Contact Links
                </span>
                <h3 className="text-lg font-medium text-[#FFFFFF]">
                  Reach ShivamWebDesigns directly
                </h3>
                <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
                  Prefer a direct message? Use any contact link below or submit the enquiry form.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={siteConfig.social.email}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#080808] border border-[#777777]/30 hover:border-[#FFFFFF] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg border border-[#777777]/30 flex items-center justify-center text-[#777777] group-hover:text-[#FFFFFF] group-hover:border-[#FFFFFF]/50 transition-colors flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono text-[#777777] block">Email</span>
                      <span className="text-sm text-[#FFFFFF] font-medium truncate block">
                        {siteConfig.contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowRightSymbol className="w-4 h-4 text-[#777777] group-hover:text-[#FFFFFF] flex-shrink-0 transition-colors" />
                </a>

                <a
                  href={siteConfig.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#080808] border border-[#777777]/30 hover:border-[#FFFFFF] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg border border-[#777777]/30 flex items-center justify-center text-[#777777] group-hover:text-[#FFFFFF] group-hover:border-[#FFFFFF]/50 transition-colors flex-shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono text-[#777777] block">WhatsApp &amp; Phone</span>
                      <span className="text-sm text-[#FFFFFF] font-medium block">
                        {siteConfig.contact.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowRightSymbol className="w-4 h-4 text-[#777777] group-hover:text-[#FFFFFF] flex-shrink-0 transition-colors" />
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#080808] border border-[#777777]/25">
                  <div className="w-9 h-9 rounded-lg border border-[#777777]/25 flex items-center justify-center text-[#777777] flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-[#777777] block">Location</span>
                    <span className="text-sm text-[#FFFFFF] block">
                      {siteConfig.contact.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#777777]/25 space-y-3">
                <span className="text-[11px] font-mono text-[#777777] uppercase tracking-wider block">
                  Profiles &amp; Links
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#777777]/35 text-xs font-medium text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRightSymbol className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#777777]/35 text-xs font-medium text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Instagram className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                      <span>Instagram</span>
                    </span>
                    <ArrowUpRightSymbol className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                  </a>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#777777]/35 text-xs font-medium text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRightSymbol className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                  </a>
                  <Link
                    href="/businesscard"
                    className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#777777]/35 text-xs font-medium text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2">
                      <CreditCard3DSymbol className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                      <span>3D Card</span>
                    </span>
                    <ArrowRightSymbol className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#FFFFFF] transition-colors" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7 rounded-2xl bg-[#080808] border border-[#777777]/30 p-6 sm:p-8">
                    <div className="mb-6 space-y-1">
                      <span className="text-xs font-mono text-[#777777] uppercase tracking-wider block">
                        Send Enquiry
                      </span>
                      <h3 className="text-xl font-medium text-[#FFFFFF] tracking-tight">
                        Project or General Inquiry
                      </h3>
                    </div>

                    {contactStatus === 'success' ? (
                      <div className="p-8 rounded-2xl border border-white/[0.08] text-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-[#080808] border border-[#777777]/50 text-[#FFFFFF] flex items-center justify-center mx-auto">
                          <CheckSealSymbol className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-medium text-[#FFFFFF]">
                          Enquiry received
                        </h3>
                        <p className="text-sm text-[#D0D0D0] max-w-md mx-auto">
                          Thank you for reaching out. Your enquiry has been saved and Shivam will respond shortly.
                        </p>
                        <button
                          type="button"
                          onClick={() => setContactStatus('idle')}
                          className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/[0.08] text-xs font-medium text-[#FFFFFF] transition-colors"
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
                              className="block text-xs text-[#D0D0D0] mb-1.5"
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
                              className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] text-[16px] sm:text-sm transition-colors"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block text-xs text-[#D0D0D0] mb-1.5"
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
                              className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] text-[16px] sm:text-sm transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="block text-xs text-[#D0D0D0] mb-1.5"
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
                            className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] text-[16px] sm:text-sm transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-message"
                            className="block text-xs text-[#D0D0D0] mb-1.5"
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
                            className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] text-[16px] sm:text-sm transition-colors resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={contactStatus === 'loading'}
                          className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] text-[#000000] hover:bg-white transition-[background-color,transform] duration-150 text-sm font-medium active:scale-[0.98] disabled:opacity-50"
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
            </div>
          </div>
        </div>
        </section>
      )}

      {/* Section 2: Reviews (Review Form + Review Messages) */}
      {!hideReviewTab && (
        <section id="reviews" className="pt-14 sm:pt-20 border-b border-[#777777]/25 scroll-mt-20">
          <div className="w-full px-5 sm:px-10 lg:px-14 pb-14 sm:pb-20">
            {!hideContactSection && (
              <div className="mb-8 sm:mb-10 space-y-1.5">
                <span className="text-xs font-mono text-[#777777] uppercase tracking-wider block">
                  02 · Reviews
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
                  Write a Review &amp; Client Messages
                </h2>
              </div>
            )}

            <div id="write-review" className="rounded-2xl bg-[#080808] border border-[#777777]/30 p-5 sm:p-10 scroll-mt-24">
                    <div className="mb-6 flex flex-col items-center justify-center space-y-1.5 text-center">
                      <span className="text-xs font-mono text-[#777777] uppercase tracking-wider block">
                        Write a review
                      </span>
                      <h3 className="text-2xl font-medium text-[#FFFFFF] tracking-tight">
                        Share your experience
                      </h3>
                      <p className="text-xs sm:text-sm text-[#777777] max-w-md mx-auto text-center">
                        Publishes live below and unlocks a{' '}
                        <span className="text-[#FFFFFF] font-medium">10% discount</span> in your cart.
                      </p>
                    </div>

                    {revSubmitted ? (
                      <div className="py-8 text-center space-y-5">
                        <div className="w-12 h-12 rounded-full bg-[#080808] border border-[#777777]/50 text-[#FFFFFF] flex items-center justify-center mx-auto">
                          <CheckSealSymbol className="w-6 h-6" />
                        </div>
                        <div className="space-y-1.5">
                          <h3 className="text-xl font-medium text-[#FFFFFF]">
                            Review published · 10% discount ready
                          </h3>
                          <p className="text-sm text-[#D0D0D0] max-w-md mx-auto">
                            Code <span className="text-[#FFFFFF] font-mono">REVIEW10</span> is now applied to your cart for{' '}
                            <span className="text-[#FFFFFF] font-mono">{revEmail}</span>.
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
                          <Link
                            href="/packages"
                            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#FFFFFF] text-[#000000] hover:bg-[#D0D0D0] text-xs font-medium"
                          >
                            <span>View packages</span>
                            <ArrowRightSymbol className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={resetReviewForm}
                            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#111111] border border-white/[0.08] text-xs font-medium text-[#FFFFFF] hover:bg-[#1C1C1C]"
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
                          <span className="text-xs font-mono text-[#D0D0D0]">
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
                            <label htmlFor="hub-rev-name" className="block text-xs text-[#D0D0D0] mb-1.5">
                              Your name *
                            </label>
                            <input
                              id="hub-rev-name"
                              type="text"
                              required
                              value={revName}
                              onChange={(e) => setRevName(e.target.value)}
                              placeholder="Your name"
                              className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF]"
                            />
                          </div>
                          <div>
                            <label htmlFor="hub-rev-email" className="block text-xs text-[#D0D0D0] mb-1.5">
                              Email ID (for 10% off) *
                            </label>
                            <input
                              id="hub-rev-email"
                              type="email"
                              required
                              value={revEmail}
                              onChange={(e) => setRevEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="hub-rev-company" className="block text-xs text-[#D0D0D0] mb-1.5">
                              Company / brand
                            </label>
                            <input
                              id="hub-rev-company"
                              type="text"
                              value={revCompany}
                              onChange={(e) => setRevCompany(e.target.value)}
                              placeholder="e.g. Acme Co."
                              className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF]"
                            />
                          </div>
                          <div>
                            <label htmlFor="hub-rev-role" className="block text-xs text-[#D0D0D0] mb-1.5">
                              Your role
                            </label>
                            <input
                              id="hub-rev-role"
                              type="text"
                              value={revRole}
                              onChange={(e) => setRevRole(e.target.value)}
                              placeholder="e.g. Founder"
                              className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF]"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="hub-rev-pkg" className="block text-xs text-[#D0D0D0] mb-1.5">
                            Package / project
                          </label>
                          <select
                            id="hub-rev-pkg"
                            value={revPackage}
                            onChange={(e) => setRevPackage(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] text-[16px] sm:text-sm focus:outline-none focus:border-[#FFFFFF]"
                          >
                            <option value="Starter Flagship (₹999)">Starter Flagship (₹999)</option>
                            <option value="Growth Website Package (₹1,999)">Growth Website Package (₹1,999)</option>
                            <option value="Pro Website Bundle (₹2,999)">Pro Website Bundle (₹2,999)</option>
                            <option value="Spatial 3D Business Card">Spatial 3D Business Card</option>
                            <option value="Custom Website Build">Custom Website Build</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="hub-rev-comment" className="block text-xs text-[#D0D0D0] mb-1.5">
                            Your review *
                          </label>
                          <textarea
                            id="hub-rev-comment"
                            required
                            rows={4}
                            value={revComment}
                            onChange={(e) => setRevComment(e.target.value)}
                            placeholder="Share how the design quality, speed, and collaboration worked for your business..."
                            className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/[0.08] text-[#FFFFFF] text-[16px] sm:text-sm placeholder:text-[#66666d] focus:outline-none focus:border-[#FFFFFF] resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={revSubmitting}
                          className="w-full h-12 rounded-xl bg-[#FFFFFF] hover:bg-white text-[#000000] font-medium text-sm flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98] disabled:opacity-50"
                        >
                          {revSubmitting ? (
                            <span>Publishing review…</span>
                          ) : (
                            <>
                              <SendPlaneSymbol className="w-4 h-4 text-[#000000]" />
                              <span>Publish your review</span>
                            </>
                          )}
                        </button>
                      </form>
                    )}
            </div>
          </div>

          {showReviewsWall && <LiveReviewsSection limit={reviewsLimit} />}
        </section>
      )}
    </div>
  );
}
