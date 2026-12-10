// src/app/privacy/page.tsx
import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: 'Privacy Policy — UnSeal',
  description:
    'How UnSeal collects, stores, encrypts and protects your account data, letters and payment information, and the choices you have over your data.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy — UnSeal',
    description:
      'How UnSeal collects, stores, encrypts and protects your account data, letters and payment information, and the choices you have over your data.',
    url: '/privacy',
    type: 'website',
  },
};

const PrivacyPage = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* Ambient Crimson Glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="w-[720px] h-[360px] bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[130px] rounded-full" />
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
              <ShieldCheck className="w-3 h-3" />
              <span>ENCRYPTED AT REST</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Calendar className="w-3 h-3 text-[#991b1b] dark:text-rose-400" />
              <span>Updated: Dec 9, 2026</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed max-w-4xl">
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
                marked public. Reads of letter text by you or the recipient, and actions such as sealing, deleting, changing the recipient or making a letter public, are recorded in an audit log (letter ID, user ID, time, action and IP address, never the letter text). Attachments are stored
                with our file-storage provider and are not encrypted by UnSeal. Capsules sealed with
                our earlier browser-side encryption are opened in the browser, but use a weaker scheme: the key is derived from the recipient email (private letters) or from a publicly known value (public letters), so they are not confidential against anyone with database access.
              </li>
              <li>
                <strong className="text-foreground font-medium">
                  Account Information:
                </strong>{' '}
                your name or pen name, email address, a hashed password (or your Google sign-in identifier and the basic profile details Google provides), optional profile details, your referral code and, if you choose to add it, your date of birth (used only for the birthday bonus).
              </li>
              <li>
                <strong className="text-foreground font-medium">
                  Payment Records:
                </strong>{' '}
                transaction and invoice identifiers, package, amount, currency, date, payment method type, card brand and last four digits, and the email address Paddle holds for the purchase. Full card details never reach our servers.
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
                  Public Letter Submissions:
                </strong>{' '}
                Capsules explicitly set to Public are stored for display in the public archive once
                their timer unlocks.
              </li>
              <li>
                <strong className="text-foreground font-medium">
                  Support Communications &amp; Security Logs:
                </strong>{' '}
                Information you send via email or our contact form, plus technical and security data, including your IP address (stored with letters you seal, checkout attempts and audit entries), used to prevent abuse and keep the platform reliable.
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

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              We process collected information strictly to:
            </p>

            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                Store, time-lock, and deliver scheduled capsules at the designated future date.
              </li>
              <li>
                Process Unseal Points purchases and respond to customer support inquiries.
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

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
When you buy Unseal Points, payment credentials (such as card details) are collected and processed directly by{' '}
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

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              We retain capsule ciphertext and delivery metadata for the duration required to fulfill
              your scheduled time-lock and delivery window, or as required by applicable law. When you delete a letter, its text, key data and pending delivery email are removed from our database, and an audit entry without the letter text is kept. When you delete your account, every letter you sealed (including undelivered ones) is deleted and your profile details are removed. Your email address and sign-in ID are removed from the account record, so you can sign up again later as a new account. To stop the signup bonus from being claimed twice, we keep a one-way hash of your email address (not the address itself) together with a note that the bonus was already used. The attached files are also deleted from our file-storage provider (if that deletion fails, the files may remain there until we remove them). Payment records are kept for accounting and tax purposes.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              UnSeal uses strictly necessary browser storage and session cookies to support
              authentication, your login session, and core site functionality.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Service providers.</strong> We use Paddle (payments), UploadThing (attachment storage), Resend (transactional email), Cloudflare Turnstile (bot protection on forms), Google (optional sign-in), and database and hosting providers to run the service. They receive only the data needed for their function.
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

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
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
    </div>
  );
};

export default PrivacyPage;