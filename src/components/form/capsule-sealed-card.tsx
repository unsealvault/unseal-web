'use client';

import type { CSSProperties } from 'react';
import { ArrowLeft, Paperclip } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface CapsuleSealedCardProps {
  /** আর দেখানো হয় না; পুরনো কলের সাথে সামঞ্জস্যের জন্য রাখা */
  email?: string;
  filesCount: number;
  onReset: () => void;
  /** ISO date string — যেদিন চিঠি পৌঁছাবে (optional) */
  deliverAt?: string;
  /** কার জন্য লেখা চিঠি (optional, default: self) */
  audience?: 'self' | 'someone_else';
}

const EMBERS = [
  { left: '18%', size: 3, delay: '2.3s', dur: '6.5s', drift: '-14px' },
  { left: '31%', size: 2, delay: '3.1s', dur: '5.5s', drift: '10px' },
  { left: '44%', size: 4, delay: '2.6s', dur: '7s', drift: '-6px' },
  { left: '57%', size: 2, delay: '3.6s', dur: '6s', drift: '16px' },
  { left: '69%', size: 3, delay: '2.9s', dur: '7.5s', drift: '-12px' },
  { left: '82%', size: 2, delay: '4s', dur: '5.8s', drift: '8px' },
];

/* envelope palette — light first, dark overrides */
const ENVELOPE_THEME = [
  // back
  '[--env-back-a:#e9cfc9] dark:[--env-back-a:#2a0f14]',
  '[--env-back-b:#d8b4ac] dark:[--env-back-b:#1a090c]',
  // left/right pocket
  '[--env-pocket-a:#f6e2dc] dark:[--env-pocket-a:#3a141b]',
  '[--env-pocket-l-b:#e8c5bd] dark:[--env-pocket-l-b:#220b10]',
  '[--env-pocket-r-b:#e4c0b8] dark:[--env-pocket-r-b:#1d090d]',
  // bottom pocket
  '[--env-pocket-bot-a:#dcb8b0] dark:[--env-pocket-bot-a:#1a090c]',
  '[--env-pocket-bot-b:#f1d6cf] dark:[--env-pocket-bot-b:#2c1016]',
  // flap
  '[--env-flap-a:#fbe9e3] dark:[--env-flap-a:#4a1a22]',
  '[--env-flap-b:#ecc9c1] dark:[--env-flap-b:#2a0f14]',
  // fold lines / outlines
  '[--env-line:rgba(159,18,57,0.22)] dark:[--env-line:rgba(248,113,113,0.12)]',
  '[--env-flap-line:rgba(159,18,57,0.28)] dark:[--env-flap-line:rgba(248,113,113,0.18)]',
].join(' ');

function formatDate(iso?: string) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function CapsuleSealedCard({
  filesCount,
  onReset,
  deliverAt,
  audience = 'self',
}: CapsuleSealedCardProps) {
  const date = formatDate(deliverAt);
  const isSelf = audience === 'self';

  return (
    <div
      className="relative w-full max-w-md mx-auto text-center"
      role="status"
      aria-live="polite"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="sealed-glow pointer-events-none absolute left-1/2 top-[88px] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.18)_0%,rgba(153,27,27,0.06)_45%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(220,38,38,0.28)_0%,rgba(153,27,27,0.10)_45%,transparent_70%)]"
      />

      {/* rising embers */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[150px] h-0">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="sealed-ember absolute rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(244,63,94,0.7)] dark:bg-rose-300/80 dark:shadow-[0_0_8px_rgba(253,164,175,0.9)]"
            style={
              {
                left: e.left,
                width: e.size,
                height: e.size,
                '--delay': e.delay,
                '--dur': e.dur,
                '--drift': e.drift,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* ───── envelope (light: blush paper · dark: deep wine) ───── */}
      <div
        className={`relative mx-auto h-[176px] w-[248px] [perspective:900px] ${ENVELOPE_THEME}`}
      >
        {/* the letter sliding in */}
        <div className="sealed-letter absolute left-1/2 top-3 z-10 h-[120px] w-[196px] -translate-x-1/2 rounded-[3px] bg-gradient-to-b from-[#fffaf2] to-[#f1e4d3] px-4 pt-4 shadow-md shadow-rose-900/15 ring-1 ring-rose-900/10 dark:from-[#f3e9dc] dark:to-[#e4d4c0] dark:shadow-lg dark:shadow-black/50 dark:ring-0">
          <div className="space-y-[7px]">
            <span className="block h-[2px] w-[70%] rounded bg-[#8b6f5a]/40" />
            <span className="block h-[2px] w-full rounded bg-[#8b6f5a]/25" />
            <span className="block h-[2px] w-[92%] rounded bg-[#8b6f5a]/25" />
            <span className="block h-[2px] w-[78%] rounded bg-[#8b6f5a]/25" />
            <span className="block h-[2px] w-[40%] rounded bg-[#8b6f5a]/25" />
          </div>
        </div>

        {/* envelope back */}
        <div className="absolute inset-x-0 bottom-0 z-0 h-[132px] rounded-md bg-gradient-to-b from-[var(--env-back-a)] to-[var(--env-back-b)] shadow-xl shadow-rose-900/20 ring-1 ring-rose-900/25 dark:shadow-none dark:ring-red-900/50" />

        {/* envelope front pocket (V-shaped) */}
        <svg
          aria-hidden
          viewBox="0 0 248 132"
          className="absolute inset-x-0 bottom-0 z-20 h-[132px] w-full drop-shadow-[0_-3px_8px_rgba(120,40,50,0.18)] dark:drop-shadow-[0_-4px_10px_rgba(0,0,0,0.5)]"
        >
          <defs>
            <linearGradient id="pocketL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--env-pocket-a)' }} />
              <stop offset="1" style={{ stopColor: 'var(--env-pocket-l-b)' }} />
            </linearGradient>
            <linearGradient id="pocketR" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--env-pocket-a)' }} />
              <stop offset="1" style={{ stopColor: 'var(--env-pocket-r-b)' }} />
            </linearGradient>
            <linearGradient id="pocketB" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" style={{ stopColor: 'var(--env-pocket-bot-a)' }} />
              <stop offset="1" style={{ stopColor: 'var(--env-pocket-bot-b)' }} />
            </linearGradient>
          </defs>
          <path d="M0 0 L124 74 L0 132 Z" fill="url(#pocketL)" />
          <path d="M248 0 L124 74 L248 132 Z" fill="url(#pocketR)" />
          <path d="M0 132 L124 74 L248 132 Z" fill="url(#pocketB)" />
          <path
            d="M0 0 L124 74 L248 0 M0 132 L124 74 L248 132"
            fill="none"
            style={{ stroke: 'var(--env-line)' }}
            strokeWidth="1"
          />
        </svg>

        {/* flap */}
        <div className="sealed-flap absolute inset-x-0 top-[44px] z-30 h-[74px] [transform-style:preserve-3d]">
          <svg
            viewBox="0 0 248 74"
            className="h-full w-full drop-shadow-[0_5px_6px_rgba(120,40,50,0.2)] dark:drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: 'var(--env-flap-a)' }} />
                <stop offset="1" style={{ stopColor: 'var(--env-flap-b)' }} />
              </linearGradient>
            </defs>
            <path
              d="M0 0 H248 L124 74 Z"
              fill="url(#flapG)"
              style={{ stroke: 'var(--env-flap-line)' }}
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* wax seal */}
        <span
          aria-hidden
          className="sealed-ripple pointer-events-none absolute left-1/2 top-[118px] z-40 h-14 w-14 rounded-full border border-red-500/40 dark:border-red-400/40"
        />
        <div className="sealed-stamp absolute left-1/2 top-[118px] z-40 h-[58px] w-[58px]">
          <div className="relative h-full w-full rounded-full bg-[radial-gradient(circle_at_32%_28%,#ef4444_0%,#b91c1c_38%,#7f1d1d_72%,#450a0a_100%)] shadow-[0_6px_14px_rgba(127,29,29,0.45),0_0_20px_rgba(220,38,38,0.3),inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.45)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.6),0_0_26px_rgba(220,38,38,0.45),inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-[7px] rounded-full border border-red-950/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.12)]" />
            {/* heart pressed into wax */}
            <svg
              viewBox="0 0 24 24"
              className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2"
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

      {/* ───── words ───── */}
      <div className="mt-10 space-y-3">
        <h2
          className="sealed-text text-[26px] leading-tight font-medium tracking-tight text-zinc-900 dark:text-white"
          style={{ '--delay': '2.2s' } as CSSProperties}
        >
          {isSelf ? 'Sealed with love.' : 'Sent with all your heart.'}
        </h2>

        <p
          className="sealed-text mx-auto max-w-[320px] text-[14px] leading-relaxed text-zinc-600 dark:text-white/70"
          style={{ '--delay': '2.5s' } as CSSProperties}
        >
          {isSelf
            ? "A quiet gift from today to the person you'll become."
            : 'A memory waiting for the right person, on the right day.'}
        </p>

        {date && (
          <p
            className="sealed-text pt-2 text-sm text-rose-700 dark:text-rose-200/90"
            style={{ '--delay': '2.8s' } as CSSProperties}
          >
            Until we meet again on{' '}
            <span className="font-medium text-zinc-900 dark:text-white">{date}</span>
          </p>
        )}

        {filesCount > 0 && (
          <p
            className="sealed-text flex items-center justify-center gap-1.5 text-xs text-zinc-500 dark:text-white/55"
            style={{ '--delay': '3s' } as CSSProperties}
          >
            <Paperclip className="h-3 w-3 shrink-0" aria-hidden />
            {filesCount} {filesCount === 1 ? 'memory' : 'memories'} tucked inside
          </p>
        )}
      </div>

      <div className="sealed-text mt-6" style={{ '--delay': '3.3s' } as CSSProperties}>
        <Button
          type="button"
          variant="secondary"
          onClick={onReset}
          className="gap-2 border-black/15 bg-black/5 px-7 py-3 text-xs text-zinc-700 hover:bg-black/10 hover:text-zinc-900 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden />
          Write another letter
        </Button>
      </div>
    </div>
  );
}