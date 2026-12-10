'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';
import { Badge } from '@/components/ui/badge';
import { LockKeyhole, Clock3, Sparkles, Feather, Layers3, Mail } from 'lucide-react';
import { CapsuleForm } from '@/components/form/capsule-form';
import { Button } from './ui/button';
import { scrollToForm } from '@/lib/scroll-to-form';

/**
 * Time dial: clear in the middle, fades toward the edges.
 */
const DIAL_MASK =
  'radial-gradient(circle at 50% 50%, #000 25%, transparent 70%)';

/**
 * Soft grid: small 24px cells only.
 * Clear on the left (around the dial), fades out on the right.
 */
const GRID_MASK =
  'radial-gradient(ellipse 70% 80% at 25% 50%, #000 20%, transparent 100%)';

const SOFT_GRID_STYLE: CSSProperties = {
  backgroundImage: [
    'linear-gradient(to right, rgb(var(--grid-line) / 0.035) 1px, transparent 1px)',
    'linear-gradient(to bottom, rgb(var(--grid-line) / 0.035) 1px, transparent 1px)',
  ].join(','),
  backgroundSize: '24px 24px, 24px 24px',
  backgroundPosition: 'center top',
  WebkitMaskImage: GRID_MASK,
  maskImage: GRID_MASK,
};

/**
 * Floating motes (concentrated on the left).
 * Edit this array to add or remove.
 */
const MOTES = [
  { left: '4%',  bottom: '12%', delay: '0s', dur: '11s', size: 3 },
  { left: '9%',  bottom: '30%', delay: '3s', dur: '14s', size: 2 },
  { left: '14%', bottom: '8%',  delay: '6s', dur: '12s', size: 3 },
  { left: '19%', bottom: '22%', delay: '1s', dur: '15s', size: 2 },
  { left: '24%', bottom: '5%',  delay: '8s', dur: '13s', size: 3 },
  { left: '29%', bottom: '28%', delay: '4s', dur: '16s', size: 2 },
  { left: '34%', bottom: '10%', delay: '2s', dur: '12s', size: 3 },
  { left: '39%', bottom: '20%', delay: '7s', dur: '14s', size: 2 },
  { left: '12%', bottom: '45%', delay: '5s', dur: '15s', size: 3 },
  { left: '26%', bottom: '50%', delay: '9s', dur: '11s', size: 2 },
];

const DIAL_SVG = (
  <svg viewBox="0 0 800 800" fill="none" className="size-full">
    {/* Outer hour ticks (slowly clockwise) */}
    <g className="animate-dial-cw">
      <circle
        cx="400"
        cy="400"
        r="380"
        stroke="currentColor"
        strokeWidth="14"
        strokeDasharray="1.5 18.4"
      />
      <circle cx="400" cy="400" r="368" stroke="currentColor" strokeWidth="1" />
    </g>

    {/* Middle ring (counter-clockwise) */}
    <g className="animate-dial-ccw">
      <circle
        cx="400"
        cy="400"
        r="300"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 10"
      />
      <circle
        cx="400"
        cy="400"
        r="250"
        stroke="currentColor"
        strokeWidth="6"
        strokeDasharray="1 14.7"
      />
    </g>

    {/* Inner fixed ring */}
    <circle cx="400" cy="400" r="190" stroke="currentColor" strokeWidth="1" />
    <circle
      cx="400"
      cy="400"
      r="130"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="2 6"
    />

    {/* Clock hands */}
    <g className="animate-dial-hand">
      <line
        x1="400"
        y1="400"
        x2="400"
        y2="40"
        stroke="#dc2626"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="400" cy="400" r="4" fill="#dc2626" fillOpacity="0.8" />
    </g>
  </svg>
);

/** Example letters, cycled in the badge (inspiration, not real data). */
const IDEAS = [
  { to: 'To future me', when: 'opens in 5 years' },
  { to: 'For my daughter', when: 'opens on her 18th birthday' },
  { to: 'Our wedding day', when: 'opens in 3 years' },
  { to: 'A secret I kept', when: 'opens in 10 years' },
  { to: 'To my best friend', when: 'opens in 1 year' },
];

/** Index that advances every 3s; stays 0 on the server. */
function useIdeaIndex() {
  return useSyncExternalStore(
    (cb) => {
      const id = setInterval(cb, 3000);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / 3000) % IDEAS.length,
    () => 0,
  );
}

const UnsealHero = () => {
  const idea = IDEAS[useIdeaIndex()];

  return (
    <section className="relative flex w-full items-center overflow-hidden bg-[#faf8f5] page-pt pb-12 dark:bg-[#07080a] sm:pb-16 md:pb-20">
      {/* Background Envelope Image */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-100">
        <div
          className="absolute inset-0 bg-no-repeat bg-size-[auto_70%] bg-position-[left_-120px_center] opacity-[0.12] sm:bg-size-[auto_75%] sm:bg-position-[left_-80px_center] sm:opacity-[0.16] md:bg-size-[auto_80%] md:bg-position-[left_-50px_center] md:opacity-[0.2] lg:bg-cover lg:bg-position-[left_-20px_center] lg:opacity-[0.25] xl:bg-position-[left_center] xl:opacity-[0.3]"
          style={{ backgroundImage: "url('/unseal-hero-bg.png')" }}
        />
      </div>

      {/* Main Overlay */}
      <div className="absolute inset-0 z-1 bg-linear-to-b from-[#faf8f5] via-[#faf8f5]/90 via-40% to-[#faf8f5]/60 dark:from-[#07080a] dark:via-[#07080a]/90 dark:to-[#07080a]/60 lg:via-[#faf8f5]/80 lg:via-55% lg:to-[#faf8f5]/40 lg:dark:via-[#07080a]/80 lg:dark:to-[#07080a]/40" />

      {/* Soft Grid + Time Dial + Floating Motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 overflow-hidden [--grid-line:153_27_27] dark:[--grid-line:255_255_255]"
      >
        {/* Soft grid (small cells only) */}
        <div className="absolute inset-0 dark:opacity-70" style={SOFT_GRID_STYLE} />

        {/* Dial (left side) */}
        <div
          className="absolute hidden left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 lg:block text-red-800/25 dark:text-red-400/20 sm:size-[780px] lg:left-[-12%] lg:right-auto lg:top-1/2 lg:size-[900px] lg:translate-x-0"
          style={{ WebkitMaskImage: DIAL_MASK, maskImage: DIAL_MASK }}
        >
          {DIAL_SVG}
        </div>

        {/* Floating motes */}
        {MOTES.map((m, i) => (
          <span
            key={i}
            className="absolute animate-mote rounded-full bg-amber-500/60 blur-[0.5px] dark:bg-amber-200/70"
            style={{
              left: m.left,
              bottom: m.bottom,
              width: m.size,
              height: m.size,
              animationDelay: m.delay,
              animationDuration: m.dur,
            }}
          />
        ))}
      </div>

      {/* Top Navbar Blend */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-2 h-40 bg-linear-to-b from-[#faf8f5] via-[#faf8f5]/80 to-transparent dark:from-[#07080a] dark:via-[#07080a]/80" />

      {/* Bottom Fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-2 h-40 bg-linear-to-t from-[#faf8f5] via-[#faf8f5]/70 to-transparent dark:from-[#07080a] dark:via-[#07080a]/70" />

      {/* Ambient Red Glow */}
      <div className="pointer-events-none absolute right-[-15%] top-[20%] z-1 size-64 rounded-full bg-red-300/30 blur-[100px] dark:bg-red-950/20 sm:right-[-5%] sm:size-80 md:right-[5%] md:size-96 md:blur-[130px] lg:right-[15%] lg:top-[25%] lg:size-87.5 lg:blur-[140px]" />

      {/* Secondary Glow */}
      <div className="pointer-events-none absolute bottom-[10%] left-[-20%] z-1 size-56 rounded-full bg-red-200/30 blur-[100px] dark:bg-red-950/10 sm:left-[-10%] sm:size-72 lg:hidden" />

      {/* Main Content */}
      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 md:gap-16 lg:grid-cols-12 lg:gap-8 xl:gap-14">
          {/* Left Column */}
          <div className="relative flex flex-col space-y-5 sm:space-y-8 lg:col-span-6">
            {/* Dial centred on the text (mobile/tablet) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-130 -translate-x-1/2 -translate-y-1/2 text-red-800/25 dark:text-red-400/20 sm:size-[700px] lg:hidden"
              style={{ WebkitMaskImage: DIAL_MASK, maskImage: DIAL_MASK }}
            >
              {DIAL_SVG}
            </div>

 {/* Rotating example letters */}
              <div className="flex min-w-0 items-center gap-1.5 font-mono text-[10.5px] md:text-[11px]">
                <Mail className="size-3 shrink-0 text-green-600 dark:text-green-400" />
                <span
                  key={idea.to}
                  className="truncate animate-in fade-in slide-in-from-bottom-1 duration-500"
                >
                  <span className="font-semibold text-green-600 dark:text-green-400">{idea.to}</span>
                  <span className="text-zinc-500 dark:text-zinc-400"> · {idea.when}</span>
                </span>
              </div>

            {/* Badge & Live Pulse */}
            <div className="items-center gap-3">
              <Badge
                variant="outline"
                className="inline-flex items-center gap-1.5 rounded-full border-red-600/30 bg-red-50 px-3 py-3 text-[9px] font-medium uppercase tracking-[0.25em] text-red-700 shadow-[0_0_15px_rgba(239,68,68,0.08)] backdrop-blur-sm dark:border-red-500/25 dark:bg-red-950/30 dark:text-red-400 dark:shadow-[0_0_15px_rgba(239,68,68,0.1)] sm:px-3.5 sm:text-[10px] sm:tracking-[0.3em]"
              >
                <Sparkles className="size-3 text-red-600 dark:text-red-400" />
                Digital Time Capsule
              </Badge> 
            </div>

            <div className="group relative inline-block max-w-2xl select-none">
              <h1 className="leading-[1.08] tracking-tight">
                <span className="block font-serif text-4xl sm:text-[52px]">
                  <span className="font-semibold text-zinc-900 dark:text-[#fcfbf9] dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                    Write it.{' '}
                  </span>
                  <span className="inline-block bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 bg-clip-text font-semibold italic text-transparent transition-all duration-300 dark:from-amber-200 dark:via-amber-100 dark:to-amber-300 dark:drop-shadow-[0_0_18px_rgba(245,158,11,0.4)] dark:hover:drop-shadow-[0_0_28px_rgba(245,158,11,0.7)]">
                    Feel it.
                  </span>
                </span>

                <span className="relative mt-1 block font-serif text-4xl font-normal italic sm:text-[52px]">
                  <span
                    className="pointer-events-none absolute -inset-x-4 -inset-y-1 -z-10 animate-aura rounded-2xl bg-gradient-to-r from-red-500/15 via-rose-400/10 to-transparent blur-xl dark:from-red-600/30 dark:via-rose-500/20"
                    aria-hidden="true"
                  />
                  <span className="animate-text-flow bg-gradient-to-r from-[#dc2626] via-[#e11d48] via-50% to-[#991b1b] bg-clip-text font-semibold text-transparent dark:from-[#ef4444] dark:via-[#fb7185] dark:to-[#b91c1c] dark:drop-shadow-[0_0_22px_rgba(244,63,94,0.4)]">
                    Seal it. Become it.
                  </span>
                </span>
              </h1>

              {/* Arc Stroke */}
              <div className="pointer-events-none relative -mt-1 flex w-full justify-center sm:-mt-2">
                <svg
                  viewBox="0 0 320 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[75%] max-w-[340px] animate-arc-glow overflow-visible transition-transform duration-500 group-hover:scale-105 sm:w-[70%]"
                >
                  <defs>
                    <linearGradient id="arcGlowAnimated" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
                      <stop offset="20%" stopColor="#f43f5e" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#fb7185" stopOpacity="1" />
                      <stop offset="80%" stopColor="#e11d48" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 10 16 Q 160 4 310 13"
                    stroke="url(#arcGlowAnimated)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Description */}
            <p className="max-w-xl text-xs font-light leading-relaxed text-zinc-600 dark:text-white/60 sm:text-base">
              A private digital time capsule for your thoughts, memories,
              letters, and future confessions. Write what matters today.
              Open it when the time is right.
            </p>

            {/* Emotional Message & Action Block */}
            <div className="max-w-xl space-y-4 pt-1">
              <div className="space-y-1.5 border-l-2 border-red-600/60 pl-3.5 dark:border-red-700/60 sm:pl-4">
                <p className="font-serif text-sm italic leading-relaxed text-zinc-800 dark:text-zinc-200 sm:text-base">
                  “Some words are meant for tomorrow.”
                </p>
                <p className="text-xs font-light leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[13px]">
                  Write a private letter to your future self or someone you love. Sealed until the day you choose to open it.
                </p>
              </div>

              <div className="pt-1">
                <Button
                  onClick={scrollToForm}
                  className="group relative inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#b91c1c] via-[#991b1b] to-[#7f1d1d] px-6 text-xs font-medium uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(185,28,28,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_6px_28px_rgba(225,29,72,0.4)] dark:shadow-[0_0_25px_rgba(185,28,28,0.4)] dark:hover:shadow-[0_0_35px_rgba(225,29,72,0.6)]"
                >
                  <Feather className="size-4 text-rose-200 transition-transform duration-300 group-hover:-rotate-12" />
                  <span> Seal a Letter </span>
                </Button>
              </div>
            </div>

           {/* Security Features */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-black/10 pt-4 font-mono text-[9px] text-zinc-600 dark:border-white/10 dark:text-white/60 sm:gap-x-5 sm:gap-y-4 sm:text-[10px] md:gap-x-6 md:text-[11px]">
              <div className="flex items-center gap-2">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-950/40 sm:size-7">
                  <LockKeyhole className="size-3 text-[#dc2626] sm:size-3.5" />
                </div>
                <span>AES-256 Encrypted</span>
              </div>

              <span className="hidden h-4 w-px bg-black/10 dark:bg-white/10 sm:block" />

              <div className="flex items-center gap-2">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-950/40 sm:size-7">
                  <Layers3 className="size-3 text-[#dc2626] sm:size-3.5" />
                </div>
                <span>Envelope Encryption</span>
              </div>

              <span className="hidden h-4 w-px bg-black/10 dark:bg-white/10 sm:block" />

              <div className="flex items-center gap-2">
                <div className="flex size-6 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-950/40 sm:size-7">
                  <Clock3 className="size-3 text-[#dc2626] sm:size-3.5" />
                </div>
                <span>Time-Locked</span>
              </div>
            </div>
          </div>

          {/* Right Column - Capsule Form */}
          <div className="w-full lg:col-span-6 lg:flex lg:justify-end">
            <div className="mx-auto w-full">
              <CapsuleForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnsealHero;