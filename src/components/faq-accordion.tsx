'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  HelpCircle,
  MessageSquareQuote,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: '01',
    question: 'Can anyone at Unseal read my letters?',
    answer:
      'Not as part of normal operation. Each letter is encrypted with its own unique key before being stored, and the master keys are kept separately from the database so a leaked database or backup alone cannot expose your words. Because the service manages the keys required to wrap and unwrap them, it can technically decrypt a letter—doing so only to deliver it to you or the recipient after the delivery date, or to publish a letter you marked public.',
  },
  {
    id: '02',
    question: 'What if my destination email changes in the future?',
    answer:
      'You can sign in to your account before the scheduled delivery date to update the recipient email address (this costs a small number of points; see Pricing). Once a letter is delivered, its recipient address can no longer be changed.',
  },
  {
    id: '03',
    question: 'Can I cancel or delete a letter?',
    answer:
      'Yes. You can sign in and permanently delete a letter at any time, before or after its delivery date. This removes the letter text, its key data and any pending delivery email from our database. The attached files are also deleted from our file-storage provider, and points already spent are not refunded.',
  },
  {
    id: '04',
    question: 'How do Public Letters work?',
    answer:
      'If you set visibility to "Public, Anonymous", your letter will be unsealed on the public page on its scheduled delivery date without revealing your identity. You can also make a private letter public after sealing it for free, and switch a public letter back to private later for 50 points. A public letter becomes visible on the public page once it has been unsealed.',
  },
  {
    id: '05',
    question: 'How far into the future can I seal a letter?',
    answer:
      'You can schedule a letter for any future date up to 10 years ahead. Sealing a letter uses Unseal Points, and new accounts get free bonus points to start. See the Pricing page for details. Once sealed, the delivery date cannot be changed, except that the sender can unseal the letter early for a small points fee, which cannot be undone.',
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  };

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden border-t border-border/60 bg-background py-16 text-foreground transition-colors duration-300 sm:py-20 lg:py-24 dark:bg-[#07080a] dark:text-[#fbf8f3]"
    >
      <div className="pointer-events-none absolute -left-45 top-1/3 h-90 w-90 rounded-full bg-[#991b1b]/5 blur-[130px] dark:bg-red-950/15" />

      <div className="page-container relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-5 lg:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 px-3 py-1 text-[10px] font-mono tracking-wider text-[#991b1b] dark:text-rose-400 sm:text-xs">
            <HelpCircle className="size-3.5" />
            <span>KNOWLEDGE BASE</span>
          </div>

          <h2 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl dark:text-[#fbf8f3]">
            Frequently Asked
            <br className="hidden sm:inline" /> Questions
          </h2>

          <p className="max-w-md text-xs font-normal leading-relaxed text-muted-foreground sm:text-sm">
            Everything you need to know about letter encryption,
            time-lock protocols, and cryptographic keys.
          </p>

          <div className="max-w-md space-y-3 rounded-2xl border border-border/70 bg-card/60 p-5 shadow-xs backdrop-blur-sm sm:p-6">
            <div className="flex items-center gap-3 text-[#991b1b] dark:text-rose-400">
              <MessageSquareQuote className="size-5" />
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider sm:text-xs">
                Still have questions?
              </span>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Have questions about how this works? Reach out to our team directly.
            </p>

            <Button
              variant="outline"
              size="sm"
              className="h-9 cursor-pointer rounded-full px-4 text-xs font-mono"
            >
              <Link href="mailto:support@unseal.com" target="_blank" rel="noopener noreferrer">
                Contact Support
              </Link>
            </Button>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen
                    ? 'border-[#991b1b]/50 bg-card shadow-lg shadow-[#991b1b]/5 dark:border-rose-500/40'
                    : 'border-border/70 bg-card/40 hover:border-border'
                  }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer select-none items-center justify-between gap-3 px-4 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                    <span className="shrink-0 font-mono text-[10px] font-semibold text-[#991b1b] dark:text-rose-400 sm:text-xs">
                      {faq.id}
                    </span>

                    <span className="text-sm font-medium tracking-tight text-foreground sm:text-base">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 ${isOpen
                        ? 'rotate-180 border-[#991b1b]/30 bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400'
                        : 'text-muted-foreground'
                      }`}
                  >
                    <ChevronDown className="size-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-border/40 px-4 pb-5 pt-4 pl-12 sm:px-6 sm:pb-6 sm:pl-16">
                    <p className="text-xs font-normal leading-relaxed text-muted-foreground sm:text-sm">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })} 
        </div>
      </div>
    </section>
  );
};

export default FaqSection;