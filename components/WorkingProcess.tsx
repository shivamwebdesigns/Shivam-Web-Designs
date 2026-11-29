'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & brief',
    description:
      'Align on business goals, target audience benchmarks, content hierarchy, and project scope.',
  },
  {
    step: '02',
    title: 'Interface design',
    description:
      'Craft bespoke dark-luxury layouts, clear typography scales, and responsive interactive previews.',
  },
  {
    step: '03',
    title: 'Clean engineering',
    description:
      'Build lean semantic code tuned for sub-second load speeds, mobile touch responsiveness, and smooth motion.',
  },
  {
    step: '04',
    title: 'Launch & ownership',
    description:
      'Deploy with custom domain, SSL, search indexing, and complete source ownership.',
  },
];

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  color: string;
  rotation: number;
  vRot: number;
  tiltAngle: number;
  tiltSpeed: number;
  opacity: number;
  shape: 'rect' | 'streamer' | 'circle';
}

const CONFETTI_COLORS = [
  '#34d399', // signature emerald
  '#6ee7b7',
  '#ededed', // silver-white
  '#fbbf24', // champagne gold
  '#f59e0b',
  '#ffffff',
];

export const WorkingProcess: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const scratchDistanceRef = useRef(0);
  const celebrationTriggeredRef = useRef(false);

  const [revealed, setRevealed] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [showPartyOverlay, setShowPartyOverlay] = useState(false);

  const drawFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Brushed Graphite Metallic Scratch Foil
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#1a1a1d');
    grad.addColorStop(0.5, '#242429');
    grad.addColorStop(1, '#17171a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle metallic sheen grain lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = -rect.height; x < rect.width + rect.height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + rect.height * 0.45, rect.height);
      ctx.stroke();
    }

    // Minimal clean scratch label (no clutter lines)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ededed';
    ctx.font = '500 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('Scratch to reveal', rect.width / 2, rect.height / 2);
  }, []);

  useEffect(() => {
    if (revealed) return;
    drawFoilLayer();

    const onResize = () => {
      if (!revealed) drawFoilLayer();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [revealed, drawFoilLayer]);

  // Full-Screen Animated Party Bomber Confetti Burst upon Reveal
  useEffect(() => {
    if (!showPartyOverlay) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setShowPartyOverlay(false);
      return;
    }

    const canvas = confettiCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const updateSize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const pieces: ConfettiPiece[] = [];

    const spawnCannon = (originX: number, originY: number, angleMin: number, angleMax: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = angleMin + Math.random() * (angleMax - angleMin);
        const speed = 10 + Math.random() * 14;
        const shapes: ConfettiPiece['shape'][] = ['rect', 'streamer', 'circle'];
        pieces.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3,
          size: 5 + Math.random() * 6,
          aspect: 0.45 + Math.random() * 0.55,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18,
          tiltAngle: Math.random() * Math.PI,
          tiltSpeed: 0.06 + Math.random() * 0.08,
          opacity: 1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        });
      }
    };

    // Dual Side Party Cannons + Overhead Top Popper Burst
    spawnCannon(w * 0.06, h * 0.86, -Math.PI * 0.46, -Math.PI * 0.18, 65);
    spawnCannon(w * 0.94, h * 0.86, -Math.PI * 0.82, -Math.PI * 0.54, 65);
    spawnCannon(w * 0.5, h * 0.08, Math.PI * 0.15, Math.PI * 0.85, 50);

    const startTime = performance.now();
    const duration = 3600;
    let rafId: number;

    const render = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let aliveCount = 0;
      for (const p of pieces) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.34; // gentle gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.tiltAngle += p.tiltSpeed;

        if (elapsed > 2200) {
          p.opacity = Math.max(0, 1 - (elapsed - 2200) / 1400);
        }

        if (p.opacity > 0.01 && p.y < window.innerHeight + 60) {
          aliveCount++;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.cos(p.tiltAngle));
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'streamer') {
            ctx.fillRect(-p.size * 0.9, -p.size * 0.25, p.size * 1.8, p.size * 0.5);
          } else {
            ctx.fillRect(-p.size / 2, (-p.size * p.aspect) / 2, p.size, p.size * p.aspect);
          }
          ctx.restore();
        }
      }

      if (elapsed < duration && aliveCount > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        setShowPartyOverlay(false);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
    };
  }, [showPartyOverlay]);

  const triggerRevealWithParty = useCallback(() => {
    if (fadingOut || revealed) return;
    setFadingOut(true);
    if (!celebrationTriggeredRef.current) {
      celebrationTriggeredRef.current = true;
      setShowPartyOverlay(true);
    }
    setTimeout(() => {
      setRevealed(true);
    }, 280);
  }, [fadingOut, revealed]);

  const scratchAt = (clientX: number, clientY: number, pointerType: string) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed || fadingOut) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = pointerType === 'touch' ? 78 : 96;

    ctx.beginPath();
    if (lastPointRef.current) {
      const dist = Math.hypot(x - lastPointRef.current.x, y - lastPointRef.current.y);
      // Ignore giant pointer entry jumps (> 120px in a single frame)
      if (dist < 120) {
        scratchDistanceRef.current += dist;
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
      } else {
        ctx.moveTo(x, y);
        ctx.lineTo(x + 0.1, y + 0.1);
      }
    } else {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
    }
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = { x, y };

    // A quick, light scratch immediately unveils the full steps & launches the party burst
    const threshold = pointerType === 'touch' ? 52 : 95;
    if (scratchDistanceRef.current >= threshold) {
      triggerRevealWithParty();
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse') {
      lastPointRef.current = null;
      isDrawingRef.current = true;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    if (e.pointerType === 'mouse') {
      scratchDistanceRef.current += 25;
    }
    scratchAt(e.clientX, e.clientY, e.pointerType);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse') {
      isDrawingRef.current = true;
    }
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY, e.pointerType);
  };

  const handlePointerUpOrLeave = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <section className="py-16 sm:py-24 border-b border-white/[0.08] bg-[#141415]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Clean Header: Title & Description Only */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#ededed] mb-3">
            Our working process
          </h2>
          <p className="text-[#a1a1a6] text-sm sm:text-base leading-relaxed">
            Every project follows four focused stages from kickoff to live launch.
          </p>
        </div>

        {/* Interactive Scratch Foil Container holding all 4 Process Steps */}
        <div
          ref={containerRef}
          className={`relative rounded-2xl border border-white/[0.1] bg-[#0f0f10] p-5 sm:p-8 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] transition-[max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed ? 'max-h-[1600px]' : 'max-h-[210px] sm:max-h-[420px]'
          }`}
        >
          {/* Underlying Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <Spatial3DCard
                key={item.step}
                intensity={4}
                glowColor="white"
                className="border border-white/[0.08] hover:border-white/[0.16] bg-[#19191b] rounded-2xl p-6 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] group"
              >
                <div className="relative z-20 space-y-4">
                  <span className="text-xl font-medium font-mono text-[#34d399] block tabular-nums">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-[#ededed] mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#a1a1a6] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Spatial3DCard>
            ))}
          </div>

          {/* Interactive HTML5 Scratch Foil Overlay */}
          {!revealed && (
            <canvas
              ref={canvasRef}
              onPointerEnter={handlePointerEnter}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrLeave}
              onPointerCancel={handlePointerUpOrLeave}
              onPointerLeave={handlePointerUpOrLeave}
              style={{ touchAction: 'pan-y' }}
              aria-label="Scratch to reveal working process steps"
              className={`absolute inset-0 w-full h-full z-30 cursor-pointer transition-opacity duration-300 ${
                fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />
          )}
        </div>
      </div>

      {/* Full-Screen Animated Party Bomber Confetti Layer */}
      {showPartyOverlay && (
        <canvas
          ref={confettiCanvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-[99999] pointer-events-none w-screen h-screen"
        />
      )}
    </section>
  );
};
