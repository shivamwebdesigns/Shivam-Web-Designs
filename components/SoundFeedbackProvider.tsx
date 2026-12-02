'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'button:not([disabled]):not([aria-disabled="true"]), a[href], [role="button"]:not([aria-disabled="true"]), [role="tab"]:not([aria-disabled="true"])';

/**
 * Synthesizes subtle, low-latency Web Audio API tactile micro-sounds
 * for buttons, links, and tabs without external audio assets.
 */
export function SoundFeedbackProvider() {
  const ctxRef = useRef<AudioContext | null>(null);
  const lastHoverAtRef = useRef<number>(0);
  const lastHoveredElRef = useRef<Element | null>(null);

  useEffect(() => {
    const getAudioContext = (): AudioContext | null => {
      if (typeof window === 'undefined') return null;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        void ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current;
    };

    const playPressSound = (isPrimaryButton: boolean) => {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // Soft warm body resonance
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      if (isPrimaryButton) {
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.042);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.048, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
      } else {
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.032);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);

      // Subtle damped transient crispness
      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(isPrimaryButton ? 1150 : 1380, now);
      chime.frequency.exponentialRampToValueAtTime(420, now + 0.018);

      chimeGain.gain.setValueAtTime(0.001, now);
      chimeGain.gain.linearRampToValueAtTime(isPrimaryButton ? 0.014 : 0.009, now + 0.002);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now);
      chime.stop(now + 0.024);
    };

    const playHoverTick = () => {
      const ctx = ctxRef.current;
      if (!ctx || ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1320, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.016);

      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.009, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.022);
    };

    const findInteractiveTarget = (target: EventTarget | null): HTMLElement | null => {
      if (!(target instanceof Element)) return null;
      const el = target.closest(INTERACTIVE_SELECTOR);
      if (!(el instanceof HTMLElement)) return null;
      if (el.dataset.noSound === 'true') return null;
      return el;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const el = findInteractiveTarget(e.target);
      if (!el) return;
      const isButton = el.tagName === 'BUTTON' || el.getAttribute('role') === 'button';
      playPressSound(isButton);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = findInteractiveTarget(e.target);
      if (!el) return;
      const isButton = el.tagName === 'BUTTON' || el.getAttribute('role') === 'button';
      playPressSound(isButton);
    };

    const canHover = window.matchMedia('(hover: hover)').matches;

    const handlePointerOver = (e: PointerEvent) => {
      if (!canHover || e.pointerType !== 'mouse') return;
      const el = findInteractiveTarget(e.target);
      if (!el) {
        lastHoveredElRef.current = null;
        return;
      }
      if (lastHoveredElRef.current === el) return;
      lastHoveredElRef.current = el;

      const nowMs = performance.now();
      if (nowMs - lastHoverAtRef.current < 60) return;
      lastHoverAtRef.current = nowMs;
      playHoverTick();
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKeyDown, { passive: true });
    if (canHover) {
      document.addEventListener('pointerover', handlePointerOver, { passive: true });
    }

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      if (canHover) {
        document.removeEventListener('pointerover', handlePointerOver);
      }
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return null;
}
