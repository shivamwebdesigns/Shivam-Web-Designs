import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { Spatial3DCard } from '@/components/ui/Spatial3DCard';
import { PROJECTS } from '@/data/projects';

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative py-12 sm:py-16 lg:py-24 border-t border-[#777777]/25 scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
            Projects
          </h2>
          <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
            Live web applications and digital products engineered for speed, clarity, and everyday usability.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div
          className={`grid gap-6 lg:gap-8 ${
            PROJECTS.length === 1
              ? 'grid-cols-1 max-w-xl'
              : PROJECTS.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {PROJECTS.map((project, idx) => (
            <Spatial3DCard
              key={project.id}
              as="article"
              intensity={4.5}
              data-reveal-item
              style={{ '--reveal-delay': `${idx * 75}ms` } as React.CSSProperties}
              className="group rounded-2xl bg-[#FFFFFF]/[0.02] border border-[#777777]/35 hover:border-[#FFFFFF]/60 shadow-xl shadow-black/40 flex flex-col"
            >
              {/* Card Banner */}
              <Link
                href={`/projects/${project.id}`}
                className="relative aspect-[16/9] w-full bg-[#080808] border-b border-[#777777]/25 overflow-hidden block"
              >
                <Image
                  src={project.bannerSrc}
                  alt={project.bannerAlt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 576px"
                />
              </Link>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-block hover:opacity-85 transition-opacity"
                  >
                    <h3 className="text-xl sm:text-2xl font-medium text-[#FFFFFF] tracking-tight">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-[#777777] leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#080808] border border-[#777777]/30 text-[11px] font-mono text-[#FFFFFF]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-3 border-t border-[#777777]/20">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors active:scale-[0.98]"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRightSymbol className="w-4 h-4 flex-shrink-0" />
                  </a>
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors active:scale-[0.98]"
                  >
                    <span>View All Details</span>
                    <ArrowRightSymbol className="w-4 h-4 flex-shrink-0 text-[#FFFFFF]" />
                  </Link>
                </div>
              </div>
            </Spatial3DCard>
          ))}
        </div>

        {/* Actions After Projects */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors active:scale-[0.98]"
          >
            <span>Other Projects</span>
          </Link>
          <Link
            href="/start-project"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors active:scale-[0.98]"
          >
            <span>Start Your Build</span>
            <ArrowRightSymbol className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
