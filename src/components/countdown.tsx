// countdown.tsx - Live countdown until a letter unseals, plus a hook that fetches the content when time is up.
// The real lock is on the server (letter.service.ts toView); this is UI only.
"use client";

import { useEffect, useRef, useState } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** Delivery time has passed (or the date is invalid) */
  isDone: boolean;
  /** Went from locked to unlocked while the page was open (only then is the content refetched) */
  justUnlocked: boolean;
}

// ms → days/hours/minutes/seconds
export function splitRemaining(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

// One-line text: "12d 04h 33m 10s" (omits days when 0)
export function formatCountdown(c: Pick<CountdownValue, "days" | "hours" | "minutes" | "seconds">) {
  const tail = `${pad(c.hours)}h ${pad(c.minutes)}m ${pad(c.seconds)}s`;
  return c.days > 0 ? `${c.days}d ${tail}` : tail;
}

export function useCountdown(target?: string | number | Date | null): CountdownValue {
  const targetMs = target ? new Date(target).getTime() : NaN;
  const valid = !Number.isNaN(targetMs);

  const [now, setNow] = useState(() => Date.now());
  const [sawLocked, setSawLocked] = useState(false);

  useEffect(() => {
    if (!valid) return;

    const tick = () => {
      const n = Date.now();
      setNow(n);
      if (n < targetMs) setSawLocked(true);
      return n;
    };

    if (tick() >= targetMs) return; // Already unsealed: no timer needed

    const id = window.setInterval(() => {
      if (tick() >= targetMs) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetMs, valid]);

  const remaining = valid ? Math.max(0, targetMs - now) : 0;
  const isDone = remaining === 0;

  return { ...splitRemaining(remaining), isDone, justUnlocked: isDone && sawLocked };
}

/**
 * Refetches the letter after the countdown ends, until the content arrives.
 * If the client clock is ahead of the server, the first fetch may lack content, so retry every 5s (max 12 times).
 */
export function useUnlockRefetch(
  justUnlocked: boolean,
  hasContent: boolean,
  refetch?: () => unknown,
) {
  const refetchRef = useRef(refetch);
  useEffect(() => {
    refetchRef.current = refetch;
  }, [refetch]);

  useEffect(() => {
    if (!justUnlocked || hasContent) return;

    let tries = 0;
    void refetchRef.current?.();
    const id = window.setInterval(() => {
      if (++tries > 12) {
        window.clearInterval(id);
        return;
      }
      void refetchRef.current?.();
    }, 5000);
    return () => window.clearInterval(id);
  }, [justUnlocked, hasContent]);
}

// DAYS | HRS | MIN | SEC boxes. card = dashboard card, page = detail page; both follow the theme
export function CountdownBoxes({
  countdown,
  variant = "page",
}: {
  countdown: CountdownValue;
  variant?: "card" | "page";
}) {
  const items = [
    { label: "Days", value: String(countdown.days) },
    { label: "Hrs", value: pad(countdown.hours) },
    { label: "Min", value: pad(countdown.minutes) },
    { label: "Sec", value: pad(countdown.seconds) },
  ];
  const isCard = variant === "card";

  return (
    <div
      role="timer"
      aria-label={`Time until unsealing: ${formatCountdown(countdown)}`}
      className={`grid w-full grid-cols-4 ${isCard ? "gap-1.5" : "gap-2 sm:gap-3"}`}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={
            isCard
              ? "rounded-xl border border-border bg-background/70 py-2 text-center dark:border-white/10 dark:bg-white/5"
              : "rounded-xl border border-border bg-background/60 py-3 text-center sm:py-4"
          }
        >
          <div
            className={
              isCard
                ? "font-mono text-lg font-semibold tabular-nums text-foreground"
                : "font-mono text-2xl font-semibold tabular-nums text-foreground sm:text-4xl"
            }
          >
            {item.value}
          </div>
          <div
            className={
              isCard
                ? "mt-0.5 font-mono text-[8px] uppercase tracking-wider text-muted-foreground"
                : "mt-1 font-mono text-[9px] uppercase tracking-widest text-muted-foreground"
            }
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
