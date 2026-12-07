'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRightSymbol,
  ArrowUpRightSymbol,
  CheckSymbol,
  ShieldSealSymbol,
  PhoneFrameSymbol,
  GlobeGridSymbol,
  CreditCard3DSymbol,
  QrMatrixSymbol,
  StarSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

interface ShowcaseItem {
  id: 'flagship' | 'card' | 'launchpad';
  label: string;
  tag: string;
  title: string;
  summary: string;
  outcomes: string[];
  metrics: { value: string; label: string }[];
  ctaText: string;
  ctaHref: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'flagship',
    label: 'Brand Flagship',
    tag: 'For Founders & Companies',
    title: 'Websites that command authority on the very first visit',
    summary:
      'High-value clients and investors judge your competence within three seconds of opening your link. We design bespoke dark-luxury digital flagships that communicate credibility immediately.',
    outcomes: [
      'Structured editorial hierarchy tailored to your offer',
      'Sub-second mobile performance that never drops traffic',
      'Direct inquiry routing to email and WhatsApp',
    ],
    metrics: [
      { value: '0.7s', label: 'Typical load time' },
      { value: '100%', label: 'Custom crafted' },
      { value: 'Full', label: 'Source ownership' },
    ],
    ctaText: 'View flagship packages',
    ctaHref: '/packages',
  },
  {
    id: 'card',
    label: '3D Digital Card',
    tag: 'Executive Networking',
    title: 'Replace paper cards with an interactive 3D identity',
    summary:
      'Most printed business cards are forgotten within days. Our browser-native spatial identity card runs smoothly at 60fps on iOS and Android—saving your contact in one tap.',
    outcomes: [
      'Real-time pointer & gyroscope 3D metal reflection',
      '1-tap vCard 3.0 export directly into Contacts',
      'Built-in QR badge sharing and zero app downloads',
    ],
    metrics: [
      { value: '1-Tap', label: 'Contact save' },
      { value: '60fps', label: 'Mobile tilt physics' },
      { value: '0 MB', label: 'App download needed' },
    ],
    ctaText: 'Try live 3D card',
    ctaHref: '/businesscard',
  },
  {
    id: 'launchpad',
    label: 'Conversion Funnel',
    tag: 'Products & Service Growth',
    title: 'Turn visitor attention into booked client inquiries',
    summary:
      'A sleek website should actively pay for itself. We build focused landing experiences with clear social proof, transparent pricing calculators, and frictionless mobile booking.',
    outcomes: [
      'Verified live client reviews reinforcing buyer confidence',
      'Clear fixed pricing eliminating awkward price negotiations',
      'Automated post-order feedback & referral discount rewards',
    ],
    metrics: [
      { value: '2–5d', label: 'Launch turnaround' },
      { value: '10%', label: 'Review reward flow' },
      { value: '24/7', label: 'Admin vault archive' },
    ],
    ctaText: 'Start a project brief',
    ctaHref: '/start-project',
  },
];

export function SpatialStack() {
  const [activeId, setActiveId] = useState<'flagship' | 'card' | 'launchpad'>('flagship');
  const [cardTilt, setCardTilt] = useState<{ rx: number; ry: number } | null>(null);
  const [isDraggingCard, setIsDraggingCard] = useState(false);

  const activeItem = showcaseItems.find((item) => item.id === activeId) || showcaseItems[0];

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = Math.round(-((y - rect.height / 2) / (rect.height / 2)) * 14);
    const ry = Math.round(((x - rect.width / 2) / (rect.width / 2)) * 18);
    setCardTilt({ rx, ry });
  };

  useEffect(() => {
    let mounted = true;
    const onGyro = (e: DeviceOrientationEvent) => {
      if (!mounted || isDraggingCard || activeId !== 'card') return;
      if (e.gamma !== null && e.beta !== null) {
        const rx = Math.max(-14, Math.min(14, Math.round((e.beta - 45) * 0.3)));
        const ry = Math.max(-18, Math.min(18, Math.round(e.gamma * 0.4)));
        setCardTilt({ rx, ry });
      }
    };
    if (typeof window !== 'undefined' && window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', onGyro, { passive: true });
    }
    return () => {
      mounted = false;
      if (typeof window !== 'undefined') window.removeEventListener('deviceorientation', onGyro);
    };
  }, [isDraggingCard, activeId]);

  return (
    <section
      id="showcase"
      className="py-20 sm:py-28 bg-[#141415] border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header Row + Switcher Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono text-[#FFFFFF] block">
              Showcase &amp; Reputation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#ededed] leading-tight">
              Craft built to win client confidence
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1a6] leading-relaxed">
              Preview the exact digital experiences we engineer for ambitious founders and brands. Switch modes below to inspect live craftsmanship.
            </p>
          </div>

          {/* Interactive Showcase Switcher */}
          <div
            role="tablist"
            aria-label="Work showcase categories"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#080808] border border-white/[0.08] self-start lg:self-auto"
          >
            {showcaseItems.map((item) => {
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
                    isSelected
                      ? 'bg-[#ededed] text-[#0f0f10] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                      : 'text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#19191b]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Showcase Window */}
        <div className="bg-[#19191b] border border-white/[0.08] rounded-2xl p-6 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Narrative & Outcomes */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono text-[#FFFFFF] block">
                  {activeItem.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#ededed] leading-snug">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#a1a1a6] leading-relaxed">
                  {activeItem.summary}
                </p>
              </div>

              {/* Clean Outcome Checklist */}
              <ul className="space-y-2.5 pt-2 border-t border-white/[0.06]">
                {activeItem.outcomes.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#ededed]">
                    <CheckSymbol className="w-4 h-4 text-[#FFFFFF] flex-shrink-0 mt-0.5" />
                    <span className="text-[#a1a1a6] leading-snug">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Concrete Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/[0.06] tabular-nums">
                {activeItem.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-lg sm:text-xl font-medium font-mono text-[#ededed]">
                      {m.value}
                    </div>
                    <div className="text-xs text-[#85858b] mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  href={activeItem.ctaHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#ededed] hover:bg-white text-[#0f0f10] text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
                >
                  <span>{activeItem.ctaText}</span>
                  <ArrowRightSymbol className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Tactile Live Product Preview */}
            <div className="lg:col-span-7">
              {activeId === 'flagship' && (
                <Spatial3DCard
                  intensity={5}
                  glowColor="white"
                  className="bg-[#080808] border border-white/[0.08] rounded-2xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                  {/* Realistic Browser Window Header */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-white/[0.06] relative z-20">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[#19191b] border border-white/[0.06] text-xs font-mono text-[#85858b] truncate">
                      <GlobeGridSymbol className="w-3.5 h-3.5 text-[#FFFFFF] flex-shrink-0" />
                      <span className="truncate">client-flagship.studio</span>
                    </div>
                    <span className="text-xs font-mono text-[#FFFFFF] tabular-nums flex-shrink-0">
                      0.7s LCP
                    </span>
                  </div>

                  {/* Mock Client Flagship UI Inside Window */}
                  <div className="space-y-6 relative z-20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#ededed]">
                        Vanguard Advisory
                      </span>
                      <div className="flex items-center gap-4 text-xs text-[#85858b]">
                        <span>Practice</span>
                        <span>Track Record</span>
                        <span className="px-2.5 py-1 rounded-md bg-[#ededed] text-[#0f0f10] font-medium">
                          Book Call
                        </span>
                      </div>
                    </div>

                    <div className="p-6 rounded-xl bg-[#19191b] border border-white/[0.06] space-y-4">
                      <span className="text-xs font-mono text-[#FFFFFF]">
                        Strategic Capital Partner
                      </span>
                      <h4 className="text-xl sm:text-2xl font-medium text-[#ededed] leading-snug max-w-md">
                        Advising growth-stage founders on Series A &amp; institutional strategy
                      </h4>
                      <div className="flex items-center gap-6 pt-2 text-xs font-mono text-[#a1a1a6] tabular-nums">
                        <span>$140M+ Advised</span>
                        <span>38 Portfolios</span>
                        <span className="text-[#ededed]">Verified Audit</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#141415] border border-white/[0.06]">
                        <div className="text-xs font-mono text-[#85858b]">Performance</div>
                        <div className="text-base font-mono font-medium text-[#FFFFFF] mt-1 tabular-nums">
                          99 / 100
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#141415] border border-white/[0.06]">
                        <div className="text-xs font-mono text-[#85858b]">Lead Inquiry</div>
                        <div className="text-base font-mono font-medium text-[#ededed] mt-1">
                          Direct WA
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#141415] border border-white/[0.06]">
                        <div className="text-xs font-mono text-[#85858b]">Ownership</div>
                        <div className="text-base font-mono font-medium text-[#ededed] mt-1">
                          100% IP
                        </div>
                      </div>
                    </div>
                  </div>
                </Spatial3DCard>
              )}

              {activeId === 'card' && (
                <div
                  onPointerEnter={() => setIsDraggingCard(true)}
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={() => {
                    setIsDraggingCard(false);
                    setCardTilt(null);
                  }}
                  className="bg-[#080808] border border-white/[0.08] rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center cursor-crosshair min-h-[340px]"
                >
                  {/* Tactile 3D Rotating Physical Card Object */}
                  <div
                    className={`w-full max-w-[340px] aspect-[1.58/1] rounded-2xl bg-[#19191b] border border-white/[0.14] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)] flex flex-col justify-between transition-transform duration-150 ease-out ${
                      !cardTilt ? 'animate-card-3d' : ''
                    }`}
                    style={
                      cardTilt
                        ? {
                            transform: `perspective(900px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg) translateZ(10px)`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <Image
                          src={siteConfig.assets.logoPng}
                          alt="SWD Monogram"
                          width={498}
                          height={338}
                          unoptimized
                          className="h-5 w-[30px] object-contain flex-shrink-0 brightness-110"
                        />
                        <span className="text-xs font-medium text-[#ededed]">
                          Shivam Purohit
                        </span>
                      </div>
                      <QrMatrixSymbol className="w-5 h-5 text-[#a1a1a6]" />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-[#85858b]">Founder &amp; Architect</div>
                        <div className="text-sm font-medium text-[#ededed] mt-0.5">
                          ShivamWebDesigns Studio
                        </div>
                      </div>
                      <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
                        <span className="text-[#FFFFFF] inline-flex items-center gap-1">
                          <CreditCard3DSymbol className="w-3.5 h-3.5" />
                          Tap to save contact
                        </span>
                        <span className="text-[#85858b]">NFC / QR</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs font-mono text-[#85858b] mt-6 tabular-nums text-center">
                    {cardTilt
                      ? `Angle: ${cardTilt.rx}°, ${cardTilt.ry}°`
                      : 'Move pointer across card to inspect 3D metal finish'}
                  </p>
                </div>
              )}

              {activeId === 'launchpad' && (
                <Spatial3DCard
                  intensity={5}
                  glowColor="white"
                  className="bg-[#080808] border border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                    {/* Mobile Device View */}
                    <div className="mx-auto w-full max-w-[240px] rounded-2xl bg-[#19191b] border border-white/[0.1] p-4 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                        <span className="text-xs font-medium text-[#ededed] flex items-center gap-1.5">
                          <PhoneFrameSymbol className="w-3.5 h-3.5 text-[#FFFFFF]" />
                          Mobile Funnel
                        </span>
                        <span className="text-[11px] font-mono text-[#85858b]">4G Fast</span>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-mono text-[#FFFFFF]">Growth Sprint</div>
                        <div className="text-lg font-medium text-[#ededed] tabular-nums">
                          ₹1,999 <span className="text-xs text-[#85858b] font-normal">fixed</span>
                        </div>
                        <p className="text-xs text-[#a1a1a6] leading-snug">
                          Custom domain, mobile UI, WhatsApp lead routing &amp; SEO.
                        </p>
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] space-y-2">
                        <div className="h-8 rounded-lg bg-[#ededed] text-[#0f0f10] text-xs font-medium flex items-center justify-center">
                          Book This Build
                        </div>
                        <div className="text-[11px] font-mono text-center text-[#FFFFFF]">
                          -10% with Review Reward
                        </div>
                      </div>
                    </div>

                    {/* Social Proof & Trust Signal Card */}
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.06] space-y-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {[...Array(5)].map((_, idx) => (
                            <StarSymbol
                              key={idx}
                              filled
                              className="w-3.5 h-3.5 text-[#FACC15]"
                            />
                          ))}
                        </div>
                        <p className="text-xs text-[#a1a1a6] leading-relaxed">
                          &ldquo;Our mobile bounce rate dropped from 54% to 11% in week one after launching our Next.js build.&rdquo;
                        </p>
                        <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#ededed]">
                          <ShieldSealSymbol className="w-3.5 h-3.5 text-[#FFFFFF]" />
                          <span>Devansh Parekh · Krono Labs</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#141415] border border-white/[0.06] flex items-center justify-between">
                        <div>
                          <div className="text-xs text-[#85858b]">Average client rating</div>
                          <div className="text-base font-mono font-medium text-[#ededed] mt-0.5 tabular-nums">
                            5.0 / 5.0 Verified
                          </div>
                        </div>
                        <Link
                          href="/reviews"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#FFFFFF] hover:underline"
                        >
                          <span>Reviews</span>
                          <ArrowUpRightSymbol className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Spatial3DCard>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
