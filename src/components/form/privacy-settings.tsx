'use client';

import { Globe, Lock, UserCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface PrivacySettingProps {
  visibility: 'private' | 'public';
  authorName: string;
  onVisibilityChange: (
    value: 'private' | 'public'
  ) => void;
  onAuthorNameChange: (value: string) => void;
}

const BASE =
  'flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-xs font-medium transition-all cursor-pointer';
const ACTIVE =
  'border-red-600 bg-red-50 text-zinc-900 font-semibold dark:bg-red-950/30 dark:text-white';
const INACTIVE =
  'border-black/10 bg-black/[0.03] text-zinc-700 hover:text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:text-white';

const iconClass = (active: boolean) =>
  `w-3.5 h-3.5 ${
    active ? 'text-red-600 dark:text-red-500' : 'text-zinc-500 dark:text-white/50'
  }`;

export function PrivacySetting({
  visibility,
  authorName,
  onVisibilityChange,
  onAuthorNameChange,
}: PrivacySettingProps) {
  return (
    <div className="space-y-2">
      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-600 dark:text-white/50">
        Privacy Setting
      </label>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onVisibilityChange('private')}
          className={`${BASE} ${visibility === 'private' ? ACTIVE : INACTIVE}`}
        >
          <Lock className={iconClass(visibility === 'private')} />
          <span>Private</span>
        </button>

        <button
          type="button"
          onClick={() => onVisibilityChange('public')}
          className={`${BASE} ${visibility === 'public' ? ACTIVE : INACTIVE}`}
        >
          <Globe className={iconClass(visibility === 'public')} />
          <span>Public</span>
        </button>
      </div>

      {visibility === 'public' && (
        <div className="pt-1.5 space-y-1.5 animate-in fade-in duration-200">
          <div className="relative">
            <Input
              type="text"
              value={authorName}
              onChange={(e) => onAuthorNameChange(e.target.value)}
              placeholder="Display Name or Pen Name (blank for Anonymous)"
              className="h-9 pr-8 text-xs text-zinc-900 bg-white/60 border-black/10 placeholder:text-zinc-600 dark:bg-white/5 dark:border-white/10 dark:text-white dark:placeholder:text-white/40"
            />

            <UserCircle2 className="w-4 h-4 text-zinc-500 dark:text-white/40 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      )}
    </div>
  );
}