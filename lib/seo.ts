import type { Metadata } from 'next';
import { siteConfig } from '@/data/siteConfig';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'profile' | 'article';
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Builds consistent canonical, hreflang, OpenGraph, and Twitter metadata for studio routes.
 * Uses short route titles so root layout's `| ShivamWebDesigns` template never duplicates.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  image = siteConfig.assets.bannerDesktop,
  imageAlt = `${title} — ${siteConfig.name}`,
  imageWidth = 1920,
  imageHeight = 640,
  keywords,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.url}${normalizedPath}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
      languages: {
        'en-IN': normalizedPath,
        'en-US': normalizedPath,
        'x-default': normalizedPath,
      },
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
      type,
      locale: 'en_US',
      alternateLocale: ['en_IN', 'en_GB'],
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

export interface BreadcrumbItem {
  name: string;
  path: string;
}

function buildBreadcrumbListNode(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('/') ? `${siteConfig.url}${item.path}` : `${siteConfig.url}/${item.path}`,
    })),
  };
}

/**
 * Generates Schema.org BreadcrumbList JSON-LD for SXO and AI overview hierarchy clarity.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): string {
  const data = {
    '@context': 'https://schema.org',
    ...buildBreadcrumbListNode(items),
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export interface RoutePageSchemaOptions {
  pageType: 'AboutPage' | 'ProfilePage' | 'CollectionPage' | 'ContactPage' | 'WebPage';
  name: string;
  description: string;
  path: string;
  breadcrumbs: BreadcrumbItem[];
  extra?: Record<string, unknown>;
}

/**
 * Builds a unified @graph combining BreadcrumbList with a semantic Schema.org page entity
 * (AboutPage, ProfilePage, CollectionPage, ContactPage, or WebPage).
 */
export function buildRoutePageJsonLd({
  pageType,
  name,
  description,
  path,
  breadcrumbs,
  extra,
}: RoutePageSchemaOptions): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `${siteConfig.url}${normalizedPath}`;

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbListNode(breadcrumbs),
      {
        '@type': pageType,
        '@id': `${pageUrl}/#webpage`,
        url: pageUrl,
        name,
        description,
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        about: { '@id': `${siteConfig.url}/#organization` },
        ...(extra ?? {}),
      },
    ],
  };

  return JSON.stringify(data).replace(/</g, '\\u003c');
}
