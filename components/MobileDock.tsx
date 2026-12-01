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

export function MobileDock() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '/', icon: StudioFrameSymbol },
    { label: 'Projects', href: '/projects', icon: LayersStackSymbol },
    { label: 'Packages', href: '/packages', icon: PackageCubeSymbol },
    { label: '3D Card', href: '/businesscard', icon: CreditCard3DSymbol },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#080808]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 safe-area-bottom shadow-[0_-12px_36px_rgba(0,0,0,0.85)]"
      aria-label="Mobile Quick Navigation"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[44px] py-1 px-2.5 rounded-xl transition-colors ${
                isActive
                  ? 'text-white bg-[#1C1C1C] font-medium'
                  : 'text-[#777777] hover:text-white'
              }`}
              aria-label={item.label}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono tracking-tight mt-0.5">
                {item.label}
              </span>
            </Link>
          );
        })}

        <Link
          href="/start-project"
          className="flex flex-col items-center justify-center min-h-[44px] py-1 px-3 bg-white hover:bg-[#F5F5F5] text-black rounded-xl transition-colors"
          aria-label="Start a Project"
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <SpeedWaveSymbol className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-mono font-medium tracking-tight mt-0.5">
            Brief
          </span>
        </Link>
      </div>
    </nav>
  );
}
