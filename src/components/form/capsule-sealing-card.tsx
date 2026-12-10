'use client';

import { useEffect, useState } from 'react';
import {
  Check,
  FileText,
  Image as ImageIcon,
  Info,
  Music2,
  Video,
} from 'lucide-react';

import type { SealPhase } from '@/lib/prepare-attachments';

interface CapsuleSealingCardProps {
  /** Files added by the user (original size) */
  files: File[];
  /** Current step */
  phase: SealPhase;
  /** Upload progress (0–100) per file, in the same order as `files` */
  progress: number[];
}

type MediaType = 'image' | 'audio' | 'video' | 'file';

const TYPE_META = {
  image: {
    icon: ImageIcon,
    bg: 'bg-blue-500/10',
    color: 'text-blue-600 dark:text-blue-400',
  },
  audio: {
    icon: Music2,
    bg: 'bg-purple-500/10',
    color: 'text-purple-600 dark:text-purple-400',
  },
  video: {
    icon: Video,
    bg: 'bg-red-500/10',
    color: 'text-red-600 dark:text-red-400',
  },
  file: {
    icon: FileText,
    bg: 'bg-yellow-500/15 dark:bg-yellow-500/10',
    color: 'text-yellow-700 dark:text-yellow-400',
  },
} as const;

const STEPS: { key: SealPhase; label: string }[] = [
  { key: 'preparing', label: 'Prepare' },
  { key: 'uploading', label: 'Upload' },
  { key: 'finalizing', label: 'Seal' },
];

const MAX_VISIBLE_FILES = 4;
const HEAVY_TOTAL_BYTES = 10 * 1024 * 1024;

function getType(file: File): MediaType {
  if (file.type.startsWith('image/')) return 'image';
  if (file.type.startsWith('audio/')) return 'audio';
  if (file.type.startsWith('video/')) return 'video';
  return 'file';
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDuration(totalSeconds: number) {
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}m ${s}s`;
}

export function CapsuleSealingCard({
  files,
  phase,
  progress,
}: CapsuleSealingCardProps) {
  const hasFiles = files.length > 0;

  /* ---------- Progress (weighted by file size) ---------- */
  const totalBytes = files.reduce((sum, f) => sum + f.size, 0) || 1;
  const doneBytes = files.reduce(
    (sum, f, i) => sum + f.size * ((progress[i] ?? 0) / 100),
    0,
  );
  const fraction = Math.min(1, doneBytes / totalBytes);

  const isFinalizing = phase === 'finalizing';
  const overall = hasFiles && isFinalizing ? 100 : Math.round(fraction * 100);

  // Before upload (preparing) or with no files the exact percent is unknown → spinning ring
  const isDeterminate = hasFiles && (phase === 'uploading' || isFinalizing);

  /* ---------- Time since upload started (for ETA) ---------- */
  const [uploadSeconds, setUploadSeconds] = useState(0);

  useEffect(() => {
    if (phase !== 'uploading') return;
    const start = Date.now();
    const id = setInterval(
      () => setUploadSeconds(Math.floor((Date.now() - start) / 1000)),
      1000,
    );
    return () => clearInterval(id);
  }, [phase]);

  const showEta =
    phase === 'uploading' && fraction > 0.03 && fraction < 1 && uploadSeconds >= 3;
  const etaSeconds = showEta
    ? Math.max(1, Math.ceil((uploadSeconds * (1 - fraction)) / fraction))
    : 0;

  /* ---------- Text ---------- */
  const copy = !hasFiles
    ? {
        title: 'Sealing your letter…',
        hint: 'Locking your words in until the day they are meant to be read.',
      }
    : phase === 'preparing'
      ? {
          title: 'Preparing your memories…',
          hint: 'Getting your files ready for the journey.',
        }
      : phase === 'uploading'
        ? {
            title: 'Tucking your memories inside…',
            hint: 'Uploading your files. Audio and video take the longest.',
          }
        : {
            title: 'Sealing the envelope…',
            hint: 'Everything is uploaded. Pressing the wax now.',
          };

  const hasHeavyMedia =
    files.some((f) => {
      const t = getType(f);
      return t === 'audio' || t === 'video';
    }) || totalBytes > HEAVY_TOTAL_BYTES;

  const currentStep = STEPS.findIndex((s) => s.key === phase);
  const visibleFiles = files.slice(0, MAX_VISIBLE_FILES);
  const hiddenCount = files.length - visibleFiles.length;

  return (
    <div
      className="relative mx-auto w-full max-w-md text-center"
      aria-busy="true"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="sealing-glow pointer-events-none absolute left-1/2 top-16 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.18)_0%,rgba(153,27,27,0.06)_45%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(220,38,38,0.28)_0%,rgba(153,27,27,0.10)_45%,transparent_70%)]"
      />

      {/* wax seal + progress ring */}
      <div className="relative mx-auto h-32 w-32">
        <svg
          aria-hidden
          viewBox="0 0 128 128"
          className="absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="64"
            cy="64"
            r="58"
            fill="none"
            strokeWidth="4"
            className="stroke-rose-900/10 dark:stroke-white/10"
          />
          <circle
            cx="64"
            cy="64"
            r="58"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={isDeterminate ? '100' : '28 72'}
            strokeDashoffset={isDeterminate ? 100 - overall : 0}
            className={`stroke-[#b91c1c] dark:stroke-red-400 ${
              isDeterminate
                ? 'transition-[stroke-dashoffset] duration-500 ease-out'
                : 'sealing-spin'
            }`}
          />
        </svg>

        <div className="absolute left-1/2 top-1/2 h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2">
          <div className="sealing-seal relative h-full w-full rounded-full bg-[radial-gradient(circle_at_32%_28%,#ef4444_0%,#b91c1c_38%,#7f1d1d_72%,#450a0a_100%)] shadow-[0_6px_14px_rgba(127,29,29,0.45),0_0_20px_rgba(220,38,38,0.3),inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.45)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.6),0_0_26px_rgba(220,38,38,0.45),inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-[8px] rounded-full border border-red-950/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.12)]" />
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2"
            >
              <path
                d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"
                fill="#5c0a14"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Percent */}
      <p className="mt-3 h-4 font-mono text-xs tabular-nums text-rose-700 dark:text-rose-200/90">
        {isDeterminate ? `${overall}%` : ''}
      </p>

      {/* Title (announced by screen readers) */}
      <div className="mt-3 space-y-2" role="status" aria-live="polite">
        <h2 className="text-[22px] font-medium leading-tight tracking-tight text-zinc-900 dark:text-white">
          {copy.title}
        </h2>
        <p className="mx-auto max-w-[320px] text-[13px] leading-relaxed text-zinc-700 dark:text-white/65">
          {copy.hint}
        </p>
      </div>

      {hasFiles && (
        <>
          {/* Steps: Prepare → Upload → Seal */}
          <ol className="mx-auto mt-5 flex max-w-[280px] items-center">
            {STEPS.map((step, i) => {
              const done = i < currentStep;
              const active = i === currentStep;
              return (
                <li
                  key={step.key}
                  className="flex flex-1 items-center last:flex-none"
                  aria-current={active ? 'step' : undefined}
                >
                  <span className="flex items-center gap-1.5">
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-white transition-colors duration-300 ${
                        done
                          ? 'bg-[#9f0f24]'
                          : active
                            ? 'bg-[#9f0f24] ring-4 ring-red-500/20'
                            : 'bg-black/10 dark:bg-white/15'
                      }`}
                    >
                      {done && <Check className="h-2.5 w-2.5" aria-hidden />}
                    </span>
                    <span
                      className={`text-[11px] ${
                        active || done
                          ? 'font-medium text-zinc-900 dark:text-white'
                          : 'text-zinc-600 dark:text-white/40'
                      }`}
                    >
                      {step.label}
                    </span>
                  </span>
                  {i < STEPS.length - 1 && (
                    <span
                      aria-hidden
                      className={`mx-2 h-px flex-1 transition-colors duration-300 ${
                        done ? 'bg-[#9f0f24]/60' : 'bg-black/10 dark:bg-white/15'
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>

          {/* Overall progress bar */}
          <div className="mt-5 text-left">
            <div className="mb-1.5 flex items-center justify-between text-[11px] tabular-nums text-zinc-600 dark:text-white/50">
              <span>
                {formatBytes(doneBytes)} of {formatBytes(totalBytes)}
              </span>
              <span>{showEta ? `About ${formatDuration(etaSeconds)} left` : ''}</span>
            </div>
            <div
              role="progressbar"
              aria-label="Upload progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={isDeterminate ? overall : undefined}
              className="relative h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#9f0f24] to-rose-500 transition-[width] duration-500 ease-out"
                style={{ width: `${overall}%` }}
              />
              {!isFinalizing && (
                <span
                  aria-hidden
                  className="sealing-sheen absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
              )}
            </div>
          </div>

          {/* Per-file list */}
          <ul className="mt-4 space-y-1.5 text-left">
            {visibleFiles.map((file, index) => {
              const meta = TYPE_META[getType(file)];
              const Icon = meta.icon;
              const pct = isFinalizing
                ? 100
                : Math.min(100, Math.max(0, Math.round(progress[index] ?? 0)));

              return (
                <li
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-2.5 rounded-lg border border-black/5 bg-white/70 px-2.5 py-2 dark:border-white/5 dark:bg-white/[0.03]"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${meta.bg}`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${meta.color}`} aria-hidden />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-xs text-zinc-800 dark:text-white/80">
                        {file.name}
                      </p>
                      <span className="shrink-0 text-[10px] tabular-nums text-zinc-600 dark:text-white/40">
                        {formatBytes(file.size)}
                      </span>
                    </div>
                    <div className="mt-1 h-[3px] overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#9f0f24] transition-[width] duration-300 dark:bg-rose-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {pct >= 100 ? (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-label="Uploaded"
                    />
                  ) : (
                    <span className="w-8 shrink-0 text-right text-[10px] tabular-nums text-zinc-600 dark:text-white/40">
                      {pct}%
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          {hiddenCount > 0 && (
            <p className="mt-1.5 text-left text-[11px] text-zinc-600 dark:text-white/45">
              and {hiddenCount} more {hiddenCount === 1 ? 'file' : 'files'}
            </p>
          )}

          <p className="mt-4 flex items-start justify-center gap-1.5 text-[11px] leading-relaxed text-zinc-600 dark:text-white/50">
            <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
            <span>
              {hasHeavyMedia
                ? 'Large audio and video files can take a few minutes. Please keep this page open.'
                : 'Please keep this page open until sealing finishes.'}
            </span>
          </p>
        </>
      )}
    </div>
  );
}
