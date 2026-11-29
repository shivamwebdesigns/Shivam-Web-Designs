import React from 'react';
import Link from 'next/link';
import { ArrowRightSymbol, ChatBubbleSymbol } from '@/components/ui/StudioSymbols';
import { siteConfig } from '@/data/siteConfig';

export const InquiryCTA: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-b border-white/[0.08] bg-[#141415] scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#ededed] mb-5 leading-tight text-balance">
          Ready to build a digital experience that moves your business forward
        </h2>

        <p className="text-base sm:text-lg text-[#a1a1a6] max-w-xl mx-auto mb-10 leading-relaxed">
          Whether launching a new company flagship or upgrading an existing website, let&apos;s build something built to earn client trust.
        </p>

        {/* Primary + Secondary CTA (Unslopped Hero/CTA Spec) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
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
              <span>General inquiry</span>
            </Link>
          )}
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-[#85858b]">
          <span>Direct founder access</span>
          <span aria-hidden="true">/</span>
          <span>Zero outsourcing</span>
          <span aria-hidden="true">/</span>
          <span>Fixed-price sprints</span>
          <span aria-hidden="true">/</span>
          <span>Full source ownership</span>
        </div>
      </div>
    </section>
  );
};
