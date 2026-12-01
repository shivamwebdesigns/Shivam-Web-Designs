'use client';

import React, { useEffect, useRef } from 'react';
import { useMood } from '@/components/MoodProvider';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  angle: number;
  vAngle: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

/**
 * Ambient3DStage
 * Synchronized Atmosphere Renderer:
 * - Dark Mode: Pure #000000 monochrome studio backdrop
 * - Weather Mode: Subtle Rain / Snow / Sakura particles
 * - Space Mode: Crisp starfield + occasional falling stars
 * Respects prefers-reduced-motion, caps mobile particles, and pauses when tab hidden.
 */
export function Ambient3DStage() {
  const { mood, weatherVariant, reducedMotion } = useMood();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (mood === 'dark' || reducedMotion) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count =
      mood === 'space'
        ? isMobile
          ? 55
          : 110
        : weatherVariant === 'rain'
        ? isMobile
          ? 45
          : 85
        : isMobile
        ? 28
        : 52;

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx:
        mood === 'space'
          ? (Math.random() - 0.5) * 0.08
          : weatherVariant === 'rain'
          ? -1.2
          : (Math.random() - 0.5) * 0.65,
      vy:
        mood === 'space'
          ? (Math.random() - 0.5) * 0.08
          : weatherVariant === 'rain'
          ? 9 + Math.random() * 5
          : weatherVariant === 'snow'
          ? 0.6 + Math.random() * 0.9
          : 0.75 + Math.random() * 0.85,
      size:
        mood === 'space'
          ? 0.7 + Math.random() * 1.4
          : weatherVariant === 'rain'
          ? 10 + Math.random() * 10
          : 2.2 + Math.random() * 2.8,
      alpha:
        mood === 'space'
          ? 0.2 + Math.random() * 0.65
          : weatherVariant === 'rain'
          ? 0.14 + Math.random() * 0.18
          : 0.25 + Math.random() * 0.35,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.025,
    }));

    const shootingStars: ShootingStar[] = [];
    let tick = 0;

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      if (mood === 'space') {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          const twinkle = 0.7 + 0.3 * Math.sin(tick * 0.02 + p.angle);
          ctx.fillStyle = `rgba(255, 255, 255, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        if (tick % 240 === 60 && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * width * 0.75 + width * 0.15,
            y: Math.random() * height * 0.35,
            vx: -7 - Math.random() * 4,
            vy: 3.5 + Math.random() * 2,
            len: 70 + Math.random() * 50,
            life: 0,
            maxLife: 48,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life += 1;
          const opacity = Math.sin((s.life / s.maxLife) * Math.PI) * 0.65;

          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 5, s.y - s.vy * 5);
          grad.addColorStop(0, `rgba(255,255,255,${opacity.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - (s.vx / 8) * s.len, s.y - (s.vy / 8) * s.len);
          ctx.stroke();

          if (s.life >= s.maxLife) shootingStars.splice(i, 1);
        }
      } else if (mood === 'weather') {
        for (const p of particles) {
          p.x += p.vx + (weatherVariant !== 'rain' ? Math.sin(tick * 0.015 + p.angle) * 0.35 : 0);
          p.y += p.vy;
          p.angle += p.vAngle;

          if (p.y > height + 20) {
            p.y = -15;
            p.x = Math.random() * (width + 80);
          }
          if (p.x < -20) p.x = width + 10;
          if (p.x > width + 20) p.x = -10;

          if (weatherVariant === 'rain') {
            ctx.strokeStyle = `rgba(208, 208, 208, ${p.alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - 1.8, p.y + p.size);
            ctx.stroke();
          } else if (weatherVariant === 'snow') {
            ctx.fillStyle = `rgba(245, 245, 245, ${p.alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Sakura petals: subtle frosted/blush monochrome-compatible petals
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.fillStyle = `rgba(245, 224, 232, ${(p.alpha * 0.85).toFixed(3)})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mood, weatherVariant, reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[#000000]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.035) 0%, rgba(8,8,8,0.4) 55%, rgba(0,0,0,1) 100%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
