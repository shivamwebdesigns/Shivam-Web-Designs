'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [cartHasItems, setCartHasItems] = useState(false);

  useEffect(() => {
    const updateCartState = () => {
      try {
        const saved = localStorage.getItem('swd-cart');
        if (!saved) {
          setCartHasItems(false);
          return;
        }
        const parsed = JSON.parse(saved);
        const hasPackage = typeof parsed?.pkg === 'string';
        const hasAddon = parsed?.add && Object.values(parsed.add).some((qty) => Number(qty) > 0);
        setCartHasItems(hasPackage || Boolean(hasAddon));
      } catch (_) {
        setCartHasItems(false);
      }
    };

    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    updateCartState();
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('storage', updateCartState);
    window.addEventListener('swd-cart-change', updateCartState);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', updateCartState);
      window.removeEventListener('swd-cart-change', updateCartState);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`group fixed z-40 bottom-[calc(6rem+env(safe-area-inset-bottom))] right-4 md:bottom-8 md:right-8 min-h-[44px] min-w-[44px] h-11 w-11 rounded-full bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700/80 shadow-2xl backdrop-blur-md flex items-center justify-center transition-all duration-300 active:scale-90 ${
        visible && !cartHasItems
          ? 'opacity-100 translate-y-0 pointer-events-auto shadow-black/80'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
