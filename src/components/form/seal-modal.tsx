'use client';

import { CheckCircle2, Coffee, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type VaultStatus = 'idle' | 'sealing' | 'sealed';

interface VaultSealCardProps {
  status: VaultStatus;
  email: string;
  filesCount: number;
  onReset: () => void;
  supportUrl?: string;
}

export function VaultSealCard({
  status,
  email,
  filesCount,
  onReset,
  supportUrl = 'https://buymeacoffee.com/unseal',
}: VaultSealCardProps) {
  if (status === 'idle') return null;

  return (
    <div className="relative z-10 mt-12 sm:mt-16 w-full max-w-xl mx-auto overflow-hidden rounded-2xl border border-white/10 bg-[#090a0e]/85 backdrop-blur-xl text-card-foreground p-8 sm:p-10 text-center shadow-2xl transition-all duration-300">
      {/* Ambient red glow */}
      <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-32 rounded-full bg-red-600/15 blur-3xl" />

      {status === 'sealing' ? (
        /* ================= SEALING STATE ================= */
        <div className="relative py-6 flex flex-col items-center justify-center select-none animate-in fade-in duration-300">
          {/* Scanning beam */}
          <div className="pointer-events-none absolute inset-x-0 h-16 bg-linear-to-b from-transparent via-red-600/10 to-transparent -translate-y-full animate-[scan_2s_ease-in-out_infinite]" />

          {/* Wax / Vault Seal */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-24 h-24 rounded-full border border-red-500/30 animate-ping opacity-60 duration-1000" />
            <div className="absolute w-28 h-28 rounded-full bg-red-950/40 blur-lg animate-pulse" />

            <div className="relative w-16 h-16 rounded-full bg-linear-to-br from-[#ef4444] via-[#991b1b] to-[#450a0a] border-2 border-rose-300/40 flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.7)] animate-in zoom-in-75 duration-300">
              <div className="w-11 h-11 rounded-full border border-dashed border-rose-200/40 flex items-center justify-center bg-[#7f1d1d]/40 shadow-inner">
                <span className="font-serif font-bold text-white text-xl tracking-tight drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)]">
                  U
                </span>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-rose-100 absolute -top-1.5 -right-1.5 animate-pulse" />
            </div>
          </div>

          {/* Security Badge */}
          <div className="mt-8 animate-in slide-in-from-bottom-2 duration-300">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-950/50 border border-red-800/50 shadow-[0_0_15px_rgba(220,38,38,0.12)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
              </span>
              <span className="text-[9px] font-mono font-medium tracking-[0.18em] text-rose-300">
                ENCRYPTED SEAL
              </span>
            </div>
          </div>

          {/* Main Status */}
          <div className="mt-5 flex items-center justify-center gap-2.5 animate-in slide-in-from-bottom-2 duration-300">
            <Lock className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-sm font-medium text-white/95 tracking-wide">
              Encrypting &amp; Locking Payload
            </p>
          </div>

          {/* Sub Status */}
          <p className="mt-3 text-[9px] font-mono uppercase tracking-[0.22em] text-white/35 animate-in fade-in duration-500">
            Establishing Secure Seal
          </p>

          {/* Loading Dots */}
          <div className="mt-5 flex justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/70 animate-pulse [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/40 animate-pulse [animation-delay:300ms]" />
          </div>
        </div>
      ) : (
        /* ================= SEALED / SUCCESS STATE ================= */
        <div className="relative space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-14 h-14 mx-auto rounded-full bg-red-950/40 border border-red-800/60 flex items-center justify-center text-red-500 shadow-[0_0_25px_rgba(220,38,38,0.3)]">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-medium tracking-tight text-foreground">
              Sealed in the vault.
            </h2>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
              A verification link has been dispatched to{' '}
              <span className="text-[#991b1b] dark:text-rose-300 font-mono font-medium">
                {email}
              </span>
              . Click it to activate the countdown timer.
            </p>
            {filesCount > 0 && (
              <p className="text-[11px] text-muted-foreground/80 font-mono pt-1">
                ✦ Encrypted payload includes {filesCount} attached{' '}
                {filesCount === 1 ? 'file' : 'files'}.
              </p>
            )}
          </div>

          {/* Support Box */}
          <div className="rounded-xl border border-border bg-muted/40 p-4 text-left flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-foreground">
                  Love Unseal? Buy us a coffee
                </h4>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  Unseal is free for basic time-capsules. Support our encryption servers with a small tip.
                </p>
              </div>
            </div>
            <a
              href={supportUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md bg-[#991b1b] hover:bg-[#7f1d1d] text-white transition-all shrink-0 cursor-pointer shadow-sm"
            >
              <span>Support $3</span>
            </a>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            className="text-xs text-muted-foreground hover:text-foreground border-border hover:border-zinc-500/40"
          >
            ← Write another letter
          </Button>
        </div>
      )}
    </div>
  );
}