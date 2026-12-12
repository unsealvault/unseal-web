import type { Metadata } from 'next';
import { Coins } from 'lucide-react';

import { BalanceCards } from './_components/balance-cards';
import { BonusOffers } from './_components/bonus-offers';
import { BuyPoints } from './_components/buy-points';
import { ReferralCard } from './_components/referral-card';
import { BirthdayCard } from './_components/birthday-card';
import { GiftPointsCard } from './_components/gift-points-card';

export const metadata: Metadata = {
  title: 'My Points & Offers | UnSeal',
};

export default function PointsPage() {
  return (
    <div className="relative mx-auto max-w-5xl space-y-10">
      <div className="space-y-1.5 border-b border-border pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-rose-500">
          <Coins className="size-3.5" />
          <span>Unseal Points</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          My Points & Offers
        </h1>
        <p className="text-sm text-muted-foreground">
          Points are what you spend to seal letters. Top up, claim bonus offers, and
          invite friends.
        </p>
      </div>

      <BalanceCards />
      <BonusOffers />
      <BuyPoints />
      <GiftPointsCard />
      <ReferralCard />
      <BirthdayCard />
    </div>
  );
}
