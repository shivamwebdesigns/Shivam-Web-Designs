import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';
import { PROJECTS } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}${siteConfig.assets.bannerDesktop}`,
        `${baseUrl}${siteConfig.assets.bannerMobile}`,
        `${baseUrl}${siteConfig.assets.logoPng}`,
      ],
    },
    {
      url: `${baseUrl}/packages`,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [`${baseUrl}${siteConfig.assets.socialPreview}`],
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: [`${baseUrl}${siteConfig.assets.founderImage}`],
    },
    {
      url: `${baseUrl}/seo-strategy`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/reviews`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/projects`,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: PROJECTS.map((project) => `${baseUrl}${project.bannerSrc}`),
    },
    ...PROJECTS.map((project) => ({
      url: `${baseUrl}/projects/${project.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [`${baseUrl}${project.bannerSrc}`],
    })),
    {
      url: `${baseUrl}/founder`,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [`${baseUrl}${siteConfig.assets.founderImage}`],
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/start-project`,
      changeFrequency: 'yearly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/businesscard`,
      changeFrequency: 'monthly',
      priority: 0.8,
      images: [
        `${baseUrl}/assets/banner-mobile.png`,
        `${baseUrl}/assets/businesscard-qr.png`,
      ],
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/license`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  return staticRoutes;
}
