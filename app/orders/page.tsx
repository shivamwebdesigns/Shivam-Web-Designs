'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { PACKAGES, ADDONS, type AddonItem } from '@/data/packages';
import { getLocalReviewDiscount } from '@/lib/review-discount';
import { formatFixedIndianPhone } from '@/lib/phone';
import {
  ArrowRightSymbol,
  CheckSealSymbol,
  OrdersBagSymbol,
  PlusSymbol,
  MinusSymbol,
  CloseXSymbol,
} from '@/components/ui/StudioSymbols';

interface AppliedCoupon {
  code: string;
  percent: number;
  label: string;
}

interface SubmittedOrderRecord {
  id: string;
  createdAt: string;
  packageName: string;
  addons: string[];
  originalTotal: number;
  discounts: AppliedCoupon[];
  finalTotal: number;
  status: 'Dispatched to Studio';
}

const fmt = (num: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);

export default function OrdersPage() {
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);
  const [addons, setAddons] = useState<Record<string, number>>({});
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupons, setAppliedCoupons] = useState<AppliedCoupon[]>([]);
  const [couponError, setCouponError] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedOrders, setSubmittedOrders] = useState<SubmittedOrderRecord[]>([]);

  const syncCart = () => {
    try {
      const saved = localStorage.getItem('swd-cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        setSelectedPkg(typeof parsed?.pkg === 'string' ? parsed.pkg : null);
        setAddons(parsed?.add && typeof parsed.add === 'object' ? parsed.add : {});
        if (typeof parsed?.clientName === 'string') setClientName(parsed.clientName);
        if (typeof parsed?.clientEmail === 'string') setClientEmail(parsed.clientEmail);
        if (typeof parsed?.clientPhone === 'string') setClientPhone(parsed.clientPhone);
      } else {
        setSelectedPkg(null);
        setAddons({});
      }

      const historyRaw = localStorage.getItem('swd-submitted-orders');
      if (historyRaw) {
        const history = JSON.parse(historyRaw);
        if (Array.isArray(history)) setSubmittedOrders(history);
      }

      const reviewDiscount = getLocalReviewDiscount();
      if (reviewDiscount) {
        setAppliedCoupons((prev) =>
          prev.some((c) => c.code === 'REVIEW10')
            ? prev
            : [
                ...prev,
                {
                  code: 'REVIEW10',
                  percent: 10,
                  label: 'Verified Review Reward (10% off)',
                },
              ]
        );
      }
    } catch {
      // Ignore storage error
    }
  };

  useEffect(() => {
    syncCart();
    window.addEventListener('swd-cart-change', syncCart);
    return () => window.removeEventListener('swd-cart-change', syncCart);
  }, []);

  const persistCart = (pkg: string | null, add: Record<string, number>) => {
    setSelectedPkg(pkg);
    setAddons(add);
    try {
      const saved = localStorage.getItem('swd-cart');
      const existing = saved ? JSON.parse(saved) : {};
      localStorage.setItem('swd-cart', JSON.stringify({ ...existing, pkg, add }));
      window.dispatchEvent(new Event('swd-cart-change'));
    } catch {
      // Ignore
    }
  };

  const calc = useMemo(() => {
    const pkgItem = PACKAGES.find((p) => p.id === selectedPkg) || null;
    let originalOneTime = pkgItem ? pkgItem.price : 0;
    const activeAddons: { item: AddonItem; qty: number }[] = [];

    ADDONS.forEach((addon) => {
      const qty = addons[addon.id] || 0;
      if (qty > 0) {
        activeAddons.push({ item: addon, qty });
        if (!addon.monthly) originalOneTime += addon.price * qty;
      }
    });

    const totalPercent = Math.min(
      appliedCoupons.reduce((s, c) => s + c.percent, 0),
      30
    );
    const totalDiscountAmount = Math.round(originalOneTime * (totalPercent / 100));
    const finalOneTime = Math.max(0, originalOneTime - totalDiscountAmount);

    return {
      pkgItem,
      activeAddons,
      originalOneTime,
      totalPercent,
      totalDiscountAmount,
      finalOneTime,
      itemCount: (pkgItem ? 1 : 0) + activeAddons.reduce((s, a) => s + a.qty, 0),
    };
  }, [selectedPkg, addons, appliedCoupons]);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError('Please enter a promo code.');
      return;
    }
    if (appliedCoupons.length >= 1) {
      setCouponError('Only one promo code can be applied at a time. Remove the current code first.');
      return;
    }

    try {
      const usedRaw = localStorage.getItem('swd-used-coupons');
      const usedList: string[] = usedRaw ? JSON.parse(usedRaw) : [];
      if (usedList.includes(code)) {
        setCouponError('This promo code has already been used.');
        return;
      }
    } catch {
      // Ignore
    }

    setValidatingCoupon(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codes: [code], email: clientEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(data.error || 'Could not validate promo code.');
        return;
      }
      setAppliedCoupons(data.discounts || []);
      setCouponInput('');
    } catch {
      setCouponError('Network error validating promo code.');
    } finally {
      setValidatingCoupon(false);
    }
  };

  const removeCoupon = (code: string) => {
    setAppliedCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (calc.itemCount === 0) {
      setSubmitError('Select a package or add-on before submitting.');
      return;
    }
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      setSubmitError('Please fill in your name, email, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      // Re-validate and redeem single-use promo code server-side if applied
      let verifiedDiscounts = appliedCoupons;
      if (appliedCoupons.length > 0) {
        const couponRes = await fetch('/api/coupons/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            codes: [appliedCoupons[0].code],
            email: clientEmail.trim(),
            redeem: true,
          }),
        });
        const couponData = await couponRes.json();
        if (!couponRes.ok) {
          setSubmitError(couponData.error || 'Promo code validation failed.');
          setSubmitting(false);
          return;
        }
        verifiedDiscounts = couponData.discounts || [];
        try {
          const usedRaw = localStorage.getItem('swd-used-coupons');
          const usedList: string[] = usedRaw ? JSON.parse(usedRaw) : [];
          if (!usedList.includes(appliedCoupons[0].code)) {
            usedList.push(appliedCoupons[0].code);
            localStorage.setItem('swd-used-coupons', JSON.stringify(usedList));
          }
        } catch {
          // Ignore
        }
      }

      const discountLines = verifiedDiscounts.map(
        (d) => `${d.code} (-${d.percent}%)`
      );
      const summary = [
        `Package: ${calc.pkgItem ? `${calc.pkgItem.name} (${fmt(calc.pkgItem.price)})` : 'Add-ons Only'}`,
        ...calc.activeAddons.map((a) => `Add-on: ${a.item.name} x${a.qty}`),
        `Original Price: ${fmt(calc.originalOneTime)}`,
        ...(discountLines.length > 0 ? [`Discounts: ${discountLines.join(' + ')}`] : []),
        `Final Price: ${fmt(calc.finalOneTime)}`,
        `Phone: ${clientPhone.trim()}`,
      ].join('\n');

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientName.trim(),
          email: clientEmail.trim(),
          subject: `[Order] ${calc.pkgItem ? calc.pkgItem.name : 'Add-ons'} (${fmt(calc.finalOneTime)})`,
          message: summary,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setSubmitError(err.error || 'Failed to dispatch order.');
        setSubmitting(false);
        return;
      }

      const record: SubmittedOrderRecord = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        packageName: calc.pkgItem ? `${calc.pkgItem.name} Package` : 'Modular Add-ons',
        addons: calc.activeAddons.map((a) => `${a.item.name} ×${a.qty}`),
        originalTotal: calc.originalOneTime,
        discounts: verifiedDiscounts,
        finalTotal: calc.finalOneTime,
        status: 'Dispatched to Studio',
      };

      const nextHistory = [record, ...submittedOrders];
      setSubmittedOrders(nextHistory);
      try {
        localStorage.setItem('swd-submitted-orders', JSON.stringify(nextHistory));
      } catch {
        // Ignore
      }
      persistCart(null, {});
    } catch {
      setSubmitError('Network error submitting order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-white/[0.08]">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-3">
          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
            Your Orders
          </h1>
          <p className="text-sm sm:text-base text-[#D0D0D0] max-w-2xl">
            Review your selected package and add-ons, apply one single-use promo code per order, and dispatch your request directly.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="w-full px-5 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Selection & Checkout */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-[#080808]/55 backdrop-blur-md border border-white/15 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <OrdersBagSymbol className="w-5 h-5 text-white" />
                  <h2 className="text-lg font-medium text-white">Current Selection</h2>
                </div>
                <Link
                  href="/packages"
                  className="text-xs font-mono text-[#D0D0D0] hover:text-white transition-colors"
                >
                  Full Packages &rarr;
                </Link>
              </div>

              {/* Quick Package Selector */}
              <div className="space-y-2">
                <span className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777]">
                  Select or Switch Package
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PACKAGES.map((pkg) => {
                    const active = selectedPkg === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => persistCart(active ? null : pkg.id, addons)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-white text-black border-white'
                            : 'bg-[#080808]/40 text-[#D0D0D0] border-white/15 hover:border-white/35 hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-medium">{pkg.name}</span>
                        <span className="text-xs font-mono tabular-nums">{fmt(pkg.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {calc.itemCount === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <p className="text-sm text-[#777777]">
                    No package or add-ons currently selected.
                  </p>
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white text-black text-xs font-medium"
                  >
                    <span>Explore Packages</span>
                    <ArrowRightSymbol className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {calc.pkgItem && (
                    <div className="p-4 rounded-xl border border-white/10 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-white">
                          {calc.pkgItem.name} Package
                        </p>
                        <p className="text-xs text-[#777777]">{calc.pkgItem.scope}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm text-white tabular-nums">
                          {fmt(calc.pkgItem.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => persistCart(null, addons)}
                          aria-label="Remove package"
                          className="w-9 h-9 rounded-lg bg-[#111111] border border-white/10 text-[#777777] hover:text-white inline-flex items-center justify-center"
                        >
                          <CloseXSymbol className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {calc.activeAddons.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-white/10 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{item.name}</p>
                        <p className="text-xs font-mono text-[#777777]">
                          {fmt(item.price)}
                          {item.monthly ? ' / mo' : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const next = Math.max(0, qty - 1);
                            const updated = { ...addons };
                            if (next === 0) delete updated[item.id];
                            else updated[item.id] = next;
                            persistCart(selectedPkg, updated);
                          }}
                          className="w-8 h-8 rounded-lg bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white inline-flex items-center justify-center"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <MinusSymbol className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs text-white min-w-[20px] text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            persistCart(selectedPkg, { ...addons, [item.id]: qty + 1 })
                          }
                          className="w-8 h-8 rounded-lg bg-[#111111] border border-white/10 text-[#D0D0D0] hover:text-white inline-flex items-center justify-center"
                          aria-label={`Increase ${item.name}`}
                        >
                          <PlusSymbol className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Client Details + Promo Code + Dispatch */}
              {calc.itemCount > 0 && (
                <form onSubmit={handleSubmitOrder} autoComplete="on" className="pt-4 border-t border-white/10 space-y-3">
                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-xs text-red-200">
                      {submitError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name *"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="min-h-[44px] px-3.5 rounded-xl bg-[#080808]/60 border border-white/15 text-base sm:text-sm text-white placeholder:text-[#777777] focus:outline-none focus:border-white/50"
                    />
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@domain.com *"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="min-h-[44px] px-3.5 rounded-xl bg-[#080808]/60 border border-white/15 text-base sm:text-sm text-white placeholder:text-[#777777] focus:outline-none focus:border-white/50"
                    />
                    <input
                      name="tel"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={15}
                      placeholder="+91 98765 43210 *"
                      value={clientPhone}
                      onFocus={() => {
                        if (!clientPhone) setClientPhone('+91 ');
                      }}
                      onChange={(e) => setClientPhone(formatFixedIndianPhone(e.target.value))}
                      className="min-h-[44px] px-3.5 rounded-xl bg-[#080808]/60 border border-white/15 text-base sm:text-sm font-mono text-white placeholder:text-[#777777] focus:outline-none focus:border-white/50"
                    />
                  </div>

                  {/* Promo Code (After Your Details) */}
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <label htmlFor="coupon-input" className="block text-xs font-mono text-[#D0D0D0]">
                      Apply Promo Code (1 per order, single-use)
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="coupon-input"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleApplyCoupon(e as unknown as React.FormEvent);
                          }
                        }}
                        placeholder="e.g. WELCOME20"
                        className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-[#080808]/60 border border-white/15 text-base sm:text-sm text-white uppercase font-mono placeholder:text-[#777777] placeholder:normal-case focus:outline-none focus:border-white/50"
                      />
                      <button
                        type="button"
                        disabled={validatingCoupon}
                        onClick={(e) => handleApplyCoupon(e as unknown as React.FormEvent)}
                        className="min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] disabled:opacity-50 text-black text-xs font-medium transition-colors"
                      >
                        {validatingCoupon ? 'Checking...' : 'Apply'}
                      </button>
                    </div>
                    {couponError && <p className="text-xs text-red-400">{couponError}</p>}
                  </div>

                  {/* Price Breakdown */}
                  <div className="pt-4 border-t border-white/10 space-y-2 text-sm tabular-nums">
                    <div className="flex justify-between text-[#D0D0D0]">
                      <span>Original Price</span>
                      <span className="font-mono">{fmt(calc.originalOneTime)}</span>
                    </div>

                    {appliedCoupons.map((c) => {
                      const amount = Math.round(calc.originalOneTime * (c.percent / 100));
                      return (
                        <div key={c.code} className="flex items-center justify-between text-[#D0D0D0]">
                          <span className="inline-flex items-center gap-2 text-xs font-mono">
                            <CheckSealSymbol className="w-3.5 h-3.5 text-white" />
                            <span>
                              {c.code} (-{c.percent}%)
                            </span>
                            <button
                              type="button"
                              onClick={() => removeCoupon(c.code)}
                              className="text-[#777777] hover:text-white underline"
                            >
                              Remove
                            </button>
                          </span>
                          <span className="font-mono text-white">-{fmt(amount)}</span>
                        </div>
                      );
                    })}

                    {calc.totalPercent > 0 && (
                      <div className="flex justify-between text-xs font-mono text-[#777777]">
                        <span>Total Discount ({calc.totalPercent}%)</span>
                        <span>-{fmt(calc.totalDiscountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between pt-3 border-t border-white/10 text-base font-medium text-white">
                      <span>Final Price</span>
                      <span className="font-mono text-xl">{fmt(calc.finalOneTime)}</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full min-h-[46px] rounded-xl bg-white hover:bg-[#F5F5F5] disabled:opacity-50 text-black text-sm font-medium transition-colors"
                  >
                    {submitting ? 'Dispatching Order...' : 'Submit Order Request'}
                  </button>
                  <a
                    href={`https://wa.me/917861965480?s=p&text=${encodeURIComponent(
                      `Hi Shivam, I would like to place an order:\n${
                        calc.pkgItem ? `Package: ${calc.pkgItem.name} (${fmt(calc.pkgItem.price)})` : 'Add-ons Only'
                      }\nFinal Total: ${fmt(calc.finalOneTime)}${
                        appliedCoupons.length > 0
                          ? ` (${appliedCoupons.map((c) => c.code).join(' + ')})`
                          : ''
                      }`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] rounded-xl bg-[#080808]/50 hover:bg-[#1C1C1C] border border-white/20 text-white text-sm font-medium inline-flex items-center justify-center transition-colors"
                  >
                    Send Order on WhatsApp &rarr;
                  </a>
                  <p className="max-w-none text-xs text-[#A3A3A3] text-left leading-relaxed pt-2">
                    By submitting, you consent to our{' '}
                    <Link href="/privacy" className="underline text-white hover:text-[#D0D0D0]">
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link href="/terms" className="underline text-white hover:text-[#D0D0D0]">
                      Terms
                    </Link>
                    . We only collect details needed to respond to your order.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Persisted Customer Order History (Real Only — Never Sample Data) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#080808]/55 backdrop-blur-md border border-white/15 p-6 sm:p-8 space-y-5">
            <h2 className="text-lg font-medium text-white border-b border-white/10 pb-4">
              Submitted Orders
            </h2>

            {submittedOrders.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm text-[#D0D0D0]">No orders submitted on this device yet</p>
                <p className="text-xs text-[#777777]">
                  When you submit a package order, your reference ID and status will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {submittedOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 rounded-xl bg-[#111111] border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-white">{ord.id}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white text-black">
                        {ord.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-white">{ord.packageName}</p>
                    {ord.addons.length > 0 && (
                      <p className="text-xs text-[#777777]">{ord.addons.join(', ')}</p>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono text-[#D0D0D0]">
                      <span>Final Total</span>
                      <span className="text-white">{fmt(ord.finalTotal)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
