import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/data/siteConfig';
import { ArrowUpRightSymbol, StarSymbol } from '@/components/ui/StudioSymbols';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: 'Home', href: '/' },
    { label: 'Packages', href: '/packages' },
    { label: 'About', href: '/about' },
    { label: 'Founder', href: '/founder' },
    { label: '3D Business Card', href: '/businesscard' },
    { label: 'Contact & Review', href: '/contact' },
  ];

  const socialLinks = [
    { label: 'Direct Email', href: siteConfig.social.email, external: false },
    { label: 'LinkedIn', href: siteConfig.social.linkedin, external: true },
    { label: 'GitHub', href: siteConfig.social.github, external: true },
    { label: 'Instagram', href: siteConfig.social.instagram, external: true },
    ...(siteConfig.social.whatsapp
      ? [{ label: 'WhatsApp', href: siteConfig.social.whatsapp, external: true }]
      : []),
  ];

  return (
    <footer className="bg-[#0f0f10] border-t border-white/[0.08] text-[#a1a1a6]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 sm:pt-16 pb-28 md:pb-12">
        {/* Balanced Minimal 3-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-6 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group rounded-lg p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              aria-label="ShivamWebDesigns — Home"
            >
              <Image
                src={siteConfig.assets.logoPng}
                alt="ShivamWebDesigns Monogram"
                width={56}
                height={38}
                className="h-9 sm:h-10 w-auto object-contain transition-opacity duration-150 group-hover:opacity-90 brightness-0 invert opacity-75"
              />
              <span className="text-sm font-medium text-[#ededed] tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-[#85858b] max-w-sm leading-relaxed">
              {siteConfig.supportingText}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1 md:col-span-3">
            <p className="text-xs font-mono text-[#ededed] mb-4 font-medium">
              Studio
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-[#85858b] hover:text-[#ededed] transition-colors py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels Column */}
          <div className="col-span-1 md:col-span-3">
            <p className="text-xs font-mono text-[#ededed] mb-4 font-medium">
              Connect
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className={`inline-flex items-center gap-1 transition-colors py-0.5 ${item.label === 'WhatsApp'
                        ? 'text-[#34d399] hover:text-[#4cc38a]'
                        : 'text-[#85858b] hover:text-[#ededed]'
                      }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRightSymbol className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal, Review & Project Link Row */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-xs text-[#85858b] gap-4">
          <p className="text-center sm:text-left">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
            <Link
              href="/contact?tab=review"
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-[#34d399] hover:text-[#4cc38a] transition-[background-color,color,transform] duration-150 font-medium active:scale-[0.98]"
            >
              <StarSymbol filled className="w-3.5 h-3.5 text-[#34d399]" />
              <span>Review Us?</span>
            </Link>
            <Link
              href="/license"
              className="min-h-[38px] inline-flex items-center hover:text-[#ededed] transition-colors"
            >
              Legal Documentation
            </Link>
            <Link
              href="/start-project"
              className="min-h-[38px] inline-flex items-center text-[#ededed] hover:text-white font-medium"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
