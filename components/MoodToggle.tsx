'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/MoodProvider';

interface MoodToggleProps {
  variant?: 'compact' | 'expanded';
}

export function MoodToggle({ variant = 'compact' }: MoodToggleProps) {
  const { theme, setTheme, toggleTheme } = useTheme();

  if (variant === 'expanded') {
    return (
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Theme Mode">
        <button
          type="button"
          onClick={() => setTheme('dark')}
          aria-pressed={theme === 'dark'}
          className={`min-h-[44px] px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-2 border transition-colors ${
            theme === 'dark'
              ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
              : 'bg-white/5 text-[#D0D0D0] border-white/15 hover:text-white'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span>Dark Mode</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('light')}
          aria-pressed={theme === 'light'}
          className={`min-h-[44px] px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-2 border transition-colors ${
            theme === 'light'
              ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
              : 'bg-white/5 text-[#D0D0D0] border-white/15 hover:text-white'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Light Mode</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      className={`min-h-[44px] px-3 py-2 inline-flex items-center gap-2 rounded-xl border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 ${
        theme === 'light'
          ? 'bg-white text-black border-black/15 hover:bg-black/5'
          : 'bg-[#111111] hover:bg-[#1C1C1C] border-white/10 hover:border-white/25 text-[#D0D0D0] hover:text-white'
      }`}
    >
      {theme === 'dark' ? (
        <>
          <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="hidden lg:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-black" />
          <span className="hidden lg:inline">Dark</span>
        </>
      )}
    </button>
  );
}
