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
        disallow: ['/api/', '/admin', '/orders'],
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-Web',
          'Claude-SearchBot',
          'Google-Extended',
          'GoogleOther',
          'Applebot',
          'Applebot-Extended',
          'DuckAssistBot',
          'Meta-ExternalAgent',
          'bingbot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin', '/orders'],
      },
      {
        userAgent: ['LinkedInBot', 'Twitterbot', 'WhatsApp', 'Slackbot', 'Pinterest'],
        allow: ['/', '/assets/', '/llms.txt'],
        disallow: ['/api/', '/admin', '/orders'],
      },
    ],
    host: siteConfig.url,
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
