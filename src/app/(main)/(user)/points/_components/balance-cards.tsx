'use client';

import { Coins, Gift, Wallet } from 'lucide-react';

import { useMyPoints } from '@/hooks/use-points';

function formatDate(iso?: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const CARD = 'rounded-xl border border-border bg-card p-5';
const LABEL = 'text-xs font-mono uppercase tracking-wider text-muted-foreground';

export function BalanceCards() {
  const { points, isLoading, error } = useMyPoints();
  const ready = !isLoading && !error && !!points;
  const expires = formatDate(points?.bonusExpiresAt);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={CARD}>
          <div className={`${LABEL} flex items-center gap-1.5`}>
            <Wallet className="size-3.5" /> Purchased
          </div>
          <div className="mt-1.5 text-3xl font-semibold tabular-nums">
            {ready ? points.purchased.toLocaleString() : '—'}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            Includes package extras. Never expire.
          </div>
        </div>

        <div className={CARD}>
          <div className={`${LABEL} flex items-center gap-1.5`}>
            <Gift className="size-3.5" /> Bonus
          </div>
          <div className="mt-1.5 text-3xl font-semibold tabular-nums">
            {ready ? points.bonus.toLocaleString() : '—'}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {ready && points.bonus > 0 && expires
              ? `Next expiry: ${expires}`
              : 'Welcome, referral and seasonal gifts.'}
          </div>
        </div>

        <div className="rounded-xl border border-[#991b1b]/30 bg-[#991b1b]/5 p-5 dark:border-rose-500/30 dark:bg-rose-500/5">
          <div className={`${LABEL} flex items-center gap-1.5`}>
            <Coins className="size-3.5" /> Total
          </div>
          <div className="mt-1.5 text-3xl font-semibold tabular-nums text-[#991b1b] dark:text-rose-400">
            {ready ? points.total.toLocaleString() : '—'}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            100 points = $1
          </div>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Bonus points work for every letter, just like purchased points: any length,
        any attachments and any delivery date up to 10 years. Bonus points expire, so
        they are used first.
      </p>
    </div>
  );
}
