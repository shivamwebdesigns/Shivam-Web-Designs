import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';
import { PROJECTS } from '@/data/projects';
import { buildPageMetadata, buildRoutePageJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Projects',
  description:
    'Live web applications and digital products engineered by ShivamWebDesigns — including AnimeSenpai.',
  path: '/projects',
  keywords: [
    'ShivamWebDesigns projects',
    'AnimeSenpai case study',
    'Next.js portfolio India',
    'custom web applications',
  ],
});

export default function ProjectsPage() {
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'CollectionPage',
    name: 'Projects — ShivamWebDesigns',
    description:
      'Live web applications and digital products engineered by ShivamWebDesigns — including AnimeSenpai.',
    path: '/projects',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ],
    extra: {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `https://shivamwebdesigns.online/projects/${p.id}`,
          name: p.title,
        })),
      },
    },
  });

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />
      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-14 border-b border-[#777777]/25">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-4">
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#FFFFFF] leading-tight">
            Engineering that speaks in production
          </h1>
          <p className="text-base sm:text-lg text-[#777777] max-w-2xl leading-relaxed">
            Bespoke full-stack applications and interactive digital products—hand-coded from the ground up for responsive performance, architectural clarity, and real-world scale.
          </p>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-12 sm:py-16 lg:py-20">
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
                <Link
                  href={`/projects/${project.id}`}
                  className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px] lg:col-span-6 bg-[#080808] border-b lg:border-b-0 lg:border-r border-[#777777]/25 overflow-hidden block"
                >
                  <Image
                    src={project.bannerSrc}
                    alt={project.bannerAlt}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </Link>

                {/* Body: Title, Description, Tags & Links */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <Link href={`/projects/${project.id}`} className="inline-block hover:opacity-85 transition-opacity">
                      <h2 className="text-2xl sm:text-3xl font-medium text-[#FFFFFF] tracking-tight">
                        {project.title}
                      </h2>
                    </Link>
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
