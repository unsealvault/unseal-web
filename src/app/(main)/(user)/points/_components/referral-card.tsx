'use client';

import { Check, Copy, Link2, Users } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/lib/toast';

import { Button } from '@/components/ui/button';
import { useMyReferral } from '@/hooks/use-points';
import { buildReferralLink } from '@/lib/referral';

export function ReferralCard() {
  const { referral, isLoading, error } = useMyReferral();
  const [copied, setCopied] = useState<'code' | 'link' | null>(null);

  const copy = async (kind: 'code' | 'link') => {
    if (!referral) return;
    try {
      await navigator.clipboard.writeText(
        kind === 'code' ? referral.code : buildReferralLink(referral.code),
      );
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      toast.error('Could not copy. Please copy it manually.');
    }
  };

  const you = referral?.pointsPerReferral ?? 0;
  const friend = referral?.friendBonusPoints ?? 0;

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-semibold tracking-tight">Refer a friend</h2>
        <p className="text-sm text-muted-foreground">
          {referral
            ? `When a friend signs up with your code and verifies their email, you get ${you.toLocaleString()} bonus points${
                friend > 0 ? ` and they get ${friend.toLocaleString()} too` : ''
              }.`
            : 'Share your code and earn bonus points when friends join.'}
        </p>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-card p-5">
        {error && <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}

        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Your referral code
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <code className="rounded-lg border border-dashed border-[#991b1b]/40 bg-[#991b1b]/5 px-4 py-2 font-mono text-lg font-semibold tracking-[0.25em] text-[#991b1b] dark:border-rose-400/40 dark:bg-rose-400/5 dark:text-rose-300">
              {isLoading ? '········' : referral?.code ?? '—'}
            </code>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!referral}
              onClick={() => copy('code')}
              className="cursor-pointer gap-1.5"
            >
              {copied === 'code' ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              Copy code
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!referral}
              onClick={() => copy('link')}
              className="cursor-pointer gap-1.5"
            >
              {copied === 'link' ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
              Copy invite link
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <Users className="size-3.5" /> Friends joined
            </div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">
              {referral ? referral.referredCount.toLocaleString() : '—'}
            </div>
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Points earned
            </div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">
              {referral ? referral.pointsEarned.toLocaleString() : '—'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
