import Link from 'next/link';
import { ArrowUpRight, LockOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PUBLIC_LETTER_STEPS } from './types';

interface PublicLettersEmptyStateProps {
  hasSearchOrFilter: boolean;
}

const PublicLettersEmptyState = ({ hasSearchOrFilter }: PublicLettersEmptyStateProps) => {
  return (
    <div className="space-y-12">
      <div className="space-y-4 rounded-2xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
        <LockOpen className="mx-auto size-9 stroke-[1.2] text-muted-foreground/40" />

        <div className="space-y-2">
          <h3 className="font-serif text-lg font-medium text-foreground">
            {hasSearchOrFilter
              ? 'No Echoes Found'
              : 'No Public Capsules Unsealed Yet'}
          </h3>

          <p className="mx-auto max-w-md text-xs font-normal leading-relaxed text-muted-foreground sm:text-sm">
            {hasSearchOrFilter
              ? 'No decrypted capsules matched your search term or filter. Try another keyword or reset the category.'
              : 'Public capsules appear here once their scheduled time-lock expires. Be among the first to seal a public message for the future.'}
          </p>
        </div>

        {!hasSearchOrFilter && (
          <div className="pt-1">
            <Link href="/">
              <Button className="cursor-pointer bg-[#991b1b] text-xs font-mono uppercase tracking-wider text-white hover:bg-[#7f1d1d]">
                <span>Seal a Public Capsule</span>
                <ArrowUpRight className="ml-1.5 size-3.5" />
              </Button>
            </Link>
          </div>
        )}
      </div>

      <ol className="mx-auto grid max-w-4xl gap-8 pt-2 sm:grid-cols-3">
        {PUBLIC_LETTER_STEPS.map((step, i) => (
          <li
            key={step.title}
            className="border-t border-border/80 pt-4 text-left transition-colors"
          >
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-lg font-medium text-[#991b1b] dark:text-rose-400">
                {i + 1}.
              </span>
              <span className="font-medium text-foreground">{step.title}</span>
            </div>
            <p className="mt-1.5 text-xs font-normal leading-relaxed text-muted-foreground sm:text-sm">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default PublicLettersEmptyState;