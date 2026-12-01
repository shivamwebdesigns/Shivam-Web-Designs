'use client';

import React from 'react';
import { useTheme } from '@/components/MoodProvider';

export function Ambient3DStage() {
  const { theme } = useTheme();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-colors duration-300 ${
        theme === 'light' ? 'bg-[#F5F5F5]' : 'bg-[#000000]'
      }`}
    />
  );
}
