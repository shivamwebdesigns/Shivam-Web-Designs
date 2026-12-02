'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckSymbol } from '@/components/ui/StudioSymbols';

const STORAGE_SCRATCH_KEY = 'swd-welcome-scratched';
const REWARD_CODE = ['WEL', 'COME', '20'].join('');

export function WelcomeScratchCard() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const distanceRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_SCRATCH_KEY) === 'true') {
        setRevealed(true);
      }
    } catch {
      // Ignore
    }
  }, []);

  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || revealed) return;

    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#181818');
    grad.addColorStop(0.5, '#2b2b2b');
    grad.addColorStop(1, '#141414');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Brushed metallic texture lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = -rect.height; x < rect.width + rect.height; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + rect.height * 0.45, rect.height);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '500 15px "Inter", system-ui, sans-serif';
    ctx.fillText('Scratch here to reveal your 20% welcome offer', rect.width / 2, rect.height / 2);
  }, [revealed]);

  useEffect(() => {
    if (revealed) return;
    drawFoil();
    window.addEventListener('resize', drawFoil, { passive: true });
    return () => window.removeEventListener('resize', drawFoil);
  }, [drawFoil, revealed]);

  const finishReveal = useCallback(() => {
    setRevealed(true);
    try {
      localStorage.setItem(STORAGE_SCRATCH_KEY, 'true');
    } catch {
      // Ignore
    }
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastPtRef.current) {
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(x, y);
      const dx = x - lastPtRef.current.x;
      const dy = y - lastPtRef.current.y;
      distanceRef.current += Math.hypot(dx, dy);
    } else {
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.stroke();

    lastPtRef.current = { x, y };

    if (distanceRef.current >= 140) {
      finishReveal();
    }
  };

  const handleApplyToOrder = () => {
    let hasItems = false;
    try {
      localStorage.setItem('swd-active-promo', REWARD_CODE);
      window.dispatchEvent(new Event('swd-promo-change'));
      setApplied(true);

      const rawCart = localStorage.getItem('swd-cart');
      if (rawCart) {
        const parsed = JSON.parse(rawCart);
        const hasPkg = Boolean(parsed?.pkg);
        const hasAddons = Object.values(parsed?.addons || {}).some((qty) => Number(qty) > 0);
        hasItems = hasPkg || hasAddons;
      }
    } catch {
      // Ignore storage access errors
    }

    if (hasItems) {
      window.dispatchEvent(new CustomEvent('swd-open-cart'));
    } else if (window.location.pathname === '/packages') {
      document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      router.push('/packages');
    }
  };

  return (
    <div className="border-t border-white/10 pt-10 pb-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-md">
          <h3 className="text-xl font-medium text-white">Welcome Offer Scratch Card</h3>
          <p className="text-sm text-[#D0D0D0]">
            Scratch the foil to uncover a single-use 20% discount for your first build.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full md:w-[380px] h-24 rounded-2xl border border-white/20 bg-[#080808]/60 backdrop-blur-md overflow-hidden flex items-center justify-between px-5 select-none"
        >
          {revealed ? (
            <>
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777]">
                  20% Off Single-Use
                </span>
                <span className="text-xl font-mono font-semibold text-white tracking-wider">
                  {REWARD_CODE}
                </span>
              </div>
              <button
                type="button"
                onClick={handleApplyToOrder}
                className="min-h-[40px] px-4 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                {applied ? (
                  <>
                    <CheckSymbol className="w-3.5 h-3.5" />
                    <span>Redeemed</span>
                  </>
                ) : (
                  <span>Redeem</span>
                )}
              </button>
            </>
          ) : (
            <>
              <span className="text-xs font-mono text-[#777777]">Scratch foil to unlock</span>
              <canvas
                ref={canvasRef}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  lastPtRef.current = null;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (!isDrawingRef.current && e.pointerType !== 'mouse') return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                  lastPtRef.current = null;
                }}
                onPointerLeave={() => {
                  isDrawingRef.current = false;
                  lastPtRef.current = null;
                }}
                className="absolute inset-0 w-full h-full cursor-crosshair touch-pan-y"
              />
              <button
                type="button"
                onClick={finishReveal}
                className="sr-only focus:not-sr-only focus:relative focus:z-20 px-3 py-1.5 bg-white text-black text-xs rounded"
              >
                Reveal welcome offer
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
