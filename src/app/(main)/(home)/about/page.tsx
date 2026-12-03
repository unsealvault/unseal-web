// src/app/about/page.tsx
'use client';

import Link from 'next/link';
import {
  Hourglass,
  Lock,
  Sparkles,
  ArrowRight,
  EyeOff,
  Feather,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollToForm } from '@/lib/scroll-to-form';

interface Principle {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  tag: string;
  description: string;
}

const principles: Principle[] = [
  {
    icon: EyeOff,
    tag: 'ENCRYPTED AT REST',
    title: 'Per-Letter AES-256 Encryption',
    description:
      'Every letter is encrypted with AES-256-GCM using its own key before storage, and keys are kept apart from the database so a leaked database or backup alone does not expose letter content. Because Unseal manages the keys, the server can decrypt a letter to deliver or show it once the delivery date arrives. File attachments are not encrypted.',
  },
  {
    icon: Hourglass,
    tag: 'THE TIME-LOCK SCHEDULE',
    title: 'Uncompromising Temporal Locks',
    description:
      'In a hyper-connected world addicted to instant notifications, true value lies in patient waiting. Once a capsule delivery date is set, the system respects the designated passage of time. There are no early-access overrides, shortcuts, or premium acceleration fees.',
  },
  {
    icon: Flame,
    tag: 'CAPSULE CONTROLS',
    title: 'Recovery & Burn Controls',
    description:
      'Through emergency recovery tokens, creators can update destination emails or permanently burn their locked capsule before delivery whenever they decide—while key handling remains server-managed to support scheduled decryption and delivery.',
  },
  {
    icon: Feather,
    tag: 'RADICAL INTENTIONALITY',
    title: 'A Sanctum for Deliberate Thought',
    description:
      'Modern internet platforms are designed for the next 24 hours of ephemeral feeds. Unseal is designed for who you will become three, five, or ten years down the road—a safe harbor for confessions, forgotten promises, and unedited truths.',
  },
];

const milestones = [
  {
    year: '2024',
    event: 'The Manifesto',
    detail: 'Conceived as an antidote to ephemeral social feeds and algorithmic surveillance.',
  },
  {
    year: '2025',
    event: 'Browser-Native Encryption',
    detail: 'Launched with browser-side encryption using the Web Crypto API.',
  },
  {
    year: '2026',
    event: 'Server-Managed Per-Letter Keys & Public Ledger',
    detail:
      'Decrypted community archives launch, allowing unlocked anonymous reflections to inspire the world. Letters are encrypted with a separate key per letter while the service manages keys for scheduled decryption—and attachments remain unencrypted.',
  },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* ব্যাকগ্রাউন্ড সিনেমাটিক গ্লো */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="w-187.5 h-90 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-32 pb-24 flex-1 space-y-24">
        {/* ================= ১. হিরো / ভিশন সেকশন ================= */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 text-[#991b1b] dark:text-rose-400 text-xs font-mono tracking-widest">
            <Sparkles className="size-3.5" />
            <span>THE UNSEAL MANIFESTO</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground leading-[1.12]">
            A Sanctuary Built for Words That Must Wait.
          </h1>

          <p className="font-serif text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
            The internet became too fast, too loud, and too easy to forget. We built Unseal to bring back the unhurried ritual of writing to the future—protected by per-letter encryption and sealed until its time arrives.
          </p>
        </div>

        {/* ================= ২. স্টোরি / ফিলোসফি সেকশন ================= */}
        <div className="relative rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md p-8 sm:p-12 lg:p-16 shadow-xl overflow-hidden">
          <div className="pointer-events-none absolute -left-20 -bottom-20 size-80 rounded-full bg-[#991b1b]/5 dark:bg-rose-950/15 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#991b1b] dark:text-rose-400 font-semibold">
                OUR REASON FOR BEING
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-foreground leading-snug">
                We believe memory should not be an ad-supported commodity.
              </h2>
              <div className="font-serif text-sm sm:text-base text-muted-foreground font-light space-y-4 leading-relaxed">
                <p>
                  Every major cloud service today operates on surveillance incentives: your photos are parsed for training machine learning models, your drafts are scanned for advertising affinity, and your private notes sit in corporate data warehouses.
                </p>
                <p>
                  Unseal was created under a different premise: privacy by design with clear boundaries. Every letter is encrypted with its own unique key and keys are stored separately from the database, so a leaked database or backup alone cannot expose letter text. Because the service manages the keys, the server can decrypt a letter to deliver or display it once its scheduled delivery date arrives—and attachments are not encrypted.
                </p>
              </div>
            </div>

            {/* ডান পাশের আর্কিটেকচারাল নোট কার্ড */}
            <div className="lg:col-span-5 p-7 sm:p-9 rounded-2xl border border-border bg-muted/20 space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#991b1b] dark:text-rose-400">
                  HOW ENCRYPTION WORKS
                </span>
                <p className="font-serif text-lg text-foreground font-normal leading-snug">
                  Letters are encrypted per item with keys separated from the database, decrypted by the server at delivery time, and paired with unencrypted attachments.
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 space-y-2.5 text-xs font-mono">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#991b1b] dark:text-rose-400 shrink-0" />
                  <span>Per-Letter AES-256-GCM Encryption</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#991b1b] dark:text-rose-400 shrink-0" />
                  <span>Keys Stored Separately from Database</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#991b1b] dark:text-rose-400 shrink-0" />
                  <span>Server Decryption at Scheduled Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-4 text-[#991b1b] dark:text-rose-400 shrink-0" />
                  <span>Attachments Are Not Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= ৩. কোর প্রিন্সিপাল গ্রিড (৪টি স্তম্ভ) ================= */}
        <div className="space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#991b1b] dark:text-rose-400 font-semibold">
              PILLARS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Built on Clear Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-8 sm:p-9 rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md flex flex-col justify-between space-y-6 hover:border-[#991b1b]/50 transition-all duration-300 shadow-md group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="size-11 rounded-xl border border-[#991b1b]/30 bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400 flex items-center justify-center shadow-[0_0_15px_rgba(153,27,27,0.15)] group-hover:scale-105 transition-transform">
                        <Icon className="size-5" />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-foreground group-hover:text-[#991b1b] dark:group-hover:text-rose-400 transition-colors">
                      {item.title}
                    </h3>

                    <p className="font-serif text-sm text-muted-foreground leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= ৪. টাইমলাইন / প্রোটোকল জার্নি ================= */}
        <div className="space-y-10 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#991b1b] dark:text-rose-400 font-semibold">
              CHRONOLOGY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Evolution of the Protocol
            </h2>
          </div>

          <div className="relative border-l border-border/80 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative group">
                {/* টাইমলাইন ডট */}
                <span className="absolute -left-[31px] sm:-left-[47px] top-1 size-3 rounded-full bg-border group-hover:bg-[#991b1b] group-hover:shadow-[0_0_10px_#ef4444] transition-all" />

                <div className="space-y-1.5">
                  <span className="text-xs font-mono text-[#991b1b] dark:text-rose-400 font-semibold">
                    {m.year}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
                    {m.event}
                  </h3>
                  <p className="font-serif text-sm text-muted-foreground font-light leading-relaxed max-w-xl">
                    {m.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= ৫. বটম সিগনেচার কল-টু-অ্যাকশন ================= */}
        <div className="relative rounded-3xl border border-border/80 bg-card p-10 sm:p-14 text-center space-y-6 max-w-3xl mx-auto shadow-2xl overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.12)_0%,transparent_70%)]" />

          <div className="relative z-10 size-14 mx-auto rounded-2xl border border-[#991b1b]/40 bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400 flex items-center justify-center shadow-[0_0_20px_rgba(153,27,27,0.3)]">
            <Lock className="size-6" />
          </div>

          <div className="relative z-10 space-y-2">
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Speak to Who You Will Become.
            </h3>
            <p className="font-serif text-sm text-muted-foreground font-light max-w-md mx-auto leading-relaxed">
              Seal your first capsule today. Your letter stays sealed until its scheduled hour arrives, with attachments stored unencrypted as noted in our Privacy Policy.
            </p>
          </div>

          <div className="relative z-10 pt-2">
            <Button
              onClick={scrollToForm}
              className="h-12 px-8 rounded-full bg-linear-to-r from-[#b91c1c] via-[#dc2626] to-[#b91c1c] text-xs font-mono uppercase tracking-wider font-semibold text-white shadow-[0_0_25px_rgba(220,38,38,0.3)] hover:shadow-[0_0_35px_rgba(220,38,38,0.5)] transition-all cursor-pointer"
            >
              <Link href="/" className="flex items-center gap-2">
                <span>Create a Time Capsule</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}