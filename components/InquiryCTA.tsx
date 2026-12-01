import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ChatBubbleSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

export const InquiryCTA: React.FC = () => {
  return (
    <section
      id="final-move"
      className="relative py-14 sm:py-20 lg:py-24 border-t border-[#777777]/25 scroll-mt-24"
    >
      <div className="w-full px-5 sm:px-10 lg:px-14 text-center space-y-5 sm:space-y-6">
        <span className="inline-block text-xs font-mono uppercase tracking-[0.14em] text-[#777777]">
          Ready When You Are
        </span>
        <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#FFFFFF] leading-tight text-balance">
          YOUR NEXT MOVE STARTS HERE.
        </h2>

        <p className="text-base sm:text-lg text-[#777777] max-w-xl mx-auto leading-relaxed">
          Whether launching a new flagship or upgrading an existing website, reach out directly to start your build.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#FFFFFF] text-[#080808] hover:bg-[#FFFFFF]/90 transition-colors text-sm font-medium active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>

          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#080808] border border-[#777777]/40 text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors text-sm font-medium active:scale-[0.98]"
          >
            <ChatBubbleSymbol className="w-4 h-4 text-[#777777]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
