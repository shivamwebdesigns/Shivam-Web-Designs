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
      <div className="w-full px-5 sm:px-10 lg:px-14">
        <div className="rounded-3xl border border-[#777777]/30 bg-[#FFFFFF]/[0.02] px-6 py-12 sm:px-12 sm:py-16 lg:py-20 text-center space-y-6">
          <span className="inline-block text-xs font-mono uppercase tracking-[0.16em] text-[#777777]">
            Commission Your Build
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] text-[#FFFFFF] leading-[1.08] max-w-3xl mx-auto text-balance">
            BUILT FOR BRANDS THAT REFUSE TO BLEND IN.
          </h2>

          <p className="text-base sm:text-lg text-[#777777] max-w-2xl mx-auto leading-relaxed">
            From initial architecture to edge deployment, every flagship is hand-coded for sub-second speed, sharp positioning, and complete client ownership. Share your scope and let&apos;s launch something unmistakable.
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
      </div>
    </section>
  );
};
