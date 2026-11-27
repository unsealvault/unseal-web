// src/app/terms/page.tsx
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
} from 'lucide-react';

const TermsPage = () => {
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
        <div className="rounded-2xl border border-border/80 bg-card/10 text-card-foreground p-7 sm:p-10 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#991b1b]/20 bg-[#991b1b]/5 text-[11px] font-mono text-[#991b1b] dark:text-rose-300">
              <FileText className="w-3 h-3" />
              <span>LEGAL AGREEMENT</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Calendar className="w-3 h-3 text-[#991b1b] dark:text-rose-400" />
              <span>Updated: Nov 20, 2026</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed max-w-4xl">
              Welcome to <strong className="text-foreground font-medium">UnSeal</strong> (
              <a
                href="https://unsealme.com/"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                https://unsealme.com/
              </a>
              ), operated by{' '}
              <span className="font-mono text-foreground">
                Skillora iT Ltd., Chattagram, Bangladesh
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

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              UnSeal provides a digital time-capsule service allowing you to write, encrypt,
              time-lock, and schedule delivery of messages and supported media files to a future
              date or recipient.
            </p>

            <ul className="space-y-2.5 text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
              <li>
                <strong className="text-foreground">Standard Capsule ($0 / Free):</strong>{' '}
                Schedule delivery up to 2 years ahead with standard file limits displayed on
                the site.
              </li>
              <li>
                <strong className="text-foreground">
                  Vault Pass (3–5 Years) ($12 / One-time):
                </strong>{' '}
                Unlocks scheduling from 3 to 5 years ahead and expanded media limits (5 images,
                3 audios, 2 videos, and 5 files), with no recurring subscription or annual charge.
              </li>
              <li>
                <strong className="text-foreground">
                  Long-Term Vault Pass (5–10 Years) ($24 / One-time):
                </strong>{' '}
                Unlocks scheduling from 5 to 10 years ahead and expanded media limits (5 images,
                3 audios, 2 videos, and 5 files), including priority automated time-lock delivery
                checks, with no recurring subscription or annual charge.
              </li>
            </ul>
          </section>

          {/* 2. Zero-Knowledge Encryption */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Lock className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                2. Zero-Knowledge Encryption &amp; User Responsibility
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              Private capsules are encrypted client-side in your browser using{' '}
              <strong className="text-foreground font-medium">AES-GCM-256</strong> before reaching
              our servers. Because of our zero-knowledge architecture,{' '}
              <strong className="text-foreground font-medium">
                we cannot read private encrypted messages and cannot recover lost keys, passphrases,
                or access links
              </strong>
              .
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              You are solely responsible for providing a valid, accessible recipient email address
              and keeping any required access details safe.
            </p>
          </section>

          {/* 3. Prohibited Content */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <ShieldAlert className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                3. Prohibited Content & Acceptable Use
              </h2>
            </div>

            <p className="text- sm:text-sm text-muted-foreground font-light leading-relaxed">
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

            <p className="text-sm text-muted-foreground/90 leading-relaxed pt-1">
              We may suspend access, block abuse, or remove content that violates these terms or
              creates legal or security risks.
            </p>
          </section>

          {/* 4. Payments & Merchant of Record */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <CreditCard className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                4. Payments &amp; Merchant of Record (Paddle)
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              Paid upgrades and voluntary contributions on UnSeal are processed by{' '}
              <strong className="text-foreground font-medium">Paddle</strong> (or the
              applicable Paddle entity), acting as our{' '}
              <strong className="text-foreground font-medium">Merchant of Record</strong>. Checkout,
              applicable taxes (VAT/GST), and payment processing follow Paddle&apos;s checkout terms.
              For refund details, see our{' '}
              <Link
                href="/refund"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
              >
                Refund Policy
              </Link>
              .
            </p>
          </section>

          {/* 5. Public Vault & Service Availability */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Server className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                5. Public Vault & Service Availability
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              Publishing a capsule to the{' '}
              <strong className="text-foreground font-medium">Public Vault / Archive</strong> grants
              UnSeal a non-exclusive, worldwide, royalty-free license to host and display that
              unsealed content publicly. Do not share third-party personal data without consent.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              While we maintain automated scheduling and storage systems, final delivery depends on
              external mailbox providers, spam filters, and active recipient inboxes. The service is
              provided <strong className="text-foreground font-medium">&ldquo;as is&rdquo;</strong>{' '}
              and{' '}
              <strong className="text-foreground font-medium">&ldquo;as available&rdquo;</strong>{' '}
              without warranties of uninterrupted uptime.
            </p>
          </section>

          {/* 6. Limitation of Liability & Governing Law */}
          <section className="rounded-2xl border border-border/80 bg-card/50 p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Scale className="size-4" />
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-normal tracking-tight text-foreground">
                6. Limitation of Liability &amp; Governing Law
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
              To the maximum extent permitted by law, UnSeal and its operators are not liable for
              indirect, incidental, consequential, or punitive damages, or for missed deliveries due
              to inactive recipient inboxes or third-party outages.
            </p>

            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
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
    </main>
  );
};

export default TermsPage;