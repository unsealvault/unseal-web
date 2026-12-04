"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CalendarCheck,
  FileText,
  Globe,
  Hourglass,
  PenLine,
} from "lucide-react";
import { usePublicLetters } from "@/hooks/use-letter";
import {
  PublicLetter,
  VaultLetter,
  formatShortDate,
  mapLetterToVaultLetter,
} from "@/app/(main)/(home)/public-vault/_components/types";
import VaultCard from "@/app/(main)/(home)/public-vault/_components/VaultCard";

const PREVIEW_COUNT = 3;

const PublicVaultTeaser = () => {
  const router = useRouter();
  const { letters: publicLetters, isLoading } = usePublicLetters();

  console.log("public letter", publicLetters)

  const [preview, setPreview] = useState<VaultLetter[]>([]);
  const [isMapping, setIsMapping] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const syncPreview = async () => {
      const rawList = Array.isArray(publicLetters)
        ? (publicLetters as unknown as PublicLetter[])
        : [];

      if (rawList.length === 0) {
        setPreview([]);
        return;
      }

      // Most recently unsealed first
      const latest = [...rawList]
        .sort(
          (a, b) =>
            new Date(b.deliverAt).getTime() - new Date(a.deliverAt).getTime()
        )
        .slice(0, PREVIEW_COUNT);

      setIsMapping(true);
      try {
        const mapped = await Promise.all(
          latest.map((item, idx) => mapLetterToVaultLetter(item, idx))
        );
        if (isMounted) setPreview(mapped);
      } catch (error) {
        console.error("Failed to map public letters:", error);
      } finally {
        if (isMounted) setIsMapping(false);
      }
    };

    syncPreview();

    return () => {
      isMounted = false;
    };
  }, [publicLetters]);

  // Real stats computed from the public letters returned by the API
  const stats = useMemo(() => {
    const rawList = Array.isArray(publicLetters)
      ? (publicLetters as unknown as PublicLetter[])
      : [];

    if (rawList.length === 0) return null;

    const DAY = 1000 * 60 * 60 * 24;
    let longestDays = 0;
    let latestUnsealed = 0;

    for (const item of rawList) {
      const created = new Date(item.createdAt).getTime();
      const deliver = new Date(item.deliverAt).getTime();
      if (Number.isNaN(created) || Number.isNaN(deliver)) continue;

      longestDays = Math.max(longestDays, Math.round((deliver - created) / DAY));
      latestUnsealed = Math.max(latestUnsealed, deliver);
    }

    return {
      total: rawList.length,
      longestDays: Math.max(1, longestDays),
      latestUnsealed: latestUnsealed
        ? formatShortDate(new Date(latestUnsealed).toISOString())
        : "—",
    };
  }, [publicLetters]);

  const showLoader = (isLoading && preview.length === 0) || isMapping;

  return (
    <section className="relative w-full overflow-hidden border-t border-border/60 bg-background px-4 py-16 text-foreground transition-colors duration-300 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/15 sm:h-96 sm:w-96" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-border/60 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 px-3 py-1 text-[10px] font-mono tracking-[0.18em] text-[#991b1b] dark:text-rose-400 sm:text-xs">
              <Globe className="size-3" />
              <span>PUBLIC VAULT</span>
            </div>

            <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Letters unlocked from the past
            </h2>

            <p className="max-w-2xl text-xs font-light leading-relaxed text-muted-foreground sm:text-sm">
              When writing a time capsule, authors can choose to make it public.
              Once its unlock date arrives, the letter appears here for anyone to
              read, under the author&apos;s chosen name or as Anonymous.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/public-vault"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#991b1b]/40 bg-[#991b1b]/10 px-5 py-2.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#991b1b] shadow-xs transition-all duration-300 hover:bg-[#991b1b] hover:text-white dark:text-rose-400 dark:hover:bg-[#991b1b] sm:w-auto sm:px-6 sm:py-3 sm:text-xs"
            >
              <span>Open the Public Vault</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-4" />
            </Link>
          </div>
        </div>

        {/* Content: real letters, loading, or honest empty state */}
        <div className="mt-8">
          {showLoader ? (
            <div className="rounded-2xl border border-border/60 bg-card/40 px-6 py-14 text-center text-xs font-mono text-muted-foreground">
              Loading unsealed public letters...
            </div>
          ) : preview.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/80 bg-card/40 px-6 py-14 text-center">
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                <PenLine className="size-5" />
              </span>
              <div className="space-y-1.5">
                <h3 className="font-serif text-lg font-medium text-foreground">
                  No public letters have been unsealed yet
                </h3>
                <p className="mx-auto max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Letters appear here after their unlock date, if the author chose
                  to make them public. Write one today and it could be among the
                  first.
                </p>
              </div>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded-full bg-[#991b1b] px-5 py-2.5 text-[11px] font-mono tracking-wider text-white transition-opacity hover:opacity-90"
              >
                Write a letter
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {preview.map((item) => (
                <VaultCard
                  key={item.id}
                  letter={item}
                  onSelect={() => router.push("/public-vault")}
                />
              ))}
            </div>
          )}
        </div>

        {/* Real stats */}
        {stats && (
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-border/60 pt-6 sm:grid-cols-3 sm:gap-4">
            <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-card/40 px-4 py-3">
              <FileText className="size-4 text-[#991b1b] dark:text-rose-400" />
              <div>
                <p className="text-[10px] font-mono tracking-wider text-muted-foreground">
                  UNSEALED LETTERS
                </p>
                <p className="text-xs font-medium text-foreground">
                  {stats.total.toLocaleString()} public{" "}
                  {stats.total === 1 ? "capsule" : "capsules"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-card/40 px-4 py-3">
              <Hourglass className="size-4 text-[#991b1b] dark:text-rose-400" />
              <div>
                <p className="text-[10px] font-mono tracking-wider text-muted-foreground">
                  LONGEST WAIT
                </p>
                <p className="text-xs font-medium text-foreground">
                  {stats.longestDays.toLocaleString()}{" "}
                  {stats.longestDays === 1 ? "day" : "days"} in the vault
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-card/40 px-4 py-3">
              <CalendarCheck className="size-4 text-[#991b1b] dark:text-rose-400" />
              <div>
                <p className="text-[10px] font-mono tracking-wider text-muted-foreground">
                  LATEST UNSEALED
                </p>
                <p className="text-xs font-medium text-foreground">
                  {stats.latestUnsealed}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PublicVaultTeaser;