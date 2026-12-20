import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/ads.txt', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin', '/orders'],
      },
      {
        userAgent: ['Mediapartners-Google', 'AdsBot-Google', 'Googlebot'],
        allow: ['/', '/ads.txt', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin'],
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'Claude-Web',
          'Google-Extended',
          'Applebot-Extended',
          'bingbot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin', '/orders'],
      },
    ],
    host: siteConfig.url,
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
