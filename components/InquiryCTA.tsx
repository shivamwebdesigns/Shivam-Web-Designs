import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ChatBubbleSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

export const InquiryCTA: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-b border-white/[0.08] bg-[#0f0f10] scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] mb-4 leading-tight text-balance">
          Ready to build a digital experience that moves your business forward
        </h2>

        <p className="text-base sm:text-lg text-[#a1a1a6] max-w-xl mx-auto mb-8 leading-relaxed">
          Whether launching a new flagship or upgrading an existing website, reach out directly to start your build.
        </p>

        {/* Primary & Secondary Contact Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/start-project"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#ededed] text-[#0f0f10] hover:bg-white transition-[background-color,transform] duration-150 text-sm font-medium active:scale-[0.98]"
          >
            <span>Start a project</span>
            <ArrowRightSymbol className="w-4 h-4" />
          </Link>

          {siteConfig.social.whatsapp ? (
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-[background-color,border-color,transform] duration-150 text-sm font-medium active:scale-[0.98]"
            >
              <ChatBubbleSymbol className="w-4 h-4 text-[#34d399]" />
              <span>Chat on WhatsApp</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-[#19191b] border border-white/[0.08] text-[#ededed] hover:bg-[#232325] transition-[background-color,border-color,transform] duration-150 text-sm font-medium active:scale-[0.98]"
            >
              <span>Direct contact</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
