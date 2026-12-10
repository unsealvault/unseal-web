// Common Tailwind classes for the profile page (previously copy-pasted per field)

export const cardClass =
  "bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl shadow-sm dark:shadow-none";

export const labelClass =
  "block text-xs font-medium uppercase tracking-wider text-zinc-700 dark:text-zinc-400 mb-2";

const inputBase =
  "w-full bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60 transition disabled:opacity-60 disabled:cursor-not-allowed";

export const inputClass = `${inputBase} px-4`;
export const inputWithIconClass = `${inputBase} pl-10 pr-4`;

export const errorTextClass =
  "text-[11px] text-rose-600 dark:text-rose-400 mt-1.5";
