'use client';

import React, { useId, useState } from 'react';

export interface StarRadioRatingProps {
  value?: number;
  onChange?: (rating: number) => void;
  name?: string;
  size?: number;
}

/**
 * Centered interactive 5-star rating selector built with custom proprietary SVG stars,
 * accessible radio inputs, keyboard focus states, and tactile spring animations.
 */
export function StarRadioRating({
  value = 5,
  onChange,
  name,
  size = 28,
}: StarRadioRatingProps) {
  const generatedId = useId();
  const inputName = name || `rate-${generatedId}`;
  const [hovered, setHovered] = useState<number | null>(null);

  const activeLevel = hovered ?? value;

  return (
    <div
      role="radiogroup"
      aria-label="Rating out of 5 stars"
      className="inline-flex items-center justify-center gap-1.5 sm:gap-2 select-none"
      onMouseLeave={() => setHovered(null)}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const inputId = `${inputName}-star${star}`;
        const isLit = star <= activeLevel;
        const isChecked = value === star;

        return (
          <label
            key={star}
            htmlFor={inputId}
            title={`${star} ${star === 1 ? 'Star' : 'Stars'}`}
            onMouseEnter={() => setHovered(star)}
            className="relative inline-flex items-center justify-center min-w-[42px] min-h-[42px] sm:min-w-[44px] sm:min-h-[44px] rounded-xl cursor-pointer transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 active:scale-95 focus-within:ring-2 focus-within:ring-[#FACC15]/60"
          >
            <input
              id={inputId}
              type="radio"
              name={inputName}
              value={star}
              checked={isChecked}
              onChange={() => onChange?.(star)}
              className="sr-only"
              aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
            />
            <svg
              viewBox="0 0 24 24"
              width={size}
              height={size}
              aria-hidden="true"
              className={`transition-[color,fill,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isLit
                  ? 'text-[#FACC15] fill-[#FACC15]'
                  : 'text-[#777777]/50 fill-transparent hover:text-[#FACC15]/70'
              }`}
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2.5L14.85 8.6L21.5 9.4L16.55 13.95L17.9 20.55L12 17.2L6.1 20.55L7.45 13.95L2.5 9.4L9.15 8.6L12 2.5Z" />
            </svg>
          </label>
        );
      })}
    </div>
  );
}

export default StarRadioRating;
