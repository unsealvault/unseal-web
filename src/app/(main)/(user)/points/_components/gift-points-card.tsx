'use client';

import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Gift, Loader2 } from 'lucide-react';
import { toast, confirmDialog } from '@/lib/toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  useMyGiftable,
  useMyPointGifts,
  useSendPointGift,
} from '@/hooks/use-points';
import { getGraphQLErrorMessage } from '@/lib/graphql-error';

const MESSAGE_MAX = 200;
const LABEL = 'text-xs font-mono uppercase tracking-wider text-muted-foreground';

function formatDate(iso?: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function GiftPointsCard() {
  const { giftable, isLoading } = useMyGiftable();
  const { gifts } = useMyPointGifts();
  const { sendGift, isLoading: isSending } = useSendPointGift();

  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const minimum = giftable?.minimum ?? 100;
  const days = giftable?.minPurchaseAgeDays ?? 15;
  const available = giftable?.giftable ?? 0;
  const points = Number(amount);

  // Client-side hint only; the server enforces every rule
  const amountError =
    amount === ''
      ? null
      : !Number.isInteger(points) || points < minimum
        ? `Minimum gift is ${minimum.toLocaleString()} points.`
        : points > available
          ? `You can gift up to ${available.toLocaleString()} points right now.`
          : null;

  const canSend =
    !!email.trim() && amount !== '' && !amountError && !isSending && !isLoading;

  const handleSend = async () => {
    if (!canSend) return;
    const to = email.trim();
    if (
      !(await confirmDialog({
        title: 'Send gift?',
        message: `Send ${points.toLocaleString()} points to ${to}? This cannot be undone.`,
        confirmText: 'Send gift',
      }))
    ) {
      return;
    }
    try {
      const res = await sendGift({
        recipientEmail: to,
        points,
        message: message.trim() || undefined,
      });
      toast.success(
        res
          ? `Gift sent: ${res.points.toLocaleString()} points to ${res.recipientEmail}.`
          : 'Gift sent.',
      );
      setEmail('');
      setAmount('');
      setMessage('');
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, 'Could not send the gift.'));
    }
  };

  const unlock = formatDate(giftable?.nextUnlockAt);

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-semibold tracking-tight">Gift points</h2>
        <p className="text-sm text-muted-foreground">
          Send purchased points to a friend or loved one who has an Unseal account. Only
          points from purchases at least {days} days old can be gifted, {minimum.toLocaleString()}{' '}
          points minimum.
        </p>
      </div>

      <div className="space-y-5 rounded-xl border border-border bg-card p-5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className={LABEL}>Available to gift</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">
              {giftable ? available.toLocaleString() : '—'}
            </div>
          </div>
          <div>
            <div className={LABEL}>Not yet giftable</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">
              {giftable ? giftable.locked.toLocaleString() : '—'}
            </div>
            {giftable && giftable.locked > 0 && unlock && (
              <div className="mt-0.5 text-xs text-muted-foreground">
                Next points unlock on {unlock}.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <div className="space-y-1.5">
            <Label htmlFor="gift-email">Recipient email</Label>
            <Input
              id="gift-email"
              type="email"
              value={email}
              maxLength={254}
              placeholder="friend@example.com"
              onChange={(e) => setEmail(e.target.value)}
              className="h-10"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="gift-points">Points</Label>
            <Input
              id="gift-points"
              type="number"
              inputMode="numeric"
              min={minimum}
              step={1}
              value={amount}
              placeholder={`${minimum}`}
              onChange={(e) => setAmount(e.target.value)}
              aria-invalid={!!amountError}
              className="h-10 max-w-48"
            />
            {amountError && (
              <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                {amountError}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="gift-message">Message (optional)</Label>
            <Textarea
              id="gift-message"
              value={message}
              maxLength={MESSAGE_MAX}
              placeholder="A few kind words…"
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-20"
            />
            <div className="text-right text-xs text-muted-foreground">
              {message.length}/{MESSAGE_MAX}
            </div>
          </div>

          <Button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            className="cursor-pointer gap-1.5 bg-[#991b1b] text-white hover:bg-[#7f1d1d] dark:bg-[#b91c1c] dark:hover:bg-[#dc2626]"
          >
            {isSending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <>
                <Gift className="size-4" /> Send gift
              </>
            )}
          </Button>
        </div>

        {gifts.length > 0 && (
          <div className="space-y-2 border-t border-border pt-4">
            <div className={LABEL}>Recent gifts</div>
            <ul className="divide-y divide-border">
              {gifts.map((g) => {
                const sent = g.direction === 'sent';
                return (
                  <li key={g._id} className="flex items-start gap-3 py-2.5">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:bg-rose-500/10 dark:text-rose-400">
                      {sent ? <ArrowUpRight className="size-3.5" /> : <ArrowDownLeft className="size-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm">
                        {sent ? 'Sent to' : 'Received from'}{' '}
                        <span className="font-medium">{g.otherParty}</span>
                      </div>
                      {g.message && (
                        <p className="mt-0.5 break-words text-xs italic text-muted-foreground">
                          “{g.message}”
                        </p>
                      )}
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {formatDate(g.createdAt)}
                      </div>
                    </div>
                    <div className="text-sm font-semibold tabular-nums">
                      {sent ? '−' : '+'}
                      {g.points.toLocaleString()}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
