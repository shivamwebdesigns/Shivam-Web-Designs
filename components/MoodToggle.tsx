'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Moon, CloudRain, Sparkles, Snowflake, Flower2, ChevronDown } from 'lucide-react';
import { useMood, type MoodMode, type WeatherVariant } from '@/components/MoodProvider';

interface MoodToggleProps {
  variant?: 'compact' | 'expanded';
}

const MOOD_LABELS: Record<MoodMode, string> = {
  dark: 'Dark',
  weather: 'Weather',
  space: 'Space',
};

const WEATHER_OPTIONS: { id: WeatherVariant; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'rain', label: 'Rain', icon: CloudRain },
  { id: 'snow', label: 'Snow', icon: Snowflake },
  { id: 'sakura', label: 'Sakura', icon: Flower2 },
];

export function MoodToggle({ variant = 'compact' }: MoodToggleProps) {
  const { mood, weatherVariant, setMood, setWeatherVariant } = useMood();
  const [open, setOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'expanded') {
    return (
      <div className="space-y-2.5" role="group" aria-label="Atmosphere Mood Toggle">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777]">
            Mood &amp; Atmosphere
          </span>
          <span className="text-[11px] font-mono text-[#D0D0D0]">
            {mood === 'weather' ? `${MOOD_LABELS[mood]} · ${weatherVariant}` : MOOD_LABELS[mood]}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => setMood('dark')}
            aria-pressed={mood === 'dark'}
            className={`min-h-[44px] px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 border transition-colors ${
              mood === 'dark'
                ? 'bg-white text-black border-white'
                : 'bg-[#111111] text-[#D0D0D0] border-white/10 hover:border-white/25 hover:text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Dark</span>
          </button>

          <button
            type="button"
            onClick={() => setMood('weather')}
            aria-pressed={mood === 'weather'}
            className={`min-h-[44px] px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 border transition-colors ${
              mood === 'weather'
                ? 'bg-white text-black border-white'
                : 'bg-[#111111] text-[#D0D0D0] border-white/10 hover:border-white/25 hover:text-white'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Weather</span>
          </button>

          <button
            type="button"
            onClick={() => setMood('space')}
            aria-pressed={mood === 'space'}
            className={`min-h-[44px] px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 border transition-colors ${
              mood === 'space'
                ? 'bg-white text-black border-white'
                : 'bg-[#111111] text-[#D0D0D0] border-white/10 hover:border-white/25 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Space</span>
          </button>
        </div>

        {mood === 'weather' && (
          <div className="grid grid-cols-3 gap-1.5 pt-0.5">
            {WEATHER_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = weatherVariant === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWeatherVariant(opt.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] px-2.5 rounded-lg text-[11px] font-mono inline-flex items-center justify-center gap-1.5 border transition-colors ${
                    active
                      ? 'bg-[#1C1C1C] text-white border-white/30'
                      : 'bg-[#080808] text-[#777777] border-white/10 hover:text-[#D0D0D0]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const ActiveIcon = mood === 'dark' ? Moon : mood === 'space' ? Sparkles : CloudRain;

  return (
    <div ref={popoverRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Mood Toggle"
        className="min-h-[44px] px-3 py-2 inline-flex items-center gap-2 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/10 hover:border-white/25 text-xs font-medium text-[#D0D0D0] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <ActiveIcon className="w-3.5 h-3.5 text-white" />
        <span className="hidden lg:inline">{MOOD_LABELS[mood]}</span>
        <ChevronDown className={`w-3 h-3 text-[#777777] transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-xl bg-[#080808] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-2 z-50 space-y-1.5"
          role="dialog"
          aria-label="Select Atmosphere Mood"
        >
          <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#777777]">
            Atmosphere Mood
          </div>

          {(
            [
              { id: 'dark', label: 'Dark Mode', desc: 'Monochrome studio', icon: Moon },
              { id: 'weather', label: 'Weather Mode', desc: 'Rain, snow, or sakura', icon: CloudRain },
              { id: 'space', label: 'Space Mode', desc: 'Starfield & meteors', icon: Sparkles },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = mood === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMood(item.id);
                  if (item.id !== 'weather') setOpen(false);
                }}
                aria-pressed={active}
                className={`w-full min-h-[44px] px-2.5 py-2 rounded-lg text-left flex items-center gap-2.5 transition-colors ${
                  active
                    ? 'bg-white text-black'
                    : 'text-[#D0D0D0] hover:bg-[#1C1C1C] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-medium leading-tight">{item.label}</div>
                  <div className={`text-[10px] leading-tight mt-0.5 ${active ? 'text-black/70' : 'text-[#777777]'}`}>
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}

          {mood === 'weather' && (
            <div className="pt-1.5 mt-1 border-t border-white/10 grid grid-cols-3 gap-1">
              {WEATHER_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = weatherVariant === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setWeatherVariant(opt.id);
                      setOpen(false);
                    }}
                    aria-pressed={active}
                    className={`min-h-[36px] px-1.5 rounded-md text-[11px] font-mono inline-flex items-center justify-center gap-1 border transition-colors ${
                      active
                        ? 'bg-[#1C1C1C] text-white border-white/30'
                        : 'bg-transparent text-[#777777] border-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
