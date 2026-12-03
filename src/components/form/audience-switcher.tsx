'use client';

import { Heart, User } from 'lucide-react';

interface AudienceSwitcherProps {
  audience: 'self' | 'someone_else';
  onChange: (value: 'self' | 'someone_else') => void;
}

const ACTIVE =
  'bg-white text-zinc-900 shadow-sm dark:bg-white/10 dark:text-white dark:shadow-xs';
const INACTIVE =
  'text-zinc-900 hover:text-zinc-900 dark:text-white/50 dark:hover:text-white';

export function AudienceSwitcher({
  audience,
  onChange,
}: AudienceSwitcherProps) {
  return (
    <div className="flex p-1 bg-black/5 border border-black/10 dark:bg-white/5 dark:border-white/10 rounded-lg">
      <button
        type="button"
        onClick={() => onChange('self')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium rounded-md transition-all cursor-pointer ${
          audience === 'self' ? ACTIVE : INACTIVE
        }`}
      >
        <User
          className={`w-3.5 h-3.5 ${
            audience === 'self' ? 'text-red-600 dark:text-red-500' : ''
          }`}
        />
        <span>To Future Self</span>
      </button>

      <button
        type="button"
        onClick={() => onChange('someone_else')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium rounded-md transition-all cursor-pointer ${
          audience === 'someone_else' ? ACTIVE : INACTIVE
        }`}
      >
        <Heart
          className={`w-3.5 h-3.5 ${
            audience === 'someone_else'
              ? 'text-red-600 fill-red-600/20 dark:text-red-500 dark:fill-red-500/20'
              : 'text-zinc-900  dark:text-white/50'
          }`}
        />
        <span>To Someone Else</span>
      </button>
    </div>
  );
}