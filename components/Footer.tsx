import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/data/siteConfig';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-neutral-900 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-36 sm:pb-32 lg:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center group transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-lg p-0.5"
              aria-label="ShivamWebDesigns — Home"
            >
              <div className="relative flex items-center">
                <Image
                  src={siteConfig.assets.logoPng}
                  alt="ShivamWebDesigns Bespoke Monogram"
                  width={72}
                  height={48}
                  className="h-10 sm:h-12 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
                />
              </div>
            </Link>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              {siteConfig.supportingText}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <p className="text-xs uppercase tracking-widest font-mono text-neutral-200 mb-4 font-semibold">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Packages &amp; Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Agency
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-white transition-colors">
                  Founder Profile
                </Link>
              </li>
              <li>
                <Link href="/businesscard" className="hover:text-white transition-colors flex items-center">
                  3D Business Card
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <p className="text-xs uppercase tracking-widest font-mono text-neutral-200 mb-4 font-semibold">
              Services
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services#website-design" className="hover:text-white transition-colors">
                  Website Design
                </Link>
              </li>
              <li>
                <Link href="/services#website-development" className="hover:text-white transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services#ui-ux-design" className="hover:text-white transition-colors">
                  UI/UX Architecture
                </Link>
              </li>
              <li>
                <Link href="/services#website-redesign" className="hover:text-white transition-colors">
                  Website Redesign
                </Link>
              </li>
              <li>
                <Link href="/services#landing-page-development" className="hover:text-white transition-colors">
                  Landing Page Funnels
                </Link>
              </li>
              <li>
                <Link href="/services#website-maintenance" className="hover:text-white transition-colors">
                  Website Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Channels & Inquiries */}
          <div>
            <p className="text-xs uppercase tracking-widest font-mono text-neutral-200 mb-4 font-semibold">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.social.email}
                  aria-label="Email ShivamWebDesigns Studio directly"
                  className="hover:text-white transition-colors flex items-center"
                >
                  Direct Email
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ShivamWebDesigns Studio LinkedIn Company Page"
                  className="hover:text-white transition-colors flex items-center"
                >
                  LinkedIn
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ShivamWebDesigns Studio GitHub Organization"
                  className="hover:text-white transition-colors flex items-center"
                >
                  GitHub
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ShivamWebDesigns Studio Instagram Profile"
                  className="hover:text-white transition-colors flex items-center"
                >
                  Instagram
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" />
                </a>
              </li>
              {siteConfig.social.whatsapp && (
                <li>
                  <a
                    href={siteConfig.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with ShivamWebDesigns on WhatsApp"
                    className="hover:text-white transition-colors flex items-center"
                  >
                    WhatsApp
                    <ArrowUpRight className="ml-1 h-3 w-3 opacity-60" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <Link
              href="/review-us"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-mono"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Review Us?</span>
            </Link>
            <Link href="/license" className="hover:text-neutral-300 transition-colors">
              Legal Documentation
            </Link>
            <Link href="/start-project" className="text-white hover:underline font-medium">
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
