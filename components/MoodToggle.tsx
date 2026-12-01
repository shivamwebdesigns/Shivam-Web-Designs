'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/MoodProvider';

interface MoodToggleProps {
  variant?: 'compact' | 'expanded';
}

export function MoodToggle({ variant = 'compact' }: MoodToggleProps) {
  const { theme, setTheme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  if (variant === 'expanded') {
    return (
      <div
        className={`p-1 rounded-2xl border grid grid-cols-2 gap-1 ${
          isLight
            ? 'bg-black/[0.05] border-black/10'
            : 'bg-[#0B0B0D] border-white/15'
        }`}
        role="group"
        aria-label="Theme Mode"
      >
        <button
          type="button"
          onClick={() => setTheme('dark')}
          aria-pressed={!isLight}
          className={`min-h-[42px] px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-2 transition-all ${
            !isLight
              ? 'bg-[#D4AF37] text-black shadow-sm'
              : 'text-[#555555] hover:text-black'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span>Black</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('light')}
          aria-pressed={isLight}
          className={`min-h-[42px] px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-2 transition-all ${
            isLight
              ? 'bg-[#D4AF37] text-black shadow-sm'
              : 'text-[#D0D0D0] hover:text-white'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Light</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Switch to Black Mode' : 'Switch to Light Mode'}
      title={isLight ? 'Switch to Black Mode' : 'Switch to Light Mode'}
      className={`relative inline-flex items-center h-10 w-[76px] p-1 rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
        isLight
          ? 'bg-white border-black/15 shadow-sm'
          : 'bg-[#111111] border-white/15'
      }`}
    >
      <span
        className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLight
            ? 'translate-x-[34px] bg-[#D4AF37] text-black'
            : 'translate-x-0 bg-[#D4AF37] text-black'
        }`}
      >
        {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </span>
      <span className="sr-only">{isLight ? 'Light Mode' : 'Black Mode'}</span>
    </button>
  );
}
