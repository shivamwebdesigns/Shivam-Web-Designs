import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/data/siteConfig';
import { ArrowUpRightSymbol } from '@/components/ui/StudioSymbols';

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

  return (
    <footer className="relative z-10 bg-[#080808] border-t border-white/[0.08] text-[#D0D0D0]">
      <div className="w-full px-5 sm:px-10 lg:px-14 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-6 space-y-4">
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
            <p className="text-xs sm:text-sm text-[#777777] max-w-xs leading-relaxed">
              Custom-crafted websites designed for speed, clarity, and lasting digital presence.
            </p>
            <div className="pt-2">
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl bg-[#080808] border border-[#777777]/30">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#777777] block">
                    Send Enquiry
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-[#FFFFFF]">
                    Project or General Inquiry
                  </p>
                </div>
                <Link
                  href="/contact#send-enquiry"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF]/90 text-[#080808] text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <span>Send enquiry</span>
                  <ArrowUpRightSymbol className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Discover Column */}
          <div className="col-span-1 md:col-span-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FFFFFF] mb-3.5 font-medium">
              Discover
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {discoverLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[30px] text-[#888888] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="col-span-1 md:col-span-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FFFFFF] mb-3.5 font-medium">
              Connect
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[30px] text-[#888888] hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRightSymbol className="h-3 w-3 opacity-60" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center min-h-[30px] text-[#888888] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Action Bar */}
      <div className="border-t border-white/[0.08] bg-[#080808]">
        <div className="w-full px-5 sm:px-10 lg:px-14 pt-5 pb-28 md:pb-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-4">
          <p className="text-center sm:text-left">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5 sm:gap-7">
            <Link
              href="/reviews"
              className="inline-flex items-center min-h-[36px] text-[#D0D0D0] hover:text-white transition-colors"
            >
              Review Us
            </Link>
            <Link
              href="/license"
              className="inline-flex items-center min-h-[36px] text-[#777777] hover:text-white transition-colors"
            >
              Legal Documentation
            </Link>
            <Link
              href="/start-project"
              className="inline-flex items-center min-h-[36px] text-[#FFFFFF] hover:text-[#FFFFFF] font-medium transition-colors"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
