// components/capsule/paid-letter-checkout.tsx
// ২ বছরের বেশি দূরের চিঠির জন্য পেমেন্টের অবস্থা দেখায়। পেমেন্ট শুরু হয় "Pay & Seal" বাটনে।
'use client';

import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { PaymentPhase } from '@/hooks/use-payment';
import { FREE_YEARS, getLetterPrice } from '@/lib/letter-pricing';

interface PaidLetterCheckoutProps {
  /** এই চিঠির delivery date-এর জন্য কত বছরের পেমেন্ট লাগবে */
  requiredYears: number;
  phase: PaymentPhase;
  /** এই চিঠির জন্য যথেষ্ট বছরের confirm হওয়া পেমেন্ট আছে কি না */
  isPaid: boolean;
  /** আগে কেনা, কিন্তু এই তারিখের জন্য অপর্যাপ্ত পেমেন্টের সর্বোচ্চ বছর (থাকলে) */
  smallerPaidYears?: number;
  onRecheck: () => void;
}

const WRAPPER =
  'rounded-xl border border-amber-500/40 bg-amber-500/10 dark:border-amber-500/30 dark:bg-amber-500/5 p-4 sm:p-4.5 flex items-start gap-3.5 text-left animate-in fade-in duration-300';
const TITLE =
  'text-xs font-semibold text-amber-800 dark:text-amber-200 font-mono tracking-wide';
const BODY =
  'text-xs sm:text-[13px] text-amber-900/80 dark:text-amber-300/80 leading-relaxed';
const ICON_BOX =
  'p-2 rounded-lg bg-amber-500/15 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5';

export function PaidLetterCheckout({
  requiredYears,
  phase,
  isPaid,
  smallerPaidYears,
  onRecheck,
}: PaidLetterCheckoutProps) {
  const price = getLetterPrice(requiredYears);

  /* ---------- পেমেন্টের পর confirm-এর অপেক্ষা ---------- */
  if (phase === 'confirming') {
    return (
      <div id="letter-payment" className={WRAPPER} role="status">
        <div className={ICON_BOX}>
          <Loader2 className="size-4 animate-spin" />
        </div>
        <div className="space-y-0.5">
          <div className={TITLE}>Payment received</div>
          <p className={BODY}>
            Confirming your payment. Your letter and files are safe — this
            usually takes a few seconds, and your letter will be sealed
            automatically.
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'delayed' || phase === 'external') {
    return (
      <div id="letter-payment" className={WRAPPER} role="status">
        <div className={ICON_BOX}>
          <Sparkles className="size-4" />
        </div>
        <div className="space-y-2">
          <div className={TITLE}>
            {phase === 'external'
              ? 'Complete the payment in the new tab'
              : 'Confirmation is taking longer than usual'}
          </div>
          <p className={BODY}>
            {phase === 'external'
              ? 'Once you have paid, come back here and press the button below.'
              : 'If your payment went through, check again in a moment — please don’t pay twice.'}
          </p>
          <Button
            type="button"
            onClick={onRecheck}
            className="h-8 cursor-pointer bg-amber-500/20 px-3 text-[11px] text-amber-900 hover:bg-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
          >
            {phase === 'external' ? 'I’ve paid — check status' : 'Check again'}
          </Button>
        </div>
      </div>
    );
  }

  /* ---------- এই চিঠির পেমেন্ট হয়ে গেছে ---------- */
  if (isPaid) {
    return (
      <div id="letter-payment" className={WRAPPER}>
        <div className="p-2 rounded-lg bg-emerald-500/15 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
          <CheckCircle2 className="size-4" />
        </div>
        <div className="space-y-0.5">
          <div className={TITLE}>Payment confirmed</div>
          <p className={BODY}>
            This letter is paid for. Press “Seal This Letter” to seal it.
          </p>
        </div>
      </div>
    );
  }

  /* ---------- পেমেন্ট লাগবে ---------- */
  return (
    <div id="letter-payment" className={WRAPPER}>
      <div className={ICON_BOX}>
        <Sparkles className="size-4" />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className={TITLE}>
          Extended Letter Storage (Beyond {FREE_YEARS} Years)
        </div>
        <p className={BODY}>
          Scheduling this letter {requiredYears} years ahead is a one-time
          ${price.toFixed(2)}. You’ll pay when you seal it — no account
          needed, and each letter is paid separately.
        </p>
        {smallerPaidYears ? (
          <p className="text-[11px] text-amber-800/80 dark:text-amber-300/70">
            You already have a payment covering up to {smallerPaidYears} years.
            Choose a date within that period to use it, or pay for this longer
            date.
          </p>
        ) : null}
        <p className="text-[11px] text-amber-800/70 dark:text-amber-300/60">
          Taxes are shown at checkout.
        </p>
      </div>
    </div>
  );
}