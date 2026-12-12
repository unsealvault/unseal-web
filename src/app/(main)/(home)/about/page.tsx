// src/app/about/page.tsx - Short About page: why, who for, what we offer, how it works.
'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Feather,
  Globe,
  Heart,
  Lock,
  Sparkles,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollToForm } from '@/lib/scroll-to-form';

interface Audience {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const audiences: Audience[] = [
  {
    icon: User,
    title: 'Your future self',
    description: 'Check in with the person you will become: your goals, doubts and hopes.',
  },
  {
    icon: Heart,
    title: 'People you love',
    description: 'A note for a birthday, a wedding or a milestone that is still years away.',
  },
  {
    icon: Feather,
    title: 'Promises and memories',
    description: 'Words you are not ready to say today, or that matter more with time.',
  },
  {
    icon: Globe,
    title: 'Everyone & communities',
    description:
      'Share an unsealed letter in Public Letters, or mark milestones and group notes for the future.',
  },
];

const services = [
  'Schedule a letter for any future date up to 10 years ahead.',
  'Attach images, audio, video and files to your letter.',
  'Deliver by email to yourself or to someone else on the chosen date.',
  'Pay only for what you seal with Unseal Points (no subscription).',
  'Change recipient email before delivery or unseal early for a small points fee (early unseal cannot be undone), or permanently delete a letter anytime while signed in.',
  'Optionally publish a letter in Public Letters once unsealed; letter text uses per-letter encryption (decrypted by the server at delivery), while attached files are not encrypted.',
];

const steps = [
  { title: 'Write', text: 'Write your letter and attach any files.' },
  { title: 'Seal', text: 'Pick the delivery date and recipient, then seal it with points.' },
  { title: 'Wait', text: 'Your capsule stays sealed until the scheduled date (unless unsealed early).' },
  { title: 'Open', text: 'When the day arrives, the letter is delivered by email or unlocked.' },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* Soft background glow */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="w-187.5 h-90 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[150px] rounded-full" />
      </div>

      <div className="page-container page-pt page-pb relative z-10 flex-1 space-y-14 sm:space-y-20">
        {/* ================= 1. Intro ================= */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 text-[#991b1b] dark:text-rose-400 text-xs font-mono tracking-widest">
            <Sparkles className="size-3.5" />
            <span>ABOUT UNSEAL</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground leading-[1.12]">
            Letters that wait for the right day.
          </h1>

          <p className="font-serif text-base sm:text-lg text-muted-foreground font-normal leading-relaxed">
            Unseal is a place to write a letter today and have it delivered on a future date you
            choose—to yourself or to someone else—without ads or data selling.
          </p>
        </div>

        {/* ================= 2. Why ================= */}
        <div className="max-w-3xl mx-auto rounded-3xl border border-border/80 bg-card/80 backdrop-blur-md p-8 sm:p-12 shadow-xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#991b1b] dark:text-rose-400 font-semibold">
            Why Unseal
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-foreground leading-snug">
            Some words deserve more time.
          </h2>
          <p className="font-serif text-sm sm:text-base text-muted-foreground font-normal leading-relaxed">
            Fast feeds move on within hours, but a promise to your future self, a note for a
            milestone years away, or words you are not ready to share yet deserve to wait. Unseal
            holds your letter until the date you set.
          </p>
        </div>

        {/* ================= 3. Who it is for ================= */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#991b1b] dark:text-rose-400 font-semibold">
              Who it is for
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-foreground">
              Anyone with something to say later.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {audiences.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border/80 bg-card/60 p-6 space-y-3"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 4. What we offer + how it works ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-border/80 bg-card/60 p-7 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-foreground">
              What Unseal offers
            </h2>
            <ul className="space-y-3">
              {services.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-muted-foreground font-normal leading-relaxed"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#991b1b] dark:text-rose-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              See{' '}
              <Link
                href="/pricing"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400"
              >
                Pricing
              </Link>
              ,{' '}
              <Link
                href="/privacy"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400"
              >
                Privacy Policy
              </Link>
              , and{' '}
              <Link
                href="/terms"
                className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400"
              >
                Terms
              </Link>{' '}
              for full details.
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/60 p-7 sm:p-8 space-y-5">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-foreground">
              How it works
            </h2>
            <ol className="space-y-5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#991b1b]/30 bg-[#991b1b]/10 font-mono text-xs font-semibold text-[#991b1b] dark:text-rose-400">
                    {index + 1}
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-medium text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground font-normal leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ================= 5. Call to action ================= */}
        <div className="relative rounded-3xl border border-border/80 bg-card p-10 sm:p-14 text-center space-y-6 max-w-3xl mx-auto shadow-2xl overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(153,27,27,0.12)_0%,transparent_70%)]" />

          <div className="relative z-10 size-14 mx-auto rounded-2xl border border-[#991b1b]/40 bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400 flex items-center justify-center shadow-[0_0_20px_rgba(153,27,27,0.3)]">
            <Lock className="size-6" />
          </div>

          <div className="relative z-10 space-y-2">
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Write to the future.
            </h3>
            <p className="font-serif text-sm text-muted-foreground font-normal max-w-md mx-auto leading-relaxed">
              Write your first letter today and let it arrive when the time is right.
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
    </div>
  );
}