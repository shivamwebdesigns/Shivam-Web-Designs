import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/data/siteConfig';
import { StarSymbol } from '@/components/ui/StudioSymbols';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Packages', href: '/packages' },
    { label: 'About & Founder', href: '/about' },
    { label: '3D Card', href: '/businesscard' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-[#0f0f10] border-t border-white/[0.08] text-[#a1a1a6]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-10 pb-28 md:pb-12">
        {/* Top Row: Minimal Brand + Essential Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3.5 max-w-md">
            <Link
              href="/"
              className="inline-flex items-center flex-shrink-0 rounded-lg p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              aria-label="ShivamWebDesigns — Home"
            >
              <Image
                src={siteConfig.assets.logoPng}
                alt="ShivamWebDesigns Monogram"
                width={54}
                height={36}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm text-[#85858b] leading-snug">
              Independent studio crafting fast, bespoke digital flagships.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2 text-xs sm:text-sm"
          >
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[36px] inline-flex items-center text-[#a1a1a6] hover:text-[#ededed] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            {siteConfig.social.whatsapp && (
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] inline-flex items-center text-[#34d399] hover:text-[#4cc38a] transition-colors"
              >
                WhatsApp
              </a>
            )}
          </nav>
        </div>

        {/* Bottom Legal & Review Row */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between text-xs text-[#85858b] gap-4">
          <p className="text-center md:text-left">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-5">
            <Link
              href="/review-us"
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-[#34d399] hover:text-[#4cc38a] transition-[background-color,color,transform] duration-150 font-medium active:scale-[0.98]"
            >
              <StarSymbol filled className="w-3.5 h-3.5 text-[#34d399]" />
              <span>Review Us?</span>
            </Link>
            <Link
              href="/privacy"
              className="min-h-[38px] inline-flex items-center hover:text-[#ededed] transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="min-h-[38px] inline-flex items-center hover:text-[#ededed] transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/license"
              className="min-h-[38px] inline-flex items-center hover:text-[#ededed] transition-colors"
            >
              Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
