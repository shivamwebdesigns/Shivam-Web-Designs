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
    <footer className="relative z-10 bg-transparent backdrop-blur-sm border-t border-white/15 text-[#D0D0D0]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-14 sm:pt-16 pb-10 sm:pb-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-6 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group rounded-lg p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              aria-label="ShivamWebDesigns | Web Agency — Home"
            >
              <Image
                src={siteConfig.assets.logoPng}
                alt="ShivamWebDesigns Monogram"
                width={52}
                height={34}
                className="h-9 w-auto object-contain brightness-0 invert opacity-85 group-hover:opacity-100 transition-opacity"
              />
              <span className="text-sm font-medium text-white tracking-tight">
                {siteConfig.name} <span className="text-[#777777] font-normal">| Web Agency</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-[#777777] max-w-sm leading-relaxed">
              Every move has a purpose. Every detail has a strategy. Hand-built monochrome digital flagships engineered for clarity and speed.
            </p>
          </div>

          {/* Discover Column */}
          <div className="col-span-1 md:col-span-3">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-white mb-4 font-medium">
              Discover
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {discoverLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center min-h-[32px] text-[#777777] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="col-span-1 md:col-span-3">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-white mb-4 font-medium">
              Connect
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[32px] text-[#777777] hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRightSymbol className="h-3 w-3 opacity-60" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center min-h-[32px] text-[#777777] hover:text-white transition-colors"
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

      {/* Bottom Row with Black Background */}
      <div className="bg-black border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-6 pb-28 md:pb-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-4">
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
              className="inline-flex items-center min-h-[36px] text-white hover:text-[#D0D0D0] font-medium transition-colors"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
