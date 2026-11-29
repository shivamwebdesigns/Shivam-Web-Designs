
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
    { label: 'Contact & Review', href: '/contact' },
  ];

  const socialLinks = [
    { label: 'Direct Email', href: siteConfig.social.email, external: false },
    { label: 'LinkedIn', href: siteConfig.social.linkedin, external: true },
    { label: 'GitHub', href: siteConfig.social.github, external: true },
    { label: 'Instagram', href: siteConfig.social.instagram, external: true },
    { label: '3D Business Card', href: '/businesscard', external: false },
    ...(siteConfig.social.whatsapp
      ? [{ label: 'WhatsApp', href: siteConfig.social.whatsapp, external: true }]
      : []),
  ];

  const mutedText = '#a1a1a6';
  const brightText = '#ededed';

  return (
    <footer
      className="relative z-20 isolate w-full border-t border-white/[0.08] bg-[#0f0f10]"
      style={{ color: mutedText }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-12 pb-28 sm:px-8 sm:pt-16 md:pb-12">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12 md:gap-10">

          {/* Brand */}
          <div className="col-span-2 space-y-4 md:col-span-6">
            <Link
              href="/"
              aria-label="ShivamWebDesigns — Home"
              className="inline-flex items-center rounded-lg p-0.5"
            >
              <Image
                src={siteConfig.assets.logoPng}
                alt="SWD Monogram"
                width={56}
                height={38}
                className="h-10 w-auto object-contain brightness-0 invert opacity-80"
              />
            </Link>

            <p
              className="max-w-sm text-xs leading-relaxed sm:text-sm"
              style={{ color: mutedText }}
            >
              {siteConfig.supportingText}
            </p>
          </div>

          {/* Studio Navigation */}
          <div className="col-span-1 md:col-span-3">
            <p
              className="mb-4 font-mono text-xs font-medium"
              style={{ color: brightText }}
            >
              Studio
            </p>

            <ul className="space-y-2.5">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex py-0.5 text-xs transition-colors hover:text-white sm:text-sm"
                    style={{ color: mutedText }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="col-span-1 md:col-span-3">
            <p
              className="mb-4 font-mono text-xs font-medium"
              style={{ color: brightText }}
            >
              Connect
            </p>

            <ul className="space-y-2.5">
              {socialLinks.map((item) => {
                const isWhatsApp = item.label === 'WhatsApp';
                const isBusinessCard = item.label === '3D Business Card';

                const linkClass =
                  'inline-flex items-center gap-1 py-0.5 text-xs transition-colors hover:text-white sm:text-sm';

                const linkStyle = {
                  color: isWhatsApp ? '#34d399' : mutedText,
                };

                return (
                  <li key={item.label}>
                    {isBusinessCard ? (
                      <Link
                        href={item.href}
                        className={linkClass}
                        style={linkStyle}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRightSymbol className="h-3 w-3 shrink-0 opacity-60" />
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        {...(item.external
                          ? {
                              target: '_blank',
                              rel: 'noopener noreferrer',
                            }
                          : {})}
                        className={linkClass}
                        style={linkStyle}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRightSymbol className="h-3 w-3 shrink-0 opacity-60" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs sm:mt-12 sm:flex-row">

          {/* Copyright */}
          <p
            className="text-center sm:text-left"
            style={{ color: mutedText }}
          >
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end sm:gap-6">

            {/* Review Link */}
            <Link
              href="/contact?tab=review"
              className="inline-flex min-h-[38px] items-center gap-1.5 font-medium transition-colors hover:text-white"
              style={{ color: '#34d399' }}
            >
              <StarSymbol filled className="h-3.5 w-3.5" />
              <span>Review Us?</span>
            </Link>

            {/* Legal */}
            <Link
              href="/license"
              className="inline-flex min-h-[38px] items-center transition-colors hover:text-white"
              style={{ color: mutedText }}
            >
              Legal Documentation
            </Link>

            {/* Start Project */}
            <Link
              href="/start-project"
              className="inline-flex min-h-[38px] items-center font-medium transition-colors hover:text-white"
              style={{ color: brightText }}
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
