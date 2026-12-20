import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'clsx', 'tailwind-merge'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*.jpg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*.webp',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*.svg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*.woff2',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    const legacyHosts = [
      'shivamwebdesigns.devs.li',
      'www.shivamwebdesigns.devs.li',
      'www.shivamwebdesigns.online',
      'shivam-web-designs.vercel.app',
      'shivamwebdesigns.vercel.app',
    ];

    return [
      ...legacyHosts.map((host) => ({
        source: '/:path*',
        has: [
          {
            type: 'host' as const,
            value: host,
          },
        ],
        destination: 'https://shivamwebdesigns.online/:path*',
        permanent: true,
      })),
      { source: '/services', destination: '/packages', permanent: true },
      { source: '/services/:path*', destination: '/packages', permanent: true },
      { source: '/review-us', destination: '/reviews', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/packages.html', destination: '/packages', permanent: true },
      { source: '/pricing.html', destination: '/packages', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/founder.html', destination: '/founder', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/reviews.html', destination: '/reviews', permanent: true },
      { source: '/privacy.html', destination: '/privacy', permanent: true },
      { source: '/terms.html', destination: '/terms', permanent: true },
      { source: '/license.html', destination: '/license', permanent: true },
      { source: '/businesscard/index.html', destination: '/businesscard', permanent: true },
      { source: '/business-card.html', destination: '/businesscard', permanent: true },
      { source: '/card.html', destination: '/businesscard', permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/businesscard',
        destination: '/businesscard.html',
      },
      {
        source: '/card',
        destination: '/businesscard.html',
      },
      {
        source: '/business-card',
        destination: '/businesscard.html',
      },
      {
        source: '/pricing',
        destination: '/packages',
      },
    ];
  },
};

export default nextConfig;
