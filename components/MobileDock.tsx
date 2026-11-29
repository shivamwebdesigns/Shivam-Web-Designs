'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  StudioFrameSymbol,
  PackageCubeSymbol,
  ProjectsGridSymbol,
  CreditCard3DSymbol,
  ChatBubbleSymbol,
  SpeedWaveSymbol,
} from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

export function MobileDock() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Studio', href: '/', icon: StudioFrameSymbol, isExternal: false },
    { label: 'Packages', href: '/packages', icon: PackageCubeSymbol, isExternal: false },
    { label: 'Projects', href: '/projects', icon: ProjectsGridSymbol, isExternal: false },
    { label: '3D Card', href: '/businesscard', icon: CreditCard3DSymbol, isExternal: false },
    { label: 'WhatsApp', href: siteConfig.contact.whatsapp, icon: ChatBubbleSymbol, isExternal: true },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0f0f10]/95 backdrop-blur-xl border-t border-white/[0.08] px-2 py-2 safe-area-bottom shadow-[0_-12px_36px_rgba(0,0,0,0.75)]"
      aria-label="Mobile Bottom App Dock"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          if (item.isExternal) {
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center min-h-[44px] py-1 px-2 rounded-xl text-[#34d399] hover:bg-[#19191b] transition-[background-color,transform] duration-150 active:scale-[0.96] group"
                aria-label={item.label}
              >
                <div className="w-5 h-5 flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono tracking-tight mt-0.5">
                  {item.label}
                </span>
              </a>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center min-h-[44px] py-1 px-2 rounded-xl transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${
                isActive
                  ? 'text-[#ededed] bg-[#19191b] font-medium'
                  : 'text-[#85858b] hover:text-[#ededed]'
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

        {/* Start Project CTA Button */}
        <Link
          href="/start-project"
          className="flex flex-col items-center justify-center min-h-[44px] py-1 px-3 bg-[#ededed] hover:bg-white text-[#0f0f10] rounded-xl transition-[background-color,transform] duration-150 active:scale-[0.96]"
          aria-label="Start Project Brief"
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
