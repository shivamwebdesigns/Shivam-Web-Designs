'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/siteConfig';
import { PACKAGES, ADDONS } from '@/data/packages';
import {
  MenuBarsSymbol,
  CloseXSymbol,
  ArrowUpRightSymbol,
  OrdersBagSymbol,
} from '@/components/ui/StudioSymbols';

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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync cart count and total from local DB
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
      } catch (_) {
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

  const handleCartClick = () => {
    window.dispatchEvent(new CustomEvent('swd-open-cart'));
  };

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-950/85 backdrop-blur-xl border-b border-neutral-800/80 pb-3 sm:pb-3.5 shadow-2xl shadow-black/60'
          : 'bg-transparent pb-4 sm:pb-5'
      }`}
      style={{
        paddingTop: 'max(0.85rem, env(safe-area-inset-top, 0px))',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Identity */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-lg p-0.5 min-w-0"
              aria-label="ShivamWebDesigns — Home"
            >
              <div className="relative flex items-center flex-shrink-0">
                <Image
                  src={siteConfig.assets.logoPng}
                  alt="ShivamWebDesigns Bespoke Monogram"
                  width={66}
                  height={44}
                  className="h-8 sm:h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-xs sm:text-sm text-white tracking-tight leading-tight group-hover:text-neutral-200 transition-colors truncate">
                  ShivamWebDesigns
                </span>
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest leading-none mt-0.5 hidden min-[360px]:block">
                  Web Agency
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2" aria-label="Primary Navigation">
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                    isActive
                      ? 'text-white bg-neutral-900 border border-neutral-700/70 shadow-sm'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              type="button"
              onClick={handleCartClick}
              className="relative inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 text-xs font-medium text-[#a1a1a6] hover:text-[#ededed] bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] hover:border-white/[0.16] rounded-xl transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] gap-2 group"
              aria-label="Your Orders"
              title="Open Your Orders"
            >
              <OrdersBagSymbol className="w-4 h-4 text-[#ededed] transition-transform duration-150 group-hover:scale-105" />
              <span>Orders</span>
              <span className={`w-5 h-5 rounded-full text-[11px] font-mono font-medium flex items-center justify-center tabular-nums ${
                cartCount > 0 ? 'bg-[#34d399] text-[#0f0f10]' : 'bg-[#232325] text-[#85858b]'
              }`}>
                {cartCount}
              </span>
            </button>

            <Link
              href="/start-project"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-xs font-medium text-[#0f0f10] bg-[#ededed] hover:bg-white rounded-xl transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 group"
            >
              <span>Start a project</span>
              <ArrowUpRightSymbol className="ml-1.5 h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Action Cluster */}
          <div className="flex md:hidden items-center gap-2 flex-shrink-0">
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center min-h-[42px] px-3.5 py-1.5 text-xs font-medium text-[#0f0f10] bg-[#ededed] hover:bg-white rounded-xl transition-[background-color,transform] duration-150 active:scale-[0.98] group"
            >
              <span>Inquire</span>
              <ArrowUpRightSymbol className="ml-1 h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Menu Button with item count */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[42px] min-w-[42px] px-2.5 py-1.5 inline-flex items-center justify-center text-[#a1a1a6] hover:text-[#ededed] bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] rounded-xl transition-[background-color,transform] duration-150 active:scale-[0.95] gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 relative"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : `Open navigation menu${cartCount > 0 ? `, ${cartCount} items in orders` : ''}`}
            >
              <div className={`transition-transform duration-200 ${mobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
                {mobileMenuOpen ? <CloseXSymbol className="h-5 w-5" /> : <MenuBarsSymbol className="h-5 w-5" />}
              </div>
              {cartCount > 0 && (
                <span className="font-mono text-[10px] font-medium bg-[#34d399] text-[#0f0f10] px-1.5 py-0.5 rounded-full leading-none flex items-center justify-center min-w-[18px] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0f0f10]/98 backdrop-blur-2xl border-b border-white/[0.08] px-4 pt-3.5 pb-6 space-y-3">
          {/* Dedicated Your Orders row */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              handleCartClick();
            }}
            className="w-full min-h-[52px] flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-colors active:scale-[0.99] group mb-1"
            aria-label="Open Your Orders"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#0f0f10] border border-white/[0.08] flex items-center justify-center">
                <OrdersBagSymbol className="w-4 h-4 text-[#ededed]" />
              </div>
              <div className="text-left">
                <span className="font-medium text-xs sm:text-sm tracking-tight text-[#ededed] block">
                  Your Orders
                </span>
                <span className="text-[11px] font-mono text-[#85858b] block">
                  {cartCount === 0 ? 'No items in order' : 'Tap to review & dispatch'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-right tabular-nums">
              <span className={`text-[11px] font-mono font-medium px-2 py-0.5 rounded ${
                cartCount > 0 ? 'bg-[#34d399] text-[#0f0f10]' : 'bg-[#232325] text-[#85858b]'
              }`}>
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </span>
              {cartTotal > 0 && (
                <span className="text-xs font-mono font-medium text-[#ededed]">
                  {fmt(cartTotal)}
                </span>
              )}
            </div>
          </button>

          <div className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#ededed] bg-[#19191b] border border-white/[0.08]'
                      : 'text-[#a1a1a6] hover:text-[#ededed] hover:bg-[#19191b]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-2.5">
            <Link
              href="/start-project"
              className="w-full min-h-[48px] flex items-center justify-center px-4 py-3 text-sm font-medium text-[#0f0f10] bg-[#ededed] hover:bg-white rounded-xl transition-colors active:scale-[0.98]"
            >
              <span>Start a project</span>
              <ArrowUpRightSymbol className="ml-1.5 h-4 w-4" />
            </Link>
            <div className="flex items-center justify-between pt-2 text-xs text-[#85858b] px-2 font-mono">
              <a href={siteConfig.social.email} className="min-h-[36px] inline-flex items-center hover:text-[#ededed] transition-colors">
                Email
              </a>
              <Link href="/review-us" className="min-h-[36px] inline-flex items-center text-[#34d399] hover:text-[#4cc38a] transition-colors">
                Review Us →
              </Link>
              <Link href="/businesscard" className="min-h-[36px] inline-flex items-center hover:text-[#ededed] transition-colors">
                3D Card →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
