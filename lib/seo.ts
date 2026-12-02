import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Builds consistent canonical, OpenGraph, and Twitter metadata for studio routes.
 * Uses short route titles so root layout's `| ShivamWebDesigns` template never duplicates.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = siteConfig.assets.bannerDesktop,
  imageAlt = `${title} — ${siteConfig.name}`,
  imageWidth = 1920,
  imageHeight = 640,
  keywords,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const canonicalUrl = path.startsWith('/') ? `${siteConfig.url}${path}` : `${siteConfig.url}/${path}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@shivamwebdesigns',
      creator: '@shivamwebdesigns',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
