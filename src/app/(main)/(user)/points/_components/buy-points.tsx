'use client';

import { Check, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CheckoutStatusNote } from '@/components/checkout-status-note';
import { RefundConsent, useRefundConsent } from '@/components/refund-consent';
import { usePointsCheckout } from '@/hooks/use-payment';
import { usePointPackages } from '@/hooks/use-points';

export function BuyPoints() {
  const { packages, isLoading, error } = usePointPackages();
  const checkout = usePointsCheckout();
  const consent = useRefundConsent();

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-semibold tracking-tight">Top up points</h2>
        <p className="text-sm text-muted-foreground">
          Extra points are included in every package and never expire. Taxes are
          shown at checkout.
        </p>
      </div>

      <RefundConsent consent={consent} />
      <CheckoutStatusNote phase={checkout.phase} onRecheck={checkout.recheck} />

      {isLoading && (
        <div className="flex items-center justify-center rounded-xl border border-border bg-card py-10 text-muted-foreground">
          <Loader2 className="size-5 animate-spin text-rose-500" />
        </div>
      )}

      {error && !isLoading && (
        <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((pkg) => {
          const extraPct = pkg.basePoints
            ? Math.round((pkg.extraPoints / pkg.basePoints) * 100)
            : 0;
          const popular = pkg.id === 'plus';

          return (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between gap-4 rounded-xl bg-card p-5 ${
                popular
                  ? 'border-2 border-[#991b1b] shadow-md shadow-[#991b1b]/10 dark:border-red-500'
                  : 'border border-border'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold">{pkg.name}</h3>
                  {extraPct > 0 && (
                    <span className="rounded-full bg-[#991b1b]/10 px-2 py-0.5 text-[11px] font-medium text-[#991b1b] dark:bg-red-400/10 dark:text-red-300">
                      +{extraPct}% extra
                    </span>
                  )}
                </div>
                <div className="font-serif text-3xl font-bold">${pkg.priceUsd}</div>

                <div className="space-y-1 text-xs text-muted-foreground">
                  <div className="text-sm font-semibold tabular-nums text-foreground">
                    {pkg.totalPoints.toLocaleString()} total points
                  </div>
                  <div className="tabular-nums">
                    {pkg.basePoints.toLocaleString()} base + {pkg.extraPoints.toLocaleString()} extra
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="size-3.5 shrink-0 text-[#991b1b] dark:text-red-400" />
                  <span>Never expire · all letter types</span>
                </div>
              </div>

              <Button
                type="button"
                onClick={() => {
                  // Buyer must accept the refund terms first
                  if (consent.ensure()) void checkout.startCheckout(pkg.id);
                }}
                disabled={checkout.isBusy}
                className={`w-full cursor-pointer ${
                  popular
                    ? 'bg-[#991b1b] text-white hover:bg-[#7f1d1d] dark:bg-[#b91c1c] dark:hover:bg-[#dc2626]'
                    : ''
                }`}
                variant={popular ? 'default' : 'outline'}
              >
                {checkout.isBusy ? <Loader2 className="size-4 animate-spin" /> : 'Buy points'}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
