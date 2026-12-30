import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightSymbol } from '@/components/ui/StudioSymbols';
import { buildPageMetadata, buildRoutePageJsonLd } from '@/lib/seo';

interface StrategyArea {
  name: string;
  description: string;
}

interface StrategyGroup {
  title: string;
  description: string;
  areas: StrategyArea[];
}

const groups: StrategyGroup[] = [
  {
    title: 'Organic search foundations',
    description:
      'Make useful pages discoverable, relevant, credible, and eligible to appear in the markets they actually serve.',
    areas: [
      {
        name: 'Technical SEO',
        description:
          'Keep crawling, indexing, rendering, canonical URLs, redirects, structured data, and performance healthy. Resolve access and indexation problems before scaling content.',
      },
      {
        name: 'On-Page SEO',
        description:
          'Align each page title, headings, visible copy, links, and media with one clear search intent. Write for the visitor first; use metadata to describe the page accurately.',
      },
      {
        name: 'Off-Page SEO / Digital PR',
        description:
          'Build reputation through relevant editorial coverage, useful partnerships, and genuinely earned references. Prioritize relevance and trust over link volume.',
      },
      {
        name: 'Local SEO (LSEO)',
        description:
          'Help people find a real local business with consistent contact details, an accurate Business Profile, helpful location pages, and policy-compliant review practices. Never invent locations.',
      },
      {
        name: 'International SEO',
        description:
          'Plan market-specific URL structures and genuinely localized content. Use hreflang only when equivalent localized pages exist; do not label one English page as several locales.',
      },
    ],
  },
  {
    title: 'Site models and scale',
    description:
      'Adapt search architecture to catalog size, data quality, business model, and the teams responsible for maintaining it.',
    areas: [
      {
        name: 'eCommerce SEO',
        description:
          'Make category and product discovery clear, keep product details and availability accurate, and manage structured data, filters, and canonical rules so duplicate variants do not overwhelm the index.',
      },
      {
        name: 'Programmatic SEO (pSEO)',
        description:
          'Create pages from reliable structured data only when each page answers a distinct need with useful, original information. Thin location or keyword swaps add URLs, not value.',
      },
      {
        name: 'Enterprise SEO',
        description:
          'Coordinate technical governance, large-site templates, migrations, ownership, and prioritization across teams. At scale, clear change control matters as much as individual fixes.',
      },
    ],
  },
  {
    title: 'AI answers and search experience',
    description:
      'Improve clarity for people and systems that interpret, summarize, or recommend web content without promising placement in any result.',
    areas: [
      {
        name: 'Generative Engine Optimization (GEO)',
        description:
          'Make entities, claims, authorship, and supporting evidence easy to understand and verify. Helpful structure can aid interpretation; it cannot guarantee citations or mentions from generative systems.',
      },
      {
        name: 'Answer Engine Optimization (AEO)',
        description:
          'Answer real audience questions directly, then provide the context and evidence needed to act. Use question-and-answer markup only when the same content is visible on the page.',
      },
      {
        name: 'Search Experience Optimization (SXO)',
        description:
          'Connect the promise in a search result to a fast, accessible page that satisfies the visitor’s intent. Clear navigation and useful next steps matter after the click.',
      },
    ],
  },
  {
    title: 'Conversion, feeds, and paid search',
    description:
      'Treat acquisition and conversion as connected but distinct: measure outcomes honestly and apply channel-specific rules.',
    areas: [
      {
        name: 'Conversion Rate Optimization (CRO)',
        description:
          'Find friction in an important user journey, form a testable hypothesis, and evaluate changes against a meaningful conversion goal and guardrails—not vanity metrics.',
      },
      {
        name: 'Landing Page Optimization (LPO)',
        description:
          'Match a landing page to the visitor’s query or campaign promise. Make the offer, proof, action, and next step easy to understand on every screen size.',
      },
      {
        name: 'Data Feed Optimization (DFO)',
        description:
          'For product catalogs, keep identifiers, titles, categories, pricing, availability, and policy details complete and consistent with the destination pages.',
      },
      {
        name: 'Search Engine Advertising (SEA / PPC)',
        description:
          'Paid search uses campaign structure, budgets, bids, negative keywords, and conversion tracking. Keep it distinct from organic SEO and judge it with paid-channel costs and outcomes.',
      },
    ],
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: 'Search Strategy Framework: 15 SEO & Growth Disciplines',
  description:
    'An educational guide to technical, on-page, local, international, eCommerce, GEO, AEO, CRO, paid search, and 6 other search disciplines—plus when each applies.',
  path: '/seo-strategy',
  keywords: [
    'SEO strategy framework',
    'technical SEO',
    'local SEO',
    'international SEO',
    'eCommerce SEO',
    'programmatic SEO',
    'GEO AEO SXO CRO',
    'search marketing strategy',
  ],
});

export default function SearchStrategyPage() {
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'WebPage',
    name: 'Search Strategy Framework',
    description:
      'An educational framework for selecting relevant organic search, AI-answer, conversion, product-feed, and paid-search disciplines.',
    path: '/seo-strategy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Search Strategy', path: '/seo-strategy' },
    ],
  });

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />

      <section className="border-b border-[#777777]/25 pb-12 pt-28 sm:pb-14 sm:pt-32">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8A8A8A]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                Search Strategy
              </li>
            </ol>
          </nav>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#9A9A9A]">
            Search &amp; growth framework
          </p>
          <h1 className="max-w-4xl text-balance text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            Choose the search disciplines your audience actually needs.
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#B8B8B8] sm:text-lg">
            SEO, AI answers, paid search, and conversion work are related, but they solve different
            problems. This guide explains 15 disciplines and when they are relevant.
          </p>
          <p className="max-w-3xl rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-[#B8B8B8]">
            This is educational strategy content, not a service menu or a promise of package
            deliverables, rankings, traffic, or AI citations. See{' '}
            <Link
              href="/packages"
              className="font-medium text-white underline underline-offset-4 hover:text-[#D0D0D0]"
            >
              current package inclusions
            </Link>{' '}
            for the studio’s actual scope.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="framework-heading">
        <div className="w-full px-5 sm:px-10 lg:px-14 space-y-12 sm:space-y-16">
          <div className="max-w-3xl space-y-3">
            <h2
              id="framework-heading"
              className="text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              A framework, not an acronym checklist
            </h2>
            <p className="text-sm leading-relaxed text-[#9A9A9A] sm:text-base">
              Start with the business goal, audience, market, and website model. Fix technical
              barriers first, then select the content, reputation, experience, and acquisition
              approaches that support that goal. Not every site needs every discipline.
            </p>
          </div>

          {groups.map((group, groupIndex) => (
            <section
              key={group.title}
              aria-labelledby={`strategy-group-${groupIndex}`}
              className="space-y-5"
            >
              <div className="max-w-3xl space-y-2">
                <h2
                  id={`strategy-group-${groupIndex}`}
                  className="text-xl font-medium tracking-tight text-white sm:text-2xl"
                >
                  {group.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#9A9A9A]">{group.description}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.areas.map((area) => (
                  <article
                    key={area.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
                  >
                    <h3 className="text-base font-medium text-white sm:text-lg">{area.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9A9A]">
                      {area.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <div className="flex flex-col items-center gap-3 border-t border-white/10 pt-8 text-center">
            <p className="max-w-2xl text-sm leading-relaxed text-[#9A9A9A]">
              For current website package scope and pricing, use the published packages page.
            </p>
            <Link
              href="/packages"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-medium text-[#080808] transition-colors hover:bg-white/90 active:scale-[0.98]"
            >
              <span>View packages</span>
              <ArrowRightSymbol aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
