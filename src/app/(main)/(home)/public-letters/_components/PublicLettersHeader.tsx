import { Globe, ShieldCheck, Sparkles } from 'lucide-react';

interface PublicLettersHeaderProps {
  totalCount: number;
}

const PublicLettersHeader = ({ totalCount }: PublicLettersHeaderProps) => {
  return (
    <div className="mx-auto max-w-3xl space-y-4 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 px-3 py-1 text-[10px] font-mono tracking-[0.16em] text-[#991b1b] dark:text-rose-400 sm:text-xs">
        <span className="size-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse sm:size-2" />
        <span>PUBLIC ARCHIVE LEDGER</span>
      </div>

      <h1 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
        Echoes from the Past
      </h1>

      <p className="mx-auto max-w-3xl text-xs font-normal leading-relaxed text-muted-foreground sm:text-sm md:text-base">
        Time capsules sealed by authors who chose to make their message public
        once their timer reaches zero. Read confessions, promises, and memories
        unlocked for the community.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-1 text-[9px] font-mono text-muted-foreground sm:gap-6 sm:text-[11px]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-[#991b1b] dark:text-rose-400" />
          Sealed Until Unlock
        </span>

        <span className="hidden text-border sm:inline">•</span>

        <span className="flex items-center gap-1.5">
          <Globe className="size-3.5 text-[#991b1b] dark:text-rose-400" />
          Open Decrypted Archive
        </span>

        <span className="hidden text-border sm:inline">•</span>

        <span className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-[#991b1b] dark:text-rose-400" />
          {totalCount} Capsules Decrypted
        </span>
      </div>
    </div>
  );
};

export default PublicLettersHeader;