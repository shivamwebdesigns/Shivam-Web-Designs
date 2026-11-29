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
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
import { OffersShowcase } from '@/components/OffersShowcase';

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

  // Sync state from localStorage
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
    } catch (_) {}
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
    } catch (_) {}
  };

  const togglePackage = (pkgId: string) => {
    if (selectedPkg === pkgId) {
      // Open cart modal if already selected
      window.dispatchEvent(new CustomEvent('swd-open-cart'));
    } else {
      persistCart(pkgId, addons);
    }
  };

  const addAddon = (addonId: string) => {
    const current = addons[addonId] || 0;
    const updated = { ...addons, [addonId]: current + 1 };
    persistCart(selectedPkg, updated);
  };

  const decrementAddon = (addonId: string) => {
    const current = addons[addonId] || 0;
    const next = Math.max(0, current - 1);
    const updated = { ...addons };
    if (next === 0) {
      delete updated[addonId];
    } else {
      updated[addonId] = next;
    }
    persistCart(selectedPkg, updated);
  };

  return (
    <section
      id="packages"
      className={`relative bg-[#0f0f10] text-[#ededed] ${
        isPage ? 'pt-28 pb-20 sm:pt-32 sm:pb-24' : 'py-20 sm:py-28 border-t border-white/[0.08]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-3xl mb-12">
          {isPage ? (
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] mb-4 leading-tight">
              Website packages starting at ₹999
            </h1>
          ) : (
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#ededed] mb-4 leading-tight">
              Website packages starting at ₹999
            </h2>
          )}
          <p className="text-base text-[#a1a1a6] leading-relaxed">
            Fixed-price tiers engineered for founders, growing brands, and service businesses with zero hidden fees.
          </p>
        </div>

        {/* Main Layout: Full width cards, offer showcase, and optional add-ons */}
        <div className="space-y-12">
          {/* Package Cards 3D Deck */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => {
              const isSelected = selectedPkg === pkg.id;
              const isPro = pkg.id === 'pro';
              const isGrowth = pkg.id === 'growth';

              return (
                <Spatial3DCard
                  key={pkg.id}
                  as="article"
                  intensity={5}
                  glowColor="white"
                  className={`relative flex flex-col rounded-2xl p-6 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${
                    isSelected
                      ? 'border border-[#34d399]/70 bg-[#232325]'
                      : isPro
                      ? 'border border-white/[0.14] hover:border-white/[0.24] bg-[#19191b]'
                      : isGrowth
                      ? 'border border-white/[0.1] hover:border-white/[0.18] bg-[#19191b]'
                      : 'border border-white/[0.08] hover:border-white/[0.16] bg-[#19191b]'
                  }`}
                >
                  {/* Quiet Label Badge */}
                  {pkg.badge && (
                    <span className="inline-block w-fit mb-3 px-2.5 py-0.5 rounded-md text-xs font-mono text-[#0f0f10] bg-[#ededed] font-medium relative z-20">
                      {pkg.badge}
                    </span>
                  )}

                  {/* Card Title & Tagline */}
                  <div className="pt-1 relative z-20">
                    <h3 className="text-2xl font-medium tracking-tight text-[#ededed]">{pkg.name}</h3>
                    <p className="text-xs text-[#a1a1a6] mt-1 min-h-[32px] leading-snug">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mt-4 pt-4 border-t border-white/[0.06] relative z-20 tabular-nums">
                    <span className="text-xs font-mono text-[#85858b]">
                      Starting at
                    </span>
                    <div className="text-3xl sm:text-4xl font-medium font-mono tracking-tight text-[#ededed] mt-1">
                      {fmt(pkg.price)}
                    </div>
                    <span className="text-xs text-[#85858b] block mt-1">
                      Domain billed separately
                    </span>
                  </div>

                  {/* Scope & Delivery Meta */}
                  <div className="mt-4 py-3 border-y border-white/[0.06] text-xs font-mono space-y-1.5 relative z-20">
                    <div className="flex justify-between text-[#85858b]">
                      <span>Scope</span>
                      <span className="text-[#ededed]">{pkg.scope}</span>
                    </div>
                    <div className="flex justify-between text-[#85858b]">
                      <span>Delivery</span>
                      <span className="text-[#34d399]">{pkg.delivery}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-2 text-xs text-[#a1a1a6] flex-1 my-5 relative z-20">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckSymbol className="w-3.5 h-3.5 text-[#34d399] flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="space-y-2 pt-2 relative z-20">
                    <button
                      type="button"
                      onClick={() => togglePackage(pkg.id)}
                      className={`w-full h-11 px-4 rounded-xl text-xs font-medium transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-1.5 active:scale-[0.98] ${
                        isSelected
                          ? 'bg-[#34d399] text-[#0f0f10]'
                          : 'bg-[#ededed] text-[#0f0f10] hover:bg-white'
                      }`}
                      aria-pressed={isSelected}
                    >
                      {isSelected ? (
                        <>
                          <CheckSymbol className="w-3.5 h-3.5" />
                          <span>In cart (view)</span>
                        </>
                      ) : (
                        <>
                          <PlusSymbol className="w-3.5 h-3.5" />
                          <span>Add to cart</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`https://wa.me/917861965480?text=${encodeURIComponent(
                        `Hi Shivam, I’m interested in the ${pkg.name} Package (${fmt(
                          pkg.price
                        )}). Can we discuss?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[40px] flex items-center justify-center text-xs font-mono text-[#85858b] hover:text-[#ededed] transition-colors duration-150"
                    >
                      Ask on WhatsApp →
                    </a>
                  </div>
                </Spatial3DCard>
              );
            })}
          </div>

          {/* Animated 10% Review Reward Offer Banner */}
          <OffersShowcase />

          {!isPage ? (
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08]">
              <p className="text-xs sm:text-sm text-[#a1a1a6] text-center sm:text-left">
                Need modular add-ons (SEO, Subdomain, Logo) or package FAQs?
              </p>
              <Link
                href="/packages"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-xs font-medium text-[#ededed] hover:text-[#34d399] transition-[background-color,color,transform] duration-150 active:scale-[0.98] group w-full sm:w-auto"
              >
                <span>Explore packages, add-ons &amp; FAQ</span>
                <ArrowRightSymbol className="w-3.5 h-3.5 text-[#34d399] transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          ) : (
            <>
              {/* Modular Add-ons */}
              <div className="pt-6">
                <div className="mb-6">
                  <h3 className="text-2xl font-medium tracking-tight text-[#ededed]">Modular add-ons</h3>
                  <p className="text-sm text-[#a1a1a6] mt-1">
                    Select any add-on with a package, or order add-ons standalone for your existing website.
                  </p>
                </div>

                {/* Add-on Items List */}
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {ADDONS.map((item) => {
                    const qty = addons[item.id] || 0;
                    const isAdded = qty > 0;
                    const isFreePro = selectedPkg === 'pro' && item.id === 'subdomain';

                    return (
                      <div
                        key={item.id}
                        className="py-4 px-2 sm:px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#19191b]/70 rounded-xl transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-sm text-[#ededed]">{item.name}</span>
                            {item.badge && (
                              <span
                                className={`px-2 py-0.5 rounded-md text-xs font-mono ${
                                  isFreePro
                                    ? 'bg-[#142921] text-[#34d399] border border-[#34d399]/30'
                                    : 'bg-[#19191b] text-[#a1a1a6] border border-white/[0.08]'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#85858b] max-w-lg leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 flex-shrink-0">
                          <div className="text-right tabular-nums">
                            <span className="font-mono text-sm font-medium text-[#ededed]">
                              {isFreePro ? (
                                <span className="flex items-center gap-1.5">
                                  <span className="line-through text-[#85858b] text-xs">
                                    {fmt(item.price)}
                                  </span>
                                  <span className="text-[#34d399] font-medium">Free</span>
                                </span>
                              ) : (
                                `${fmt(item.price)}${item.monthly ? ' / mo' : ''}`
                              )}
                            </span>
                          </div>

                          {/* Add / Quantity Button */}
                          {isAdded ? (
                            <div className="flex items-center gap-1.5 bg-[#19191b] border border-white/[0.12] rounded-xl px-1.5 py-1 min-h-[40px]">
                              <button
                                type="button"
                                onClick={() => decrementAddon(item.id)}
                                className="w-8 h-8 flex items-center justify-center text-[#a1a1a6] hover:text-[#ededed] rounded-lg hover:bg-[#232325] transition-colors"
                                aria-label={`Decrease ${item.name}`}
                              >
                                <MinusSymbol className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-mono text-xs font-medium text-[#ededed] min-w-[20px] text-center tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => addAddon(item.id)}
                                className="w-8 h-8 flex items-center justify-center text-[#a1a1a6] hover:text-[#ededed] rounded-lg hover:bg-[#232325] transition-colors"
                                aria-label={`Increase ${item.name}`}
                              >
                                <PlusSymbol className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addAddon(item.id)}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl text-xs font-medium bg-[#19191b] hover:bg-[#ededed] text-[#ededed] hover:text-[#0f0f10] border border-white/[0.1] hover:border-white transition-[background-color,color,transform] duration-150 active:scale-[0.98]"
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

              {/* Frequently Asked Questions */}
              <div className="pt-6">
                <h3 className="text-2xl font-medium tracking-tight text-[#ededed] mb-2">
                  Frequently asked questions
                </h3>
                <p className="text-sm text-[#a1a1a6] mb-6">
                  Everything you need to know about our packages, delivery, and deliverables.
                </p>

                <div className="space-y-3">
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="border border-white/[0.08] bg-[#19191b] rounded-xl overflow-hidden transition-colors hover:border-white/[0.16]"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full py-4 px-5 min-h-[52px] flex items-center justify-between text-left gap-4 cursor-pointer select-none group"
                          aria-expanded={isOpen}
                        >
                          <span className="text-sm font-medium text-[#ededed] group-hover:text-white transition-colors">
                            {faq.q}
                          </span>
                          <span
                            className={`font-mono text-[#a1a1a6] text-base flex-shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen ? 'rotate-180 text-[#34d399]' : ''
                            }`}
                          >
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs sm:text-sm text-[#a1a1a6] leading-relaxed border-t border-white/[0.06] pt-3">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
