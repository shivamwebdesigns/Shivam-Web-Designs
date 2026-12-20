
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileDock } from '@/components/MobileDock';
import { ScrollAnimationProvider } from '@/components/ScrollAnimationProvider';
import { ClientOverlays } from '@/components/ClientOverlays';
import { Ambient3DStage } from '@/components/ui/Ambient3DStage';
import { siteConfig } from '@/data/siteConfig';
import { founderData } from '@/data/founder';
import { PACKAGES, ADDONS, FAQS } from '@/data/packages';
import { PROJECTS } from '@/data/projects';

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
    'full-stack web applications',
    'AnimeSenpai',
    'custom Next.js web agency',
    'shivamwebdesigns.online',
    'NEWDOMAIN 40% off offer',
    'ShivamWebDesigns AI',
    'ShivamWebDesigns reviews',
    'verified client reviews web agency',
    'GEO optimization studio',
    'AEO structured web design',
    'SXO conversion-focused websites',
  ],
  authors: [{ name: 'Shivam Purohit', url: siteConfig.url }],
  creator: 'Shivam Purohit',
  publisher: siteConfig.name,
  category: 'technology',
  classification: 'Web Design & Software Engineering Studio',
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
    languages: {
      'en-IN': './',
      'en-US': './',
      'x-default': './',
    },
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
    alternateLocale: ['en_IN', 'en_GB'],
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
  verification: {
    google: 'ONplQImUSelTNhTgSSnep0MQPNXUMLPRvObAmuWHL8k',
  },
  other: {
    'google-adsense-account': 'ca-pub-7916799992208650',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: [siteConfig.shortName, 'Shivam Web Designs'],
      description: siteConfig.description,
      publisher: {
        '@id': `${siteConfig.url}/#organization`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/#webpage`,
      url: siteConfig.url,
      name: siteConfig.seo.title,
      description: siteConfig.seo.description,
      isPartOf: { '@id': `${siteConfig.url}/#website` },
      about: { '@id': `${siteConfig.url}/#organization` },
      mainEntity: { '@id': `${siteConfig.url}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'h2', 'h3', '[data-speakable="true"]', '#faq'],
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: [siteConfig.shortName, 'Shivam Web Designs', 'SWD'],
      disambiguatingDescription:
        'Independent custom Next.js web engineering studio founded by Shivam Purohit in Gujarat, India, specializing in high-speed websites, 3D interactive digital business cards, and SEO/AEO/GEO architecture.',
      slogan: siteConfig.headline,
      description: siteConfig.description,
      url: siteConfig.url,
      logo: `${siteConfig.url}${siteConfig.assets.logoPng}`,
      image: `${siteConfig.url}${siteConfig.assets.bannerDesktop}`,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      priceRange: '₹999 - ₹2,999',
      currenciesAccepted: 'INR, USD, EUR, GBP',
      paymentAccepted: 'UPI, Bank Transfer, Credit Card',
      knowsLanguage: ['en', 'hi'],
      knowsAbout: [
        'Bespoke Next.js Web Engineering',
        'Custom Responsive UI/UX Architecture',
        'Core Web Vitals Optimization',
        'Search Engine Optimization (SEO)',
        'Answer Engine Optimization (AEO)',
        'Generative Engine Optimization (GEO)',
        'Large Language Model Optimization (LLMO)',
        'Search Experience Optimization (SXO)',
        'Search Everywhere Optimization',
        'Interactive 3D Digital Business Cards',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Website Packages & Modular Add-ons',
        itemListElement: [
          ...PACKAGES.map((pkg) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `${pkg.name} Website Package`,
              description: `${pkg.tagline} ${pkg.scope} Delivery: ${pkg.delivery}.`,
            },
            price: String(pkg.price),
            priceCurrency: 'INR',
            url: `${siteConfig.url}/packages`,
          })),
          ...ADDONS.map((addon) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `${addon.name} Add-on`,
              description: addon.desc,
            },
            price: String(addon.price),
            priceCurrency: 'INR',
            url: `${siteConfig.url}/packages`,
          })),
          {
            '@type': 'Offer',
            name: 'NEWDOMAIN Launch Offer — 40% Off',
            description:
              'Celebrating shivamwebdesigns.online — apply promo code NEWDOMAIN for 40% off your existing or first website package.',
            url: `${siteConfig.url}/packages`,
          },
        ],
      },
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Gujarat' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        contactType: 'customer service',
        areaServed: ['IN', 'US', 'GB', 'AE', 'Worldwide'],
        availableLanguage: ['English', 'Hindi'],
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
      '@type': 'SoftwareApplication',
      '@id': `${siteConfig.url}/#ai`,
      name: 'ShivamWebDesigns AI',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: siteConfig.url,
      description:
        'Built-in studio chat and voice assistant providing instant answers on website packages, modular add-ons, timelines, live projects, promo vouchers, and starting a project.',
      provider: { '@id': `${siteConfig.url}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@type': 'Person',
      '@id': `${siteConfig.url}/#founder`,
      name: 'Shivam Purohit',
      url: `${siteConfig.url}/founder`,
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
        'Answer Engine Optimization (AEO)',
        'Generative Engine Optimization (GEO)',
      ],
      sameAs: [
        founderData.social.linkedin,
        founderData.social.github,
        founderData.social.instagram,
        founderData.social.whatsapp,
      ],
    },
    {
      '@type': 'HowTo',
      '@id': `${siteConfig.url}/#process`,
      name: 'How ShivamWebDesigns Builds a Custom Website',
      description: '4-step bespoke website engineering workflow from strategy through source code handover.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Map the Edge',
          text: 'Analyze business goals, audience, and page structure for clear conversion flow.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Sculpt the Interface',
          text: 'Design monochrome editorial typography, responsive layouts, and interactive UI with zero templates.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Engineer for Speed',
          text: 'Hand-code Next.js, TypeScript, Tailwind CSS, SEO/AEO/GEO metadata, and sub-second Core Web Vitals.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Launch & Handover',
          text: 'Connect custom domain DNS, SSL, analytics, Search Console, and transfer 100% source code ownership.',
        },
      ],
    },
    ...PROJECTS.map((project) => ({
      '@type': 'CreativeWork',
      '@id': `${siteConfig.url}/projects/${project.id}/#work`,
      name: project.title,
      description: project.description,
      url: `${siteConfig.url}/projects/${project.id}`,
      sameAs: project.liveUrl,
      creator: { '@id': `${siteConfig.url}/#organization` },
    })),
    {
      '@type': 'SiteNavigationElement',
      '@id': `${siteConfig.url}/#navigation`,
      name: [
        'Packages',
        'Projects',
        'About Us',
        'Founder',
        'Reviews',
        '3D Business Card',
        'Start a Project',
        'Contact',
        'Search',
      ],
      url: [
        `${siteConfig.url}/packages`,
        `${siteConfig.url}/projects`,
        `${siteConfig.url}/about`,
        `${siteConfig.url}/founder`,
        `${siteConfig.url}/reviews`,
        `${siteConfig.url}/businesscard`,
        `${siteConfig.url}/start-project`,
        `${siteConfig.url}/contact`,
        `${siteConfig.url}/search`,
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
        <style
          dangerouslySetInnerHTML={{
            __html:
              'html,body{margin:0;padding:0;background-color:#080808;color:#ffffff;}',
          }}
        />
        <link
          rel="alternate"
          type="text/plain"
          title="ShivamWebDesigns LLMs.txt"
          href={`${siteConfig.url}/llms.txt`}
        />
        <link
          rel="alternate"
          type="text/plain"
          title="ShivamWebDesigns LLMs Full Specification"
          href={`${siteConfig.url}/llms-full.txt`}
        />
        <link
          rel="sitemap"
          type="application/xml"
          title="ShivamWebDesigns XML Sitemap"
          href={`${siteConfig.url}/sitemap.xml`}
        />
        <link
          rel="search"
          type="application/opensearchdescription+xml"
          title="ShivamWebDesigns Search"
          href={`${siteConfig.url}/opensearch.xml`}
        />
        <link rel="author" href={`${siteConfig.url}/founder`} />
        <link rel="me" href={siteConfig.social.linkedin} />
        <link rel="me" href={siteConfig.social.github} />
        <link rel="me" href={siteConfig.social.instagram} />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7916799992208650"
          crossOrigin="anonymous"
        />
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
