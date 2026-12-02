
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileDock } from '@/components/MobileDock';
import { ScrollAnimationProvider } from '@/components/ScrollAnimationProvider';
import { SoundFeedbackProvider } from '@/components/SoundFeedbackProvider';
import { ClientOverlays } from '@/components/ClientOverlays';
import { Ambient3DStage } from '@/components/ui/Ambient3DStage';
import { siteConfig } from '@/data/siteConfig';
import { founderData } from '@/data/founder';
import { FAQS } from '@/data/packages';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
});

// Mono is only used for small labels, so it should not compete with the
// primary font for early bandwidth on mobile connections.
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
});

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  // Required for env(safe-area-inset-*) to return real values on iPhones.
  // Without it the safe-area padding in Navbar, MobileDock, Footer and the
  // orders drawer all resolve to 0 and content sits under the notch / home bar.
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.seo.description,
  keywords: [
    'ShivamWebDesigns',
    'SWD',
    'Shivam Purohit',
    'web design studio India',
    'custom website design',
    'website development',
    'UI/UX design',
    'frontend development',
    'Next.js 15 developer',
    '3D web design',
    'high performance web design',
    'creative agency India',
    'affordable web design India',
    '3D interactive business card',
    'starter website package ₹999',
    'growth website package ₹1999',
    'pro website package ₹2999',
    'freelance web developer portfolio',
    'vibe coding studio',
    'mobile responsive web design',
    'minimalist web design agency',
    'spatial 3D web design',
    'ShivamWebDesigns reviews',
    'verified client reviews web agency',
  ],
  authors: [{ name: 'Shivam Purohit', url: siteConfig.url }],
  creator: 'Shivam Purohit',
  publisher: siteConfig.name,
  applicationName: 'ShivamWebDesigns',
  appleWebApp: {
    capable: true,
    title: 'ShivamWebDesigns',
    statusBarStyle: 'black-translucent',
  },
  // './' resolves against metadataBase per page, so each route gets its own
  // canonical. A fixed siteConfig.url here would point every page at the homepage.
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: './',
    title: siteConfig.seo.ogTitle,
    description: siteConfig.seo.ogDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.assets.bannerDesktop,
        width: 1920,
        height: 640,
        alt: `${siteConfig.name} — Digital Agency Banner`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shivamwebdesigns',
    creator: '@shivamwebdesigns',
    title: siteConfig.seo.twitterTitle,
    description: siteConfig.seo.twitterDescription,
    images: [siteConfig.assets.bannerDesktop],
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=5', sizes: 'any' },
      { url: '/favicon-16x16.png?v=5', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png?v=5', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png?v=5', sizes: '48x48', type: 'image/png' },
      { url: '/assets/favicon-192.png?v=5', sizes: '192x192', type: 'image/png' },
      { url: `${siteConfig.assets.favicon}?v=5`, sizes: '512x512', type: 'image/png' },
    ],
    shortcut: [
      { url: '/favicon.ico?v=5', sizes: 'any' },
      { url: '/favicon-32x32.png?v=5', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png?v=5', sizes: '180x180', type: 'image/png' },
      { url: `${siteConfig.assets.favicon}?v=5`, sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  // Note: the previous `verification.google` held a filename, which is not a
  // valid token. Your google5fefb455a4f252a7.html file in /public already
  // handles verification, so the meta tag was removed.
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      description: siteConfig.description,
      publisher: {
        '@id': `${siteConfig.url}/#organization`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: [siteConfig.shortName, 'Shivam Web Designs'],
      url: siteConfig.url,
      logo: `${siteConfig.url}${siteConfig.assets.logoPng}`,
      image: `${siteConfig.url}${siteConfig.assets.bannerDesktop}`,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      priceRange: '$$',
      currenciesAccepted: 'USD, INR, EUR, GBP',
      paymentAccepted: 'Bank Transfer, UPI, Credit Card, Stripe, PayPal',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: '1',
        bestRating: '5',
        worstRating: '1',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Design & Digital Architecture Packages',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Starter Package',
              description:
                '1-page essential launchpad for local businesses, portfolios, and rapid online presence.',
            },
            price: '999',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Growth Package',
              description:
                'Complete multi-section business flagship with high-converting sections and animations.',
            },
            price: '1999',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Pro Package',
              description:
                'High-performance multi-page digital flagship with interactive 3D physics and custom sub-pages.',
            },
            price: '2999',
            priceCurrency: 'INR',
          },
        ],
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Worldwide',
      },
      founder: {
        '@id': `${siteConfig.url}/#founder`,
      },
      sameAs: [
        siteConfig.social.linkedin,
        siteConfig.social.github,
        siteConfig.social.instagram,
        siteConfig.contact.whatsapp,
      ],
    },
    {
      '@type': 'Person',
      '@id': `${siteConfig.url}/#founder`,
      name: 'Shivam Purohit',
      url: `${siteConfig.url}/about#founder`,
      jobTitle: 'Founder & Creative Director',
      worksFor: {
        '@id': `${siteConfig.url}/#organization`,
      },
      image: `${siteConfig.url}${siteConfig.assets.founderImage}`,
      knowsAbout: [
        'Website Design',
        'Website Development',
        'UI/UX Architecture',
        'Next.js Engineering',
        'Spatial 3D Web Interfaces',
        'Core Web Vitals Optimization',
        'Search Engine Optimization (SEO)',
      ],
      sameAs: [
        founderData.social.linkedin,
        founderData.social.github,
        founderData.social.instagram,
        founderData.social.whatsapp,
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteConfig.url}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};

// Escape "<" so no string inside the data can ever close the script tag.
const jsonLdString = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth motion-reduce:scroll-auto dark`}
    >
      <head>
        {/* Structured JSON-LD Knowledge Graph Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      </head>
      <body className="min-h-[100dvh] bg-[#080808] text-[#FFFFFF] font-sans antialiased selection:bg-[#FFFFFF] selection:text-[#000000] flex flex-col overflow-x-clip">
        {/* Keyboard / screen-reader shortcut past the navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-[max(0.75rem,env(safe-area-inset-top))] focus:z-[10000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black focus:outline-none"
        >
          Skip to content
        </a>
        <Ambient3DStage />
        <ScrollAnimationProvider />
        <SoundFeedbackProvider />
        <Navbar />
        <main id="main-content" className="flex-1 relative z-10 min-w-0">
          {children}
        </main>
        <Footer />
        <MobileDock />
        <ClientOverlays />
      </body>
    </html>
  );
}
