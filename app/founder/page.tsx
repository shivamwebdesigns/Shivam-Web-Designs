import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import {
  ArrowRightSymbol,
  CreditCard3DSymbol,
  ChatBubbleSymbol,
} from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';

export const metadata: Metadata = {
  title: 'Founder — Shivam Purohit',
  description: `${founderData.name}, ${founderData.role} of ${founderData.company}. Discover his background, design philosophy, capabilities, and direct channels.`,
  openGraph: {
    title: `${founderData.name} — Founder & CEO of ${founderData.company}`,
    description: founderData.intro,
    images: [{ url: founderData.image }],
  },
  alternates: { canonical: '/founder' },
};

export default function FounderPage() {
  return (
    <div className="flex flex-col bg-[#0f0f10]">
      {/* Founder Hero */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08] bg-[#141415]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-5 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative rounded-2xl border border-white/[0.08] bg-[#19191b] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0f0f10]">
                  <Image
                    src={founderData.image}
                    alt={founderData.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f0f10]/95 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0f0f10]/90 backdrop-blur-md border border-white/[0.08]">
                    <div className="text-sm font-medium text-[#ededed]">
                      {founderData.name}
                    </div>
                    <div className="text-xs font-mono text-[#34d399] mt-0.5">
                      {founderData.role} · {founderData.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Intro Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] mb-3 leading-tight">
                  {founderData.name}
                </h1>
                <p className="text-sm font-mono text-[#34d399]">
                  {founderData.role} of {founderData.company}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed">
                {founderData.intro}
              </p>

              <blockquote className="border-l-2 border-[#34d399]/70 pl-5 py-1">
                <p className="text-base sm:text-lg text-[#ededed] font-normal leading-snug">
                  &ldquo;{founderData.founderNote.quote}&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-colors text-xs font-medium active:scale-[0.98]"
                >
                  <span>Work with Shivam</span>
                  <ArrowRightSymbol className="w-4 h-4" />
                </Link>

                <Link
                  href="/businesscard"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium active:scale-[0.98]"
                >
                  <CreditCard3DSymbol className="w-4 h-4 text-[#34d399]" />
                  <span>3D Digital Card</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20 border-b border-white/[0.08] bg-[#0f0f10]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-medium text-[#ededed] tracking-tight">
                {founderData.story.title}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-[#a1a1a6] text-base leading-relaxed">
              {founderData.story.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles & Capabilities */}
      <section className="py-16 sm:py-20 border-b border-white/[0.08] bg-[#141415]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight text-[#ededed] mb-3">
              {founderData.philosophy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1a6]">
              Principles shaped through direct design critique and production engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founderData.philosophy.principles.map((principle, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#19191b]"
              >
                <span className="text-xs font-mono text-[#34d399] block mb-3 tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-medium text-[#ededed] mb-2 tracking-tight">
                  {principle.headline}
                </h3>
                <p className="text-sm text-[#a1a1a6] leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect Direct Channels */}
      <section className="py-16 sm:py-20 border-b border-white/[0.08] bg-[#0f0f10]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <div className="max-w-xl mx-auto mb-8">
            <h2 className="text-3xl font-medium tracking-tight text-[#ededed] mb-3">
              Connect with Shivam
            </h2>
            <p className="text-sm text-[#a1a1a6]">
              Reach out directly for consultations, project builds, or collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={founderData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shivam Purohit on LinkedIn"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium"
            >
              <Linkedin className="w-4 h-4 text-[#a1a1a6]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={founderData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shivam Purohit on GitHub"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium"
            >
              <Github className="w-4 h-4 text-[#a1a1a6]" />
              <span>GitHub</span>
            </a>

            <a
              href={founderData.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shivam Purohit on Instagram"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium"
            >
              <Instagram className="w-4 h-4 text-[#a1a1a6]" />
              <span>Instagram</span>
            </a>

            <a
              href={founderData.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Shivam Purohit"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium"
            >
              <ChatBubbleSymbol className="w-4 h-4 text-[#34d399]" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:${founderData.social.email}`}
              aria-label="Email Shivam Purohit"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors text-xs font-medium"
            >
              <Mail className="w-4 h-4 text-[#a1a1a6]" />
              <span>Direct email</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
