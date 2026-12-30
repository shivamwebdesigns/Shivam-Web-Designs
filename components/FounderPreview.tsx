import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { founderData } from '@/data/founder';
import { ArrowRightSymbol } from '@/components/ui/StudioSymbols';

export function FounderPreview() {
  return (
    <section
      id="founder-about"
      className="relative py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Portrait */}
          <div
            data-reveal-item
            className="lg:col-span-4 max-w-xs sm:max-w-sm mx-auto lg:max-w-none w-full"
          >
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-[#777777]/35 bg-[#080808]">
              <Image
                src={founderData.image}
                alt={`${founderData.name}, ${founderData.role} of ${founderData.company}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808]/95 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-medium text-[#FFFFFF]">{founderData.name}</p>
                <p className="text-xs font-mono text-[#777777]">{founderData.role}</p>
              </div>
            </div>
          </div>

          {/* Founder & About Preview */}
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#FFFFFF] leading-tight">
              Direct collaboration with the person designing and engineering your website.
            </h2>

            <blockquote className="border-l-2 border-[#777777]/60 pl-5 py-1">
              <p data-speakable="true" className="text-base sm:text-lg text-[#FFFFFF]/90 leading-relaxed">
                &ldquo;{founderData.founderNote.quote}&rdquo;
              </p>
            </blockquote>

            <p data-speakable="true" className="text-sm sm:text-base text-[#777777] leading-relaxed max-w-2xl">
              {founderData.intro}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-end gap-3 pt-2">
              <Link
                href="/founder"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
              >
                <span>Founder Profile</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] hover:border-[#FFFFFF] border border-[#777777]/40 text-[#FFFFFF] text-xs font-medium transition-colors"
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
