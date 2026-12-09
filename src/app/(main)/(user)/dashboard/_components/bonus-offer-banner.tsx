// ড্যাশবোর্ডের ব্যানার: ক্লেইম করার মতো বোনাস অফার থাকলে জানায় (না থাকলে কিছুই দেখায় না)।
'use client';

import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';

import { useMyBonusCampaigns } from '@/hooks/use-points';

export function BonusOfferBanner() {
  const { campaigns } = useMyBonusCampaigns();
  const claimable = campaigns.filter((c) => c.canClaim);

  if (claimable.length === 0) return null;

  const total = claimable.reduce((sum, c) => sum + c.points, 0);
  const first = claimable[0];

  return (
    <Link
      href="/points"
      className="group flex items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 transition-colors hover:bg-amber-500/15 dark:border-amber-500/25"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300">
          <Gift className="size-4" />
        </span>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">
            {claimable.length === 1
              ? `${first.title} — claim ${first.points.toLocaleString()} bonus points`
              : `${claimable.length} bonus offers waiting — ${total.toLocaleString()} points to claim`}
          </div>
          <div className="text-xs text-muted-foreground">
            Offers must be claimed before they end.
          </div>
        </div>
      </div>
      <ArrowRight className="size-4 shrink-0 text-amber-700 transition-transform group-hover:translate-x-0.5 dark:text-amber-300" />
    </Link>
  );
}
