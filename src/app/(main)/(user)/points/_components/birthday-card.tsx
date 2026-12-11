'use client';

import { useState } from 'react';
import { Cake, Loader2 } from 'lucide-react';
import { toast, confirmDialog } from '@/lib/toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useMyBirthDate, useSetBirthDate } from '@/hooks/use-points';
import { getGraphQLErrorMessage } from '@/lib/graphql-error';

// "YYYY-MM-DD" → readable date (parsed as UTC so the day doesn't shift with timezone)
function formatBirthDate(value: string) {
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function todayString() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function BirthdayCard() {
  const { birthDate, isLoading } = useMyBirthDate();
  const { setBirthDate, isLoading: isSaving } = useSetBirthDate();
  const [value, setValue] = useState('');

  const handleSave = async () => {
    if (!value) return;
    if (
      !(await confirmDialog({
        title: 'Save birth date?',
        message: `Save ${formatBirthDate(value)} as your birth date? It cannot be changed later.`,
        confirmText: 'Save',
      }))
    ) {
      return;
    }
    try {
      await setBirthDate(value);
      toast.success('Birth date saved.');
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, 'Could not save your birth date.'));
    }
  };

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-serif text-xl font-semibold tracking-tight">Birthday bonus</h2>
        <p className="text-sm text-muted-foreground">
          Save your birth date to unlock birthday gifts. You&apos;ll find them under
          Bonus offers on your birthday.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        {isLoading ? (
          <Loader2 className="size-5 animate-spin text-rose-500" />
        ) : birthDate ? (
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#991b1b]/10 text-[#991b1b] dark:bg-rose-500/10 dark:text-rose-400">
              <Cake className="size-4" />
            </span>
            <div className="space-y-1">
              <div className="font-medium">{formatBirthDate(birthDate)}</div>
              <p className="text-xs text-muted-foreground">
                Your birth date is saved and can&apos;t be changed. Contact support if it
                is wrong.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Input
                type="date"
                value={value}
                max={todayString()}
                min="1900-01-01"
                onChange={(e) => setValue(e.target.value)}
                className="h-10 w-full max-w-56 cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
              />
              <Button
                type="button"
                onClick={handleSave}
                disabled={!value || isSaving}
                className="cursor-pointer bg-[#991b1b] text-white hover:bg-[#7f1d1d] dark:bg-[#b91c1c] dark:hover:bg-[#dc2626]"
              >
                {isSaving ? <Loader2 className="size-4 animate-spin" /> : 'Save birth date'}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              You can set this once. Birthday bonuses unlock 7 days after you save it.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
