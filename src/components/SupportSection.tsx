"use client";

import { Button } from "@base-ui/react/button";
import {
  ArrowUpRight,
  Coffee,
  Heart,
  Lock,
  ShieldCheck,
  EyeOff,
  Sparkles,
} from "lucide-react";
import React, { useState } from "react";

const TIERS = [
  {
    id: 1,
    label: "1 Coffee",
    amount: "Small kindness",
    note: "A little support to keep us going.",
  },
  {
    id: 3,
    label: "3 Coffees",
    amount: "More support",
    note: "Helps keep our infrastructure running.",
  },
  {
    id: 5,
    label: "5 Coffees",
    amount: "Big kindness",
    note: "Supports emails and scheduled deliveries.",
  },
];

const TRUST = [
  { icon: ShieldCheck, text: "Ad-free" },
  { icon: EyeOff, text: "Tracker-free" },
  { icon: Lock, text: "Privacy-first" },
];

export const SupportSection = () => {
  const [tier, setTier] = useState(TIERS[1]);

  return (
    <section
      id="support"
      className="relative isolate overflow-hidden border-t border-border/50 bg-background px-4 py-20 text-foreground sm:px-6 sm:py-28 dark:bg-[#07080a]"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-red-950/[0.06] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 top-0 h-[25rem] w-[25rem] rounded-full bg-rose-900/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* LEFT: Story */}
          <div className="relative">
            {/* Decorative seal */}
            <div className="mb-8 flex items-center gap-3">
              <div className="relative flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-red-700 via-red-800 to-red-950 shadow-xl shadow-red-950/20">
                <Heart className="size-4 fill-white text-white" />

                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-rose-800 dark:text-rose-400">
                  Independent project
                </p>

                <p className="text-xs text-muted-foreground">
                  Built with love, kept alive by kindness.
                </p>
              </div>
            </div>

            {/* Heading */}
            <h2 className="max-w-xl font-serif text-4xl font-normal leading-[1.15] tracking-tight sm:text-5xl">
              Some things are
              <br />
              worth keeping
              <br />
              <span className="italic text-rose-800 dark:text-rose-400">
                alive.
              </span>
            </h2>

            {/* Story */}
            <div className="mt-7 max-w-lg space-y-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              <p>
                Every letter holds a dream, a memory, or a promise
                to tomorrow.
              </p>

              <p>
                UnSeal gives those moments a place in the future.
                We're building a quiet corner of the internet where
                your words remain yours — without ads, without
                trackers, without compromise.
              </p>

              <p>
                If you believe in what we're creating, consider
                leaving us a coffee. Your kindness helps someone
                send a letter today — and open it when the time
                is right.
              </p>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {TRUST.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="inline-flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <Icon className="size-3.5 text-emerald-600 dark:text-emerald-500" />
                  {text}
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="mt-10 border-l border-rose-900/30 pl-4 dark:border-rose-400/30">
              <p className="font-serif text-sm italic text-muted-foreground">
                "Lock today's thoughts. Unseal tomorrow."
              </p>
            </div>
          </div>

          {/* RIGHT: Donation Panel */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-5 shadow-2xl shadow-black/[0.03] sm:p-8 dark:border-white/[0.09] dark:bg-white/[0.025]">
              {/* Top accent */}
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-rose-800/50 to-transparent dark:via-rose-400/50" />

              {/* Panel heading */}
              <div className="mb-7">
                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-400">
                  <Coffee className="size-4" />

                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    Support our journey
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-normal tracking-tight sm:text-3xl">
                  Leave a little kindness.
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Choose a coffee. Help us make tomorrow a little
                  more meaningful.
                </p>
              </div>

              {/* Tier selection */}
              <div
                role="radiogroup"
                aria-label="Choose support amount"
                className="space-y-2.5"
              >
                {TIERS.map((t) => {
                  const active = tier.id === t.id;

                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTier(t)}
                      className={`group flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                        active
                          ? "border-rose-800/50 bg-rose-900/[0.04] dark:border-rose-400/40 dark:bg-rose-500/[0.06]"
                          : "border-border/70 hover:border-rose-900/20 hover:bg-muted/30 dark:border-white/[0.07] dark:hover:border-rose-400/20"
                      }`}
                    >
                      {/* Radio */}
                      <div
                        className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? "border-rose-800 dark:border-rose-400"
                            : "border-muted-foreground/40"
                        }`}
                      >
                        {active && (
                          <div className="size-2 rounded-full bg-rose-800 dark:bg-rose-400" />
                        )}
                      </div>

                      {/* Coffee */}
                      <Coffee
                        className={`size-4 shrink-0 ${
                          active
                            ? "text-rose-800 dark:text-rose-400"
                            : "text-muted-foreground"
                        }`}
                      />

                      {/* Text */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">
                            {t.label}
                          </span>

                          <span
                            className={`font-mono text-[9px] uppercase tracking-wider ${
                              active
                                ? "text-rose-800 dark:text-rose-400"
                                : "text-muted-foreground"
                            }`}
                          >
                            {t.amount}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {t.note}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-5">
                <Button
                  render={
                    <a
                      href="https://https://www.supportkori.com/unseal"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#991b1b] px-6 text-sm font-medium text-white shadow-lg shadow-red-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7f1d1d] hover:shadow-xl hover:shadow-red-950/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 dark:bg-rose-700 dark:hover:bg-rose-600"
                >
                  {/* Shimmer */}
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden" />

                  <Coffee className="size-4 transition-transform duration-300 group-hover:-rotate-12" />

                  <span>Buy {tier.label}</span>

                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
              </div>

              {/* Reassurance */}
              <div className="mt-5 flex items-center justify-center gap-2">
                <Sparkles className="size-3 text-rose-800/60 dark:text-rose-400/60" />

                <p className="text-center text-[11px] text-muted-foreground">
                  No pressure. Every little kindness means something.
                </p>
              </div>

              {/* Divider */}
              <div className="my-6 h-px bg-border/60" />

              {/* Bottom */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] text-muted-foreground">
                  100% voluntary support
                </span>

                <span className="font-mono text-[10px] text-muted-foreground">
                  UNSEAL © 2026
                </span>
              </div>
            </div>

            {/* Decorative background seal */}
            <div className="pointer-events-none absolute -bottom-8 -right-8 -z-10 size-32 rounded-full border border-rose-900/[0.08] dark:border-rose-400/[0.06]" />

            <div className="pointer-events-none absolute -bottom-4 -right-4 -z-10 size-24 rounded-full border border-rose-900/[0.06] dark:border-rose-400/[0.04]" />
          </div>
        </div>
      </div>
    </section>
  );
};