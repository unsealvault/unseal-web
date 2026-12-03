// src/app/privacy/page.tsx
import Link from 'next/link';
import {
  ShieldCheck,
  Database,
  EyeOff,
  CreditCard,
  Cookie,
  UserCheck,
  Calendar,
  Mail,
  ArrowLeft,
} from 'lucide-react';

const PrivacyPage = () => {
  return (
    <main className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* Ambient Crimson Glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="w-[720px] h-[360px] bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[130px] rounded-full" />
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
              <ShieldCheck className="w-3 h-3" />
              <span>ENCRYPTED AT REST</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Calendar className="w-3 h-3 text-[#991b1b] dark:text-rose-400" />
              <span>Updated: Nov 30, 2026</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed max-w-4xl">
              This Privacy Policy describes how{' '}
              <strong className="text-foreground font-medium">UnSeal</strong> (
              <a
                href="https://unsealme.com/"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                https://unsealme.com/
              </a>
              ), operated by{' '}
              <span className="font-mono text-foreground">
                Mohammed Morshed Alam, Chattogram, Bangladesh
              </span>
              , collects, handles, and safeguards data when you use our encrypted time-capsule
              platform.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {/* 1. Information We Collect */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Database className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                1. Information We Collect
              </h2>
            </div>

            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                <strong className="text-foreground font-medium">
                  Encrypted Capsule Ciphertext:
                </strong>{' '}
                Letter text is encrypted on our servers with AES-256-GCM, using a separate key for
                each letter, before it is stored. The keys are kept separately from the database.
                The service can decrypt letters, and does so only to
                show them to you or their recipient after the delivery date, or to publish letters
                marked public. Private reads are recorded in an audit log. Attachments are stored
                with our file-storage provider and are not encrypted by UnSeal. Capsules sealed with
                our earlier browser-side encryption remain encrypted in the browser.
              </li>
              <li>
                <strong className="text-foreground font-medium">
                  Scheduling &amp; Delivery Metadata:
                </strong>{' '}
                To deliver your capsule on time, we store necessary metadata such as scheduled unlock
                date/time, recipient email address, capsule status, and file size/format
                indicators.
              </li>
              <li>
                <strong className="text-foreground font-medium">
                  Public Vault Submissions:
                </strong>{' '}
                Capsules explicitly set to Public are stored for display in the public archive once
                their timer unlocks.
              </li>
              <li>
                <strong className="text-foreground font-medium">
                  Support Communications &amp; Security Logs:
                </strong>{' '}
                Information you send via email or our contact form, plus basic technical/security
                logs required to prevent abuse and keep the platform reliable.
              </li>
            </ul>
          </section>

          {/* 2. How We Use Information */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <EyeOff className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                2. How We Use Information & Zero-Data-Sale Commitment
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              We process collected information strictly to:
            </p>

            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                Store, time-lock, and deliver scheduled capsules at the designated future date.
              </li>
              <li>
                Activate paid features, including the one-time Extended Capsule payment (3–10 Years,
                $2.99–$9.99), and respond to customer support inquiries.
              </li>
              <li>
                Maintain infrastructure security, prevent spam or abuse, and comply with legal
                obligations.
              </li>
            </ul>

            <p className="text-xs sm:text-sm font-medium text-foreground pt-1">
              We never sell your personal data, run invasive ad trackers, or scan private capsule
              contents for advertising.
            </p>
          </section>

          {/* 3. Payment Processing (Paddle) */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CreditCard className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                3. Payment Processing (Paddle)
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
When you pay for an Extended Capsule letter (3–10 Years, $2.99–$9.99),
              payment credentials (such as card details) are collected and processed directly by{' '}
              <strong className="text-foreground font-medium">Paddle</strong>, our Merchant of
              Record. UnSeal does not store raw payment card numbers on its servers. Paddle may
              process billing details, location, and tax information to complete transactions, prevent
              fraud, and issue tax receipts. You can review Paddle&apos;s privacy practices at{' '}
              <a
                href="https://www.paddle.com/legal/privacy"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 text-foreground hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                paddle.com/legal/privacy
              </a>
              .
            </p>
          </section>

          {/* 4. Data Retention & Essential Storage */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Cookie className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                4. Data Retention &amp; Essential Storage
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              We retain capsule ciphertext and delivery metadata for the duration required to fulfill
              your scheduled time-lock and delivery window, or as required by applicable law. Where
              capsule cancellation or burning is supported, associated records are purged according to
              the feature workflow.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              UnSeal uses strictly necessary browser storage and session cookies to support
              authentication, your login session, and core site functionality.
            </p>
          </section>

          {/* 5. Your Rights */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <UserCheck className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                5. Your Privacy Rights
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              Depending on your jurisdiction, you may request access to, correction of, or deletion
              of personal data associated with your account, your letters, or support correspondence.
              To submit a privacy
              request, email{' '}
              <a
                href="mailto:support@unsealme.com"
                className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400"
              >
                support@unsealme.com
              </a>
              .
            </p>
          </section>
        </div>

        {/* Minimal Contact Bar */}
        <div className="rounded-2xl border border-border/80 bg-muted/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Mail className="w-4 h-4 shrink-0 text-[#991b1b] dark:text-rose-400" />
            <span>
              Privacy Officer Contact:{' '}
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
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPage;