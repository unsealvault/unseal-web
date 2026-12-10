// Only shows what needs user action: log in, or not enough points.
// Cost and balance now appear on the seal button (Seal This Letter · N pts).
'use client';

import Link from 'next/link';

import type { SpendPreview } from '@/lib/letter-pricing';
import type { MyPoints } from '@/types';

interface PointsCostSummaryProps {
  isLoggedIn: boolean;
  balance: MyPoints | null;
  spend: SpendPreview | null;
  /** Message when file count/size limits are exceeded */
  limitError?: string | null;
}

const WRAPPER =
  'rounded-xl border border-amber-500/40 bg-amber-500/10 dark:border-amber-500/30 dark:bg-amber-500/5 px-4 py-3 text-left text-xs sm:text-[13px] leading-relaxed text-amber-900/80 dark:text-amber-300/80 animate-in fade-in duration-300';
const LINK =
  'font-medium underline underline-offset-2 text-[#991b1b] dark:text-rose-400';

export function PointsCostSummary({
  isLoggedIn,
  balance,
  spend,
  limitError,
}: PointsCostSummaryProps) {
  if (limitError) {
    return (
      <div id="letter-points" className={WRAPPER} role="alert">
        <span className="font-medium text-rose-700 dark:text-rose-300">
          {limitError}
        </span>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div id="letter-points" className={WRAPPER} role="status">
        <Link href="/login" className={LINK}>
          Log in
        </Link>{' '}
        or{' '}
        <Link href="/register" className={LINK}>
          create an account
        </Link>{' '}
        to seal a letter.
      </div>
    );
  }

  if (balance && spend && !spend.enough) {
    return (
      <div id="letter-points" className={WRAPPER} role="status">
        <span className="font-medium text-rose-700 dark:text-rose-300">
          You need {spend.shortBy.toLocaleString()} more points for
          this letter.
        </span>{' '}
        <Link href="/points" className={LINK}>
          Buy points
        </Link>
      </div>
    );
  }

  return null;
}
