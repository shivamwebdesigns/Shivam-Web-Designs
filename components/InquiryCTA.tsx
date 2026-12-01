import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ChatBubbleSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';
import { SectionChessPiece } from '@/components/chess/SectionChessPiece';

export const InquiryCTA: React.FC = () => {
  return (
    <section
      id="final-move"
      className="relative py-20 sm:py-28 border-t border-white/10 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6">
        <div className="flex justify-center">
          <SectionChessPiece piece="king" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white leading-tight text-balance">
          YOUR NEXT MOVE STARTS HERE.
        </h2>

        <p className="text-base sm:text-lg text-[#D0D0D0] max-w-xl mx-auto leading-relaxed">
          Whether launching a new flagship or upgrading an existing website, reach out directly to start your build.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-white text-black hover:bg-[#F5F5F5] transition-colors text-sm font-medium active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>

          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#111111] border border-white/15 text-white hover:bg-[#1C1C1C] hover:border-white/30 transition-colors text-sm font-medium active:scale-[0.98]"
          >
            <ChatBubbleSymbol className="w-4 h-4 text-[#D0D0D0]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
