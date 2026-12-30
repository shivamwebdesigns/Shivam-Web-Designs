'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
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

export function Ambient3DStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isMobile = window.innerWidth < 768 || isCoarse;
    const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollY = window.scrollY || 0;
    let isActivelyScrolling = false;
    let scrollIdleTimer: number | undefined;
    let rafId = 0;
    let tick = 0;
    let lastDraw = 0;
    const frameInterval = 1000 / 30;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const starCount = isMobile ? 38 : 80;
    const stars: Star[] = Array.from({ length: starCount }, () => {
      const z = 0.25 + Math.random() * 0.75; // 3D depth plane
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: (0.65 + Math.random() * 1.15) * (0.6 + z * 0.6),
        alpha: (0.16 + Math.random() * 0.5) * (0.55 + z * 0.45),
        phase: Math.random() * Math.PI * 2,
      };
    });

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

    if (!prefersReducedMotion && !isMobile) {
      spawnShootingStar();
    }

    let render: FrameRequestCallback;
    const scheduleRender = () => {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
      isActivelyScrolling = true;
      window.clearTimeout(scrollIdleTimer);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      scrollIdleTimer = window.setTimeout(() => {
        isActivelyScrolling = false;
        scheduleRender();
      }, 120);
    };

    render = (now) => {
      rafId = 0;
      if (document.hidden || isActivelyScrolling) return;
      if (now - lastDraw < frameInterval) {
        scheduleRender();
        return;
      }
      lastDraw = now;
      tick += 1;

      ctx.clearRect(0, 0, width, height);

      // Subtle 3D perspective horizon plane on desktop
      if (!isMobile) {
        const horizonY = height * 0.62;
        const vanishX = width * 0.5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.028)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = -6; i <= 6; i++) {
          ctx.moveTo(vanishX + i * 36, horizonY);
          ctx.lineTo(vanishX + i * 240, height + 20);
        }
        const rowOffsets = [0.06, 0.14, 0.26, 0.44, 0.68, 0.98];
        for (const r of rowOffsets) {
          const y = horizonY + (height - horizonY) * r;
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();
      }

      // Multi-depth 3D parallax starfield
      for (const s of stars) {
        const parallaxOffset = ((scrollY * 0.08 * s.z) % height + height) % height;
        const drawY = (s.y - parallaxOffset + height) % height;
        const twinkle = prefersReducedMotion ? 1 : 0.72 + 0.28 * Math.sin(tick * 0.024 + s.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, drawY, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (prefersReducedMotion || isMobile) {
        if (!prefersReducedMotion) scheduleRender();
        return;
      }

      if (tick % 95 === 0 && shootingStars.length < 2) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const sh = shootingStars[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life += 1;

        const progress = sh.life / sh.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.85;

        const norm = Math.hypot(sh.vx, sh.vy) || 1;
        const tailX = sh.x - (sh.vx / norm) * sh.length;
        const tailY = sh.y - (sh.vy / norm) * sh.length;

        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (sh.life >= sh.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      scheduleRender();
    };

    const handleResize = () => {
      resizeCanvas();
      scheduleRender();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        scheduleRender();
      }
    };

    scheduleRender();
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(scrollIdleTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[#080808]">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
