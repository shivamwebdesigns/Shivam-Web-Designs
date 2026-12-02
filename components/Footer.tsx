
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/data/siteConfig';
import { ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';

function StarRow() {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 text-[#FACC15]"
          fill="currentColor"
        >
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  const discoverLinks = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Packages', href: '/packages' },
    { label: 'Founder', href: '/founder' },
    { label: 'Contact', href: '/contact' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'About Us', href: '/about' },
  ];

  const connectLinks = [
    { label: 'Direct Email', href: siteConfig.social.email, external: false },
    { label: 'LinkedIn', href: siteConfig.social.linkedin, external: true },
    { label: 'GitHub', href: siteConfig.social.github, external: true },
    { label: 'Instagram', href: siteConfig.social.instagram, external: true },
    { label: '3D Business Card', href: '/businesscard', external: false },
    { label: 'WhatsApp', href: siteConfig.social.whatsapp, external: true },
  ];

  const linkClass =
    'inline-flex items-center gap-1 min-h-[38px] md:min-h-[30px] text-sm text-[#777777] hover:text-[#FFFFFF] focus-visible:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 rounded transition-colors';

  const actionCard =
    'flex flex-1 items-center justify-between gap-4 p-4 rounded-xl bg-[#080808] border border-[#777777]/30';

  const actionButton =
    'inline-flex shrink-0 items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60 active:scale-95';

  return (
    <footer className="relative z-10 bg-[#080808] border-t border-[#777777]/25 text-[#FFFFFF]">
      <div className="w-full px-5 sm:px-10 lg:px-14 pt-10 sm:pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-6 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group rounded-lg p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/60"
              aria-label="ShivamWebDesigns — Home"
            >
              <Image
                src={siteConfig.assets.logoPng}
                alt="ShivamWebDesigns Monogram"
                width={48}
                height={32}
                className="h-8 w-auto object-contain mix-blend-screen opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <span className="text-sm font-medium text-white tracking-tight">
                {siteConfig.name}
              </span>
            </Link>

            <p className="text-sm text-[#8A8A8A] max-w-md leading-relaxed">
              An independent web engineering studio crafting bespoke, hand-coded digital flagships. Every build is architected from the ground up for sub-second edge performance, editorial clarity, and 100% client-owned source code—with zero templates or agency bloat.
            </p>

            {/* Action cards: stacked on mobile, side by side from sm up */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
              <div className={actionCard}>
                <div className="min-w-0 space-y-0.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8A8A8A] block">
                    Send enquiry
                  </span>
                  <p className="text-sm font-medium text-white">Project or general</p>
                </div>
                <Link
                  href="/contact#send-enquiry"
                  className={`${actionButton} bg-white hover:bg-white/90 text-[#080808]`}
                >
                  <span>Enquire</span>
                  <ArrowUpRightSymbol className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className={actionCard}>
                <div className="min-w-0 space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8A8A8A] block">
                    Leave a review
                  </span>
                  <StarRow />
                  <p className="text-sm font-medium text-white">Get 10% off</p>
                </div>
                <Link
                  href="/reviews"
                  className={`${actionButton} border border-white/30 hover:border-white hover:bg-white/5 text-white`}
                >
                  <span>Review</span>
                  <ArrowUpRightSymbol className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Discover Column */}
          <nav className="col-span-1 md:col-span-3" aria-label="Discover">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white mb-2 md:mb-3 font-medium">
              Discover
            </p>
            <ul>
              {discoverLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect Column */}
          <nav className="col-span-1 md:col-span-3" aria-label="Connect">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white mb-2 md:mb-3 font-medium">
              Connect
            </p>
            <ul>
              {connectLinks.map((item) => {
                const isDirect =
                  item.external ||
                  item.href.startsWith('mailto:') ||
                  item.href.startsWith('tel:');
                return (
                  <li key={item.label}>
                    {isDirect ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className={linkClass}
                      >
                        <span>{item.label}</span>
                        {item.external && (
                          <ArrowUpRightSymbol className="h-3 w-3 opacity-60" />
                        )}
                      </a>
                    ) : (
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom Legal & Action Bar */}
      <div className="border-t border-[#777777]/25 bg-[#080808]">
        <div className="w-full px-5 sm:px-10 lg:px-14 pt-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-[#777777] gap-3 sm:gap-4">
          <p className="text-center sm:text-left order-2 sm:order-1">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-1 order-1 sm:order-2">
            <Link
              href="/privacy"
              className="inline-flex items-center min-h-[40px] md:min-h-[32px] text-[#777777] hover:text-[#FFFFFF] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="inline-flex items-center min-h-[40px] md:min-h-[32px] text-[#777777] hover:text-[#FFFFFF] transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/license"
              className="inline-flex items-center min-h-[40px] md:min-h-[32px] text-[#777777] hover:text-[#FFFFFF] transition-colors"
            >
              License
            </Link>
            <Link
              href="/start-project"
              className="inline-flex items-center min-h-[40px] md:min-h-[32px] text-[#FFFFFF] font-medium transition-colors"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
