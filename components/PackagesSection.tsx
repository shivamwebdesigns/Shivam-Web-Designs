'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CheckSymbol,
  PlusSymbol,
  MinusSymbol,
  ArrowRightSymbol,
} from '@/components/ui/StudioSymbols';
import { PACKAGES, ADDONS, FAQS } from '@/data/packages';
import { OffersShowcase } from '@/components/OffersShowcase';
import { WelcomeScratchCard } from '@/components/WelcomeScratchCard';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

interface PackagesSectionProps {
  isPage?: boolean;
}

const fmt = (num: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);

export function PackagesSection({ isPage = false }: PackagesSectionProps) {
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);
  const [addons, setAddons] = useState<Record<string, number>>({});
  const [existingSite, setExistingSite] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const syncFromStorage = () => {
    try {
      const saved = localStorage.getItem('swd-cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed?.pkg === 'string') setSelectedPkg(parsed.pkg);
        else if (parsed?.pkg === null) setSelectedPkg(null);

        if (parsed?.add && typeof parsed.add === 'object') setAddons(parsed.add);
        else if (!parsed?.add) setAddons({});

        if (typeof parsed?.existingSite === 'string') setExistingSite(parsed.existingSite);
      } else {
        setSelectedPkg(null);
        setAddons({});
      }
    } catch {
      // Ignore storage error
    }
  };

  useEffect(() => {
    syncFromStorage();
    const handleCartChange = () => syncFromStorage();
    window.addEventListener('swd-cart-change', handleCartChange);
    window.addEventListener('storage', handleCartChange);
    return () => {
      window.removeEventListener('swd-cart-change', handleCartChange);
      window.removeEventListener('storage', handleCartChange);
    };
  }, []);

  const persistCart = (newPkg: string | null, newAddons: Record<string, number>) => {
    setSelectedPkg(newPkg);
    setAddons(newAddons);
    try {
      const saved = localStorage.getItem('swd-cart');
      const existing = saved ? JSON.parse(saved) : {};
      localStorage.setItem(
        'swd-cart',
        JSON.stringify({
          ...existing,
          pkg: newPkg,
          add: newAddons,
          existingSite,
        })
      );
      window.dispatchEvent(new Event('swd-cart-change'));
    } catch {
      // Ignore
    }
  };

  const togglePackage = (pkgId: string) => {
    if (selectedPkg === pkgId) {
      window.dispatchEvent(new CustomEvent('swd-open-cart'));
    } else {
      persistCart(pkgId, addons);
    }
  };

  const addAddon = (addonId: string) => {
    const current = addons[addonId] || 0;
    persistCart(selectedPkg, { ...addons, [addonId]: current + 1 });
  };

  const decrementAddon = (addonId: string) => {
    const current = addons[addonId] || 0;
    const next = Math.max(0, current - 1);
    const updated = { ...addons };
    if (next === 0) delete updated[addonId];
    else updated[addonId] = next;
    persistCart(selectedPkg, updated);
  };

  return (
    <section
      id="packages"
      className={`relative text-[#FFFFFF] ${
        isPage ? 'pt-28 pb-16 sm:pt-32 sm:pb-20' : 'py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25'
      }`}
    >
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="w-full space-y-2.5">
            {isPage ? (
              <h1 className="text-[clamp(1.125rem,4.9vw,3rem)] font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight whitespace-nowrap">
                Website packages starting at ₹999
              </h1>
            ) : (
              <h2 className="text-[clamp(1.125rem,4.9vw,3rem)] font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight whitespace-nowrap">
                Website packages starting at ₹999
              </h2>
            )}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <p className="text-sm sm:text-base text-[#777777] leading-relaxed max-w-3xl">
                Fixed-price tiers engineered for founders, growing brands, and service businesses with zero hidden fees.
              </p>

              {!isPage && (
                <Link
                  href="/packages"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] hover:border-[#FFFFFF] border border-[#777777]/40 text-xs font-medium text-[#FFFFFF] transition-colors self-end md:self-auto flex-shrink-0"
                >
                  <span>Compare Packages &amp; Add-ons</span>
                  <ArrowRightSymbol className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Strategic Formation — Responsive 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {PACKAGES.map((pkg, idx) => {
            const isSelected = selectedPkg === pkg.id;
            const isRecommended = Boolean(pkg.recommended);

            return (
              <Spatial3DCard
                key={pkg.id}
                as="article"
                intensity={4}
                data-reveal-item
                style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
                className={`flex flex-col rounded-2xl p-6 sm:p-7 border ${
                  isSelected
                    ? 'border-[#FFFFFF] bg-white/[0.04]'
                    : isRecommended
                    ? 'border-[#777777]/40 hover:border-[#777777]'
                    : 'border-white/[0.1] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-2xl font-medium tracking-tight text-white">{pkg.name}</h3>
                  {pkg.badge && (
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#FFFFFF] text-[#080808] font-medium">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#D0D0D0] min-h-[36px] leading-snug">
                  {pkg.tagline}
                </p>

                <div className="mt-5 pt-5 border-t border-white/10 tabular-nums">
                  <span className="text-xs text-[#85858b]">
                    Starting at
                  </span>
                  <div className="text-3xl sm:text-4xl font-medium font-mono tracking-tight text-white mt-1">
                    {fmt(pkg.price)}
                  </div>
                  <span className="text-xs text-[#777777] block mt-1">
                    Domain billed separately
                  </span>
                </div>

                <div className="mt-5 py-3 border-y border-white/10 text-xs font-mono space-y-1.5">
                  <div className="flex justify-between text-[#777777]">
                    <span>Scope</span>
                    <span className="text-white">{pkg.scope}</span>
                  </div>
                  <div className="flex justify-between text-[#777777]">
                    <span>Delivery</span>
                    <span className="text-[#D0D0D0]">{pkg.delivery}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-[#D0D0D0] flex-1 my-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckSymbol className="w-3.5 h-3.5 text-[#FFFFFF] flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => togglePackage(pkg.id)}
                    className={`w-full min-h-[44px] px-4 rounded-xl text-xs font-medium transition-colors flex items-center justify-center gap-1.5 active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#F5F5F5] text-black'
                        : 'bg-white text-black hover:bg-[#F5F5F5]'
                    }`}
                    aria-pressed={isSelected}
                  >
                    {isSelected ? (
                      <>
                        <CheckSymbol className="w-3.5 h-3.5" />
                        <span>Selected in Orders (View)</span>
                      </>
                    ) : (
                      <>
                        <PlusSymbol className="w-3.5 h-3.5" />
                        <span>Select Package</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/917861965480?s=p&text=${encodeURIComponent(
                      `Hi Shivam, I'm interested in the ${pkg.name} Package (${fmt(pkg.price)}). Can we discuss?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] flex items-center justify-center text-xs font-mono text-[#777777] hover:text-white transition-colors"
                  >
                    Ask on WhatsApp &rarr;
                  </a>
                </div>
              </Spatial3DCard>
            );
          })}
        </div>

        <WelcomeScratchCard />
        <OffersShowcase />

        {isPage && (
          <div className="space-y-16 mt-14">
            {/* Modular Add-ons */}
            <div className="pt-4">
              <div className="mb-6">
                <h2 className="text-2xl font-medium tracking-tight text-white">Modular add-ons</h2>
                <p className="text-sm text-[#D0D0D0] mt-1">
                  Pair any add-on with a package, or order add-ons standalone for your existing website.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {ADDONS.map((item) => {
                  const qty = addons[item.id] || 0;
                  const isAdded = qty > 0;
                  const isFreePro = selectedPkg === 'pro' && item.id === 'subdomain';

                  return (
                    <div
                      key={item.id}
                      className="py-4 px-2 sm:px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#111111]/70 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-sm text-white">{item.name}</span>
                          {item.badge && (
                            <span className="px-2 py-0.5 rounded-md text-xs font-mono bg-[#111111] text-[#D0D0D0] border border-white/10">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#777777] max-w-lg leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 flex-shrink-0">
                        <div className="text-right tabular-nums">
                          <span className="font-mono text-sm font-medium text-white">
                            {isFreePro ? (
                              <span className="flex items-center gap-1.5">
                                <span className="line-through text-[#777777] text-xs">
                                  {fmt(item.price)}
                                </span>
                                <span className="text-white font-medium">Free</span>
                              </span>
                            ) : (
                              `${fmt(item.price)}${item.monthly ? ' / mo' : ''}`
                            )}
                          </span>
                        </div>

                        {isAdded ? (
                          <div className="flex items-center gap-1.5 bg-[#111111] border border-white/15 rounded-xl px-1.5 py-1 min-h-[44px]">
                            <button
                              type="button"
                              onClick={() => decrementAddon(item.id)}
                              className="w-9 h-9 flex items-center justify-center text-[#D0D0D0] hover:text-white rounded-lg hover:bg-[#1C1C1C] transition-colors"
                              aria-label={`Decrease ${item.name}`}
                            >
                              <MinusSymbol className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-xs font-medium text-white min-w-[20px] text-center tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => addAddon(item.id)}
                              className="w-9 h-9 flex items-center justify-center text-[#D0D0D0] hover:text-white rounded-lg hover:bg-[#1C1C1C] transition-colors"
                              aria-label={`Increase ${item.name}`}
                            >
                              <PlusSymbol className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addAddon(item.id)}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-xs font-medium bg-[#111111] hover:bg-white text-white hover:text-black border border-white/15 transition-colors active:scale-[0.98]"
                          >
                            <PlusSymbol className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#080808] border border-white/10 space-y-3">
              <h2 className="text-lg font-medium text-white">Package Terms &amp; Deliverables</h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[#D0D0D0] leading-relaxed list-disc pl-5">
                <li>Starter is settled upon kickoff; Growth and Pro follow 50% upfront and 50% prior to production DNS launch.</li>
                <li>Domain registration is billed separately at actual registrar cost in your name so you retain 100% ownership.</li>
                <li>All packages include 3 free revision rounds and dedicated post-launch support (7, 15, or 30 days).</li>
                <li>
                  Full legal terms are available in{' '}
                  <Link href="/license" className="underline text-white hover:text-[#D0D0D0]">
                    Legal Documentation
                  </Link>
                  .
                </li>
              </ul>
            </div>

            {/* FAQs */}
            <div id="faq">
              <h2 className="text-2xl font-medium tracking-tight text-white mb-2">
                Frequently asked questions
              </h2>
              <p data-speakable="true" className="text-sm text-[#777777] mb-6">
                Direct answers on custom website pricing (₹999–₹2,999), NEWDOMAIN 40% off launch terms, 1–7 day delivery, and 100% ownership.
              </p>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="bg-transparent">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full py-4 px-2 min-h-[52px] flex items-center justify-between text-left gap-4 cursor-pointer select-none group"
                        aria-expanded={isOpen}
                      >
                        <h3 className="text-sm font-medium text-white group-hover:text-[#D0D0D0] transition-colors">
                          {faq.q}
                        </h3>
                        <span
                          className={`font-mono text-[#D0D0D0] text-base flex-shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div
                            data-speakable="true"
                            className="px-2 pb-4 text-xs sm:text-sm text-[#D0D0D0] leading-relaxed"
                          >
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
