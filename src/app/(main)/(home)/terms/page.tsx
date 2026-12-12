// src/app/terms/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FileText,
  Lock,
  ShieldAlert,
  CreditCard,
  Globe,
  Server,
  Scale,
  Mail,
  Calendar,
  ArrowLeft,
  UserCheck,
  Copyright,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms & Conditions — UnSeal',
  description:
    'The terms that govern your use of UnSeal: accounts, letters and attachments, points and payments, acceptable use, and how to contact us.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms & Conditions — UnSeal',
    description:
      'The terms that govern your use of UnSeal: accounts, letters and attachments, points and payments, acceptable use, and how to contact us.',
    url: '/terms',
    type: 'website',
  },
};

const TermsPage = () => {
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
        <div className="rounded-2xl border border-border/80 bg-card/10 text-card-foreground p-7 sm:p-10 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#991b1b]/20 bg-[#991b1b]/5 text-[11px] font-mono text-[#991b1b] dark:text-rose-300">
              <FileText className="w-3 h-3" />
              <span>LEGAL AGREEMENT</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Calendar className="w-3 h-3 text-[#991b1b] dark:text-rose-400" />
              <span>Updated: Dec 12, 2026</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed max-w-4xl">
              Welcome to <strong className="text-foreground font-medium">UnSeal</strong> (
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
              . By using our time-capsule platform, you agree to these terms.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {/* 1. Nature of Service */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Globe className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                1. Nature of Service
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              UnSeal provides a digital time-capsule service allowing you to write, encrypt,
              time-lock, and schedule delivery of messages and supported media files to a future
              date or recipient.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              Letters are sealed with Unseal Points, which require an account. New accounts receive
              free bonus points, and more points can be bought at any time. A letter can be scheduled for any future date up to 10 years ahead and can include images, audio, video, and
              files within the limits shown when you compose it. There is no subscription or annual
              charge. Current details are on our{' '}
              <Link
                href="/pricing"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                Pricing
              </Link>{' '}
              page.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Points.</strong> Purchased points
              (including the extra points that come with a package) do not expire. Bonus points we
              give, such as signup, referral, seasonal or birthday bonuses, expire after the
              validity period shown when they are granted, have no cash value and are not
              refundable; they are spent first. Points already spent on a letter are not returned to your balance. Changing
              a letter&apos;s recipient email and unsealing a letter early cost points (see Pricing);
              deleting a letter is free. Within 14 days of purchase, the unused part of a purchased package can be refunded as
              described in our{' '}
              <Link
                href="/refund"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                Refund Policy
              </Link>
              ; extra points are not refundable. If a payment is charged back, the points from that
              payment are removed from your balance, which can leave it negative until you top up
              again.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Gifting points.</strong> You can gift
              purchased points to another UnSeal user from the Points page (minimum 100 points; your
              email must be verified). Once sent, a gift cannot be taken back or exchanged for money.
              Points you have gifted count as used points, and gifted points you receive have no cash
              value and are not refundable. Gifting is not a way to transfer money, and we may
              block or reverse gifts that look like fraud or abuse.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Account deletion.</strong>{' '}
              If you delete
              your account, every letter you sealed, including letters not yet delivered, is
              permanently deleted, and your remaining points can no longer be used. Payment records
              are kept for accounting and tax purposes.
            </p>
          </section>

          {/* 2. Eligibility & Your Account */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <UserCheck className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                2. Eligibility &amp; Your Account
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Age requirement.</strong> You must be at least <strong className="text-foreground font-medium">18 years old</strong>, or the age of legal majority where you live if that is higher, to create an account, buy Unseal Points or seal letters. UnSeal is not intended for children. If we learn that an account belongs to someone under that age, we may close it.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              You agree to give accurate account information, to keep your password and email access secure, and you are responsible for activity on your account. Please tell us right away at <a href="mailto:support@unsealme.com" className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400">support@unsealme.com</a> if you think someone else is using it.
            </p>
          </section>

          {/* 3. Intellectual Property */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Copyright className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                3. Intellectual Property
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Your content.</strong> You keep all rights to the letters, text, images, audio, video and files you upload (&ldquo;Your Content&rdquo;). You give UnSeal only the limited permission needed to store, encrypt, process and deliver Your Content to you and the recipient you choose and, for letters you mark public, to display them as described in section 7. You confirm that you own Your Content or have the right to use it, and that it does not infringe anyone else&apos;s rights.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              <strong className="text-foreground font-medium">Our content.</strong> The UnSeal name, logo, website design, software and text (other than Your Content) belong to UnSeal and its operator and are protected by intellectual property laws. You may not copy, resell, reverse engineer or misuse them without our written permission.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              If you believe content on UnSeal infringes your rights, email <a href="mailto:support@unsealme.com" className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400">support@unsealme.com</a> with the details and we will review it and may remove it.
            </p>
          </section>

          {/* 4. Encryption */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Lock className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                4. Encryption &amp; User Responsibility
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              The text of each capsule is encrypted on our servers with{' '}
              <strong className="text-foreground font-medium">AES-256-GCM</strong>, using a separate
              key for every letter, before it is stored. The keys that protect those letters are kept
              separately from the database.{' '}
              <strong className="text-foreground font-medium">
                UnSeal holds the keys needed to decrypt letters
              </strong>
              . The service decrypts a letter only to show it to you or its recipient after the
              delivery date, or to publish a letter you marked public.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              You are solely responsible for providing a valid, accessible recipient email address
              and for keeping your account login and email access secure.
            </p>
          </section>

          {/* 5. Prohibited Content */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <ShieldAlert className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                5. Prohibited Content &amp; Acceptable Use
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              You agree not to use UnSeal to store, schedule, or transmit:
            </p>

            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                Illegal material, child sexual abuse material (CSAM), or content promoting
                terrorism, violence, or self-harm.
              </li>
              <li>Malware, viruses, phishing payloads, or harmful executable files.</li>
              <li>
                Harassing, defamatory, fraudulent, or infringing content that violates third-party
                intellectual property or privacy rights.
              </li>
              <li>
                Content violating applicable laws in your jurisdiction or the recipient&apos;s
                jurisdiction.
              </li>
            </ul>

            <p className="text-sm text-muted-foreground leading-relaxed pt-1">
              We may suspend access, block abuse, or remove content that violates these terms or
              creates legal or security risks.
            </p>
          </section>

          {/* 6. Payments & Merchant of Record */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CreditCard className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                6. Payments &amp; Merchant of Record (Paddle)
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              Purchases of Unseal Points on UnSeal are processed by{' '}
              <strong className="text-foreground font-medium">Paddle</strong> (or the applicable
              Paddle entity), acting as our{' '}
              <strong className="text-foreground font-medium">Merchant of Record</strong>. Checkout,
              applicable taxes (VAT/GST), and payment processing follow{' '}
              <a
                href="https://www.paddle.com/legal/checkout-buyer-terms"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                Paddle&apos;s Buyer Terms
              </a>
              .
              Our order process is conducted by our online reseller Paddle.com, which is the
              Merchant of Record for all our orders and handles order-related customer service
              inquiries, invoices and returns. You can contact Paddle at{' '}
              <a
                href="https://paddle.net"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                paddle.net
              </a>
              . For refund details, see our{' '}
              <Link
                href="/refund"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                Refund Policy
              </Link>
              .
            </p>
          </section>

          {/* 7. Public Letters & Service Availability */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Server className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                7. Public Letters &amp; Service Availability
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              Publishing a capsule to the{' '}
              <strong className="text-foreground font-medium">Public Letters / Archive</strong> grants
              UnSeal a non-exclusive, worldwide, royalty-free license to host and display that
              unsealed content publicly. Once a public letter is unsealed, anyone can read its text and attachments on the public page. You can switch it back to private for a fee of 50 points, or delete it, at any time, but copies that others have already seen or saved cannot be recalled. Do not share third-party personal data without consent.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              While we maintain automated scheduling and storage systems, final delivery depends on
              external mailbox providers, spam filters, and active recipient inboxes. The service is
              provided <strong className="text-foreground font-medium">&ldquo;as is&rdquo;</strong>{' '}
              and{' '}
              <strong className="text-foreground font-medium">&ldquo;as available&rdquo;</strong>{' '}
              without warranties of uninterrupted uptime.
            </p>
          </section>

          {/* 8. Limitation of Liability & Governing Law */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Scale className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                8. Limitation of Liability &amp; Governing Law
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              To the maximum extent permitted by law, UnSeal and its operators are not liable for
              indirect, incidental, consequential, or punitive damages, or for missed deliveries due
              to inactive recipient inboxes or third-party outages.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-normal leading-relaxed">
              We may update these Terms periodically; continued use after updates take effect means
              acceptance of the revised Terms. These Terms are governed by the laws of{' '}
              <strong className="text-foreground font-medium">Bangladesh</strong>.
            </p>
          </section>
        </div>

        {/* Minimal Contact Bar */}
        <div className="rounded-2xl border border-border/80 bg-muted/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Mail className="w-4 h-4 shrink-0 text-[#991b1b] dark:text-rose-400" />
            <span>
              Questions? Contact{' '}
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

export default TermsPage;