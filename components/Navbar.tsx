'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/siteConfig';
import { PACKAGES, ADDONS } from '@/data/packages';
import { MenuBarsSymbol, CloseXSymbol, OrdersBagSymbol } from '@/components/ui/StudioSymbols';
import { useScrollLock } from '@/hooks/useScrollLock';

const fmt = (num: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const pathname = usePathname() ?? '';

  useScrollLock(mobileMenuOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const saved = localStorage.getItem('swd-cart');
        if (!saved) {
          setCartCount(0);
          setCartTotal(0);
          return;
        }
        const parsed = JSON.parse(saved);
        let count = parsed?.pkg ? 1 : 0;
        let total = 0;

        if (parsed?.pkg) {
          const pkgObj = PACKAGES.find((p) => p.id === parsed.pkg);
          if (pkgObj) total += pkgObj.price;
        }

        if (parsed?.add && typeof parsed.add === 'object') {
          Object.entries(parsed.add).forEach(([id, qty]) => {
            const q = Number(qty) || 0;
            if (q > 0) {
              count += q;
              const addon = ADDONS.find((a) => a.id === id);
              if (addon) total += addon.price * q;
            }
          });
        }

        setCartCount(count);
        setCartTotal(total);
      } catch {
        setCartCount(0);
        setCartTotal(0);
      }
    };

    updateCartCount();
    window.addEventListener('swd-cart-change', updateCartCount);
    window.addEventListener('storage', updateCartCount);
    return () => {
      window.removeEventListener('swd-cart-change', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  // Close the menu if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (mq.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const openOrdersDrawer = () => {
    window.dispatchEvent(new CustomEvent('swd-open-cart'));
  };

  const openOrdersFromMenu = () => {
    setMobileMenuOpen(false);
    openOrdersDrawer();
  };

  const isActiveRoute = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const orderBadge =
    cartCount > 0 ? (
      <span className="font-mono text-[11px] font-medium bg-white text-black min-w-[18px] h-[18px] px-1 rounded-full leading-none tabular-nums inline-flex items-center justify-center">
        {cartCount}
      </span>
    ) : null;

  return (
    <>
      {/* Tap-outside backdrop for the mobile menu (sits below the header) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60 animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-200 ${scrolled || mobileMenuOpen
          ? 'bg-[#080808]/95 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
          }`}
      >
        <div className="w-full px-4 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between h-16 sm:h-[68px] gap-2 sm:gap-3">
            {/* Brand */}
            <Link
              href="/"
              className={`inline-flex items-center gap-2 sm:gap-2.5 group rounded-lg p-1 min-w-0 transition-opacity duration-200 active:scale-[0.98] ${focusRing}`}
              aria-label="ShivamWebDesigns | Web Agency — Home"
            >
              <Image
                src={siteConfig.assets.logoPng}
                alt="ShivamWebDesigns Monogram"
                width={498}
                height={338}
                unoptimized
                className="h-8 w-[47px] object-contain flex-shrink-0 brightness-110 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                priority
              />
              <span className="font-medium text-sm text-white tracking-tight truncate transition-colors duration-200 group-hover:text-white">
                ShivamWebDesigns
              </span>
            </Link>

            {/* Desktop Navigation (xl and up) */}
            <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
              {siteConfig.navigation.map((item) => {
                const isActive = isActiveRoute(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`h-10 px-3 inline-flex items-center text-sm font-medium rounded-lg transition-colors ${focusRing} ${isActive
                      ? 'text-white bg-[#1C1C1C]'
                      : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Compact Desktop Nav (lg to xl) */}
            <nav
              className="hidden lg:flex xl:hidden items-center gap-0.5"
              aria-label="Primary Navigation"
            >
              {siteConfig.navigation.map((item) => {
                const isActive = isActiveRoute(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`h-10 px-2.5 inline-flex items-center text-xs font-medium rounded-lg transition-colors ${focusRing} ${isActive
                      ? 'text-white bg-[#1C1C1C]'
                      : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Cluster */}
            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={openOrdersDrawer}
                className={`min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 rounded-xl border bg-[#111111] hover:bg-[#1C1C1C] text-[#D0D0D0] hover:text-white border-white/10 hover:border-white/25 text-xs font-medium transition-colors ${focusRing}`}
                aria-label="Open Your Orders"
              >
                <OrdersBagSymbol className="w-4 h-4" />
                <span>Your Orders</span>
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-mono font-medium flex items-center justify-center tabular-nums ${cartCount > 0 ? 'bg-white text-black' : 'bg-[#1C1C1C] text-[#8A8A8A]'
                    }`}
                >
                  {cartCount}
                </span>
              </button>
            </div>

            {/* Mobile / Tablet Action Cluster (below lg) */}
            <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={openOrdersDrawer}
                className={`min-h-[44px] min-w-[44px] px-3 py-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/10 text-[#D0D0D0] hover:text-white transition-colors active:scale-95 ${focusRing}`}
                aria-label={
                  cartCount > 0
                    ? `Open Your Orders, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`
                    : 'Open Your Orders'
                }
              >
                <OrdersBagSymbol className="w-5 h-5" />
                {orderBadge}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/10 text-[#D0D0D0] hover:text-white transition-colors active:scale-95 ${focusRing}`}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileMenuOpen ? (
                  <CloseXSymbol className="h-5 w-5" />
                ) : (
                  <MenuBarsSymbol className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden bg-[#080808]/98 backdrop-blur-2xl border-t border-white/10 px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-3 max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto overscroll-contain animate-slide-down"
            data-lenis-prevent
          >
            {/* Your Orders: flagship slot, opens the orders drawer */}
            <button
              type="button"
              onClick={openOrdersFromMenu}
              className={`w-full min-h-[52px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#111111] border border-white/15 text-white text-base font-medium active:scale-[0.99] transition-colors ${focusRing}`}
            >
              <span className="inline-flex items-center gap-2.5">
                <OrdersBagSymbol className="w-5 h-5" />
                Your Orders
              </span>
              <span className="text-xs font-mono text-[#9A9A9A] tabular-nums text-right">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
                {cartTotal > 0 ? ` · ${fmt(cartTotal)}` : ''}
              </span>
            </button>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {siteConfig.navigation.map((item) => {
                const isActive = isActiveRoute(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[48px] flex items-center px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${focusRing} ${isActive
                      ? 'text-white bg-[#1C1C1C] border border-white/15'
                      : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Secondary actions: stack on very narrow screens instead of crowding */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
              <a
                href="/businesscard"
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[48px] inline-flex items-center justify-center px-3 rounded-xl border border-white/15 text-sm text-[#D0D0D0] hover:text-white hover:bg-[#111111] transition-colors ${focusRing}`}
              >
                3D Business Card
              </a>
              <Link
                href="/start-project"
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[48px] inline-flex items-center justify-center px-3 rounded-xl bg-white text-black text-sm font-medium hover:bg-[#F5F5F5] transition-colors ${focusRing}`}
              >
                Start a Project
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}