import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Pricing — UnSeal',
  description:
    'UnSeal pricing: buy points once and spend them as you seal letters and attach media. No subscriptions, no recurring fees, and points never expire.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Pricing — UnSeal',
    description:
      'UnSeal pricing: buy points once and spend them as you seal letters and attach media. No subscriptions, no recurring fees, and points never expire.',
    url: '/pricing',
    type: 'website',
  },
};

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children;
}
