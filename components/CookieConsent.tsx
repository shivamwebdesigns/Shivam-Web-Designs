'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const CONSENT_KEY = 'swd-cookie-consent';

export function CookieConsent() {
  const pathname = usePathname() ?? '';
  const [visible, setVisible] = useState(false);

  const isProjectsRoute = pathname === '/projects' || pathname.startsWith('/projects/');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ status: choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible || isProjectsRoute) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie and local storage consent"
      className="fixed bottom-[76px] left-3 right-3 md:bottom-5 md:right-5 md:left-auto md:max-w-sm z-[9990] rounded-2xl bg-[#080808]/95 backdrop-blur-xl border border-[#777777]/45 p-4 sm:p-5 shadow-2xl shadow-black/70"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FFFFFF]">
            Storage &amp; Privacy
          </span>
          <Link
            href="/privacy"
            className="text-[11px] font-mono text-[#777777] hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
          >
            Privacy Policy
          </Link>
        </div>

        <p className="text-xs text-[#777777] leading-relaxed">
          We use zero ad trackers. Essential browser storage only remembers your order cart and promo code.
        </p>

        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="min-h-[40px] px-3 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors active:scale-95"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="min-h-[40px] px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-xs font-medium text-[#080808] transition-colors active:scale-95"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
