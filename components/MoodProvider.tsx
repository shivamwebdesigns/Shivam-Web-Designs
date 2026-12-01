'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type MoodMode = 'dark' | 'weather' | 'space';
export type WeatherVariant = 'rain' | 'snow' | 'sakura';

interface MoodContextValue {
  mood: MoodMode;
  weatherVariant: WeatherVariant;
  setMood: (mode: MoodMode) => void;
  setWeatherVariant: (variant: WeatherVariant) => void;
  cycleMood: () => void;
  reducedMotion: boolean;
}

const MoodContext = createContext<MoodContextValue>({
  mood: 'dark',
  weatherVariant: 'rain',
  setMood: () => {},
  setWeatherVariant: () => {},
  cycleMood: () => {},
  reducedMotion: false,
});

const STORAGE_MOOD_KEY = 'swd-mood-mode';
const STORAGE_WEATHER_KEY = 'swd-weather-variant';

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMoodState] = useState<MoodMode>('dark');
  const [weatherVariant, setWeatherVariantState] = useState<WeatherVariant>('rain');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    try {
      const savedMood = localStorage.getItem(STORAGE_MOOD_KEY) as MoodMode | null;
      if (savedMood === 'dark' || savedMood === 'weather' || savedMood === 'space') {
        setMoodState(savedMood);
      }
      const savedWeather = localStorage.getItem(STORAGE_WEATHER_KEY) as WeatherVariant | null;
      if (savedWeather === 'rain' || savedWeather === 'snow' || savedWeather === 'sakura') {
        setWeatherVariantState(savedWeather);
      }
    } catch {
      // Ignore storage access errors
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_MOOD_KEY && (e.newValue === 'dark' || e.newValue === 'weather' || e.newValue === 'space')) {
        setMoodState(e.newValue);
      }
      if (e.key === STORAGE_WEATHER_KEY && (e.newValue === 'rain' || e.newValue === 'snow' || e.newValue === 'sakura')) {
        setWeatherVariantState(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setMood = useCallback((mode: MoodMode) => {
    setMoodState(mode);
    try {
      localStorage.setItem(STORAGE_MOOD_KEY, mode);
    } catch {
      // Ignore
    }
  }, []);

  const setWeatherVariant = useCallback((variant: WeatherVariant) => {
    setWeatherVariantState(variant);
    setMoodState('weather');
    try {
      localStorage.setItem(STORAGE_WEATHER_KEY, variant);
      localStorage.setItem(STORAGE_MOOD_KEY, 'weather');
    } catch {
      // Ignore
    }
  }, []);

  const cycleMood = useCallback(() => {
    setMoodState((prev) => {
      const next: MoodMode = prev === 'dark' ? 'weather' : prev === 'weather' ? 'space' : 'dark';
      try {
        localStorage.setItem(STORAGE_MOOD_KEY, next);
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  return (
    <MoodContext.Provider
      value={{ mood, weatherVariant, setMood, setWeatherVariant, cycleMood, reducedMotion }}
    >
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  return useContext(MoodContext);
}
