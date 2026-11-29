'use client';

import React, { useId } from 'react';

export interface StarRadioRatingProps {
  value?: number;
  onChange?: (rating: number) => void;
  name?: string;
  size?: number;
}

export function StarRadioRating({
  value = 5,
  onChange,
  name,
}: StarRadioRatingProps) {
  const generatedId = useId();
  const inputName = name || `rate-${generatedId}`;

  const handleChange = (val: number) => {
    onChange?.(val);
  };

  return (
    <div className="star-rating-wrapper select-none">
      <div className="rating">
        <input
          value={5}
          name={inputName}
          id={`${inputName}-star5`}
          type="radio"
          checked={value === 5}
          onChange={() => handleChange(5)}
        />
        <label title="5 Stars" htmlFor={`${inputName}-star5`} />

        <input
          value={4}
          name={inputName}
          id={`${inputName}-star4`}
          type="radio"
          checked={value === 4}
          onChange={() => handleChange(4)}
        />
        <label title="4 Stars" htmlFor={`${inputName}-star4`} />

        <input
          value={3}
          name={inputName}
          id={`${inputName}-star3`}
          type="radio"
          checked={value === 3}
          onChange={() => handleChange(3)}
        />
        <label title="3 Stars" htmlFor={`${inputName}-star3`} />

        <input
          value={2}
          name={inputName}
          id={`${inputName}-star2`}
          type="radio"
          checked={value === 2}
          onChange={() => handleChange(2)}
        />
        <label title="2 Stars" htmlFor={`${inputName}-star2`} />

        <input
          value={1}
          name={inputName}
          id={`${inputName}-star1`}
          type="radio"
          checked={value === 1}
          onChange={() => handleChange(1)}
        />
        <label title="1 Star" htmlFor={`${inputName}-star1`} />
      </div>

      <style jsx>{`
        .star-rating-wrapper {
          display: inline-block;
          overflow: hidden;
        }

        .rating {
          display: inline-block;
        }

        .rating:not(:checked) > input {
          position: absolute;
          appearance: none;
          opacity: 0;
          pointer-events: none;
        }

        .rating:not(:checked) > label {
          float: right;
          cursor: pointer;
          font-size: 28px;
          line-height: 1;
          color: #666666;
          padding: 0 2px;
          transition: color 0.15s ease-in-out, transform 0.15s ease-in-out;
        }

        .rating:not(:checked) > label:before {
          content: '★';
        }

        .rating > input:checked + label:hover,
        .rating > input:checked + label:hover ~ label,
        .rating > input:checked ~ label:hover,
        .rating > input:checked ~ label:hover ~ label,
        .rating > label:hover ~ input:checked ~ label {
          color: #e58e09;
        }

        .rating:not(:checked) > label:hover,
        .rating:not(:checked) > label:hover ~ label {
          color: #ff9e0b;
        }

        .rating > input:checked ~ label {
          color: #ffa723;
        }

        .rating:not(:checked) > label:hover {
          transform: scale(1.15);
        }
      `}</style>
    </div>
  );
}

export default StarRadioRating;
