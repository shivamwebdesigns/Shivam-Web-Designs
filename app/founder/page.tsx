import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import {
  ArrowRightSymbol,
  CreditCard3DSymbol,
  ChatBubbleSymbol,
} from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';
import { buildPageMetadata, buildRoutePageJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Shivam Purohit | Founder & Web Developer',
  description:
    'Meet Shivam Purohit, founder and web developer at ShivamWebDesigns. Explore his portfolio, engineering approach, and custom website work in India.',
  path: '/founder',
  type: 'profile',
  image: founderData.image,
  imageAlt: `${founderData.name} — ${founderData.role} of ${founderData.company}`,
  imageWidth: 800,
  imageHeight: 1101,
  keywords: [
    'Shivam Purohit',
    'Shivam Purohit portfolio',
    'Purohit Bhagyesh portfolio',
    'web designer India',
    'web developer India',
    'ShivamWebDesigns founder',
    'Next.js developer',
  ],
});

export default function FounderPage() {
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'ProfilePage',
    name: `${founderData.name} — ${founderData.role}, ${founderData.company}`,
    description: founderData.intro,
    path: '/founder',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Founder', path: '/founder' },
    ],
    extra: {
      mainEntity: { '@id': 'https://shivamwebdesigns.online/#founder' },
    },
  });

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />
      {/* Founder Hero */}
      <section className="pt-28 pb-14 sm:pt-32 sm:pb-16 border-b border-white/[0.08]">
        <div className="w-full px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="relative rounded-2xl border border-white/[0.12] p-2">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#080808]">
                  <Image
                    src={founderData.image}
                    alt={`${founderData.name}, ${founderData.role} of ${founderData.company}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#080808]/80 backdrop-blur-md border border-white/15">
                    <div className="text-sm font-medium text-white">{founderData.name}</div>
                    <div className="text-xs font-mono text-[#FFFFFF] mt-0.5">
                      {founderData.role} &middot; {founderData.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-tight">
                {founderData.name}
              </h1>

              <p className="text-base text-[#D0D0D0] leading-relaxed">
                {founderData.intro}
              </p>

              <blockquote className="border-l-2 border-[#777777]/70 pl-5 py-1">
                <p className="text-base sm:text-lg text-white leading-relaxed">
                  &ldquo;{founderData.founderNote.quote}&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 sm:justify-end">
                <Link
                  href="/start-project"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRightSymbol className="w-4 h-4" />
                </Link>

                <Link
                  href="/businesscard"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl border border-white/15 hover:border-white/35 text-white text-xs font-medium transition-colors"
                >
                  <CreditCard3DSymbol className="w-4 h-4 text-[#FFFFFF]" />
                  <span>3D Business Card</span>
                </Link>
                <a
                  href={founderData.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl border border-white/15 hover:border-white/35 text-white text-xs font-medium transition-colors"
                >
                  <span>Explore Portfolio</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 sm:justify-start">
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
      <section className="py-14 sm:py-16 border-b border-white/[0.08]">
        <div className="w-full px-5 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
              {founderData.story.title}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
            {founderData.story.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-14 sm:py-16 border-b border-white/[0.08]">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            Skills &amp; Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founderData.skills.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl border border-white/[0.1] space-y-3"
              >
                <h3 className="text-lg font-medium text-white">{group.category}</h3>
                <ul className="space-y-1.5 text-sm text-[#D0D0D0]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#FFFFFF] font-mono">&mdash;</span>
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
      <section className="py-14 sm:py-16">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
            {founderData.founderNote.title}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#D0D0D0] leading-relaxed max-w-3xl">
            {founderData.founderNote.body.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <p className="text-xs font-mono text-[#FFFFFF] pt-1">
            {founderData.founderNote.signoff}
          </p>
        </div>
      </section>
    </div>
  );
}
