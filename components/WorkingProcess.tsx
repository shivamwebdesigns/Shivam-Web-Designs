'use client';

import React, { useState } from 'react';
import {
  ArrowRightSymbol,
  ChevronLeftSymbol,
  ChevronRightSymbol,
} from '@/components/ui/StudioSymbols';

interface StrategyStage {
  step: string;
  phase: string;
  title: string;
  hook: string;
  description: string;
  deliverables: string[];
  outcome: string;
}

const STRATEGY_STAGES: StrategyStage[] = [
  {
    step: '01',
    phase: 'Discovery & Architecture',
    title: 'Map the Edge',
    hook: 'Positioning before pixels.',
    description:
      'We strip away guesswork—mapping your audience, sharpest market angle, and highest-leverage conversion path before a single interface line is drawn.',
    deliverables: ['Site Architecture', 'Conversion Flow', 'Content Hierarchy'],
    outcome: 'A clear blueprint built around how real buyers decide.',
  },
  {
    step: '02',
    phase: 'Visual Direction',
    title: 'Sculpt the Interface',
    hook: 'Clarity that commands trust.',
    description:
      'Bespoke typography, disciplined monochrome contrast, and tactile micro-interactions crafted from scratch so your brand feels unmistakable in three seconds.',
    deliverables: ['Custom Design System', 'Responsive Layouts', 'Motion Spec'],
    outcome: 'Editorial precision with zero generic template fingerprints.',
  },
  {
    step: '03',
    phase: 'Full-Stack Engineering',
    title: 'Engineer for Speed',
    hook: 'Zero bloat, sub-second response.',
    description:
      'Hand-written semantic code tuned for instant mobile loads, fluid 60fps transitions, accessible keyboard navigation, and rock-solid stability across every viewport.',
    deliverables: ['Hand-Coded Frontend', 'Edge Optimization', 'WCAG 2.2 AA'],
    outcome: 'Lighthouse-grade performance on real-world connections.',
  },
  {
    step: '04',
    phase: 'Deployment & Transfer',
    title: 'Launch & Handover',
    hook: 'Live, indexed, and 100% yours.',
    description:
      'Custom domain routing, SSL hardening, metadata, and search indexing go live—followed by complete source code and credential ownership transferred directly to you.',
    deliverables: ['Edge Deployment', 'SEO & Metadata', 'Full Repo Ownership'],
    outcome: 'No lock-in, no retainers—total control from day one.',
  },
];

export const WorkingProcess: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStage = STRATEGY_STAGES[activeIndex];
  const progressPercent = ((activeIndex + 1) / STRATEGY_STAGES.length) * 100;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? STRATEGY_STAGES.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === STRATEGY_STAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="strategy"
      className="relative py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25 scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#777777] block">
              Execution Blueprint
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
              How your flagship comes to life
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-xs font-mono tracking-[0.14em] text-[#777777]">
              {activeStage.step} / 04
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous build phase"
                className="w-10 h-10 rounded-xl bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF] text-[#FFFFFF] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 active:scale-95"
              >
                <ChevronLeftSymbol className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next build phase"
                className="w-10 h-10 rounded-xl bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF] text-[#FFFFFF] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 active:scale-95"
              >
                <ChevronRightSymbol className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Phase Selector Rail */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STRATEGY_STAGES.map((stage, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`group relative rounded-2xl border p-4 sm:p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 ${
                  isActive
                    ? 'bg-[#FFFFFF]/[0.06] border-[#FFFFFF]'
                    : 'bg-[#080808] border-[#777777]/25 hover:border-[#777777]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-mono tracking-[0.12em] transition-colors ${
                      isActive ? 'text-[#FFFFFF]' : 'text-[#777777] group-hover:text-[#FFFFFF]/80'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isActive ? 'bg-[#FFFFFF] scale-110' : 'bg-[#777777]/35'
                    }`}
                  />
                </div>
                <p className="text-sm sm:text-base font-medium text-[#FFFFFF] tracking-tight">
                  {stage.title}
                </p>
                <p className="text-xs text-[#777777] mt-1 line-clamp-1">
                  {stage.phase}
                </p>
              </button>
            );
          })}
        </div>

        {/* Architectural Stage Spotlight */}
        <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF]/[0.02] border border-[#777777]/30">
          {/* Top Progress Hairline */}
          <div className="h-[2px] w-full bg-[#777777]/20">
            <div
              className="h-full bg-[#FFFFFF] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12">
            {/* Left Column: Index & Title */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#777777]/20 pb-6 lg:pb-0 lg:pr-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#777777]">
                  <span>Phase {activeStage.step}</span>
                  <span className="text-[#777777]/40">/</span>
                  <span>{activeStage.phase}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
                  {activeStage.title}
                </h3>

                <p className="text-sm sm:text-base text-[#FFFFFF]/80 font-medium">
                  {activeStage.hook}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeStage.deliverables.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#080808] border border-[#777777]/30 text-xs font-mono text-[#FFFFFF]/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Narrative & Outcome */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <p className="text-base sm:text-lg text-[#FFFFFF]/90 leading-relaxed max-w-2xl">
                {activeStage.description}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#777777]/20">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777] block">
                    Stage Outcome
                  </span>
                  <p className="text-sm text-[#FFFFFF] font-medium">
                    {activeStage.outcome}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-mono uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 active:scale-95"
                >
                  <span>
                    {activeIndex === STRATEGY_STAGES.length - 1 ? 'Back to Phase 01' : 'Next Phase'}
                  </span>
                  <ArrowRightSymbol className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
