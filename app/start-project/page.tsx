'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRightSymbol,
  CheckSealSymbol,
  ShieldSealSymbol,
  CloseXSymbol,
} from '@/components/ui/StudioSymbols';

function StartProjectForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    projectType: initialService || 'Website Design',
    customProjectType: '',
    budget: '₹4,000 – ₹6,000',
    timeline: '1 Month',
    description: '',
    referenceUrl: '',
    additionalRequirements: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [inquiryId, setInquiryId] = useState('');

  const projectTypes = [
    'Website Design',
    'Website Development',
    'UI/UX Design',
    'Website Redesign',
    'Landing Page Development',
    'Website Maintenance',
    'Full-Stack Flagship',
    'Other / Custom',
  ];

  const budgetTiers = [
    '₹1,000 – ₹2,000',
    '₹2,000 – ₹4,000',
    '₹4,000 – ₹6,000',
    '₹6,000 – ₹8,000',
    '₹8,000 – ₹10,000',
  ];

  const timelines = [
    'Urgent (< 2 Weeks)',
    '1 Month',
    '2 – 3 Months',
    'Flexible / Planning Phase',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) {
      setStatus('success');
      setInquiryId('SWD-' + Math.floor(100000 + Math.random() * 900000));
      return;
    }

    if (!formData.fullName || !formData.email || !formData.description) {
      setStatus('error');
      setErrorMessage('Please provide your name, email, and a description of your project.');
      return;
    }

    if (formData.projectType === 'Other / Custom' && !formData.customProjectType.trim()) {
      setStatus('error');
      setErrorMessage('Please describe the service or project type you need.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const { customProjectType, ...submissionData } = formData;
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...submissionData,
          projectType:
            formData.projectType === 'Other / Custom'
              ? `Other / Custom: ${customProjectType.trim()}`
              : formData.projectType,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit project inquiry. Please try again.');
      }

      if (typeof data.inquiryId !== 'string' || !data.inquiryId) {
        throw new Error('Your details could not be saved. Please try again.');
      }

      setInquiryId(data.inquiryId);
      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
      );
    }
  };

  return (
    <div className="flex flex-col bg-[#0f0f10]">
      {/* Header */}
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-12 border-b border-white/[0.08] bg-[#141415]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] mb-4 leading-tight">
              Start a project
            </h1>
            <p className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
              Share your goals and scope below. Shivam personally reviews every submission and responds within 24 to 48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Intake Section */}
      <section className="pt-10 pb-24 border-b border-white/[0.08] bg-[#0f0f10] min-h-screen">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          {status === 'success' ? (
            <div className="p-8 sm:p-14 rounded-2xl border border-white/[0.08] bg-[#141415] text-center space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#142921] border border-[#34d399]/40 text-[#34d399] flex items-center justify-center mx-auto">
                <CheckSealSymbol className="w-7 h-7" />
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#ededed] tracking-tight">
                  Inquiry received
                </h2>
                <div className="mt-3 inline-block px-4 py-1.5 rounded-lg bg-[#19191b] border border-white/[0.08] text-xs font-mono text-[#a1a1a6]">
                  Reference: {inquiryId}
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#a1a1a6] max-w-xl mx-auto leading-relaxed pt-4 border-t border-white/[0.06]">
                <p>
                  Thank you, <span className="text-[#ededed] font-medium">{formData.fullName}</span>. Your{' '}
                  <span className="text-[#ededed] font-medium">
                    {formData.projectType === 'Other / Custom'
                      ? formData.customProjectType
                      : formData.projectType}
                  </span>{' '}
                  inquiry has been saved for review.
                </p>
                <p className="text-xs">
                  Shivam Purohit will respond directly to <span className="text-[#ededed] font-mono">{formData.email}</span> within 24 to 48 hours.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-colors text-xs font-medium"
                >
                  Return to homepage
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center h-11 px-6 rounded-xl border border-white/[0.08] bg-[#19191b] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium"
                >
                  View packages
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-2xl border border-white/[0.08] bg-[#141415] p-6 sm:p-10 space-y-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="intake_hp">Do not fill this field</label>
                <input
                  id="intake_hp"
                  type="text"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-red-950/30 border border-red-900/60 text-red-300 text-xs font-mono flex items-start gap-2">
                  <CloseXSymbol className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    {errorMessage}{' '}
                    <Link
                      href="/contact"
                      className="text-[#ededed] underline underline-offset-2"
                    >
                      Contact us
                    </Link>
                    .
                  </span>
                </div>
              )}

              {/* 1. Identity */}
              <div className="space-y-5">
                <h2 className="text-sm font-medium text-[#ededed]">Contact details</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="brief-name" className="block text-xs text-[#a1a1a6] mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="brief-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      inputMode="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="brief-email" className="block text-xs text-[#a1a1a6] mb-1.5">
                      Email address *
                    </label>
                    <input
                      id="brief-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="brief-company" className="block text-xs text-[#a1a1a6] mb-1.5">
                    Company or brand name (optional)
                  </label>
                  <input
                    id="brief-company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Your company or brand"
                    className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                  />
                </div>
              </div>

              {/* 2. Scope & Project Type */}
              <div className="space-y-4 pt-6 border-t border-white/[0.08]">
                <h2 className="text-sm font-medium text-[#ededed]">Project type *</h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {projectTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, projectType: type })}
                      className={`min-h-[44px] p-3 rounded-xl text-xs text-left transition-colors border ${
                        formData.projectType === type
                          ? 'bg-[#ededed] text-[#0f0f10] border-[#ededed] font-medium'
                          : 'bg-[#19191b] text-[#a1a1a6] border-white/[0.08] hover:border-white/[0.16] hover:text-[#ededed]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {formData.projectType === 'Other / Custom' && (
                  <div className="pt-2">
                    <label
                      htmlFor="custom-project-type"
                      className="block text-xs text-[#a1a1a6] mb-1.5"
                    >
                      Describe what you need *
                    </label>
                    <input
                      id="custom-project-type"
                      type="text"
                      required
                      maxLength={80}
                      value={formData.customProjectType}
                      onChange={(e) =>
                        setFormData({ ...formData, customProjectType: e.target.value })
                      }
                      placeholder="What would you like to build?"
                      className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                    />
                  </div>
                )}
              </div>

              {/* 3. Budget & Timeline */}
              <div className="space-y-4 pt-6 border-t border-white/[0.08]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#ededed] mb-3">
                      Estimated budget (INR)
                    </label>
                    <div className="space-y-2">
                      {budgetTiers.map((tier) => (
                        <button
                          type="button"
                          key={tier}
                          onClick={() => setFormData({ ...formData, budget: tier })}
                          className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-mono text-left transition-colors border ${
                            formData.budget === tier
                              ? 'bg-[#ededed] text-[#0f0f10] border-[#ededed] font-medium'
                              : 'bg-[#19191b] text-[#a1a1a6] border-white/[0.08] hover:border-white/[0.16] hover:text-[#ededed]'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#ededed] mb-3">
                      Expected timeline
                    </label>
                    <div className="space-y-2">
                      {timelines.map((time) => (
                        <button
                          type="button"
                          key={time}
                          onClick={() => setFormData({ ...formData, timeline: time })}
                          className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-mono text-left transition-colors border ${
                            formData.timeline === time
                              ? 'bg-[#ededed] text-[#0f0f10] border-[#ededed] font-medium'
                              : 'bg-[#19191b] text-[#a1a1a6] border-white/[0.08] hover:border-white/[0.16] hover:text-[#ededed]'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Details & References */}
              <div className="space-y-4 pt-6 border-t border-white/[0.08]">
                <div>
                  <label htmlFor="brief-desc" className="block text-xs text-[#a1a1a6] mb-1.5">
                    Project description *
                  </label>
                  <textarea
                    id="brief-desc"
                    required
                    rows={5}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Tell us what you want to build, your audience, and your goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="brief-url" className="block text-xs text-[#a1a1a6] mb-1.5">
                      Reference website (optional)
                    </label>
                    <input
                      id="brief-url"
                      name="url"
                      type="url"
                      autoComplete="url"
                      inputMode="url"
                      value={formData.referenceUrl}
                      onChange={(e) => setFormData({ ...formData, referenceUrl: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="brief-notes" className="block text-xs text-[#a1a1a6] mb-1.5">
                      Additional notes (optional)
                    </label>
                    <input
                      id="brief-notes"
                      name="notes"
                      type="text"
                      autoComplete="off"
                      value={formData.additionalRequirements}
                      onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                      placeholder="e.g. Existing brand assets available"
                      className="w-full h-11 px-4 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] placeholder:text-[#66666d] focus:outline-none focus:border-[#34d399] text-[16px] sm:text-sm transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-white/[0.08] space-y-4">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-colors text-sm font-medium disabled:opacity-50 active:scale-[0.99]"
                >
                  {status === 'loading' ? (
                    <span>Sending inquiry…</span>
                  ) : (
                    <>
                      <span>Send inquiry</span>
                      <ArrowRightSymbol className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#85858b]">
                  <ShieldSealSymbol className="w-3.5 h-3.5 text-[#34d399]" />
                  <span>Direct founder review within 24–48 hours</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default function StartProjectPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 text-center text-xs font-mono text-[#85858b]">Loading form…</div>}>
      <StartProjectForm />
    </Suspense>
  );
}
