'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
import { ResetArcSymbol, BespokeDiamondSymbol } from '@/components/ui/StudioSymbols';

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

export const WorkingProcess: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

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

    // Graphite Metallic Scratch Surface
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#1c1c1f');
    grad.addColorStop(0.5, '#252529');
    grad.addColorStop(1, '#18181b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle brushed diagonal texture lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    for (let x = -rect.height; x < rect.width + rect.height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + rect.height * 0.45, rect.height);
      ctx.stroke();
    }

    // Center minimalist prompt on scratch foil
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#34d399';
    ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('INTERACTIVE SCRATCH CARD', cx, cy - 22);

    ctx.fillStyle = '#ededed';
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('Scratch here to see the steps', cx, cy + 6);

    ctx.fillStyle = '#85858b';
    ctx.font = '400 13px system-ui, -apple-system, sans-serif';
    ctx.fillText('Drag cursor or finger across this card', cx, cy + 32);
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

  const computeScratchRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    // Sample alpha channel on a lightweight stride for instant 60fps performance
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    const stride = 32;
    let total = 0;
    let cleared = 0;

    for (let i = 3; i < data.length; i += 4 * stride) {
      total++;
      if (data[i] < 128) cleared++;
    }

    return total > 0 ? Math.round((cleared / total) * 100) : 0;
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = rect.width < 520 ? 54 : 68;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
    } else {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
    }
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 8 === 0) {
      const pct = computeScratchRatio();
      setScratchPercent(pct);
      if (pct >= 45) {
        setRevealed(true);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    const pct = computeScratchRatio();
    setScratchPercent(pct);
    if (pct >= 45) {
      setRevealed(true);
    }
  };

  const handleReset = () => {
    strokeCountRef.current = 0;
    setScratchPercent(0);
    setRevealed(false);
    setTimeout(() => drawFoilLayer(), 20);
  };

  return (
    <section className="py-16 sm:py-24 border-b border-white/[0.08] bg-[#141415]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Minimal Title + Description + Accessible Action */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#ededed] mb-3">
              Our working process
            </h2>
            <p className="text-[#a1a1a6] text-sm sm:text-base leading-relaxed">
              Scratch the foil card below to reveal each stage of how we bring your website from idea to live launch.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {!revealed ? (
              <button
                type="button"
                onClick={() => {
                  setScratchPercent(100);
                  setRevealed(true);
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-xs font-medium text-[#ededed] transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <BespokeDiamondSymbol className="w-3.5 h-3.5 text-[#34d399]" />
                <span>
                  {scratchPercent > 0 ? `Reveal all (${scratchPercent}%)` : 'Reveal steps'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-xs font-medium text-[#a1a1a6] hover:text-[#ededed] transition-[background-color,color,transform] duration-150 active:scale-[0.98]"
              >
                <ResetArcSymbol className="w-3.5 h-3.5 text-[#34d399]" />
                <span>Cover card again</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Scratch Foil Container holding all 4 Process Steps */}
        <div
          ref={containerRef}
          className="relative rounded-2xl border border-white/[0.1] bg-[#0f0f10] p-5 sm:p-8 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          {/* Underlying Process Steps (Strictly Title & Description inside Scratch Card) */}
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
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Interactive scratch card covering working process steps. Drag across or press Reveal steps button."
              className="absolute inset-0 w-full h-full z-30 cursor-crosshair touch-none transition-opacity duration-500"
            />
          )}
        </div>
      </div>
    </section>
  );
};
