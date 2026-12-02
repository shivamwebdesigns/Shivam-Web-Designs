import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/data/projects';
import { siteConfig } from '@/data/siteConfig';
import {
  ArrowRightSymbol,
  ArrowUpRightSymbol,
  CheckSymbol,
  ChevronLeftSymbol,
} from '@/components/ui/StudioSymbols';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) {
    return { title: 'Project Not Found | ShivamWebDesigns' };
  }
  return {
    title: `${project.title} | Projects | ShivamWebDesigns`,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} | ShivamWebDesigns`,
      description: project.description,
      url: `${siteConfig.url}/projects/${project.id}`,
      images: [project.bannerSrc],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="w-full px-5 sm:px-10 lg:px-14 space-y-8 sm:space-y-10">
        {/* Back Link */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#777777] hover:text-[#FFFFFF] bg-[#080808] border border-[#777777]/35 hover:border-[#FFFFFF] rounded-full transition-colors"
          >
            <ChevronLeftSymbol className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>
        </div>

        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080808] border border-[#777777]/40 text-xs font-mono text-[#FFFFFF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
            <span>Live Production Build</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#FFFFFF] leading-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#777777] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Full Header Banner */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#080808] border border-[#777777]/35">
          <Image
            src={project.bannerSrc}
            alt={project.bannerAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Overview & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-[#080808] border border-[#777777]/30 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-medium text-[#FFFFFF] tracking-tight">
              Project Overview
            </h2>
            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              {project.overview}
            </p>
            <div className="space-y-3 pt-2">
              {project.highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckSymbol className="w-4 h-4 text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#FFFFFF]/90 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-2xl bg-[#080808] border border-[#777777]/30 p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#777777] block">
                Stack &amp; Infrastructure
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg border border-[#777777]/35 text-xs font-mono text-[#FFFFFF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#777777]/25 flex flex-col gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors"
              >
                <span>Visit Live Site</span>
                <ArrowUpRightSymbol className="w-4 h-4" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors"
              >
                <span>GitHub Repository</span>
                <ArrowUpRightSymbol className="w-4 h-4 text-[#777777]" />
              </a>
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#080808] border border-[#777777]/40 hover:border-[#FFFFFF] text-xs font-medium text-[#FFFFFF] transition-colors"
              >
                <span>Build Something Similar</span>
                <ArrowRightSymbol className="w-4 h-4 text-[#777777]" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
