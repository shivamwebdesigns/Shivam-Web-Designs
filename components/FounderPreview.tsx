import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CreditCard } from 'lucide-react';
import { founderData } from '@/data/founder';
import { ScrollTextReveal } from '@/components/ui/ScrollTextReveal';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';

export const FounderPreview: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-28 border-b border-neutral-900 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive 3D Portrait Column */}
          <div className="lg:col-span-5">
            <Spatial3DCard
              intensity={6}
              glowColor="emerald"
              className="border border-neutral-800 bg-neutral-950 rounded-2xl p-2.5 sm:p-3 shadow-2xl shadow-black/80"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-neutral-900">
                <Image
                  src={founderData.image}
                  alt={founderData.name}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/95 via-black/50 to-transparent pointer-events-none" />

                {/* Overlay Name Tag */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-neutral-800/90 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-white">
                      {founderData.name}
                    </div>
                    <div className="text-xs font-mono text-neutral-400 mt-0.5">
                      {founderData.role}
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                </div>
              </div>
            </Spatial3DCard>
          </div>

          {/* Minimal Bio & Philosophy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                Leadership &amp; Philosophy
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">
              Meet the Founder
            </h2>

            <blockquote className="border-l-2 border-emerald-400/70 pl-6 py-1 mb-8">
              <ScrollTextReveal
                text={`“${founderData.founderNote.quote}”`}
                className="text-lg md:text-xl font-light text-neutral-200 leading-snug italic"
              />
            </blockquote>

            <p className="text-base text-neutral-400 font-light leading-relaxed mb-8">
              {founderData.intro} You collaborate directly with the architect who designs your visual language and writes every line of production code.
            </p>

            {/* Clean CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/founder"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-black hover:bg-neutral-200 transition-all text-xs font-mono uppercase tracking-wider font-bold active:scale-95"
              >
                <span>Founder Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/businesscard"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-neutral-950 border border-neutral-800 text-white hover:border-emerald-500/40 hover:bg-neutral-900 transition-all text-xs font-mono uppercase tracking-wider active:scale-95"
              >
                <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
                <span>3D Business Card</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
