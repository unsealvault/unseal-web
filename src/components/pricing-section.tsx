// components/PricingSection.tsx
'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollToForm } from '@/lib/scroll-to-form';
import {
  MAX_PAID_YEARS,
  MIN_PAID_YEARS,
  getLetterPrice,
} from '@/lib/letter-pricing';

const PricingSection = () => {
  const [selectedYears, setSelectedYears] = useState<number>(3);

  const vaultPrice = useMemo(
    () => getLetterPrice(selectedYears),
    [selectedYears]
  );

  const freeFeatures = [
    'Schedule delivery up to 2 years ahead',
    '1 Image only (no audio, video, or extra files)',
    'AES-256-GCM encryption with per-letter keys',
    'Deliver to future self or loved ones',
    'No ads and we never sell your data',
  ];

  const vaultFeatures = [
    `Schedule this letter ${selectedYears} years ahead (one-time payment)`,
    'Full media unlocked (Images, Audio, Video, Files)',
    'Automated delivery on your chosen date',
    'Stays sealed until your exact delivery date',
    'Pay once per letter — no subscriptions or recurring fees',
    'Pay while sealing your letter — no account needed',
  ];

  return (
    <section id="pricing" className="relative w-full overflow-hidden border-t border-border/60 bg-background px-4 py-16 text-foreground transition-colors duration-300 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24 dark:bg-[#07080a] dark:text-[#fbf8f3]">
      {/* সিনেমাটিক অ্যাম্বিয়েন্ট গ্লো */}
      <div className="pointer-events-none absolute left-1/2 top-24 size-75 -translate-x-1/2 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/15 sm:h-100 sm:w-100" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center sm:mb-12 lg:mb-14">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#991b1b] dark:text-rose-400 sm:text-[11px] sm:tracking-[0.25em]">
            Transparent Protocols
          </span>

          <h2 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl dark:text-[#fbf8f3]">
            Free up to 2 years. Pay once beyond.
          </h2>

          <p className="mx-auto max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Up to 2 years is completely free with 1 image. Beyond 2 years, add
            $1 per year from $2.99 (3 yrs) up to $9.99 (10 yrs) — a one-time
            payment for each letter. No account required.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {/* Free Tier: Up to 2 Years */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-6 shadow-sm transition-all duration-300 hover:border-zinc-500/40 sm:p-7 dark:bg-white/2.5">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium text-foreground sm:text-lg">
                  Standard Capsule
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                  Completely free for letters scheduled up to 2 years ahead.
                </p>
              </div>

              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="font-serif text-3xl font-bold text-foreground sm:text-4xl dark:text-[#fbf8f3]">
                  $0
                </span>
                <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                  / Free forever (up to 2 yrs)
                </span>
              </div>

              <div className="my-3 h-px bg-border/60" />

              <ul className="space-y-2.5 text-[11px] text-muted-foreground sm:text-xs">
                {freeFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 leading-relaxed"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-1">
              <a href="/" className="block">
                <Button
                  onClick={scrollToForm}
                  type="button"
                  className="group h-10 w-full cursor-pointer border border-border bg-background text-[10px] font-medium uppercase tracking-wider text-foreground transition-all hover:bg-muted sm:text-xs"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Write a Letter</span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Button>
              </a>
            </div>
          </div>

          {/* Paid Tier: 3 to 10 Years (+$1/yr starting at $2.99) */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-[#991b1b]/50 bg-card p-6 shadow-xl shadow-[#991b1b]/10 transition-all duration-300 sm:p-7 dark:border-rose-500/40 dark:shadow-[#991b1b]/20">
            <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#991b1b] px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-white shadow-md">
              <Sparkles className="size-2.5" />
              Pay Per Letter
            </span>

            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium text-foreground sm:text-lg">
                  Extended Capsule ({selectedYears} Years)
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                  Starts at $2.99 for 3 years and increases by $1 per year up to
                  $9.99 for 10 years.
                </p>
              </div>

              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="font-serif text-3xl font-bold text-foreground sm:text-4xl dark:text-[#fbf8f3]">
                  ${vaultPrice.toFixed(2)}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                  / One-time ({selectedYears} yrs)
                </span>
              </div>

              {/* Year Selector Pills (3 to 10 years) */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Select future horizon:</span>
                  <span className="font-mono font-medium text-foreground">
                    {selectedYears} Years (${vaultPrice.toFixed(2)})
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                  {Array.from(
                    { length: MAX_PAID_YEARS - MIN_PAID_YEARS + 1 },
                    (_, idx) => MIN_PAID_YEARS + idx
                  ).map((yr) => {
                    const active = selectedYears === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setSelectedYears(yr)}
                        className={`cursor-pointer rounded-lg border py-1.5 font-mono text-[11px] transition-all ${
                          active
                            ? 'border-[#991b1b] bg-[#991b1b] font-semibold text-white shadow-xs'
                            : 'border-border bg-background/70 text-muted-foreground hover:border-foreground/40 hover:text-foreground'
                        }`}
                      >
                        {yr}y
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="my-3 h-px bg-border/60" />

              <ul className="space-y-2.5 text-[11px] text-muted-foreground sm:text-xs">
                {vaultFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 leading-relaxed"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-1">
              <a href="/" className="block">
                <Button
                  type="button"
                  onClick={scrollToForm}
                  className="group h-10 w-full cursor-pointer bg-[#991b1b] text-[10px] font-medium uppercase tracking-wider text-white shadow-md shadow-[#991b1b]/30 transition-all hover:bg-[#7f1d1d] sm:text-xs"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>
                      {`Write a Letter — pay $${vaultPrice.toFixed(2)} when you seal`}
                    </span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Button>
              </a>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-[11px] leading-relaxed text-muted-foreground">
          Prices are in USD. Applicable taxes are calculated and shown at
          checkout. See our{' '}
          <a href="/refund" className="underline underline-offset-4">
            Refund Policy
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default PricingSection;