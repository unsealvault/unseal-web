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
    'UnSeal refund policy: request a refund of any points package within 14 days of purchase, plus how billing errors and duplicate payments are handled.',
  alternates: { canonical: '/refund' },
  openGraph: {
    title: 'Refund Policy — UnSeal',
    description:
      'UnSeal refund policy: request a refund of any points package within 14 days of purchase, plus how billing errors and duplicate payments are handled.',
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
              <span>Updated: Dec 9, 2026</span>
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
                1. 14-Day Refund Policy
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              UnSeal sells Unseal Points, which are spent to seal letters (100 points = $1).
              Packages are a one-time payment: Basic $5 (500 + 75 extra points), Plus $10
              (1,000 + 250), Pro $20 (2,000 + 700) and Corporate / Institute $50 (5,000 + 2,500). There are no
              recurring subscription or annual charges, and purchased points do not expire.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              You can request a refund of any points package within{' '}
              <strong className="text-foreground font-medium">14 calendar days</strong> of purchase,
              for any reason. Your statutory rights under the consumer protection laws of your
              region are not affected.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Free bonus points that we give (for example at signup) were not paid for, have no cash
              value and are not part of any refund.
            </p>
          </section>

          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <HeartHandshake className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                2. Billing Errors and Duplicate Payments
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              If you were charged incorrectly, including a duplicate payment or an amount that does
              not match the package you selected, contact us or Paddle as soon as you can and we will
              correct it or refund the payment.
            </p>
          </section>

          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CreditCard className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                3. Merchant of Record &amp; How to Request a Refund
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              All payments on UnSeal are processed by{' '}
              <strong className="text-foreground font-medium">Paddle</strong>, our
              Merchant of Record. To request a refund, visit{' '}
              <a
                href="https://paddle.net"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                paddle.net
              </a>{' '}
              and enter the email address used at checkout, or email us at{' '}
              <a
                href="mailto:support@unsealme.com"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                support@unsealme.com
              </a>{' '}
              with your <strong className="text-foreground font-medium">Paddle Order ID</strong> and
              the email address used at checkout.
            </p>

            <p className="text-sm text-muted-foreground font-normal leading-relaxed">
              Refunds are issued to your original payment method, usually within 5–10 business days
              depending on your bank or card provider. When a refund or chargeback is processed, the
              points from that purchase are removed from your balance. Letters already sealed with
              those points stay sealed, and your balance may go negative until you top up again.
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