'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Shield, FileText, Scale } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export type LegalTab = 'privacy' | 'terms' | 'license';

interface LegalHubProps {
  initialTab: LegalTab;
}

export function LegalHub({ initialTab }: LegalHubProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleTabChange = (tab: LegalTab) => {
    setActiveTab(tab);
    const newPath = tab === 'license' ? '/license' : tab === 'terms' ? '/terms' : '/privacy';
    window.history.replaceState(null, '', newPath);
    const tabTitles: Record<LegalTab, string> = {
      privacy: `Privacy Policy | ${siteConfig.name}`,
      terms: `Terms of Service | ${siteConfig.name}`,
      license: `Legal Documentation | ${siteConfig.name}`,
    };
    document.title = tabTitles[tab];
  };

  return (
    <div className="pt-24 pb-12 sm:pt-28 sm:pb-16 bg-[#080808] min-h-screen text-[#FFFFFF]">
      <div className="w-full px-5 sm:px-10 lg:px-14">
        {/* Navigation Breadcrumb */}
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#777777] hover:text-[#FFFFFF] bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF] rounded-full transition-colors active:scale-95"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Studio</span>
          </Link>
        </div>

        {/* Unified Tab Switcher */}
        <div className="mb-6">
          <div
            role="tablist"
            aria-label="Legal Documentation Sections"
            className="grid grid-cols-3 sm:inline-flex p-1.5 bg-[#080808] border border-[#777777]/35 rounded-xl sm:rounded-2xl gap-1 w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'license'}
              onClick={() => handleTabChange('license')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-5 py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'license'
                  ? 'bg-[#FFFFFF] text-[#080808] font-semibold'
                  : 'text-[#777777] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5'
              }`}
            >
              <Scale className="w-3.5 h-3.5 flex-shrink-0" />
              <span>MIT License</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'privacy'}
              onClick={() => handleTabChange('privacy')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-5 py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'privacy'
                  ? 'bg-[#FFFFFF] text-[#080808] font-semibold'
                  : 'text-[#777777] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5'
              }`}
            >
              <Shield className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Privacy</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'terms'}
              onClick={() => handleTabChange('terms')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-5 py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'terms'
                  ? 'bg-[#FFFFFF] text-[#080808] font-semibold'
                  : 'text-[#777777] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/5'
              }`}
            >
              <FileText className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Terms</span>
            </button>
          </div>
        </div>

        {/* Header Section */}
        <div className="space-y-2 mb-6 pb-5 border-b border-[#777777]/25">
          <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF]">
            {activeTab === 'license' && 'Open Source License'}
            {activeTab === 'privacy' && 'Privacy Policy'}
            {activeTab === 'terms' && 'Terms of Service'}
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#777777]">
            {siteConfig.name} &bull; Effective 2026 &bull; Clear, human terms with zero ambiguity
          </p>
        </div>

        {/* Tab 1: MIT License */}
        {activeTab === 'license' && (
          <div className="space-y-6 sm:space-y-8 max-w-4xl">
            <div className="bg-[#080808] border border-[#777777]/30 rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-medium text-[#FFFFFF]">Software License Agreement</h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                The original software code powering this web application is open source and released under the terms of the MIT License. You are free to inspect, learn from, fork, and adapt the underlying technical architecture.
              </p>
              <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
                <strong className="text-[#FFFFFF]">Note on Brand Assets:</strong> The MIT License applies to the source code. All studio trademarks, logos, client case study assets, photography, and proprietary brand graphics are strictly reserved under studio ownership.
              </p>
            </div>

            <div className="bg-[#080808] border border-[#777777]/30 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#777777]/25 gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#777777]">
                  LICENSE TEXT // MIT
                </span>
                <a
                  href="https://github.com/shivamwebdesigns/Shivam-Web-Designs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#777777] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors"
                >
                  GitHub Repository
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <pre className="font-mono text-xs sm:text-sm text-[#FFFFFF]/90 leading-relaxed whitespace-pre-wrap select-all overflow-x-auto">
{`MIT License

Copyright (c) 2026 Shivam Purohit

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 2: Privacy Policy */}
        {activeTab === 'privacy' && (
          <div className="space-y-5 sm:space-y-6 max-w-4xl">
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                1. Minimal, Honest Data Collection
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                We collect only what is necessary to communicate, deliver client projects, and sustain our free digital resources. We never sell your personal information.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[#777777]">
                <li><strong className="text-[#FFFFFF]">Inquiry Data:</strong> Your name, email, phone/WhatsApp, and project details submitted through our forms or order drawer.</li>
                <li><strong className="text-[#FFFFFF]">Technical Logs:</strong> Standard web server access logs (IP address, browser user-agent) managed by Vercel for DDoS prevention and reliability.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                2. How We Store &amp; Use Data
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                Project inquiries and verified client reviews are securely stored in our encrypted Google Firebase Firestore database and forwarded to our studio inbox via Resend. Information is used solely to respond to your request, draft proposals, and fulfill project agreements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                3. Google AdSense &amp; Advertising Cookies
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                This website uses <strong className="text-[#FFFFFF]">Google AdSense</strong> (<span className="font-mono text-xs text-[#FFFFFF]">ca-pub-7916799992208650</span>) to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the Internet.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[#777777]">
                <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to visitors based on their visit to <strong className="text-[#FFFFFF]">shivamwebdesigns.online</strong> and/or other sites on the Internet.</li>
                <li>
                  You may opt out of personalized advertising at any time by visiting{' '}
                  <a
                    href="https://adssettings.google.com/authenticated"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFFFFF] underline underline-offset-2"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or by visiting{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFFFFF] underline underline-offset-2"
                  >
                    www.aboutads.info/choices
                  </a>.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                4. Essential Local Storage
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                We use essential browser local storage strictly on your device to remember your selected package order, optional contact details, cookie choice, and promo code state (such as <span className="font-mono text-xs text-[#FFFFFF]">NEWDOMAIN</span> or <span className="font-mono text-xs text-[#FFFFFF]">WELCOME20</span>).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                5. Your Rights &amp; Data Control (DPDP Act &amp; GDPR)
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                In compliance with the Digital Personal Data Protection (DPDP) Act 2023 and GDPR standards, you retain full ownership of your personal information and may request immediate inspection, correction, or permanent deletion of your inquiry records at any time.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                6. Studio Privacy Contact
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                For any privacy requests or data inquiries, contact Shivam Purohit directly at{' '}
                <a href={siteConfig.social.email} className="text-[#FFFFFF] hover:underline font-mono">
                  {siteConfig.contact.email}
                </a>.
              </p>
            </section>
          </div>
        )}

        {/* Tab 3: Terms of Service */}
        {activeTab === 'terms' && (
          <div className="space-y-5 sm:space-y-6 max-w-4xl">
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                1. Studio Engagements &amp; Proposals
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                Every project begins with a clear Statement of Work (SOW) outlining specifications, milestone schedules, deliverables, and fixed fees. Work proceeds through formal milestones so expectations remain transparent at every stage.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                2. 100% Intellectual Property Transfer
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                Upon settlement of the final project invoice, all custom design files, frontend source code, 3D assets, and deliverables transfer 100% to you. ShivamWebDesigns reserves the right to showcase the completed work in its studio portfolio unless a non-disclosure agreement (NDA) is executed.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                3. Milestone Structure &amp; Invoices
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                Payments are typically structured around milestones (e.g. 50% kickoff deposit, 25% design sign-off, and 25% prior to production deployment). Invoices are payable within 14 days of issue.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                4. 30-Day Post-Launch Warranty
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                Every bespoke flagship website includes a 30-day post-launch warranty period at zero extra charge. Any browser rendering bugs or defects matching the agreed scope are remediated immediately.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                5. Refund &amp; Cancellation Policy
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                If a project is cancelled before design or engineering work begins, any unallocated kickoff deposit is refunded in full. Once milestone work has commenced, completed milestone deliverables are billed proportionally and any remaining unworked balance is refunded or waived.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-[#FFFFFF] border-b border-[#777777]/25 pb-2.5">
                6. Governing Law
              </h2>
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                These terms are governed by the laws of India. Both parties agree to resolve any disagreements in good faith through direct consultation prior to formal legal proceedings.
              </p>
            </section>
          </div>
        )}

        {/* Studio Direct Contact Footer */}
        <div className="mt-8 pt-6 border-t border-[#777777]/25 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-3">
          <p>Questions regarding our policies or open source code?</p>
          <a
            href={siteConfig.social.email}
            className="text-[#FFFFFF] hover:underline font-mono inline-flex items-center gap-1"
          >
            {siteConfig.contact.email}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
