'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const CONSENT_STORAGE_KEY = 'swd-cookie-consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleChoice = (choice: 'essential' | 'accepted') => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie notice"
      className="fixed bottom-[calc(10rem+env(safe-area-inset-bottom))] left-3 right-3 md:bottom-5 md:left-5 md:right-auto md:max-w-lg z-[9990] rounded-2xl bg-[#141415]/95 backdrop-blur-md border border-white/[0.1] px-4 py-3 shadow-lg shadow-black/40"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#a1a1a6] leading-relaxed">
          We use cookies for essential features, analytics, and personalized ads.{' '}
          <Link href="/privacy" className="text-[#ededed] underline underline-offset-2 hover:text-white whitespace-nowrap">
            Privacy Policy
          </Link>
        </p>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="min-h-[44px] px-3 rounded-lg border border-white/[0.12] hover:border-white/30 text-xs font-medium text-[#ededed] transition-colors active:scale-95 whitespace-nowrap"
          >
            Essential
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="min-h-[44px] px-3.5 rounded-lg bg-[#ededed] hover:bg-white text-xs font-medium text-[#0f0f10] transition-colors active:scale-95 whitespace-nowrap"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
