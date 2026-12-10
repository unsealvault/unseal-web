import { useEffect, useState } from 'react';
import { Check, Copy, Lock, Quote, Unlock, User, X } from 'lucide-react';
import { PublicLetterItem } from './types';

interface PublicLetterModalProps {
  letter: PublicLetterItem | null;
  onClose: () => void;
}

const PublicLetterModal = ({ letter, onClose }: PublicLetterModalProps) => {
  const [copied, setCopied] = useState(false);

  // Close the modal on Esc + lock background scroll
  useEffect(() => {
    if (!letter) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [letter, onClose]);

  if (!letter) return null;

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(letter.fullContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md animate-in fade-in duration-200 sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border/80 bg-card text-card-foreground shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top accent line */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#991b1b] to-transparent" />

        <div className="p-5 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/10 px-2.5 py-1 text-[10px] font-mono font-semibold tracking-wider text-[#991b1b] dark:text-rose-400">
                <Unlock className="size-3" />
                UNSEALED
              </div>

              <div>
                <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl lg:text-3xl">
                  A letter from the past
                </h2>
                <p className="mt-1 text-[10px] font-mono tracking-wide text-muted-foreground sm:text-xs">
                  {letter.lockedDays}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close letter"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/60 bg-muted/30 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Timeline: sealed -> unlocked */}
          <div className="mt-6 flex items-center gap-3 font-mono">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                <Lock className="size-3.5" />
              </span>
              <div className="leading-tight">
                <span className="block text-[9px] text-muted-foreground sm:text-[10px]">
                  SEALED
                </span>
                <span className="block text-xs font-medium text-foreground">
                  {letter.sealedDate}
                </span>
              </div>
            </div>

            <div className="h-px flex-1 bg-gradient-to-r from-border via-[#991b1b]/50 to-[#991b1b]" />

            <div className="flex items-center gap-2">
              <div className="text-right leading-tight">
                <span className="block text-[9px] text-muted-foreground sm:text-[10px]">
                  UNLOCKED
                </span>
                <span className="block text-xs font-medium text-[#991b1b] dark:text-rose-400">
                  {letter.unsealedDate}
                </span>
              </div>
              <span className="flex size-7 items-center justify-center rounded-full border border-[#991b1b]/40 bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
                <Unlock className="size-3.5" />
              </span>
            </div>
          </div>

          {/* Letter body */}
          <div className="relative mt-6 rounded-2xl border border-border/50 bg-muted/20 px-5 py-6 sm:px-7 sm:py-8">
            <Quote className="absolute right-4 top-4 size-6 text-[#991b1b]/20 sm:size-8" />

            <p className="whitespace-pre-line font-serif text-[15px] font-light leading-[1.85] text-foreground/95 sm:text-[16px] lg:text-[17px]">
              {letter.fullContent}
            </p>
          </div>

          {/* Footer */}
          <div className="mt-6 flex flex-col gap-4 text-xs font-mono sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full border border-border bg-muted/40 text-muted-foreground">
                <User className="size-4" />
              </span>
              <div className="leading-tight">
                <span className="block text-[9px] text-muted-foreground sm:text-[10px]">
                  AUTHORED BY
                </span>
                <span className="block font-medium text-foreground">
                  {letter.authorName}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy letter</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicLetterModal;