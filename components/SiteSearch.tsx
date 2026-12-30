'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { PACKAGES, ADDONS, FAQS } from '@/data/packages';
import { PROJECTS } from '@/data/projects';
import { ArrowRightSymbol, ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';

interface SearchEntry {
  id: string;
  category: 'Package' | 'Add-on' | 'Offer' | 'Project' | 'FAQ' | 'Page';
  title: string;
  subtitle: string;
  meta?: string;
  href: string;
  external?: boolean;
  keywords: string;
}

const SUGGESTIONS = ['Starter', 'NEWDOMAIN', '₹999', 'AnimeSenpai', '3D Card', 'Ownership', 'Timeline'];

const STUDIO_PAGES: SearchEntry[] = [
  {
    id: 'page-packages',
    category: 'Page',
    title: 'Packages & Pricing',
    subtitle: 'Transparent website packages starting at ₹999 plus modular add-ons and scratch card offers.',
    href: '/packages',
    keywords: 'packages pricing starter growth pro addons cart',
  },
  {
    id: 'page-start-project',
    category: 'Page',
    title: 'Start a Project',
    subtitle: 'Submit a project brief for a custom website build or existing website redesign.',
    href: '/start-project',
    keywords: 'start project hire quote kickoff brief redesign',
  },
  {
    id: 'page-projects',
    category: 'Page',
    title: 'Projects & Case Studies',
    subtitle: 'Production Next.js builds and web applications engineered by ShivamWebDesigns.',
    href: '/projects',
    keywords: 'projects portfolio case studies work demos',
  },
  {
    id: 'page-businesscard',
    category: 'Page',
    title: 'Interactive 3D Business Card',
    subtitle: '360-degree brushed steel digital card with gyroscope motion, QR sharing, and direct vCard contact.',
    href: '/businesscard',
    keywords: '3d business card qr vcard contact share',
  },
  {
    id: 'page-founder',
    category: 'Page',
    title: 'Founder — Shivam Purohit',
    subtitle: 'Direct collaboration with Founder & Creative Director Shivam Purohit in Gujarat, India.',
    href: '/founder',
    keywords: 'founder shivam purohit profile linkedin github gujarat india',
  },
  {
    id: 'page-about',
    category: 'Page',
    title: 'About ShivamWebDesigns',
    subtitle: 'Mission, design philosophy, engineering standards, and zero-template workflow.',
    href: '/about',
    keywords: 'about studio manifesto philosophy performance security',
  },
  {
    id: 'page-seo-strategy',
    category: 'Page',
    title: 'Search Strategy Framework',
    subtitle: 'Educational guide to 15 search and growth disciplines, with best-fit cues and practical starting points.',
    href: '/seo-strategy',
    keywords:
      'technical on-page off-page digital pr local lseo ecommerce international programmatic pseo enterprise geo aeo sxo cro lpo dfo sea ppc seo strategy framework',
  },
  {
    id: 'page-reviews',
    category: 'Page',
    title: 'Client Reviews & REVIEW10 Voucher',
    subtitle: 'Read verified client testimonials or publish your review for 10% off.',
    href: '/reviews',
    keywords: 'reviews testimonials ratings feedback review10',
  },
  {
    id: 'page-contact',
    category: 'Page',
    title: 'Contact Studio',
    subtitle: 'Direct email, WhatsApp (+91 78619 65480), LinkedIn, GitHub, and general enquiry.',
    href: '/contact',
    keywords: 'contact email whatsapp phone support',
  },
];

const PROMO_ENTRIES: SearchEntry[] = [
  {
    id: 'offer-newdomain',
    category: 'Offer',
    title: 'NEWDOMAIN — 40% Off Launch Offer',
    subtitle: 'Valid on your existing website redesign or first custom website build (one promo code per order).',
    meta: '40% Off',
    href: '/packages#welcome-offer',
    keywords: 'newdomain 40% off offer giveaway promo code discount redesign launch',
  },
  {
    id: 'offer-welcome20',
    category: 'Offer',
    title: 'WELCOME20 — Welcome Scratch Card',
    subtitle: 'Scratch the metallic folio on Packages to reveal and claim 20% off.',
    meta: '20% Off',
    href: '/packages#welcome-offer',
    keywords: 'welcome20 scratch card 20% off discount promo',
  },
  {
    id: 'offer-review10',
    category: 'Offer',
    title: 'REVIEW10 — Honest Review Reward',
    subtitle: 'Publish an honest review to unlock a single-use 10% voucher in your cart.',
    meta: '10% Off',
    href: '/reviews#write-review',
    keywords: 'review10 10% off voucher review discount',
  },
];

export function SiteSearch() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateQuery = (value: string) => {
    setQuery(value);
    const trimmed = value.trim();
    const targetUrl = trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search';
    window.history.replaceState(null, '', targetUrl);
  };

  const allEntries = useMemo<SearchEntry[]>(() => {
    const packageEntries: SearchEntry[] = PACKAGES.map((pkg) => ({
      id: `pkg-${pkg.id}`,
      category: 'Package',
      title: `${pkg.name} Package`,
      subtitle: `${pkg.tagline}. ${pkg.scope} · Delivery in ${pkg.delivery}.`,
      meta: `₹${pkg.price.toLocaleString('en-IN')}`,
      href: '/packages#packages',
      keywords: `${pkg.name} ${pkg.tagline} ${pkg.scope} ${pkg.delivery} ${pkg.stackTags.join(' ')} ${pkg.features.join(' ')} ₹${pkg.price}`,
    }));

    const addonEntries: SearchEntry[] = ADDONS.map((addon) => ({
      id: `addon-${addon.id}`,
      category: 'Add-on',
      title: addon.name,
      subtitle: addon.desc,
      meta: `₹${addon.price}${addon.monthly ? '/mo' : ''}`,
      href: '/packages#addons',
      keywords: `${addon.name} ${addon.desc} ${addon.category} ₹${addon.price}`,
    }));

    const projectEntries: SearchEntry[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      category: 'Project',
      title: project.title,
      subtitle: project.description,
      meta: project.tags.slice(0, 2).join(' · '),
      href: `/projects/${project.id}`,
      keywords: `${project.title} ${project.description} ${project.overview} ${project.tags.join(' ')}`,
    }));

    const faqEntries: SearchEntry[] = FAQS.map((faq, index) => ({
      id: `faq-${index}`,
      category: 'FAQ',
      title: faq.q,
      subtitle: faq.a,
      href: '/packages#faq',
      keywords: `${faq.q} ${faq.a}`,
    }));

    return [
      ...packageEntries,
      ...PROMO_ENTRIES,
      ...projectEntries,
      ...addonEntries,
      ...faqEntries,
      ...STUDIO_PAGES,
    ];
  }, []);

  const filteredEntries = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

    return allEntries.filter((entry) => {
      if (activeCategory !== 'All' && entry.category !== activeCategory) {
        return false;
      }
      if (terms.length === 0) return true;
      const haystack = `${entry.title} ${entry.subtitle} ${entry.meta ?? ''} ${entry.keywords}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [allEntries, query, activeCategory]);

  const categories = ['All', 'Package', 'Offer', 'Project', 'Add-on', 'FAQ', 'Page'];

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 min-h-[82vh]">
      <div className="w-full max-w-5xl mx-auto px-5 sm:px-10 space-y-8">
        <div className="space-y-3">
          <h1 data-speakable="true" className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-tight">
            Search ShivamWebDesigns
          </h1>
          <p className="text-sm sm:text-base text-[#8A8A8A] max-w-2xl leading-relaxed">
            Instantly find custom website packages, modular add-ons, promo offers, FAQs, projects, and studio pages.
          </p>
        </div>

        {/* Search Input */}
        <form
          action="/search"
          method="get"
          onSubmit={(e) => e.preventDefault()}
          role="search"
          aria-label="Search ShivamWebDesigns"
          className="relative"
        >
          <label htmlFor="studio-search-input" className="sr-only">
            Search packages, offers, FAQs, and pages
          </label>
          <Search
            className="w-4 h-4 text-[#8A8A8A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="studio-search-input"
            name="q"
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Search packages, NEWDOMAIN, ₹999, FAQs, projects..."
            className="w-full h-14 pl-11 pr-20 rounded-2xl bg-[#141415] border border-white/15 focus:border-white/50 text-sm sm:text-base text-white placeholder:text-[#777777] outline-none transition-colors"
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              onClick={() => updateQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#19191b] hover:bg-white/10 text-xs font-mono text-[#D0D0D0] transition-colors"
            >
              Clear
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center justify-center px-2 py-1 rounded-md bg-[#19191b] border border-white/10 text-[11px] font-mono text-[#8A8A8A] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              /
            </kbd>
          )}
        </form>

        {/* Quick suggestions & Category filters */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#777777] mr-1">Popular:</span>
            {SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => updateQuery(item)}
                className="px-3 py-1.5 rounded-full bg-[#141415] hover:bg-[#19191b] border border-white/10 hover:border-white/30 text-xs text-[#D0D0D0] hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-black'
                      : 'bg-[#141415] text-[#8A8A8A] hover:text-white border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <p className="text-xs font-mono text-[#8A8A8A]">
            {filteredEntries.length} {filteredEntries.length === 1 ? 'result' : 'results'}
            {query.trim() ? ` for “${query.trim()}”` : ''}
          </p>

          {filteredEntries.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#141415] border border-white/10 text-center space-y-4">
              <p className="text-sm text-[#D0D0D0]">
                No direct matches for &ldquo;{query}&rdquo;.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => updateQuery('')}
                  className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-xl bg-[#19191b] border border-white/15 text-xs font-medium text-white hover:border-white/40 transition-colors"
                >
                  Reset Search
                </button>
                <Link
                  href="/start-project"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl bg-white text-black text-xs font-medium hover:bg-white/90 transition-colors"
                >
                  <span>Ask Studio Directly</span>
                  <ArrowRightSymbol className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredEntries.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group p-5 rounded-2xl bg-[#141415] hover:bg-[#19191b] border border-white/10 hover:border-white/35 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#080808] border border-white/10 text-[11px] font-mono text-[#8A8A8A]">
                        {item.category}
                      </span>
                      {item.meta && (
                        <span className="text-xs font-mono text-white">
                          {item.meta}
                        </span>
                      )}
                    </div>
                    <h2 className="text-base font-medium text-white group-hover:text-white flex items-center justify-between gap-2">
                      <span>{item.title}</span>
                      {item.external ? (
                        <ArrowUpRightSymbol className="w-4 h-4 text-[#8A8A8A] group-hover:text-white flex-shrink-0" />
                      ) : (
                        <ArrowRightSymbol className="w-4 h-4 text-[#8A8A8A] group-hover:text-white flex-shrink-0" />
                      )}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#8A8A8A] leading-relaxed line-clamp-3">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
