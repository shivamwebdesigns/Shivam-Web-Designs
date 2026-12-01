'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/components/MoodProvider';

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

/**
 * Monochrome Shooting Stars Backdrop
 * - Dark Mode: Pure black (#000000) with crisp white stars & shooting stars
 * - Light Mode: Clean soft white (#F8F8F8) with crisp dark-graphite stars & shooting stars
 */
export function Ambient3DStage() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = isMobile ? 55 : 110;
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.7 + Math.random() * 1.3,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const shootingStars: ShootingStar[] = [];
    const spawnShootingStar = () => {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop ? Math.random() * width * 0.85 + width * 0.1 : width + 20;
      const startY = fromTop ? -10 : Math.random() * height * 0.45;
      const speed = 10 + Math.random() * 6;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: -speed * 0.9,
        vy: speed * 0.48,
        length: 90 + Math.random() * 75,
        life: 0,
        maxLife: 46 + Math.floor(Math.random() * 20),
      });
    };

    // Spawn one right away so user sees it immediately
    if (!prefersReducedMotion) {
      spawnShootingStar();
    }

    let rafId = 0;
    let tick = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const isLight = theme === 'light';
      const starRgb = isLight ? '20, 20, 20' : '255, 255, 255';

      // Subtle monochrome starfield
      for (const s of stars) {
        const twinkle = prefersReducedMotion ? 1 : 0.7 + 0.3 * Math.sin(tick * 0.025 + s.phase);
        const opacity = (isLight ? s.alpha * 0.45 : s.alpha) * twinkle;
        ctx.fillStyle = `rgba(${starRgb}, ${opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (prefersReducedMotion) return;

      // Spawn shooting stars regularly
      if (tick % 85 === 0 && shootingStars.length < 3) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const sh = shootingStars[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life += 1;

        const progress = sh.life / sh.maxLife;
        const alpha = Math.sin(progress * Math.PI) * (isLight ? 0.55 : 0.9);

        const norm = Math.hypot(sh.vx, sh.vy) || 1;
        const tailX = sh.x - (sh.vx / norm) * sh.length;
        const tailY = sh.y - (sh.vy / norm) * sh.length;

        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${starRgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${starRgb}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Crisp head glint
        ctx.fillStyle = `rgba(${starRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (sh.life >= sh.maxLife) {
          shootingStars.splice(i, 1);
        }
      }
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-colors duration-300 ${
        theme === 'light' ? 'bg-[#F8F8F8]' : 'bg-[#000000]'
      }`}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
