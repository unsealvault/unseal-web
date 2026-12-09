import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact — UnSeal',
  description:
    'Contact the UnSeal team for support, billing and refund questions, privacy requests, or to report abuse. We usually reply within 1–2 business days.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact — UnSeal',
    description:
      'Contact the UnSeal team for support, billing and refund questions, privacy requests, or to report abuse. We usually reply within 1–2 business days.',
    url: '/contact',
    type: 'website',
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
