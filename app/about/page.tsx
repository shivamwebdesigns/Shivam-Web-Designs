import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import {
  ArrowRightSymbol,
  CheckSealSymbol,
  CreditCard3DSymbol,
  ChatBubbleSymbol,
} from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';
import { InquiryCTA } from '@/components/InquiryCTA';
import { LiveReviewsSection } from '@/components/LiveReviewsSection';

export const metadata: Metadata = {
  title: 'About & Founder — Shivam Purohit',
  description:
    'Learn about ShivamWebDesigns (SWD) and founder Shivam Purohit — independent web craft, core engineering principles, direct collaboration, and live verified client reviews.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About & Founder | ShivamWebDesigns',
    description:
      'Independent web engineering studio founded by Shivam Purohit. Craftsmanship, speed, and real-time client reviews.',
    url: 'https://shivamwebdesigns.devs.li/about',
    images: [{ url: founderData.image }],
  },
};

export default function AboutPage() {
  const values = [
    {
      title: 'Aesthetic restraint',
      desc: 'Every margin, typeface, and contrast ratio exists to elevate clarity and brand trust without visual noise.',
    },
    {
      title: 'Direct founder access',
      desc: 'Strategy, interface design, and code flow directly through Shivam Purohit without account middlemen.',
    },
    {
      title: 'Sub-second performance',
      desc: 'Lean semantic code tuned for real mobile connections and strong search rankings.',
    },
    {
      title: 'Built to convert',
      desc: 'Focused digital journeys designed to turn visitor attention into genuine client inquiries.',
    },
  ];

  return (
    <div className="flex flex-col bg-[#0f0f10]">
      {/* Compact Studio & Founder Overview */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 border-b border-white/[0.08] bg-[#141415]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] leading-tight">
              An independent studio led by Shivam Purohit
            </h1>
            <p className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
              ShivamWebDesigns crafts custom, sub-second websites and interactive 3D digital experiences that give founders and businesses unmistakable credibility from the first visit.
            </p>
          </div>
        </div>
      </section>

      {/* Story + Mission & Vision Compact Grid */}
      <section className="py-12 sm:py-16 border-b border-white/[0.08] bg-[#0f0f10]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-medium text-[#ededed] tracking-tight mb-3">
                The story behind SWD
              </h2>
              <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
                Most websites rely on cookie-cutter templates that look identical and feel sluggish. SWD builds bespoke digital flagships engineered from scratch for speed, distinction, and full ownership.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-[#19191b] space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-[#ededed] mb-2">Our mission</h3>
                  <p className="text-sm text-[#a1a1a6] leading-relaxed">
                    Engineer <span className="text-[#34d399] font-medium">lightning-fast</span>, custom-designed websites that build immediate authority and drive real inquiries.
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono text-[#a1a1a6]">
                  <li className="flex items-center gap-2">
                    <CheckSealSymbol className="w-3.5 h-3.5 text-[#34d399] flex-shrink-0" />
                    <span>Bespoke code for every build</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckSealSymbol className="w-3.5 h-3.5 text-[#34d399] flex-shrink-0" />
                    <span>Sub-second mobile performance</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-white/[0.08] bg-[#19191b] space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-[#ededed] mb-2">Our vision</h3>
                  <p className="text-sm text-[#a1a1a6] leading-relaxed">
                    Set a clear independent standard for refined design craft, transparent pricing, and direct technical accountability.
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono text-[#a1a1a6]">
                  <li className="flex items-center gap-2">
                    <CheckSealSymbol className="w-3.5 h-3.5 text-[#34d399] flex-shrink-0" />
                    <span>Long-term technical partnerships</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckSealSymbol className="w-3.5 h-3.5 text-[#34d399] flex-shrink-0" />
                    <span>100% source code ownership</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Founder Profile & Direct Connection */}
      <section id="founder" className="py-12 sm:py-16 border-b border-white/[0.08] bg-[#141415] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative aspect-[3/4] w-full rounded-2xl border border-white/[0.08] bg-[#19191b] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <Image
                  src={founderData.image}
                  alt={founderData.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#ededed] mb-1">
                  {founderData.name}
                </h2>
                <p className="text-xs sm:text-sm font-mono text-[#34d399]">
                  {founderData.role} · {founderData.company}
                </p>
              </div>

              <blockquote className="border-l-2 border-[#34d399]/70 pl-5 py-1">
                <p className="text-base sm:text-lg text-[#ededed] font-normal leading-snug">
                  &ldquo;{founderData.founderNote.quote}&rdquo;
                </p>
              </blockquote>

              <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
                {founderData.intro} {founderData.story.paragraphs[0]}
              </p>

              {/* Compact Core Principles Inside Same Unified View */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {values.map((v) => (
                  <div
                    key={v.title}
                    className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08]"
                  >
                    <h3 className="text-sm font-medium text-[#ededed] mb-1">{v.title}</h3>
                    <p className="text-xs text-[#a1a1a6] leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>

              {/* Action & Social Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/founder"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-colors text-xs font-medium active:scale-[0.98]"
                >
                  <span>Founder profile</span>
                  <ArrowRightSymbol className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium active:scale-[0.98]"
                >
                  <span>Contact &amp; reviews</span>
                </Link>

                <Link
                  href="/businesscard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium active:scale-[0.98]"
                >
                  <CreditCard3DSymbol className="w-4 h-4 text-[#34d399]" />
                  <span>3D card</span>
                </Link>

                <div className="flex items-center gap-2 w-full sm:w-auto pt-1 sm:pt-0">
                  <a
                    href={founderData.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shivam Purohit on LinkedIn"
                    className="w-11 h-11 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#232325] inline-flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={founderData.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shivam Purohit on GitHub"
                    className="w-11 h-11 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#232325] inline-flex items-center justify-center transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={founderData.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shivam Purohit on Instagram"
                    className="w-11 h-11 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#232325] inline-flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={founderData.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Shivam Purohit"
                    className="w-11 h-11 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#34d399] hover:bg-[#232325] inline-flex items-center justify-center transition-colors"
                  >
                    <ChatBubbleSymbol className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${founderData.social.email}`}
                    aria-label="Email Shivam Purohit"
                    className="w-11 h-11 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#232325] inline-flex items-center justify-center transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Client Reviews Section */}
      <LiveReviewsSection />

      {/* Direct Contact CTA */}
      <InquiryCTA />
    </div>
  );
}
