import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, CreditCard3DSymbol } from '@/components/ui/StudioSymbols';
import { SectionChessPiece } from '@/components/chess/SectionChessPiece';

export function FeaturedProjects() {
  return (
    <section
      id="projects-preview"
      className="relative py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex items-center gap-5 max-w-2xl">
            <SectionChessPiece piece="rook" />
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white leading-tight">
                Built for permanence and speed
              </h2>
              <p className="text-base text-[#D0D0D0] leading-relaxed">
                We publish only verified, live work. Client case studies are released as NDAs clear.
              </p>
            </div>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 text-xs font-medium text-white transition-colors self-start md:self-auto"
          >
            <span>View Projects Page</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Live Existing Studio Product: 3D Business Card */}
          <article className="lg:col-span-7 rounded-2xl bg-black/45 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#D0D0D0]">
                  Live Studio Product
                </span>
                <span className="text-xs font-mono text-[#777777]">Spatial 3D</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                Interactive 3D Digital Business Card
              </h3>

              <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                Our live, tactile 3D identity card featuring real-time tilt physics, front-and-back inspection, QR sharing, and instant vCard download across desktop and mobile.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#777777]">
                <CreditCard3DSymbol className="w-4 h-4 text-white" />
                <span>Live at /businesscard</span>
              </div>
              <Link
                href="/businesscard"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium transition-colors"
              >
                <span>Open 3D Business Card</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            </div>
          </article>

          {/* Intentional Coming Soon Frame */}
          <article className="lg:col-span-5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
                  Client Portfolio
                </span>
                <span className="text-xs font-mono text-[#777777]">Coming Soon</span>
              </div>

              <h3 className="text-2xl font-medium text-white tracking-tight">
                Client Case Studies Coming Soon
              </h3>

              <p className="text-sm text-[#777777] leading-relaxed">
                We never fabricate portfolio entries or mock case studies. Verified client launches will appear here as each build completes NDA clearance.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 min-h-[44px] text-xs font-medium text-white hover:text-[#D0D0D0] transition-colors"
              >
                <span>Start your build</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
