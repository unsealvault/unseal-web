// src/app/refund/page.tsx
import Link from 'next/link';
import {
  RotateCcw,
  CheckCircle2,
  XCircle,
  HeartHandshake,
  CreditCard,
  Mail,
  Calendar,
  ArrowLeft,
} from 'lucide-react';

const RefundPage = () => {
  return (
    <main className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* Ambient Crimson Glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="w-180 h-90 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[130px] rounded-full" />
      </div>

      {/* Minimal Header */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between border-b border-border/70">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#991b1b] opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#991b1b] shadow-[0_0_10px_#991b1b]" />
          </div>
          <span className="font-serif text-sm tracking-[0.2em] text-foreground uppercase">
            UNSEAL
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Vault</span>
        </Link>
      </header>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 py-12 flex-1 space-y-8">
        {/* Minimal Hero Header */}
        <div className="rounded-2xl border border-border/80 bg-card/30 text-card-foreground p-7 sm:p-10 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#991b1b]/20 bg-[#991b1b]/5 text-[11px] font-mono text-[#991b1b] dark:text-rose-300">
              <RotateCcw className="w-3 h-3" />
              <span>BILLING & REFUNDS</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Calendar className="w-3 h-3 text-[#991b1b] dark:text-rose-400" />
              <span>Updated: Nov 30, 2026</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Refund Policy
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed max-w-4xl">
              This Refund Policy applies to paid purchases on{' '}
              <strong className="text-foreground font-medium">UnSeal</strong> (
              <a
                href="https://unsealme.com/"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                https://unsealme.com/
              </a>
              ), including the{' '}
              <strong className="text-foreground font-medium">
                Extended Capsule (3–10 Years, $2.99–$9.99 per letter)
              </strong>, processed via{' '}
              <strong className="text-foreground font-medium">Paddle</strong>.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {/* 1. Extended Vault Refunds */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CheckCircle2 className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                1. Extended Capsule Refunds
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              UnSeal offers an Extended Capsule that lets you schedule a letter 3 to 10 years
              ahead, along with full media support (images, audio, video, and files). Each
              payment covers one letter. The price
              depends on the delivery horizon you choose: $2.99 for 3 years, increasing by $1 for
              each additional year, up to $9.99 for 10 years. Capsules scheduled up to 2 years
              ahead are free and are not subject to a refund. The Extended Capsule has no recurring
              subscription or annual charges. You may request a refund within{' '}
              <strong className="text-foreground font-medium">14 calendar days</strong> of purchase
              if:
            </p>

            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                A technical issue or billing error (such as a duplicate charge) prevented you from
                scheduling the letter you paid for, and our support team was unable to resolve
                it; or
              </li>
              <li>
                Your request is eligible under Paddle&apos;s buyer refund policy or mandatory
                consumer protection laws in your region.
              </li>
            </ul>
          </section>

          {/* 2. Billing Errors */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <HeartHandshake className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                2. Billing Errors and Duplicate Payments
              </h2>
            </div>

            <p className="text-sm text-muted-foreground font-light leading-relaxed">
If you believe you were charged incorrectly, including a duplicate payment or an incorrect
              amount for an Extended Capsule (for example, being charged a price that does not match the
              horizon you selected), contact support within 14 calendar days of the transaction.
              We will review the transaction and, where appropriate, arrange a correction or refund
              in accordance with applicable law and the payment provider’s policies.
            </p>
          </section>

          {/* 3. Non-Refundable Cases */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <XCircle className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                3. Non-Refundable Situations
              </h2>
            </div>

            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                Requests submitted outside the 14-calendar-day window (except where required by
                applicable law).
              </li>
              <li>
                Inability to access a letter because the recipient email address entered by the
                user is invalid or inactive, or because the user lost access to the account or
                email address it was sent to (or, for capsules sealed with our earlier
                browser-side encryption, lost the key).
              </li>
              <li>
                Accounts or capsules suspended due to violations of our{' '}
                <Link
                  href="/terms"
                  className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
                .
              </li>
            </ul>
          </section>

          {/* 4. Merchant of Record & How to Request a Refund */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CreditCard className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                4. Merchant of Record & How to Request a Refund
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              All payments on UnSeal are processed by{' '}
              <strong className="text-foreground font-medium">Paddle</strong>, our
              Merchant of Record. To request a refund within 14 days of purchase, please email{' '}
              <a
                href="mailto:support@unsealme.com"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                support@unsealme.com
              </a>{' '}
              with your <strong className="text-foreground font-medium">Paddle Order ID</strong>,
              the email address used at checkout, and a brief reason for your request.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              Eligible refunds are issued back to your original payment method. Once approved, bank or
              card processing typically takes 5–10 business days depending on your payment provider.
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
    </main>
  );
};

export default RefundPage;