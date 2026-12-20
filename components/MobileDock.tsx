'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  StudioFrameSymbol,
  LayersStackSymbol,
  PackageCubeSymbol,
  ChatBubbleSymbol,
  SparkAiSymbol,
} from '@/components/ui/StudioSymbols';

type DockItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  // Extra route prefixes that should also light up this item
  match?: string[];
  // Button action instead of route navigation
  isAction?: boolean;
  // Highlighted CTA pill in the dock
  isFeatured?: boolean;
};

const navItems: DockItem[] = [
  { label: 'Home', href: '/', icon: StudioFrameSymbol },
  { label: 'Projects', href: '/projects', icon: LayersStackSymbol },
  { label: 'Packages', href: '/packages', icon: PackageCubeSymbol, match: ['/pricing'] },
  { label: 'Contact', href: '/contact', icon: ChatBubbleSymbol },
  { label: 'SWD AI', href: '#swd-ai', icon: SparkAiSymbol, isAction: true, isFeatured: true },
];

const itemBase =
  'flex flex-1 min-w-0 flex-col items-center justify-center gap-1 min-h-[48px] py-1.5 px-1 rounded-xl transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60';

export function MobileDock() {
  const pathname = usePathname() ?? '';

  const isActiveRoute = (href: string, match: string[] = []) => {
    if (href.startsWith('#')) return false;
    if (href === '/') return pathname === '/';
    return [href, ...match].some(
      (p) => pathname === p || pathname.startsWith(`${p}/`)
    );
  };

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#080808]/95 backdrop-blur-md border-t border-white/10 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-12px_36px_rgba(0,0,0,0.85)] transform-gpu"
      aria-label="Mobile Quick Navigation"
    >
      <div className="flex items-stretch justify-between max-w-lg mx-auto gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveRoute(item.href, item.match);
          const className = `${itemBase} ${
            item.isFeatured
              ? 'bg-white hover:bg-[#F5F5F5] text-[#080808] font-medium shadow-[0_4px_14px_rgba(255,255,255,0.12)]'
              : isActive
              ? 'text-white bg-[#1C1C1C] font-medium'
              : 'text-[#8A8A8A] hover:text-white'
          }`;
          const content = (
            <>
              <span className="flex h-5 w-5 items-center justify-center">
                <Icon className="h-5 w-5" />
              </span>
              <span className="w-full truncate text-center text-[11px] font-mono leading-none tracking-tight">
                {item.label}
              </span>
            </>
          );

          return item.isAction ? (
            <button
              key={item.label}
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('swd-open-ai'))}
              aria-label="Open ShivamWebDesigns AI Assistant"
              className={className}
            >
              {content}
            </button>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={className}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
