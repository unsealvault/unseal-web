// components/PricingSection.tsx
// Short home-page pricing: Unseal Points (start with bonus, top up if needed). Details on /pricing.
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from '@/lib/toast';
import { ArrowRight, Check, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollToForm } from '@/lib/scroll-to-form';
import { usePointPackages } from '@/hooks/use-points';
import { usePointsCheckout } from '@/hooks/use-payment';
import { CheckoutStatusNote } from '@/components/checkout-status-note';
import { RefundConsent, useRefundConsent } from '@/components/refund-consent';
import { useUser } from '@/providers/user.provider';

const bonusFeatures = [
  '200 free points when you verify your email (they have a validity period)',
  'Earn 50 more for every friend you refer (they get a bonus too)',
  'Seasonal gifts and a birthday bonus — claim them from your points page',
  'A text letter costs just 20 points; every 10 MB of media adds 20 points',
  'Every letter is encrypted before it is stored',
];

const topUpFeatures = [
  'Pay only for what you use — no subscriptions or recurring fees',
  'Extra points included in every package, and they never expire',
  'Full media: images, audio, video and files',
  'Longer letters and delivery up to 10 years',
  'Stays sealed until your chosen delivery date (unless you unseal it early)',
];

const PricingSection = () => {
  const { packages } = usePointPackages();
  const router = useRouter();
  const { user } = useUser();
  const checkout = usePointsCheckout();
  const consent = useRefundConsent();

  // Buy a package: log in first if needed (same as the pricing page)
  const handleBuy = (packageId: string) => {
    if (!user) {
      toast.info('Please log in to buy points.');
      router.push('/login?redirect=/points');
      return;
    }
    // Buyer must accept the refund terms first
    if (!consent.ensure()) return;
    void checkout.startCheckout(packageId);
  };

  return (
    <section id="pricing" className="relative w-full overflow-hidden border-t border-border/60 bg-background py-16 text-foreground transition-colors duration-300 sm:py-20 lg:py-24 dark:bg-[#07080a] dark:text-[#fbf8f3]">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 size-75 -translate-x-1/2 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/15 sm:h-100 sm:w-100" />

      <div className="page-container relative z-10 flex max-w-6xl flex-col items-center">
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center sm:mb-12 lg:mb-14">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#991b1b] dark:text-rose-400 sm:text-[11px] sm:tracking-[0.25em]">
            Transparent Protocols
          </span>

          <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-5xl dark:text-[#fbf8f3]">
            Start free. <br /> <span className="text-[#991b1b] dark:text-rose-400">Top up when you need more.</span>
          </h2>

          <p className="mx-auto max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Letters are sealed with Unseal Points (100 points = $1). Every new
            account starts with 200 bonus points — enough for 10 text letters. Bonus points work for
            every letter and have a validity period.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:gap-8 md:grid-cols-2">
          {/* Bonus points */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-6 shadow-sm transition-all duration-300 hover:border-zinc-500/40 sm:p-7 dark:bg-white/2.5">
            <div className="space-y-4">
              <div>
                <h3 className="flex items-center gap-2 text-base font-medium text-foreground sm:text-lg">
                  <Gift className="size-4 text-[#991b1b] dark:text-rose-400" />
                  Bonus Points
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                  Free gifts from us — enough to seal your first letters.
                </p>
              </div>

              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="font-serif text-3xl font-bold text-foreground sm:text-4xl dark:text-[#fbf8f3]">
                  200
                </span>
                <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                  / free points on signup
                </span>
              </div>

              <div className="my-3 h-px bg-border/60" />

              <ul className="space-y-2.5 text-[12px] text-muted-foreground sm:text-sm">
                {bonusFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 leading-relaxed">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-1">
              <Link href="/register" className="block">
                <Button
                  type="button"
                  className="group h-10 w-full cursor-pointer border border-border bg-background text-[10px] font-medium uppercase tracking-wider text-foreground transition-all hover:bg-muted sm:text-xs"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Claim your free points</span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Purchased points */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-[#991b1b]/50 bg-card p-6 shadow-xl shadow-[#991b1b]/10 transition-all duration-300 sm:p-7 dark:border-rose-500/40 dark:shadow-[#991b1b]/20">
            <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#991b1b] px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-white shadow-md">
              <Sparkles className="size-2.5" />
              Never Expire
            </span>

            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium text-foreground sm:text-lg">
                  Top-up Packages
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                  Bigger packages come with more extra points.
                </p>
              </div>

              {packages.length > 0 && (
                <div className="grid grid-cols-2 gap-x-2.5 gap-y-3 pt-3">
                  {packages.map((pkg) => {
                    // The $10 package is "Most popular"
                    const isPopular = pkg.priceUsd === 10;

                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        disabled={checkout.isBusy}
                        onClick={() => handleBuy(pkg.id)}
                        aria-label={`Buy ${pkg.name} package for $${pkg.priceUsd}`}
                        className={`group relative cursor-pointer rounded-xl border px-3 pb-2.5 pt-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(153,27,27,0.18)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none ${
                          isPopular
                            ? 'border-[#991b1b]/70 bg-gradient-to-br from-[#991b1b]/15 via-[#991b1b]/5 to-transparent dark:border-rose-400/60 dark:from-rose-500/20 dark:via-rose-500/5'
                            : 'border-border bg-gradient-to-br from-[#991b1b]/[0.06] to-transparent hover:border-[#991b1b]/60 dark:hover:border-rose-400/60'
                        }`}
                      >
                        {isPopular && (
                          <span className="absolute -top-2 left-3 inline-flex items-center gap-1 rounded-full bg-[#991b1b] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white shadow-sm">
                            <Sparkles className="size-2.5" />
                            Most popular
                          </span>
                        )}

                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-[12px] font-bold uppercase tracking-wider text-zinc-950 dark:text-zinc-100">
                            {pkg.name}
                          </span>
                          <span className="font-serif text-xl font-bold leading-none text-[#991b1b] dark:text-rose-400">
                            ${pkg.priceUsd}
                          </span>
                        </span>

                        <span className="mt-2 flex flex-wrap items-center gap-1.5">
                          {pkg.totalPoints.toLocaleString()}
                          <span className="font-mono text-[11px] text-muted-foreground sm:text-xs">
                            points
                          </span>
                          {pkg.extraPoints > 0 && (
                            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                              +{pkg.extraPoints.toLocaleString()} extra
                            </span>
                          )}
                        </span>

                        <ArrowRight className="absolute bottom-2.5 right-2.5 size-3.5 text-[#991b1b] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 dark:text-rose-400" />
                      </button>
                    );
                  })}
                </div>
              )}

              {packages.length > 0 && (
                <p className="text-center text-sm text-muted-foreground">
                  Tap a package to buy it.
                </p>
              )}

              <RefundConsent consent={consent} className="mx-auto mt-4 max-w-xl" />
              <CheckoutStatusNote phase={checkout.phase} onRecheck={checkout.recheck} />

              <div className="my-3 h-px bg-border/60" />

              <ul className="space-y-2.5 text-[12px] text-muted-foreground sm:text-sm">
                {topUpFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 leading-relaxed">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-1">
              <Link href="/pricing" className="block">
                <Button
                  type="button"
                  className="group h-10 w-full cursor-pointer bg-[#991b1b] text-[10px] font-medium uppercase tracking-wider text-white shadow-md shadow-[#991b1b]/30 transition-all hover:bg-[#7f1d1d] sm:text-xs"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>See pricing details</span>
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-center text-[12px] leading-relaxed text-muted-foreground">
          Prices are in USD. Applicable taxes are calculated and shown at
          checkout. Within 14 days, unused purchased points can be refunded; see our{' '}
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