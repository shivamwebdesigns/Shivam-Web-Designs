import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightSymbol, CreditCard3DSymbol } from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export const FounderPreview: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#0f0f10]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive 3D Portrait Column */}
          <div className="lg:col-span-5">
            <Spatial3DCard
              intensity={5}
              glowColor="white"
              className="border border-white/[0.08] bg-[#19191b] rounded-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#141415]">
                <Image
                  src={founderData.image}
                  alt={founderData.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0f0f10]/95 via-[#0f0f10]/50 to-transparent pointer-events-none" />

                {/* Quiet Name Tag */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0f0f10]/85 backdrop-blur-md border border-white/[0.08]">
                  <div className="text-sm font-medium text-[#ededed]">
                    {founderData.name}
                  </div>
                  <div className="text-xs font-mono text-[#a1a1a6] mt-0.5">
                    {founderData.role}
                  </div>
                </div>
              </div>
            </Spatial3DCard>
          </div>

          {/* Clean Founder Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs font-mono text-[#34d399] block mb-3">
              Leadership
            </span>

            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#ededed] mb-6">
              Meet the founder
            </h2>

            <blockquote className="border-l-2 border-[#34d399]/70 pl-6 py-1 mb-8">
              <ScrollTextReveal
                text={`“${founderData.founderNote.quote}”`}
                className="text-lg md:text-xl font-normal text-[#ededed] leading-snug"
              />
            </blockquote>

            <p className="text-base text-[#a1a1a6] leading-relaxed mb-8">
              {founderData.intro} You collaborate directly with the architect who shapes your visual identity and writes every line of production code.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/founder"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-[background-color,transform] duration-150 text-sm font-medium active:scale-[0.98]"
              >
                <span>Founder profile</span>
                <ArrowRightSymbol className="w-4 h-4" />
              </Link>

              <Link
                href="/businesscard"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-[background-color,border-color,transform] duration-150 text-sm font-medium active:scale-[0.98]"
              >
                <CreditCard3DSymbol className="w-4 h-4 text-[#34d399]" />
                <span>3D business card</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
