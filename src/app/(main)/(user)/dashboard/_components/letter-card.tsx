
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CalendarDays,
  Clock3,
  Sparkles,
  ExternalLink,
  Image as ImageIcon,
  Video,
  Music,
  FileText,
  Lock,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { UserLetter } from '@/types';
import { hasReadableContent, resolveLetterText } from '@/lib/letter-text';
import {
  CountdownBoxes,
  formatCountdown,
  useCountdown,
  useUnlockRefetch,
} from '@/components/countdown';

interface LetterCardProps {
  letter: UserLetter;
  onUnlock?: () => unknown;
}

export function DashboardLetterCard({
  letter,
  onUnlock,
}: LetterCardProps) {
  const [decryptedText, setDecryptedText] = useState('');
  const [isDecrypting, setIsDecrypting] = useState(true);

  const createdTime = new Date(letter.createdAt).getTime();
  const targetTime = new Date(letter.deliverAt).getTime();
  const now = Date.now();

  const countdown = useCountdown(letter.deliverAt);
  const hasContent = hasReadableContent(letter);

  useUnlockRefetch(countdown.justUnlocked, hasContent, onUnlock);

  const totalDays = Math.max(
    1,
    Math.ceil((targetTime - createdTime) / (1000 * 60 * 60 * 24)),
  );

  const remainingDays = Math.max(
    0,
    Math.ceil((targetTime - now) / (1000 * 60 * 60 * 24)),
  );

  const isLocked = !countdown.isDone;

  const progressPercent = isLocked
    ? Math.max(
        5,
        Math.min(
          100,
          Math.round(((totalDays - remainingDays) / totalDays) * 100),
        ),
      )
    : 100;

  const deliverAtFormatted = new Date(letter.deliverAt)
    .toISOString()
    .split('T')[0];

  // Media counts
  const imagesCount = isLocked ? 0 : letter.images?.length || 0;
  const videoCount = isLocked ? 0 : letter.videos?.length || 0;
  const audioCount = isLocked ? 0 : letter.audio?.length || 0;
  const filesCount = isLocked ? 0 : letter.files?.length || 0;

  // Auto decrypt after unlocking
  useEffect(() => {
    if (isLocked) return;

    let isMounted = true;

    async function autoDecrypt() {
      setIsDecrypting(true);

      try {
        const plainText = await resolveLetterText(letter);

        if (isMounted) {
          setDecryptedText(plainText);
        }
      } finally {
        if (isMounted) {
          setIsDecrypting(false);
        }
      }
    }

    autoDecrypt();

    return () => {
      isMounted = false;
    };
  }, [letter, isLocked]);

  return (
    <div
      className="
        group relative flex flex-col justify-between
        rounded-3xl border p-6
        bg-white border-gray-200
        hover:bg-gray-50 hover:border-red-300
        hover:shadow-[0_16px_45px_rgba(220,38,38,0.08)]
        dark:bg-[#0c0d12]/70 dark:border-white/10
        dark:hover:bg-[#0c0d12]/95
        dark:hover:border-red-500/30
        dark:hover:shadow-[0_16px_45px_rgba(220,38,38,0.14)]
        backdrop-blur-2xl
        transition-all duration-300
      "
    >
      <div className="space-y-4">

        {/* Status and ID */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${
                isLocked
                  ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)] animate-pulse'
                  : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
              }`}
            />

            <span className="font-mono text-[11px] uppercase tracking-wider text-gray-700 dark:text-white/70">
              {isLocked ? 'Sealed Capsule' : 'Ready to Open'}
            </span>
          </div>

          <span className="font-mono text-[10px] text-gray-500 dark:text-white/30">
            #{letter._id.slice(-6).toUpperCase()}
          </span>
        </div>

        {/* Recipient and visibility */}
        <div className="space-y-0.5">
          <h3 className="font-medium text-base text-gray-900 dark:text-[#fbf8f3] group-hover:text-rose-600 dark:group-hover:text-rose-200 transition-colors truncate">
            To: {letter.recipientEmail}
          </h3>

          <p className="text-xs font-mono text-gray-600 dark:text-white/40">
            <span className="capitalize">
              {(letter.visibility || 'private').replace('_', ' ')}
            </span>
            <span> • </span>
            <span>{letter.authorName || 'Anonymous'}</span>
          </p>
        </div>

        {/* Message and Media */}
        <div className="space-y-2">

          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            <span
              className={`text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 shrink-0 ${
                isLocked ? 'text-amber-500' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {isLocked ? (
                <Lock className="size-3" />
              ) : (
                <Sparkles className="size-3" />
              )}

              <span>
                {isLocked ? 'Sealed Message' : 'Decrypted Message'}
              </span>
            </span>

            {/* Media badges */}
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">

              {imagesCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-300">
                  <ImageIcon className="size-2.5" />
                  {imagesCount}
                </span>
              )}

              {videoCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300">
                  <Video className="size-2.5" />
                  {videoCount}
                </span>
              )}

              {audioCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-300">
                  <Music className="size-2.5" />
                  {audioCount}
                </span>
              )}

              {filesCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-300">
                  <FileText className="size-2.5" />
                  {filesCount}
                </span>
              )}
            </div>
          </div>

          {/* Message content */}
          <div
            className="
              p-4 rounded-2xl border min-h-[115px]
              flex items-center
              bg-gray-50 border-gray-200
              dark:bg-black/50 dark:border-white/5
            "
          >
            {isLocked ? (
              <div className="w-full space-y-2.5 text-center">
                <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400/90">
                  <Lock className="size-3" />
                  <span>Sealed until {deliverAtFormatted}</span>
                </div>

                <CountdownBoxes
                  countdown={countdown}
                  variant="card"
                />
              </div>
            ) : isDecrypting || (countdown.justUnlocked && !hasContent) ? (
              <div className="w-full space-y-2 animate-pulse">
                <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-5/6" />
                <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-full" />
                <div className="h-3 bg-gray-200 dark:bg-white/10 rounded w-3/4" />
              </div>
            ) : (
              <p className="font-serif text-sm leading-relaxed text-gray-700 dark:text-[#fbf8f3]/90 line-clamp-4 select-none">
                {decryptedText}
              </p>
            )}
          </div>
        </div>

        {/* Countdown and Progress */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-gray-600 dark:text-white/40 flex items-center gap-1.5">
              <Clock3 className="size-3 text-[#dc2626]" />

              {isLocked ? (
                <span className="tabular-nums">
                  {formatCountdown(countdown)} left
                </span>
              ) : (
                'Unsealed on Schedule'
              )}
            </span>

            <span className="text-gray-700 dark:text-white/60 font-semibold">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isLocked
                  ? 'bg-gradient-to-r from-[#991b1b] to-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]'
                  : 'bg-emerald-500 shadow-[0_0_10px_rgba(52,211,153,0.4)]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-gray-200 dark:border-white/10 flex items-center justify-between">

        <div className="flex items-center gap-2 text-[11px] font-mono text-gray-600 dark:text-white/40">
          <CalendarDays className="size-3.5 text-gray-500 dark:text-white/30" />
          <span>{deliverAtFormatted}</span>
        </div>

        <Button 
          size="sm"
          className="
            h-8.5 rounded-xl font-mono text-xs
            bg-gray-100 text-gray-800 border border-gray-200
            hover:bg-red-700 hover:text-white hover:border-red-500/30
            dark:bg-white/10 dark:text-white dark:border-white/10
            dark:hover:bg-[#991b1b]/80
            transition-all cursor-pointer shadow-xs
          "
        >
          <Link
            href={`/dashboard/letter/${letter._id}`}
            className="flex items-center gap-1.5 px-3"
          >
            <span>Open Letter</span>
            <ExternalLink className="size-3 opacity-60" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
