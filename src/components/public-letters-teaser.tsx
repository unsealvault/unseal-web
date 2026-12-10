"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { usePublicLetters } from "@/hooks/use-letter";
import {
  PublicLetter,
  PublicLetterItem,
  mapLetterToPublicItem,
} from "@/app/(main)/(home)/public-letters/_components/types";
import PublicLetterPreviewCard from "@/app/(main)/(home)/public-letters/_components/PublicLetterPreviewCard";
import PublicLetterModal from "@/app/(main)/(home)/public-letters/_components/PublicLetterModal";

// Only one featured letter is shown for now
const PREVIEW_COUNT = 1;

const PublicLettersTeaser = () => {
  const { letters: publicLetters } = usePublicLetters();

  const [preview, setPreview] = useState<PublicLetterItem[]>([]);
  // Starts as true so the section never flashes before the first mapping finishes
  const [isMapping, setIsMapping] = useState(true);
  // Letter currently open in the modal
  const [selectedLetter, setSelectedLetter] = useState<PublicLetterItem | null>(
    null
  );

  useEffect(() => {
    let isMounted = true;

    const syncPreview = async () => {
      const rawList = Array.isArray(publicLetters)
        ? (publicLetters as unknown as PublicLetter[])
        : [];

      if (rawList.length === 0) {
        setPreview([]);
        setIsMapping(false);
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
          latest.map((item, idx) => mapLetterToPublicItem(item, idx))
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

  const hasPublicLetters =
    Array.isArray(publicLetters) && publicLetters.length > 0;

  // No public letters (or mapping failed): hide the whole section on the homepage.
  // This must stay below all hooks.
  if (!hasPublicLetters || (!isMapping && preview.length === 0)) {
    return null;
  }

  const showLoader = isMapping && preview.length === 0;

  return (
    <section className="relative w-full overflow-hidden border-t border-border/60 bg-background py-16 text-foreground transition-colors duration-300 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/15 sm:h-96 sm:w-96" />

      <div className="page-container relative z-10">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-border/60 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 px-3 py-1 text-[10px] font-mono tracking-[0.18em] text-[#991b1b] dark:text-rose-400 sm:text-xs">
              <Globe className="size-3" />
              <span>PUBLIC LETTERS</span>
            </div>

            <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              A letter unlocked from the past
            </h2>

            <p className="max-w-2xl text-xs font-normal leading-relaxed text-muted-foreground sm:text-sm">
              When writing a time capsule, authors can choose to make it public.
              Once its unlock date arrives, the letter appears here for anyone to
              read, under the author&apos;s chosen name or as Anonymous.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/public-letters"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#991b1b]/40 bg-[#991b1b]/10 px-5 py-2.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#991b1b] shadow-xs transition-all duration-300 hover:bg-[#991b1b] hover:text-white dark:text-rose-400 dark:hover:bg-[#991b1b] sm:w-auto sm:px-6 sm:py-3 sm:text-xs"
            >
              <span>Browse Public Letters</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-4" />
            </Link>
          </div>
        </div>

        {/* Single featured letter, centered */}
        <div className="mx-auto mt-8 w-full max-w-xl">
          {showLoader ? (
            <div className="rounded-2xl border border-border/60 bg-card/40 px-6 py-14 text-center text-xs font-mono text-muted-foreground">
              Loading unsealed public letter...
            </div>
          ) : (
            preview.map((item) => (
              <PublicLetterPreviewCard
                key={item.id}
                letter={item}
                onSelect={setSelectedLetter}
              />
            ))
          )}
        </div>
      </div>

      {/* Read the letter without leaving the homepage */}
      <PublicLetterModal
        letter={selectedLetter}
        onClose={() => setSelectedLetter(null)}
      />
    </section>
  );
};

export default PublicLettersTeaser;