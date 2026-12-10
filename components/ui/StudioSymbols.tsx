import React from 'react';

interface SymbolProps {
  className?: string;
}

/**
 * Proprietary bespoke vector symbol library designed exclusively for ShivamWebDesigns (SWD).
 * Crisp 1.5px architectural strokes, balanced optical alignment, and zero third-party icon dependencies.
 */

export function StarSymbol({
  className = 'w-4 h-4',
  filled = false,
}: SymbolProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5L14.85 8.6L21.5 9.4L16.55 13.95L17.9 20.55L12 17.2L6.1 20.55L7.45 13.95L2.5 9.4L9.15 8.6L12 2.5Z" />
    </svg>
  );
}

export function ArrowRightSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10H16" />
      <path d="M11 5L16 10L11 15" />
    </svg>
  );
}

export function ArrowLeftSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 10H4" />
      <path d="M9 5L4 10L9 15" />
    </svg>
  );
}

export function ArrowUpRightSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 14.5L14.5 5.5" />
      <path d="M7 5.5H14.5V13" />
    </svg>
  );
}

export function ChevronLeftSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.5 4.5L7 10L12.5 15.5" />
    </svg>
  );
}

export function ChevronRightSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 4.5L13 10L7.5 15.5" />
    </svg>
  );
}

export function ChevronDownSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 7.5L10 13L15.5 7.5" />
    </svg>
  );
}

export function CheckSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10.5L8.2 14.2L15.5 6.5" />
    </svg>
  );
}

export function CheckSealSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M8.25 12.25L10.85 14.85L15.85 9.5" />
    </svg>
  );
}

export function ShieldSealSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.75L19.25 5.75V11.75C19.25 16.45 16.15 20.15 12 21.5C7.85 20.15 4.75 16.45 4.75 11.75V5.75L12 2.75Z" />
      <path d="M8.8 12.1L11.1 14.4L15.4 9.8" />
    </svg>
  );
}

export function ReviewQuillSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15.5 4.5L19.5 8.5L9.5 18.5H5.5V14.5L15.5 4.5Z" />
      <path d="M13 7L17 11" />
      <path d="M4.5 20.5H19.5" />
    </svg>
  );
}

export function OrdersBagSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 8.5H18.5L19.75 20H4.25L5.5 8.5Z" />
      <path d="M8.75 8.5V7C8.75 5.2 10.2 3.75 12 3.75C13.8 3.75 15.25 5.2 15.25 7V8.5" />
    </svg>
  );
}

export function CreditCard3DSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="4.75" width="19" height="14.75" rx="2.75" />
      <path d="M2.5 9.75H21.5" />
      <path d="M6.5 15H11" />
    </svg>
  );
}

export function GlobeGridSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <ellipse cx="12" cy="12" rx="4.25" ry="9.25" />
      <path d="M3.25 12H20.75" />
    </svg>
  );
}

export function QrMatrixSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
      <path d="M14.5 14.5H17.5V17.5" />
      <path d="M20.5 14.5V20.5H14.5" />
    </svg>
  );
}

export function PhoneFrameSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.5" />
      <path d="M10.5 17.75H13.5" />
    </svg>
  );
}

export function ChatBubbleSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 5.75H19.5C20.33 5.75 21 6.42 21 7.25V16.25C21 17.08 20.33 17.75 19.5 17.75H9.25L4.5 21V7.25C4.5 6.42 5.17 5.75 4.5 5.75Z" />
      <path d="M8.5 10.5H15.5" />
      <path d="M8.5 13.75H13" />
    </svg>
  );
}

export function OfferTagSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.75 12V5.25C3.75 4.42 4.42 3.75 5.25 3.75H12L20.25 12L12 20.25L3.75 12Z" />
      <circle cx="8.25" cy="8.25" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function BespokeDiamondSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.75L20.5 12L12 21.25L3.5 12L12 2.75Z" />
      <path d="M12 7.5L16 12L12 16.5L8 12L12 7.5Z" />
    </svg>
  );
}

export function FounderNodeSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 19.75C5.5 16.1 8.4 14.25 12 14.25C15.6 14.25 18.5 16.1 19.25 19.75" />
    </svg>
  );
}

export function SpeedWaveSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M13 2.75L5.75 13.25H12L11 21.25L18.25 10.75H12L13 2.75Z" />
    </svg>
  );
}

export function LayersStackSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.5L20.5 8L12 12.5L3.5 8L12 3.5Z" />
      <path d="M3.5 12.25L12 16.75L20.5 12.25" />
      <path d="M3.5 16.5L12 21L20.5 16.5" />
    </svg>
  );
}

export function ClockRingSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 7.25V12L15.25 13.75" />
    </svg>
  );
}

export function CloseXSymbol({ className = 'w-5 h-5' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6L18 18" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function MenuBarsSymbol({ className = 'w-5 h-5' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 7.5H19.5" />
      <path d="M4.5 12H19.5" />
      <path d="M4.5 16.5H14.5" />
    </svg>
  );
}

export function PlusSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 4.5V15.5" />
      <path d="M4.5 10H15.5" />
    </svg>
  );
}

export function MinusSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10H15.5" />
    </svg>
  );
}

export function TrashSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 6.5H19.5" />
      <path d="M9.5 6.5V4.5H14.5V6.5" />
      <path d="M6.75 6.5L7.5 19.5H16.5L17.25 6.5" />
    </svg>
  );
}

export function SendPlaneSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 3.5L10.5 13.5" />
      <path d="M20.5 3.5L14 20.5L10.5 13.5L3.5 10L20.5 3.5Z" />
    </svg>
  );
}

export function ResetArcSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10.5A7.75 7.75 0 1 1 6.75 17.5" />
      <path d="M4.5 5.75V10.5H9.25" />
    </svg>
  );
}

export function StudioFrameSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 10.25L12 4.25L19.5 10.25V19.5H4.5V10.25Z" />
      <path d="M9.75 19.5V13.75H14.25V19.5" />
    </svg>
  );
}

export function PackageCubeSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.25L19.75 7.5V16.5L12 20.75L4.25 16.5V7.5L12 3.25Z" />
      <path d="M12 12L19.75 7.5" />
      <path d="M12 12V20.75" />
      <path d="M12 12L4.25 7.5" />
    </svg>
  );
}

export function ProjectsGridSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.75" y="3.75" width="7" height="7" rx="1.5" />
      <rect x="13.25" y="3.75" width="7" height="7" rx="1.5" />
      <rect x="3.75" y="13.25" width="7" height="7" rx="1.5" />
      <rect x="13.25" y="13.25" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function SparkAiSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3L14.3 9.7L21 12L14.3 14.3L12 21L9.7 14.3L3 12L9.7 9.7L12 3Z" />
    </svg>
  );
}

export function MicSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="9" y="2.75" width="6" height="11.5" rx="3" />
      <path d="M5.25 10.75A6.75 6.75 0 0 0 18.75 10.75" />
      <path d="M12 17.5V21.25" />
      <path d="M8.75 21.25H15.25" />
    </svg>
  );
}

export function VolumeSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 9.25H8.5L13.5 5V19L8.5 14.75H4.5V9.25Z" />
      <path d="M16.75 8.75A4.75 4.75 0 0 1 16.75 15.25" />
      <path d="M19.25 6.25A8.25 8.25 0 0 1 19.25 17.75" />
    </svg>
  );
}

export function VolumeOffSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 9.25H8.5L13.5 5V19L8.5 14.75H4.5V9.25Z" />
      <path d="M16.5 9.5L21 14" />
      <path d="M21 9.5L16.5 14" />
    </svg>
  );
}

export function SlidersSymbol({ className = 'w-4 h-4' }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 8H14" />
      <path d="M10 8H3.5" />
      <path d="M20.5 16H12" />
      <path d="M8 16H3.5" />
      <circle cx="12" cy="8" r="2" />
      <circle cx="10" cy="16" r="2" />
    </svg>
  );
}
