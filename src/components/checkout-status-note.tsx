// components/checkout-status-note.tsx - পয়েন্ট কেনার পর "পয়েন্ট যোগ হচ্ছে…" অবস্থার বার্তা (usePointsCheckout-এর phase অনুযায়ী)।
'use client';

import { Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { CheckoutPhase } from '@/hooks/use-payment';

const WRAPPER =
  'rounded-xl border border-amber-500/40 bg-amber-500/10 dark:border-amber-500/30 dark:bg-amber-500/5 p-4 flex items-start gap-3.5 text-left animate-in fade-in duration-300';
const TITLE =
  'text-xs font-semibold text-amber-800 dark:text-amber-200 font-mono tracking-wide';
const BODY = 'text-xs text-amber-900/80 dark:text-amber-300/80 leading-relaxed';
const ICON_BOX =
  'p-2 rounded-lg bg-amber-500/15 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5';

export function CheckoutStatusNote({
  phase,
  onRecheck,
}: {
  phase: CheckoutPhase;
  onRecheck: () => void;
}) {
  if (phase === 'confirming') {
    return (
      <div className={WRAPPER} role="status">
        <div className={ICON_BOX}>
          <Loader2 className="size-4 animate-spin" />
        </div>
        <div className="space-y-0.5">
          <div className={TITLE}>Payment received</div>
          <p className={BODY}>
            Adding your points. This usually takes a few seconds — you don&apos;t
            need to do anything.
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'delayed' || phase === 'external') {
    return (
      <div className={WRAPPER} role="status">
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
              : 'If your payment went through, check again in a moment — please don’t pay twice. Your points are added automatically even if you leave this page.'}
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

  return null;
}
