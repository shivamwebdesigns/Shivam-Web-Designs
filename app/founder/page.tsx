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
  description: `${founderData.name}, ${founderData.role} of ${founderData.company}. Explore his background, capabilities, and direct channels.`,
  openGraph: {
    title: `${founderData.name} — Founder & CEO of ${founderData.company}`,
    description: founderData.intro,
    images: [{ url: founderData.image }],
  },
  alternates: { canonical: '/founder' },
};

export default function FounderPage() {
  return (
    <div className="flex flex-col bg-[#000000]">
      {/* Founder Hero */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-white/10 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative rounded-2xl border border-white/15 bg-[#111111] p-2.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-black">
                  <Image
                    src={founderData.image}
                    alt={founderData.name}
                    fill
                    className="object-cover grayscale contrast-110"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/85 backdrop-blur-md border border-white/15">
                    <div className="text-sm font-medium text-white">{founderData.name}</div>
                    <div className="text-xs font-mono text-[#D0D0D0] mt-0.5">
                      {founderData.role} &middot; {founderData.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
                Founder Profile
              </p>

              <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-tight">
                {founderData.name}
              </h1>

              <p className="text-base sm:text-lg text-[#D0D0D0] leading-relaxed">
                {founderData.intro}
              </p>

              <blockquote className="border-l-2 border-white/40 pl-5 py-1">
                <p className="text-base sm:text-lg text-white leading-relaxed">
                  &ldquo;{founderData.founderNote.quote}&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRightSymbol className="w-4 h-4" />
                </Link>

                <Link
                  href="/businesscard"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 text-white text-xs font-medium transition-colors"
                >
                  <CreditCard3DSymbol className="w-4 h-4" />
                  <span>3D Business Card</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={founderData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivam Purohit on LinkedIn"
                  className="w-11 h-11 rounded-xl bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white hover:border-white/30 inline-flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={founderData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivam Purohit on GitHub"
                  className="w-11 h-11 rounded-xl bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white hover:border-white/30 inline-flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={founderData.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivam Purohit on Instagram"
                  className="w-11 h-11 rounded-xl bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white hover:border-white/30 inline-flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={`${founderData.social.whatsapp}?s=p`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Shivam Purohit"
                  className="w-11 h-11 rounded-xl bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white hover:border-white/30 inline-flex items-center justify-center transition-colors"
                >
                  <ChatBubbleSymbol className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${founderData.social.email}`}
                  aria-label="Email Shivam Purohit"
                  className="w-11 h-11 rounded-xl bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white hover:border-white/30 inline-flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography & Story */}
      <section className="py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              {founderData.story.title}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            {founderData.story.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 sm:py-24 border-b border-white/10 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            Skills &amp; Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founderData.skills.map((group) => (
              <div
                key={group.category}
                className="p-6 sm:p-8 rounded-2xl bg-[#111111] border border-white/10 space-y-4"
              >
                <h3 className="text-lg font-medium text-white">{group.category}</h3>
                <ul className="space-y-2 text-sm text-[#D0D0D0]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#777777] font-mono">&mdash;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Note */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            {founderData.founderNote.title}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            {founderData.founderNote.body.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <p className="text-xs font-mono text-[#777777] pt-2">
            {founderData.founderNote.signoff}
          </p>
        </div>
      </section>
    </div>
  );
}
