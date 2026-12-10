// components/points-badge.tsx - Unseal Points balance in the navbar (logged-in regular users). Links to /points.
// Shows a small dot when a bonus offer can be claimed.
'use client';

import Link from 'next/link';
import { Coins } from 'lucide-react';

import { useMyBonusCampaigns, useMyPoints } from '@/hooks/use-points';

export function PointsBadge() {
  const { points } = useMyPoints();
  const { campaigns } = useMyBonusCampaigns();

  const hasClaimable = campaigns.some((c) => c.canClaim);

  return (
    <Link
      href="/points"
      aria-label={
        hasClaimable
          ? 'Unseal Points — bonus offer available to claim'
          : 'Unseal Points'
      }
      className="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-500/20 dark:text-amber-300 sm:h-10"
    >
      <Coins className="size-3.5" />
      <span className="tabular-nums">
        {points ? points.total.toLocaleString() : '—'}
      </span>
      {hasClaimable && (
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-background bg-rose-500" />
      )}
    </Link>
  );
}
