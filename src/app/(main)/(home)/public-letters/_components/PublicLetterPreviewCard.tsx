import { ArrowUpRight, Clock, Quote, Unlock } from 'lucide-react';
import { PublicLetterItem } from './types';

interface PublicLetterPreviewCardProps {
  letter: PublicLetterItem;
  onSelect: (letter: PublicLetterItem) => void;
}

const WORDS_PER_MINUTE = 200;

function getReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

function getInitial(name: string): string {
  return (name || 'A').trim().charAt(0).toUpperCase();
}

const PublicLetterPreviewCard = ({ letter, onSelect }: PublicLetterPreviewCardProps) => {
  return (
    <article
      onClick={() => onSelect(letter)}
      role="button"
      tabIndex={0}
      aria-label={`Read letter by ${letter.authorName}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(letter);
        }
      }}
      className="group relative flex min-h-72 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#991b1b]/50 hover:bg-card hover:shadow-xl hover:shadow-[#991b1b]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991b1b] sm:p-6"
    >
      {/* Hover accent bar */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-[#991b1b] transition-transform duration-300 group-hover:scale-y-100" />

      {/* Soft glow */}
      <span className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-[#991b1b]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#991b1b]/10" />

      <div className="relative space-y-5">
        {/* Status */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-[0.18em] text-[#991b1b] dark:text-rose-400">
            <Unlock className="size-3" />
            UNSEALED
          </span>
          <Quote className="size-5 text-border transition-colors duration-300 group-hover:text-[#991b1b]/40" />
        </div>

        {/* Excerpt */}
        <p className="line-clamp-4 font-serif text-[15px] leading-[1.75] text-foreground/95 sm:text-[16px]">
          {letter.excerpt}
        </p>

        {/* Mini timeline */}
        <div>
          <div className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full border border-muted-foreground/60" />
            <span className="h-px flex-1 bg-gradient-to-r from-border to-[#991b1b]/40" />
            <span className="shrink-0 rounded-full border border-border/80 bg-muted/40 px-2.5 py-0.5 text-[9px] font-mono tracking-wide text-muted-foreground">
              {letter.lockedDays}
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-[#991b1b]/40 to-[#991b1b]" />
            <span className="size-2 shrink-0 rounded-full bg-[#991b1b]" />
          </div>

          <div className="mt-2 flex justify-between gap-3 text-[10px] font-mono">
            <div className="min-w-0">
              <span className="block text-[8px] tracking-wider text-muted-foreground">
                SEALED
              </span>
              <span className="block truncate text-foreground/90">
                {letter.sealedDate}
              </span>
            </div>
            <div className="min-w-0 text-right">
              <span className="block text-[8px] tracking-wider text-muted-foreground">
                UNLOCKED
              </span>
              <span className="block truncate text-[#991b1b] dark:text-rose-400">
                {letter.unsealedDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 text-xs font-semibold text-foreground">
            {getInitial(letter.authorName)}
          </span>
          <div className="min-w-0 text-xs font-mono leading-tight">
            <span className="block truncate font-medium text-foreground">
              {letter.authorName}
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="size-3" />
              {getReadingTime(letter.fullContent)}
            </span>
          </div>
        </div>

        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border/80 text-muted-foreground transition-all duration-300 group-hover:border-[#991b1b] group-hover:bg-[#991b1b] group-hover:text-white">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
    </article>
  );
};

export default PublicLetterPreviewCard;