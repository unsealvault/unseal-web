// components/letter-composer.tsx
import { Textarea } from '@/components/ui/textarea';
import { MAX_LETTER_CHARS } from '@/lib/letter-pricing';

interface LetterComposerProps {
  content: string;
  setContent: (val: string) => void;
  audience: 'self' | 'someone_else';
}

export function LetterComposer({ content, setContent, audience }: LetterComposerProps) {
  const chars = content.length;

  return (
    <div className="space-y-1 pb-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value.slice(0, MAX_LETTER_CHARS))}
        maxLength={MAX_LETTER_CHARS}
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
      <div className="text-right font-mono text-[10px] tabular-nums text-muted-foreground">
        {chars.toLocaleString()} / {MAX_LETTER_CHARS.toLocaleString()}
      </div>
    </div>
  );
}
