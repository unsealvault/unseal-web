// countdown.tsx - চিঠি আনসিল হওয়া পর্যন্ত লাইভ কাউন্টডাউন + সময় হলে সার্ভার থেকে লেখা আনার হুক।
// সত্যিকারের তালা সার্ভারে (letter.service.ts toView); এখানে শুধু UI দেখানো হয়।
"use client";

import { useEffect, useRef, useState } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** ডেলিভারি সময় পার হয়ে গেছে (বা তারিখ অবৈধ) */
  isDone: boolean;
  /** পেজ খোলা থাকা অবস্থায় লক থেকে আনলক হলো (শুধু তখনই সার্ভার থেকে লেখা আবার আনা হয়) */
  justUnlocked: boolean;
}

// মিলিসেকেন্ড → দিন/ঘণ্টা/মিনিট/সেকেন্ড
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

// এক লাইনের লেখা: "12d 04h 33m 10s" (দিন ০ হলে "04h 33m 10s")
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

    if (tick() >= targetMs) return; // আগেই আনসিল: টাইমার লাগে না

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
 * কাউন্টডাউন শেষ হলে সার্ভার থেকে চিঠি আবার আনে, যতক্ষণ না লেখা আসে।
 * ক্লায়েন্ট ঘড়ি সার্ভারের আগে থাকলে প্রথম ফেচে লেখা নাও আসতে পারে, তাই ৫ সেকেন্ড পরপর (সর্বোচ্চ ১২ বার) চেষ্টা।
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

// DAYS | HRS | MIN | SEC বক্স। card = ড্যাশবোর্ড কার্ড (সবসময় ডার্ক), page = থিম-অনুসারী ডিটেইল পেজ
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
              ? "rounded-xl border border-white/10 bg-white/5 py-2 text-center"
              : "rounded-xl border border-border bg-background/60 py-3 text-center sm:py-4"
          }
        >
          <div
            className={
              isCard
                ? "font-mono text-lg font-semibold tabular-nums text-[#fbf8f3]"
                : "font-mono text-2xl font-semibold tabular-nums text-foreground sm:text-4xl"
            }
          >
            {item.value}
          </div>
          <div
            className={
              isCard
                ? "mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/40"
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
