"use client";

import React, { useEffect, useState } from "react";

const TYPING_LINES = [
  "Dear future self, I hope you kept going...",
  "Remember why we started this journey.",
  "A letter sealed in time for tomorrow.",
];

export const YourDeviceTypingPreview = () => {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentLine = TYPING_LINES[lineIndex];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentLine.length) {
      timeout = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 65);
    } else if (!isDeleting && charCount === currentLine.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, 30);
    } else if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setLineIndex((prev) => (prev + 1) % TYPING_LINES.length);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, currentLine]);

  const visibleText = currentLine.slice(0, charCount);

  return (
    <div className="relative z-10 flex flex-1 flex-col items-center">
      <div className="relative flex h-28 w-20 items-center justify-center sm:h-38 sm:w-28 lg:h-44 lg:w-32">
        {/* Ambient Device Backlight */}
        <div className="pointer-events-none absolute inset-4 rounded-2xl bg-red-500/10 blur-xl dark:bg-red-500/10" />

        {/* Smartphone Frame */}
        <div className="relative flex h-24 w-13 flex-col items-center justify-between rounded-[14px] border border-zinc-400/80 bg-zinc-900 p-[1.5px] shadow-[0_14px_28px_-8px_rgba(0,0,0,0.35)] ring-1 ring-black/10 sm:h-32 sm:w-18 sm:rounded-[18px] sm:border-[1.5px] sm:p-[2px] lg:h-38 lg:w-21 lg:rounded-[20px] dark:border-zinc-600/80 dark:bg-[#050608] dark:shadow-[0_14px_28px_-8px_rgba(0,0,0,0.6)] dark:ring-white/10">
          {/* Left Side Buttons (Volume) */}
          <div className="absolute -left-[2.5px] top-5 h-2.5 w-[2px] rounded-l-[1px] bg-zinc-400/80 sm:-left-[3px] sm:top-7 sm:h-3.5 dark:bg-zinc-600/80" />
          <div className="absolute -left-[2.5px] top-8.5 h-2.5 w-[2px] rounded-l-[1px] bg-zinc-400/80 sm:-left-[3px] sm:top-11.5 sm:h-3.5 dark:bg-zinc-600/80" />

          {/* Right Side Button (Power) */}
          <div className="absolute -right-[2.5px] top-6.5 h-3.5 w-[2px] rounded-r-[1px] bg-zinc-400/80 sm:-right-[3px] sm:top-9 sm:h-4.5 dark:bg-zinc-600/80" />

          {/* Inner Screen */}
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] border border-black/10 bg-white p-0.5 sm:rounded-[16px] sm:p-1 dark:border-white/10 dark:bg-[#0b0c10]">
            {/* Top Dynamic Island */}
            <div className="mx-auto mb-0.5 flex h-1 w-4 items-center justify-end rounded-full bg-black px-0.5 sm:h-1.5 sm:w-6">
              <div className="size-0.5 rounded-full bg-zinc-700" />
            </div>

            {/* Mini Tab Bar */}
            <div className="grid grid-cols-2 gap-0.5 rounded-[4px] border border-black/10 bg-black/[0.03] p-[1.5px] dark:border-white/10 dark:bg-white/[0.03]">
              <div className="truncate rounded-[2.5px] bg-black/10 px-0.5 py-[1px] text-center font-mono text-[4px] leading-none text-zinc-900 sm:text-[5.5px] lg:text-[6px] dark:bg-white/10 dark:text-white">
                Future Self
              </div>
              <div className="truncate rounded-[2.5px] px-0.5 py-[1px] text-center font-mono text-[4px] leading-none text-zinc-500 sm:text-[5.5px] lg:text-[6px]">
                Someone
              </div>
            </div>

            {/* Mini Letter Editor Box with Real Typed Text */}
            <div className="my-0.5 flex flex-1 flex-col justify-between rounded-[4px] border border-black/15 bg-zinc-50 p-1 dark:border-white/15 dark:bg-zinc-950/95">
              <div className="break-words font-mono text-[4.5px] leading-[1.35] text-zinc-800 sm:text-[6px] lg:text-[6.5px] dark:text-zinc-200">
                <span>{visibleText}</span>
                <span className="ml-[0.5px] inline-block h-1.5 w-[1px] translate-y-[0.5px] animate-pulse bg-red-500 sm:h-[7.5px] dark:bg-red-400" />
              </div>

              <div className="text-right font-mono text-[3.5px] leading-none text-zinc-500 sm:text-[5px] dark:text-zinc-400">
                {charCount} chars
              </div>
            </div>

            {/* Mini Unseal Timer + Private Pill */}
            <div className="flex items-center justify-between gap-0.5">
              <span className="truncate rounded-[3px] border border-black/10 bg-black/[0.04] px-1 py-[1px] font-mono text-[4px] leading-none text-zinc-600 sm:text-[5px] lg:text-[5.5px] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                1_year
              </span>
              <span className="truncate rounded-[3px] border border-red-500/60 bg-red-500/10 px-1 py-[1px] font-mono text-[4px] leading-none text-red-600 sm:text-[5px] lg:text-[5.5px] dark:text-red-400">
                Private
              </span>
            </div>

            {/* Bottom Home Indicator */}
            <div className="mx-auto mt-0.5 h-0.5 w-5 rounded-full bg-black/25 sm:w-7 dark:bg-white/25" />
          </div>
        </div>
      </div>

      <span className="mt-3 whitespace-nowrap text-center font-mono text-[8px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:mt-5 sm:text-[10px] sm:tracking-[0.25em] lg:text-[11px]">
        YOUR DEVICE
      </span>
    </div>
  );
};