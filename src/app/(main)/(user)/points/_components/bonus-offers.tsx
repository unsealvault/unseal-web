'use client';

import { useState } from 'react';
import { CalendarClock, Cake, CheckCircle2, Loader2, PartyPopper } from 'lucide-react';
import { toast } from '@/lib/toast';

import { Button } from '@/components/ui/button';
import { useClaimBonus, useMyBonusCampaigns } from '@/hooks/use-points';
import { getGraphQLErrorMessage } from '@/lib/graphql-error';

function formatDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function BonusOffers() {
  const { campaigns, isLoading, error } = useMyBonusCampaigns();
  const { claim } = useClaimBonus();
  const [pendingId, setPendingId] = useState<string | null>(null);

  const handleClaim = async (id: string) => {
    setPendingId(id);
    try {
      const res = await claim(id);
      toast.success(
        res
          ? `${res.points.toLocaleString()} bonus points added!`
          : 'Bonus claimed!',
      );
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, 'Could not claim this offer.'));
    } finally {
      setPendingId(null);
    }
  };

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-semibold tracking-tight">Bonus offers</h2>
        <p className="text-sm text-muted-foreground">
          Special gifts on holidays and your birthday. Offers must be claimed before
          they end — unclaimed offers are not added automatically.
        </p>
      </div>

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

      {!isLoading && !error && campaigns.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-card/50 px-4 py-8 text-center text-sm text-muted-foreground">
          No offers running right now. We&apos;ll show new ones here — check back around
          holidays!
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {campaigns.map((c) => {
          const isBirthday = c.kind === 'birthday';
          const Icon = isBirthday ? Cake : PartyPopper;
          const busy = pendingId === c._id;

          return (
            <div
              key={c._id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:bg-rose-500/10 dark:text-rose-400">
                      <Icon className="size-4" />
                    </span>
                    <h3 className="truncate font-medium">{c.title}</h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-amber-700 dark:text-amber-300">
                    +{c.points.toLocaleString()} pts
                  </span>
                </div>

                {c.description && (
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                )}

                <div className="space-y-1 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <CalendarClock className="size-3.5" />
                    Claim by {formatDateTime(c.endsAt)}
                  </p>
                  <p>Points are valid for {c.pointsValidityDays} days after claiming.</p>
                  {isBirthday && <p>Claimable on your birthday, once a year.</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                {c.claimed ? (
                  <Button disabled variant="outline" className="w-full gap-2">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    Claimed
                  </Button>
                ) : (
                  <Button
                    onClick={() => handleClaim(c._id)}
                    disabled={!c.canClaim || busy}
                    className="w-full cursor-pointer bg-[#991b1b] text-white hover:bg-[#7f1d1d] disabled:opacity-60 dark:bg-[#b91c1c] dark:hover:bg-[#dc2626]"
                  >
                    {busy ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      `Claim ${c.points.toLocaleString()} points`
                    )}
                  </Button>
                )}
                {!c.claimed && !c.canClaim && c.claimNote && (
                  <p className="text-[11px] text-muted-foreground">{c.claimNote}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
