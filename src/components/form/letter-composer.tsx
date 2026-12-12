// components/letter-composer.tsx
import Link from 'next/link';
import { Lock } from 'lucide-react';

import { Textarea } from '@/components/ui/textarea';
import { MAX_LETTER_CHARS } from '@/lib/letter-pricing';

interface LetterComposerProps {
  content: string;
  setContent: (val: string) => void;
  audience: 'self' | 'someone_else';
  /** Guests: blur the box and ask them to log in first */
  locked?: boolean;
}

export function LetterComposer({ content, setContent, audience, locked = false }: LetterComposerProps) {
  const chars = content.length;

  return (
    <div className="space-y-1 pb-3">
      <div className="relative">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value.slice(0, MAX_LETTER_CHARS))}
          maxLength={MAX_LETTER_CHARS}
          disabled={locked}
          aria-hidden={locked}
          tabIndex={locked ? -1 : undefined}
          placeholder={
            audience === 'self'
              ? 'Write what you cannot say today, but must be remembered tomorrow...'
              : 'Write a heartfelt note, a confession, or an unforgettable memory...'
          }
          className="w-full min-h-40 resize-none p-3 font-serif text-sm sm:text-base leading-relaxed
            text-zinc-900 bg-white/60 border-zinc-300 placeholder:text-zinc-500
            dark:text-white dark:bg-muted/20 dark:border-border dark:placeholder:text-muted-foreground
            focus-visible:ring-1 focus-visible:ring-[#991b1b]"
          required
        />

        {locked && (
          <div
            role="status"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-md bg-background/40 px-4 text-center backdrop-blur-[6px] animate-in fade-in duration-300"
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
              <Lock className="size-4" />
            </div>
            <p className="text-[13px] font-medium text-foreground">
              Log in to write and seal your letter
            </p>
            <div className="flex w-full max-w-xs gap-2">
              <Link
                href="/login"
                className="flex h-9 flex-1 items-center justify-center rounded-lg bg-[#991b1b] text-[11px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#7f1d1d]"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="flex h-9 flex-1 items-center justify-center rounded-lg border border-border bg-background text-[11px] font-medium uppercase tracking-wider text-foreground transition-colors hover:bg-muted"
              >
                Sign up
              </Link>
            </div>
          </div>
        )}
      </div>
      <div className="text-right font-mono text-[10px] tabular-nums text-muted-foreground">
        {chars.toLocaleString()} / {MAX_LETTER_CHARS.toLocaleString()}
      </div>
    </div>
  );
}