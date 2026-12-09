import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About — UnSeal',
  description:
    'Learn why UnSeal exists: a place to write letters to your future self or someone you love, encrypted and sealed until the date you choose.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About — UnSeal',
    description:
      'Learn why UnSeal exists: a place to write letters to your future self or someone you love, encrypted and sealed until the date you choose.',
    url: '/about',
    type: 'website',
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
