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

export const metadata: Metadata = {
  title: 'Projects | ShivamWebDesigns',
  description:
    'Selected web applications and interactive 3D builds engineered by ShivamWebDesigns — including FeelPod 3D and AnimeSenpai.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects | ShivamWebDesigns',
    description:
      'Selected web applications and interactive 3D builds engineered by ShivamWebDesigns.',
    url: `${siteConfig.url}/projects`,
    siteName: siteConfig.name,
  },
};

const PROJECTS = [
  {
    id: 'feelpod-3d',
    eyebrow: '01 · Interactive 3D Web App',
    title: 'FeelPod 3D',
    description:
      'An authentic, tactile 3D simulator for the classic portable MP3 player experience built with Three.js, Canvas LCD rendering, and the Web Audio API.',
    liveUrl: 'https://feelpod3d.devs.li/',
    repoUrl: 'https://github.com/PurohitBhagyesh/FeelPod-3D',
    tags: ['Three.js', 'Vite', 'Web Audio API', 'PWA'],
    bannerType: 'feelpod' as const,
  },
  {
    id: 'animesenpai',
    eyebrow: '02 · Full-Stack Discovery Platform',
    title: 'AnimeSenpai',
    description:
      'An independent, modern anime discovery catalog and personal watchlist tracker powered by the live AniList GraphQL API.',
    liveUrl: 'https://www.animesenpai.online',
    repoUrl: 'https://github.com/PurohitBhagyesh/anime-watch-recommendation',
    tags: ['Full-Stack', 'AniList GraphQL', 'Vercel Edge', 'Render'],
    bannerType: 'image' as const,
    bannerSrc: '/assets/projects/animesenpai-banner.jpg',
    bannerAlt: 'AnimeSenpai — Full-Stack Anime Discovery & Watchlist Platform',
  },
];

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
            Selected Work
          </span>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#FFFFFF] leading-tight">
            Built with purpose and precision
          </h1>
          <p className="text-base sm:text-lg text-[#777777] max-w-2xl leading-relaxed">
            Interactive 3D experiences and full-stack web applications engineered for speed, clarity, and everyday usability.
          </p>
        </div>
      </section>

      {/* Featured Projects with Header Banners, Descriptions & Links */}
      <section className="py-14 sm:py-20 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF]/50 overflow-hidden flex flex-col justify-between transition-colors"
            >
              {/* Header Banner */}
              <div>
                <div className="relative aspect-[16/9] w-full bg-[#080808] border-b border-[#777777]/25 overflow-hidden">
                  {project.bannerType === 'image' ? (
                    <Image
                      src={project.bannerSrc}
                      alt={project.bannerAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-between px-7 sm:px-10 bg-gradient-to-br from-[#121212] via-[#080808] to-[#080808]">
                      <div className="space-y-2 max-w-[65%]">
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#777777] block">
                          Three.js · Web Audio API
                        </span>
                        <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFFFFF]">
                          {project.title}
                        </div>
                        <p className="text-xs font-mono text-[#777777]">
                          feelpod3d.devs.li
                        </p>
                      </div>
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-[#777777]/40 bg-[#080808] flex-shrink-0">
                        <Image
                          src="/assets/projects/feelpod-icon.png"
                          alt="FeelPod 3D Icon"
                          fill
                          className="object-cover"
                          sizes="112px"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Body: Title, Description, Tags */}
                <div className="p-6 sm:p-8 space-y-4">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#777777] block">
                    {project.eyebrow}
                  </span>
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
              </div>

              {/* Links */}
              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRightSymbol className="w-4 h-4" />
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
            </article>
          ))}
        </div>
      </section>

      {/* Standards */}
      <section className="py-14 sm:py-20">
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

          <div className="pt-4">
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
