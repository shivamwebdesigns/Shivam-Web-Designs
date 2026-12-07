'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckSymbol } from '@/components/ui/StudioSymbols';

const STORAGE_SCRATCH_KEY = 'swd-welcome-scratched';
const REWARD_CODE = ['WEL', 'COME', '20'].join('');
const SCRATCH_THRESHOLD = 155;

interface FoilParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
}

interface FoilSpark {
  xFrac: number;
  yFrac: number;
  phase: number;
  speed: number;
  radius: number;
}

const FOIL_SPARKS: FoilSpark[] = [
  { xFrac: 0.14, yFrac: 0.28, phase: 0.2, speed: 0.045, radius: 1.3 },
  { xFrac: 0.29, yFrac: 0.72, phase: 1.7, speed: 0.038, radius: 1.1 },
  { xFrac: 0.48, yFrac: 0.22, phase: 3.1, speed: 0.052, radius: 1.4 },
  { xFrac: 0.67, yFrac: 0.76, phase: 4.4, speed: 0.041, radius: 1.2 },
  { xFrac: 0.84, yFrac: 0.34, phase: 5.5, speed: 0.048, radius: 1.3 },
];

export function WelcomeScratchCard() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const distanceRef = useRef(0);
  const particlesRef = useRef<FoilParticle[]>([]);
  const burstParticlesRef = useRef<FoilParticle[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });
  const inViewRef = useRef(true);

  const [revealed, setRevealed] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_SCRATCH_KEY) === 'true') {
        setRevealed(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const spawnParticles = useCallback((x: number, y: number, count: number, isBurst = false) => {
    const target = isBurst ? burstParticlesRef.current : particlesRef.current;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = isBurst ? 1.4 + Math.random() * 3.8 : 0.6 + Math.random() * 2.1;
      target.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBurst ? 0.6 : 0.3),
        size: isBurst ? 1.2 + Math.random() * 2.2 : 1 + Math.random() * 1.6,
        alpha: 0.85 + Math.random() * 0.15,
        decay: isBurst ? 0.022 + Math.random() * 0.015 : 0.04 + Math.random() * 0.025,
      });
    }
    if (target.length > 90) {
      target.splice(0, target.length - 90);
    }
  }, []);

  const initMask = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || revealed) return;

    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(rect.width * dpr);
    const h = Math.floor(rect.height * dpr);

    sizeRef.current = { width: rect.width, height: rect.height, dpr };
    canvas.width = w;
    canvas.height = h;

    const mask = maskCanvasRef.current || document.createElement('canvas');
    mask.width = w;
    mask.height = h;
    maskCanvasRef.current = mask;

    const mctx = mask.getContext('2d');
    if (mctx) {
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.globalCompositeOperation = 'source-over';
      mctx.fillStyle = '#ffffff';
      mctx.fillRect(0, 0, rect.width, rect.height);
    }
  }, [revealed]);

  // Living 60fps metallic foil shader loop (paused automatically when off-screen or hidden)
  useEffect(() => {
    if (revealed) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    initMask();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let tick = 0;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const drawFrame = () => {
      if (!revealed && inViewRef.current && !document.hidden) {
        const { width, height, dpr } = sizeRef.current;
        const ctx = canvas.getContext('2d');
        const mask = maskCanvasRef.current;

        if (ctx && mask && width > 0 && height > 0) {
          tick += 1;

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, width, height);
          ctx.globalCompositeOperation = 'source-over';

          // 1. Brushed dark-metallic foil base
          const baseGrad = ctx.createLinearGradient(0, 0, width, height);
          baseGrad.addColorStop(0, '#161618');
          baseGrad.addColorStop(0.5, '#29292d');
          baseGrad.addColorStop(1, '#121214');
          ctx.fillStyle = baseGrad;
          ctx.fillRect(0, 0, width, height);

          // 2. Fine brushed metal grooves
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
          ctx.lineWidth = 1;
          for (let x = -height; x < width + height; x += 11) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + height * 0.45, height);
            ctx.stroke();
          }

          // 3. Living diagonal silver light sweep
          if (!prefersReducedMotion) {
            const sweepPhase = ((tick * 0.0085) % 1.6) - 0.3;
            const sweepX = sweepPhase * width;
            const sheen = ctx.createLinearGradient(
              sweepX - 75,
              0,
              sweepX + 75,
              height
            );
            sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
            sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.05)');
            sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
            sheen.addColorStop(0.55, 'rgba(255, 255, 255, 0.05)');
            sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = sheen;
            ctx.fillRect(0, 0, width, height);
          }

          // 4. Interactive spotlight following finger/cursor
          if (pointerRef.current.active) {
            const spot = ctx.createRadialGradient(
              pointerRef.current.x,
              pointerRef.current.y,
              4,
              pointerRef.current.x,
              pointerRef.current.y,
              90
            );
            spot.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
            spot.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = spot;
            ctx.fillRect(0, 0, width, height);
          }

          // 5. Breathing micro-glints on metallic foil
          for (const sp of FOIL_SPARKS) {
            const pulse = prefersReducedMotion
              ? 0.5
              : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(tick * sp.speed + sp.phase));
            ctx.fillStyle = `rgba(255, 255, 255, ${(0.35 * pulse).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sp.xFrac * width, sp.yFrac * height, sp.radius, 0, Math.PI * 2);
            ctx.fill();
          }

          // 6. Breathing prompt text
          const textAlpha = prefersReducedMotion
            ? 0.95
            : 0.8 + 0.2 * (0.5 + 0.5 * Math.sin(tick * 0.045));
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = `rgba(255, 255, 255, ${textAlpha.toFixed(3)})`;
          ctx.font = '500 13.5px "Inter", system-ui, sans-serif';
          ctx.fillText('Scratch here to reveal your 20% offer', width / 2, height / 2);

          // 7. Apply persistent scratch mask
          ctx.globalCompositeOperation = 'destination-in';
          ctx.drawImage(mask, 0, 0, width, height);

          // 8. Render metallic foil particles released along scratch trail
          ctx.globalCompositeOperation = 'source-over';
          const parts = particlesRef.current;
          for (let i = parts.length - 1; i >= 0; i--) {
            const p = parts[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
              parts.splice(i, 1);
              continue;
            }

            ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => initMask()) : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', initMask, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', initMask);
    };
  }, [initMask, revealed]);

  // Celebratory metallic spark burst after unlocking
  useEffect(() => {
    if (!justUnlocked) return;
    const burstCanvas = burstCanvasRef.current;
    const container = containerRef.current;
    if (!burstCanvas || !container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    burstCanvas.width = Math.floor(rect.width * dpr);
    burstCanvas.height = Math.floor(rect.height * dpr);

    spawnParticles(rect.width * 0.35, rect.height * 0.5, 22, true);
    spawnParticles(rect.width * 0.65, rect.height * 0.5, 22, true);

    let rafId = 0;
    const renderBurst = () => {
      const ctx = burstCanvas.getContext('2d');
      const parts = burstParticlesRef.current;
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          parts.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (parts.length > 0) {
        rafId = requestAnimationFrame(renderBurst);
      }
    };

    rafId = requestAnimationFrame(renderBurst);
    return () => cancelAnimationFrame(rafId);
  }, [justUnlocked, spawnParticles]);

  const finishReveal = useCallback(() => {
    setRevealed(true);
    setJustUnlocked(true);
    if (containerRef.current) {
      containerRef.current.style.setProperty('--rx', '0deg');
      containerRef.current.style.setProperty('--ry', '0deg');
    }
    try {
      localStorage.setItem(STORAGE_SCRATCH_KEY, 'true');
    } catch {
      // Ignore
    }
  }, []);

  const updateTilt = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 5;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 6;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    pointerRef.current = { x, y, active: true };
  };

  const resetTilt = () => {
    const el = containerRef.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }
    pointerRef.current.active = false;
  };

  const scratchAt = (clientX: number, clientY: number) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const mask = maskCanvasRef.current;
    if (!canvas || !mask) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const mctx = mask.getContext('2d');
    if (!mctx) return;

    mctx.globalCompositeOperation = 'destination-out';
    mctx.lineCap = 'round';
    mctx.lineJoin = 'round';
    mctx.lineWidth = 36;

    mctx.beginPath();
    if (lastPtRef.current) {
      mctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      mctx.lineTo(x, y);
      const dx = x - lastPtRef.current.x;
      const dy = y - lastPtRef.current.y;
      const stepDist = Math.hypot(dx, dy);
      distanceRef.current += stepDist;
      if (stepDist > 2) {
        spawnParticles(x, y, 2);
      }
    } else {
      mctx.arc(x, y, 18, 0, Math.PI * 2);
      mctx.fill();
      spawnParticles(x, y, 5);
    }
    mctx.stroke();

    lastPtRef.current = { x, y };

    if (progressBarRef.current) {
      const pct = Math.min(distanceRef.current / SCRATCH_THRESHOLD, 1);
      progressBarRef.current.style.transform = `scaleX(${pct.toFixed(3)})`;
    }

    if (distanceRef.current >= SCRATCH_THRESHOLD) {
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
        const addonMap = parsed?.add || parsed?.addons || {};
        const hasAddons = Object.values(addonMap).some((qty) => Number(qty) > 0);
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
          onPointerMove={(e) => {
            updateTilt(e.clientX, e.clientY);
          }}
          onPointerLeave={resetTilt}
          style={{
            transform: 'perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
            transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
            transformStyle: 'preserve-3d',
          }}
          className={`group relative w-full md:w-[380px] h-24 rounded-2xl border bg-[#080808]/80 backdrop-blur-md overflow-hidden flex items-center justify-between px-5 select-none shadow-[0_14px_34px_rgba(0,0,0,0.45)] ${
            revealed
              ? 'border-white/35 shadow-[0_0_28px_rgba(255,255,255,0.08)]'
              : 'border-white/20 hover:border-white/40'
          }`}
        >
          {/* Ambient sheen sweep when unlocked */}
          {revealed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-foil-sheen"
            />
          )}

          {/* Reward layer (peeks through as foil is scratched!) */}
          <div
            className={`relative z-0 flex w-full items-center justify-between gap-3 ${
              justUnlocked ? 'animate-scale-up' : ''
            } ${!revealed ? 'pointer-events-none' : ''}`}
          >
            <div className="min-w-0">
              <span className="block text-[11px] font-mono tracking-[0.02em] text-[#8A8A8A]">
                Redeem 20% off voucher
              </span>
              <span className="block text-xl font-mono font-semibold text-white tracking-wider">
                {REWARD_CODE}
              </span>
            </div>
            <button
              type="button"
              onClick={handleApplyToOrder}
              tabIndex={revealed ? 0 : -1}
              className="min-h-[40px] px-4 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium inline-flex items-center gap-1.5 transition-all duration-200 active:scale-95 shadow-sm"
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
          </div>

          {/* Interactive living metallic foil canvas */}
          {!revealed && (
            <>
              <canvas
                ref={canvasRef}
                onPointerDown={(e) => {
                  isDrawingRef.current = true;
                  lastPtRef.current = null;
                  updateTilt(e.clientX, e.clientY);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  updateTilt(e.clientX, e.clientY);
                  if (!isDrawingRef.current && e.pointerType !== 'mouse') return;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  isDrawingRef.current = false;
                  lastPtRef.current = null;
                }}
                onPointerCancel={() => {
                  isDrawingRef.current = false;
                  lastPtRef.current = null;
                  resetTilt();
                }}
                onPointerLeave={() => {
                  isDrawingRef.current = false;
                  lastPtRef.current = null;
                  resetTilt();
                }}
                className="absolute inset-0 z-10 w-full h-full cursor-crosshair touch-pan-y"
              />
              {/* Live scratch progress hairline */}
              <div
                ref={progressBarRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[2px] origin-left bg-white/70 transition-transform duration-100"
                style={{ transform: 'scaleX(0)' }}
              />
              <button
                type="button"
                onClick={finishReveal}
                className="sr-only focus:not-sr-only focus:relative focus:z-30 px-3 py-1.5 bg-white text-black text-xs rounded"
              >
                Reveal welcome offer
              </button>
            </>
          )}

          {/* Celebratory sparkle burst canvas */}
          {justUnlocked && (
            <canvas
              ref={burstCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 w-full h-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}
