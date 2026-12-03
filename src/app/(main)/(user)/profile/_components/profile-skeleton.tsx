export function ProfileSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading profile">
      <div className="bg-white/90 dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 mb-8 flex items-center gap-5">
        <div className="w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="space-y-3 flex-1">
          <div className="h-6 w-48 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-64 max-w-full rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-3 w-40 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
      <div className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="h-5 w-56 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-11 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
        <div className="h-20 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
