'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/siteConfig';
import { PACKAGES, ADDONS } from '@/data/packages';
import { MenuBarsSymbol, CloseXSymbol, OrdersBagSymbol } from '@/components/ui/StudioSymbols';
import { MoodToggle } from '@/components/MoodToggle';
import { useScrollLock } from '@/hooks/useScrollLock';

const fmt = (num: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const pathname = usePathname();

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

  const openOrdersDrawer = () => {
    window.dispatchEvent(new CustomEvent('swd-open-cart'));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 safe-area-top ${
        scrolled || mobileMenuOpen
          ? 'bg-[#080808]/95 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[68px] gap-3">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group rounded-lg p-1 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            aria-label="ShivamWebDesigns | Web Agency — Home"
          >
            <Image
              src={siteConfig.assets.logoPng}
              alt="ShivamWebDesigns Monogram"
              width={48}
              height={32}
              className="h-8 w-auto object-contain flex-shrink-0 brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
              priority
            />
            <span className="font-medium text-sm text-white tracking-tight truncate">
              ShivamWebDesigns{' '}
              <span className="hidden sm:inline text-[#777777] font-normal">| Web Agency</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`h-10 px-3 inline-flex items-center text-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isActive
                      ? 'text-white bg-[#1C1C1C]'
                      : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact Desktop Nav for md..xl */}
          <nav
            className="hidden md:flex xl:hidden items-center gap-0.5"
            aria-label="Primary Navigation"
          >
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`h-10 px-2.5 inline-flex items-center text-xs font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isActive
                      ? 'text-white bg-[#1C1C1C]'
                      : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Cluster: Your Orders + Mood Toggle */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <Link
              href="/orders"
              className={`min-h-[44px] px-3.5 py-2 inline-flex items-center gap-2 rounded-xl border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                pathname === '/orders'
                  ? 'bg-white text-black border-white'
                  : 'bg-[#111111] hover:bg-[#1C1C1C] text-[#D0D0D0] hover:text-white border-white/10 hover:border-white/25'
              }`}
              aria-label="Your Orders"
            >
              <OrdersBagSymbol className="w-4 h-4" />
              <span>Your Orders</span>
              <span
                className={`w-5 h-5 rounded-full text-[11px] font-mono font-medium flex items-center justify-center tabular-nums ${
                  pathname === '/orders'
                    ? 'bg-black text-white'
                    : cartCount > 0
                    ? 'bg-white text-black'
                    : 'bg-[#1C1C1C] text-[#777777]'
                }`}
              >
                {cartCount}
              </span>
            </Link>

            <MoodToggle variant="compact" />
          </div>

          {/* Mobile Action Cluster */}
          <div className="flex md:hidden items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={openOrdersDrawer}
              className="min-h-[44px] px-3 py-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/10 text-[#D0D0D0] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              aria-label="Open Your Orders"
            >
              <OrdersBagSymbol className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="font-mono text-[10px] font-medium bg-white text-black px-1.5 py-0.5 rounded-full leading-none tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/10 text-[#D0D0D0] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              aria-expanded={mobileMenuOpen}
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
        <div className="md:hidden bg-[#080808]/98 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-4 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white bg-[#1C1C1C] border border-white/15'
                      : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                pathname === '/orders'
                  ? 'text-white bg-[#1C1C1C] border border-white/15'
                  : 'text-[#D0D0D0] hover:text-white hover:bg-[#111111]'
              }`}
            >
              <span>Your Orders</span>
              <span className="text-xs font-mono text-[#777777] tabular-nums">
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
                {cartTotal > 0 ? ` · ${fmt(cartTotal)}` : ''}
              </span>
            </Link>
          </nav>

          {/* Mood Toggle inside Mobile Menu */}
          <div className="pt-3 border-t border-white/10 px-1">
            <MoodToggle variant="expanded" />
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#777777] px-2">
            <Link
              href="/businesscard"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
            >
              3D Business Card →
            </Link>
            <Link
              href="/start-project"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] inline-flex items-center text-white font-medium"
            >
              Start a Project →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
