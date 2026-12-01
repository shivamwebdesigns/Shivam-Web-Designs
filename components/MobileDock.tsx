'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  StudioFrameSymbol,
  LayersStackSymbol,
  PackageCubeSymbol,
  CreditCard3DSymbol,
  SpeedWaveSymbol,
} from '@/components/ui/StudioSymbols';

type DockItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  // Extra route prefixes that should also light up this item
  match?: string[];
  // Static files (public/*.html) must be a plain anchor, not a client-side Link
  isStatic?: boolean;
};

const navItems: DockItem[] = [
  { label: 'Home', href: '/', icon: StudioFrameSymbol },
  { label: 'Projects', href: '/projects', icon: LayersStackSymbol },
  { label: 'Packages', href: '/packages', icon: PackageCubeSymbol, match: ['/pricing'] },
  { label: '3D Card', href: '/businesscard', icon: CreditCard3DSymbol, isStatic: true },
];

const itemBase =
  'flex flex-1 min-w-0 flex-col items-center justify-center gap-0.5 min-h-[48px] py-1.5 px-1 rounded-xl transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60';

export function MobileDock() {
  const pathname = usePathname() ?? '';

  const isActiveRoute = (href: string, match: string[] = []) => {
    if (href === '/') return pathname === '/';
    return [href, ...match].some(
      (p) => pathname === p || pathname.startsWith(`${p}/`)
    );
  };

  const briefActive = isActiveRoute('/start-project');

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#080808]/95 backdrop-blur-xl border-t border-white/10 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-12px_36px_rgba(0,0,0,0.85)]"
      aria-label="Mobile Quick Navigation"
    >
      <div className="flex items-stretch justify-between max-w-lg mx-auto gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveRoute(item.href, item.match);
          const className = `${itemBase} ${isActive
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

          return item.isStatic ? (
            <a
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={className}
            >
              {content}
            </a>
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

        <Link
          href="/start-project"
          aria-current={briefActive ? 'page' : undefined}
          aria-label="Start a Project"
          className={`${itemBase} bg-white hover:bg-[#F5F5F5] text-black font-medium`}
        >
          <span className="flex h-5 w-5 items-center justify-center">
            <SpeedWaveSymbol className="h-5 w-5" />
          </span>
          <span className="w-full truncate text-center text-[11px] font-mono leading-none tracking-tight">
            Brief
          </span>
        </Link>
      </div>
    </nav>
  );
}