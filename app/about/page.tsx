import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightSymbol, CheckSealSymbol } from '@/components/ui/StudioSymbols';
import { founderData } from '@/data/founder';
import { buildPageMetadata, buildRoutePageJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Why ShivamWebDesigns was created, our mission, vision, design philosophy, working principles, and why founders partner with us.',
  path: '/about',
  keywords: [
    'about ShivamWebDesigns',
    'independent web studio India',
    'bespoke Next.js agency',
    'Shivam Purohit studio',
  ],
});

/* ---------- Shared style tokens (single place to tweak the look) ---------- */
const SECTION = 'border-b border-[#777777]/25 py-12 sm:py-16 lg:py-20';
const CONTAINER = 'w-full px-5 sm:px-10 lg:px-14';
const CARD =
  'rounded-2xl border border-[#777777]/30 bg-[#FFFFFF]/[0.02] transition-colors hover:border-[#777777]/60';
// #777777 on #080808 is ~4.4:1 (fails WCAG AA for small text). #9A9A9A is ~7:1.
const MUTED = 'text-[#9A9A9A]';
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]';

/* ---------- Content ---------- */
const statements = [
  {
    label: 'Mission',
    title: 'Build digital flagships that earn trust immediately',
    body: 'Engineer fast, custom-designed websites that look credible from the first visit and turn visitor attention into real business inquiries.',
    points: ['Hand-built code for every project', 'Fast on mobile, tested on real devices'],
  },
  {
    label: 'Vision',
    title: 'An independent standard for clarity and ownership',
    body: 'Set an honest benchmark for independent web studios, where restrained design, transparent pricing, and full client ownership are the default.',
    points: ['Long-term technical reliability', 'You own the source code and domain'],
  },
];

const reasons = [
  {
    title: 'Work directly with the founder',
    desc: 'Strategy, interface design, and frontend engineering are done by one person. No account managers, no junior handoffs.',
  },
  {
    title: 'No templates',
    desc: 'Every site is built from scratch for your brand, so it loads fast and looks like nobody else’s.',
  },
  {
    title: 'Fixed, transparent pricing',
    desc: 'Clear scope, clear timeline, and full source code ownership from day one. No surprise retainers.',
  },
  {
    title: 'Every element has a job',
    desc: 'Like a move in chess, each part of the page exists to guide attention, build trust, and bring in inquiries.',
  },
];

export default function AboutPage() {
  const principles = founderData?.philosophy?.principles ?? [];
  const pageJsonLd = buildRoutePageJsonLd({
    pageType: 'AboutPage',
    name: 'About ShivamWebDesigns',
    description:
      'Why ShivamWebDesigns was created, our mission, vision, design philosophy, working principles, and why founders partner with us.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
    extra: {
      mainEntity: { '@id': 'https://shivamwebdesigns.online/#organization' },
    },
  });

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd }}
      />
      {/* Header */}
      <section className="border-b border-[#777777]/25 pb-12 pt-28 sm:pb-14 sm:pt-32">
        <div className={`${CONTAINER} space-y-4`}>
          <h1 className="max-w-4xl text-balance text-[clamp(1.75rem,5vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#FFFFFF]">
            Why ShivamWebDesigns was created
          </h1>
          <p className={`max-w-3xl text-base leading-relaxed sm:text-lg ${MUTED}`}>
            Too many businesses settle for slow, cookie-cutter templates that look like their
            competitors. ShivamWebDesigns is an independent studio focused on strategic design,
            clean monochrome visuals, and fast, carefully built frontends.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={SECTION} aria-label="Mission and vision">
        <div className={`${CONTAINER} grid grid-cols-1 gap-6 md:grid-cols-2`}>
          {statements.map((s) => (
            <article
              key={s.label}
              className={`${CARD} flex flex-col justify-between gap-6 p-6 sm:p-8`}
            >
              <div className="space-y-3">
                <p className={`text-sm font-medium ${MUTED}`}>{s.label}</p>
                <h2 className="text-2xl font-medium tracking-tight text-[#FFFFFF]">{s.title}</h2>
                <p className={`text-sm leading-relaxed sm:text-base ${MUTED}`}>{s.body}</p>
              </div>
              <ul className="space-y-2.5 border-t border-[#777777]/20 pt-4 text-sm text-[#FFFFFF]/90">
                {s.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckSealSymbol
                      aria-hidden="true"
                      className="h-4 w-4 flex-shrink-0 text-[#FFFFFF]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Design philosophy */}
      {principles.length > 0 && (
        <section className={SECTION} aria-labelledby="philosophy-heading">
          <div className={`${CONTAINER} space-y-8 sm:space-y-10`}>
            <h2
              id="philosophy-heading"
              className="max-w-3xl text-balance text-2xl font-medium leading-snug tracking-tight text-[#FFFFFF] sm:text-3xl"
            >
              Built from first principles: no shortcuts, clear visual hierarchy, and software made
              to last.
            </h2>

            <ul className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
              {principles.map((p) => (
                <li key={p.headline} className={`${CARD} space-y-2.5 p-6`}>
                  <h3 className="text-lg font-medium text-[#FFFFFF]">{p.headline}</h3>
                  <p className={`text-sm leading-relaxed sm:text-base ${MUTED}`}>{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Why clients choose us */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="reasons-heading">
        <div className={`${CONTAINER} space-y-8 sm:space-y-10`}>
          <h2
            id="reasons-heading"
            className="text-2xl font-medium tracking-tight text-[#FFFFFF] sm:text-3xl"
          >
            Why clients choose ShivamWebDesigns
          </h2>

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <li key={r.title} className={`${CARD} space-y-2 p-5 sm:p-6`}>
                <h3 className="text-base font-medium text-[#FFFFFF]">{r.title}</h3>
                <p className={`text-sm leading-relaxed ${MUTED}`}>{r.desc}</p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:items-center">
            <Link
              href="/start-project"
              className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] px-6 text-sm font-medium text-[#080808] transition-colors hover:bg-[#FFFFFF]/90 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:w-auto ${FOCUS}`}
            >
              <span>Start a project</span>
              <ArrowRightSymbol aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/founder"
              className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#777777]/40 bg-[#080808] px-6 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:w-auto ${FOCUS}`}
            >
              <span>Meet the founder</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}