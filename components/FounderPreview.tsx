import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { founderData } from '@/data/founder';
import { ArrowRightSymbol } from '@/components/ui/StudioSymbols';
import { SectionChessPiece } from '@/components/chess/SectionChessPiece';

export function FounderPreview() {
  return (
    <section
      id="founder-about"
      className="relative py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait */}
          <div className="lg:col-span-4 max-w-xs sm:max-w-sm mx-auto lg:max-w-none w-full">
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#111111]">
              <Image
                src={founderData.image}
                alt={founderData.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-medium text-white">{founderData.name}</p>
                <p className="text-xs font-mono text-[#D0D0D0]">{founderData.role}</p>
              </div>
            </div>
          </div>

          {/* Founder & About Preview */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-4">
              <SectionChessPiece piece="king" />
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white leading-tight">
                Direct collaboration with the person designing and engineering your website.
              </h2>
            </div>

            <blockquote className="border-l-2 border-white/40 pl-5 py-1">
              <p className="text-base sm:text-lg text-[#F5F5F5] leading-relaxed">
                &ldquo;{founderData.founderNote.quote}&rdquo;
              </p>
            </blockquote>

            <p className="text-sm sm:text-base text-[#D0D0D0] leading-relaxed max-w-2xl">
              {founderData.intro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-black/45 backdrop-blur-md border border-white/15 space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
                  Mission
                </p>
                <p className="text-sm text-[#D0D0D0] leading-relaxed">
                  Engineer sub-second, custom websites that establish immediate authority and convert visitors into clients.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-black/45 backdrop-blur-md border border-white/15 space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
                  Vision
                </p>
                <p className="text-sm text-[#D0D0D0] leading-relaxed">
                  Set an independent standard for refined craft, transparent pricing, and 100% source ownership.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/founder"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-white hover:bg-[#F5F5F5] text-black text-xs font-medium transition-colors"
              >
                <span>Founder Profile</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#111111] hover:bg-[#1C1C1C] border border-white/15 text-white text-xs font-medium transition-colors"
              >
                <span>About Us</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
