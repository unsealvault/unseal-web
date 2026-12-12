// src/app/refund/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  RotateCcw,
  CheckCircle2,
  HeartHandshake,
  CreditCard,
  Mail,
  Calendar,
  ArrowLeft,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Refund Policy — UnSeal',
  description:
    'UnSeal refund policy: ask for a refund within 14 days of buying points and get your money back for the points you have not used.',
  alternates: { canonical: '/refund' },
  openGraph: {
    title: 'Refund Policy — UnSeal',
    description:
      'UnSeal refund policy: ask for a refund within 14 days of buying points and get your money back for the points you have not used.',
    url: '/refund',
    type: 'website',
  },
};

const RefundPage = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* Ambient Crimson Glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="w-180 h-90 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[130px] rounded-full" />
      </div>

      {/* Minimal Header */}
      <header className="page-container page-pt relative z-10 [--page-max:64rem]">

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Main Content */}
      <div className="page-container page-pb relative z-10 flex-1 pt-6 [--page-max:64rem] space-y-8">
        {/* Minimal Hero Header */}
        <div className="rounded-2xl border border-border/80 bg-card/30 text-card-foreground p-7 sm:p-10 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#991b1b]/20 bg-[#991b1b]/5 text-[11px] font-mono text-[#991b1b] dark:text-rose-300">
              <RotateCcw className="w-3 h-3" />
              <span>BILLING & REFUNDS</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Calendar className="w-3 h-3 text-[#991b1b] dark:text-rose-400" />
              <span>Updated: Dec 12, 2026</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Refund Policy
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed max-w-4xl">
              This Refund Policy applies to paid purchases on{' '}
              <strong className="text-foreground font-medium">UnSeal</strong> (
              <a
                href="https://unsealme.com/"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                https://unsealme.com/
              </a>
              ), including{' '}
              <strong className="text-foreground font-medium">
                Unseal Points packages ($5–$50)
              </strong>, processed via{' '}
              <strong className="text-foreground font-medium">Paddle</strong>.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CheckCircle2 className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                1. Refund Within 14 Days
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Unseal Points are a one-time purchase. There are no subscriptions or yearly charges.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Changed your mind? You can ask for a refund within{' '}
              <strong className="text-foreground font-medium">14 days</strong> of buying a points
              package. We give back the money for the points you
              have <strong className="text-foreground font-medium">not used yet</strong>. If you
              have not used any, you get your full payment back.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">What we cannot refund:</p>

            <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground font-normal leading-relaxed">
              <li>Points you have already used (deleting a letter does not bring them back).</li>
              <li>The extra points that come free with a package.</li>
              <li>Free bonus points, like the ones you get at signup.</li>
              <li>Points you have gifted to someone else.</li>
            </ul>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Paddle, as our Merchant of Record, also has its own{' '}
              <a
                href="https://www.paddle.com/legal/refund-policy"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                Refund Policy
              </a>
              , which explains how refunds and withdrawal rights are handled for purchases made
              through Paddle. Where it gives you more rights than this page, those rights apply.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              After a refund, the unused points of that package are taken off your balance. Letters
              you already sealed stay sealed. Your rights under the consumer laws of your country
              are not affected.
            </p>
          </section>

          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <HeartHandshake className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                2. Charged by Mistake?
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              If you were charged by mistake, for example a double payment or the wrong amount,
              please tell us or Paddle as soon as you can. We will fix it or refund you.
            </p>
          </section>

          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CreditCard className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                3. How to Ask for a Refund
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Payments are handled by{' '}
              <strong className="text-foreground font-medium">Paddle</strong>, our payment partner.
              To ask for a refund, go to{' '}
              <a
                href="https://paddle.net"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                paddle.net
              </a>{' '}
              and enter the email you used at checkout, or email us at{' '}
              <a
                href="mailto:support@unsealme.com"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                support@unsealme.com
              </a>{' '}
              with your <strong className="text-foreground font-medium">Paddle Order ID</strong> and
              that email.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Your money goes back to the same card or payment method, usually within 5–10 business
              days. If you dispute a payment with your bank instead, the points from that purchase
              are taken off your balance, and it can go below zero until you top up again.
            </p>
          </section>
        </div>

        {/* Minimal Contact Bar */}
        <div className="rounded-2xl border border-border/80 bg-muted/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Mail className="w-4 h-4 shrink-0 text-[#991b1b] dark:text-rose-400" />
            <span>
              Billing &amp; Refund Support:{' '}
              <a
                href="mailto:support@unsealme.com"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                support@unsealme.com
              </a>
            </span>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors self-start sm:self-center"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RefundPage;