import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0f0f10] text-[#ededed] flex flex-col justify-center items-center px-6 py-16 text-center">
      <div className="max-w-md space-y-5">
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-white">
          Page not found
        </h1>
        <p className="text-sm text-[#a1a1a6] leading-relaxed">
          The page you requested could not be found on ShivamWebDesigns. It may have been moved or retired.
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white text-[#0f0f10] hover:bg-neutral-200 transition-colors text-sm font-medium"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-white/[0.12] text-[#ededed] hover:bg-[#19191b] transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
