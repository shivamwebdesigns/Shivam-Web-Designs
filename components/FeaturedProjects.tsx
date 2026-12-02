import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { PROJECTS } from '@/data/projects';

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative py-12 sm:py-16 lg:py-24 border-t border-[#777777]/25 scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-8">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[#FFFFFF] leading-tight">
              Projects
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              Live web applications and digital products engineered for speed, clarity, and everyday usability.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors"
            >
              <span>All Projects</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
            >
              <span>Start Your Build</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* All Projects Grid — Visible on Mobile & Desktop */}
        <div
          className={`grid gap-6 lg:gap-8 ${
            PROJECTS.length === 1 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF]/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-black/40 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Banner */}
              <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[300px] lg:col-span-6 bg-[#080808] border-b lg:border-b-0 lg:border-r border-[#777777]/25 overflow-hidden">
                <Image
                  src={project.bannerSrc}
                  alt={project.bannerAlt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#080808]/85 backdrop-blur-md border border-[#777777]/40 text-[11px] font-mono text-[#FFFFFF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
                  <span>Live</span>
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3.5">
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md border border-[#777777]/35 text-[11px] font-mono text-[#FFFFFF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
                  >
                    <span>Full</span>
                    <ArrowRightSymbol className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRightSymbol className="w-4 h-4 text-[#777777]" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightSymbol className="w-4 h-4 text-[#777777]" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
