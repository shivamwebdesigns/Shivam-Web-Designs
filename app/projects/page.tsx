import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldSealSymbol,
  SpeedWaveSymbol,
  FounderNodeSymbol,
  LayersStackSymbol,
  ArrowRightSymbol,
  ArrowUpRightSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { PROJECTS } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects | ShivamWebDesigns',
  description:
    'Live web applications and digital products engineered by ShivamWebDesigns — including AnimeSenpai.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects | ShivamWebDesigns',
    description:
      'Live web applications and digital products engineered by ShivamWebDesigns.',
    url: `${siteConfig.url}/projects`,
    siteName: siteConfig.name,
  },
};

export default function ProjectsPage() {
  const standards = [
    {
      icon: SpeedWaveSymbol,
      title: 'Sub-Second Architecture',
      desc: 'Hand-built semantic code and lean asset pipelines tuned for real mobile connections.',
    },
    {
      icon: LayersStackSymbol,
      title: 'Zero Template Bloat',
      desc: 'Every layout is engineered from scratch without heavy page builders or cookie-cutter themes.',
    },
    {
      icon: ShieldSealSymbol,
      title: 'WCAG 2.2 AA & Security',
      desc: 'Keyboard-accessible navigation, clean contrast, server-validated forms, and zero third-party ad trackers.',
    },
    {
      icon: FounderNodeSymbol,
      title: '100% Source Ownership',
      desc: 'Complete codebase and domain ownership transferred directly to you upon launch.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-14 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] block">
            Projects
          </span>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#FFFFFF] leading-tight">
            Built with purpose and precision
          </h1>
          <p className="text-base sm:text-lg text-[#777777] max-w-2xl leading-relaxed">
            Full-stack web applications and digital products engineered for speed, clarity, and everyday usability.
          </p>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14">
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
                {/* Header Banner */}
                <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px] lg:col-span-6 bg-[#080808] border-b lg:border-b-0 lg:border-r border-[#777777]/25 overflow-hidden">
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

                {/* Body: Title, Description, Tags & Links */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
                      {project.title}
                    </h2>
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
                      <span>GitHub Repository</span>
                      <ArrowUpRightSymbol className="w-4 h-4 text-[#777777]" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
              Standards across every build
            </h2>
            <p className="text-sm sm:text-base text-[#777777]">
              Every website delivered by ShivamWebDesigns adheres to these engineering baselines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {standards.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.title}
                  className="p-6 rounded-2xl bg-[#080808] border border-[#777777]/30 hover:border-[#777777] space-y-3 transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#FFFFFF]" />
                  <h3 className="text-base font-medium text-[#FFFFFF]">{std.title}</h3>
                  <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">{std.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowRightSymbol className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
