// components/encryptionPage.tsx
'use client';

import { useEffect, useState, type ComponentType } from 'react';
import { ArrowRight, Lock, Database } from 'lucide-react';
import Link from 'next/link';
import { YourDeviceTypingPreview } from './YourDeviceTypingPreview';

type AnimationStage = 'typing' | 'encrypting' | 'storing';
type YourDeviceTypingPreviewProps = {
  text: string;
  isEncrypted: boolean;
  stage: AnimationStage;
};

const TypedYourDeviceTypingPreview = YourDeviceTypingPreview as unknown as ComponentType<YourDeviceTypingPreviewProps>;

const SAMPLE_LETTER_TEXT =
  'Dear future self, I hope you remember how much care went into today...';

const CIPHER_GLYPHS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';

const EncryptionPage = () => {
  const [stage, setStage] = useState<AnimationStage>('typing');
  const [typedLength, setTypedLength] = useState<number>(0);
  const [cipherText, setCipherText] = useState<string>('');
  const [dbPayload, setDbPayload] = useState<string>(
    'U2FsdGVkX19xN8e1l3kH4L5pQ9rT2vW7yZ0aB4cD6eF8gH1jK3mN5oP7qR9sT1uV3wX5yZ7=='
  );

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    if (stage === 'typing') {
      if (typedLength < SAMPLE_LETTER_TEXT.length) {
        timeoutId = setTimeout(() => {
          setTypedLength((prev) => prev + 1);
        }, 45);
      } else {
        timeoutId = setTimeout(() => {
          setStage('encrypting');
        }, 550);
      }
    } else if (stage === 'encrypting') {
      const generatedCipher = Array.from({ length: 54 }, (_, idx) => {
        const charIndex = (idx * 7 + typedLength * 3) % CIPHER_GLYPHS.length;
        return CIPHER_GLYPHS[charIndex];
      }).join('');

      setCipherText(generatedCipher);
      setDbPayload(generatedCipher);

      timeoutId = setTimeout(() => {
        setStage('storing');
      }, 1350);
    } else if (stage === 'storing') {
      timeoutId = setTimeout(() => {
        setTypedLength(0);
        setCipherText('');
        setStage('typing');
      }, 2200);
    }

    return () => clearTimeout(timeoutId);
  }, [stage, typedLength]);

  const currentPreviewText =
    stage === 'typing'
      ? SAMPLE_LETTER_TEXT.slice(0, typedLength)
      : cipherText;

  return (
    <section className="relative w-full overflow-hidden border-y border-border/60 bg-background py-14 text-foreground transition-colors duration-300 sm:py-20 lg:py-24 dark:border-white/10 dark:bg-[#07080a] dark:text-[#fbf8f3]">
      {/* Ambient Red Glow */}
      <div className="pointer-events-none absolute right-1/2 top-1/2 h-64 w-[320px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#991b1b]/5 blur-[90px] sm:h-88 sm:w-138 sm:blur-[120px] lg:right-1/4 lg:h-100 lg:w-163 lg:translate-x-0 lg:blur-[130px] dark:bg-red-950/20" />

      <div className="page-container relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Content */}
        <div className="space-y-4 text-center sm:space-y-5 lg:col-span-5 lg:text-left">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#991b1b] sm:text-[11px] sm:tracking-[0.3em] dark:text-rose-400">
            BUILT FOR YOUR PRIVACY
          </p>

          <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[44px] dark:text-[#fbf8f3]">
            AES-256 Encryption
          </h2>

          <p className="mx-auto max-w-md text-xs font-light leading-relaxed text-muted-foreground sm:text-sm lg:mx-0 dark:text-white/55">
            Each letter is encrypted with AES-256-GCM using its own unique key
            before being saved, and the keys are stored separately from the
            database. Attached media and file links are stored separately as
            links and are not encrypted.
          </p>

          <div className="flex justify-center pt-1 lg:justify-start">
            <Link
              href="/terms"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 px-4 py-2 font-mono text-xs tracking-wider text-[#991b1b] transition-all duration-300 hover:border-transparent hover:bg-[#991b1b] hover:text-white hover:shadow-[0_0_15px_rgba(153,27,27,0.3)] sm:px-5 sm:py-2.5 dark:border-rose-500/30 dark:bg-red-950/25 dark:text-rose-400 dark:hover:bg-[#991b1b]"
            >
              <span>Learn More</span>
              <ArrowRight className="size-3 sm:size-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative flex w-full flex-col items-center justify-between gap-4 px-0 py-4 sm:flex-row sm:gap-2 sm:px-2 sm:py-6 lg:col-span-7 lg:px-4">
          {/* Connecting Laser Line (Desktop / Tablet Horizontal) */}
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-1/2 z-0 hidden -translate-y-1/2 sm:block">
            <svg
              className="h-3 w-full overflow-visible sm:h-4"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line
                x1="0"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="4 6"
                strokeLinecap="round"
                className={`transition-opacity duration-300 drop-shadow-[0_0_6px_rgba(239,68,68,0.9)] ${
                  stage === 'typing' ? 'opacity-45' : 'opacity-100'
                }`}
              />
            </svg>

            {/* Traveling Packet Animation */}
            <span
              className={`absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] transition-all duration-700 ease-in-out ${
                stage === 'typing'
                  ? 'left-0 scale-75 opacity-60'
                  : stage === 'encrypting'
                    ? 'left-1/2 -translate-x-1/2 scale-125 opacity-100'
                    : 'left-[96%] -translate-x-full scale-110 opacity-100'
              }`}
            />
          </div>

          {/* Your Device */}
          <div className="relative z-10 flex w-full flex-1 flex-col items-center sm:w-auto">
            <TypedYourDeviceTypingPreview
              text={currentPreviewText}
              isEncrypted={stage !== 'typing'}
              stage={stage}
            />
          </div>

          {/* Animated Encrypted Seal Card */}
          <div className="relative z-10 flex w-full flex-1 flex-col items-center sm:w-auto">
            <div
              className={`relative flex h-36 w-28 flex-col items-center justify-center overflow-hidden rounded-2xl border p-2.5 backdrop-blur-xl transition-all duration-500 sm:h-46 sm:w-34 sm:rounded-3xl sm:p-3.5 lg:h-52 lg:w-40 ${
                stage === 'encrypting'
                  ? 'scale-105 border-red-500/75 bg-card shadow-[0_0_35px_rgba(239,68,68,0.35)] dark:border-red-400/70 dark:bg-linear-to-b dark:from-[#2c090b] dark:via-[#180406] dark:to-[#0a0203]'
                  : 'border-[#991b1b]/30 bg-card/95 shadow-lg shadow-[#991b1b]/10 dark:border-red-500/30 dark:bg-linear-to-b dark:from-[#1f090a]/80 dark:via-[#120405]/85 dark:to-[#080203]/95 dark:shadow-[0_0_35px_rgba(220,38,38,0.25)]'
              }`}
            >
              {/* Inner Glow */}
              <div
                className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.22)_0%,transparent_70%)] transition-opacity duration-500 ${
                  stage === 'encrypting' ? 'opacity-100' : 'opacity-60'
                }`}
              />

              {/* Animated Wax Seal & Icon */}
              <div
                className={`relative mb-2 flex size-12 items-center justify-center transition-all duration-500 sm:mb-3 sm:size-15 lg:size-18 ${
                  stage === 'encrypting'
                    ? 'scale-110 rotate-6'
                    : 'scale-100 rotate-0'
                }`}
              >
                {/* Expanding Pulse Ring */}
                <span
                  className={`pointer-events-none absolute inset-0 rounded-full border border-red-500/50 transition-all duration-700 ${
                    stage === 'encrypting'
                      ? 'scale-125 animate-ping opacity-80'
                      : 'scale-100 animate-pulse opacity-35'
                  }`}
                />

                {/* Rotating Outer Halo */}
                <span
                  className={`pointer-events-none absolute -inset-1 rounded-full border border-dashed border-red-400/40 ${
                    stage === 'encrypting'
                      ? 'animate-spin'
                      : 'animate-[spin_14s_linear_infinite]'
                  }`}
                />

                {/* Wax Seal Base */}
                <div className="absolute inset-0 rounded-full border border-red-400/40 bg-linear-to-br from-[#dc2626] via-[#991b1b] to-[#450a0a] shadow-[0_0_15px_rgba(220,38,38,0.45)]" />

                {/* Wax Seal Inner Core */}
                <div className="relative flex size-8 items-center justify-center rounded-full border border-red-400/30 bg-linear-to-b from-[#b91c1c] to-[#7f1d1d] shadow-inner sm:size-10.5 lg:size-12.5">
                  <svg
                    className={`size-4 text-red-100 drop-shadow-[0_2px_3px_rgba(0,0,0,0.7)] transition-transform duration-500 sm:size-5.5 lg:size-6.5 ${
                      stage === 'encrypting' ? 'scale-115' : 'animate-pulse'
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                      fill="rgba(127,29,29,0.4)"
                    />
                    <path d="M9 9v3a3 3 0 0 0 6 0V9" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              {/* Encrypted Label */}
              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-foreground sm:text-[10px] sm:tracking-[0.25em] lg:text-xs dark:text-red-100">
                  {stage === 'encrypting' ? 'SEALING...' : 'ENCRYPTED'}
                </span>

                <Lock
                  className={`size-2.5 transition-all duration-300 sm:size-3.5 ${
                    stage === 'encrypting'
                      ? 'scale-125 rotate-12 text-red-500 dark:text-red-400'
                      : 'animate-bounce text-muted-foreground [animation-duration:2.6s]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Slightly Compact Database Card with Unscaled Encrypted Text Box */}
          <div className="relative z-10 flex w-full flex-1 flex-col items-center sm:w-auto">
            <div
              className={`relative flex h-34 w-32 flex-col justify-between overflow-hidden rounded-2xl border p-2 backdrop-blur-xl transition-all duration-500 sm:h-42 sm:w-34 sm:rounded-3xl sm:p-2.5 lg:h-46 lg:w-38 ${
                stage === 'storing'
                  ? 'scale-105 border-red-500/70 bg-card shadow-[0_0_30px_rgba(239,68,68,0.28)] dark:border-red-400/70 dark:bg-[#090a0e]'
                  : 'border-border/90 bg-card/95 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.25)] dark:border-white/10 dark:bg-[#07080b] dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]'
              }`}
            >
              {/* Top Database Header */}
              <div className="flex items-center justify-between border-b border-border/60 pb-1 dark:border-white/10">
                <div className="flex items-center gap-1">
                  <Database className="size-3 text-red-500 sm:size-3.5" />
                  <span className="font-mono text-[8px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-[9px]">
                    DATABASE
                  </span>
                </div>
                <span
                  className={`size-2 rounded-full bg-red-500 ${
                    stage === 'storing'
                      ? 'animate-ping shadow-[0_0_8px_#ef4444]'
                      : 'opacity-70'
                  }`}
                />
              </div>

              {/* Single Encrypted Text Box Inside Database (Text size preserved) */}
              <div
                className={`my-auto flex h-16 w-full flex-col justify-center rounded-xl border px-2 py-1 font-mono transition-all duration-300 sm:h-20 lg:h-22 ${
                  stage === 'storing'
                    ? 'border-red-500/60 bg-red-500/10 text-foreground shadow-[inset_0_0_15px_rgba(239,68,68,0.18)] dark:bg-red-950/35 dark:text-red-200'
                    : 'border-border/70 bg-muted/40 text-foreground/85 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300'
                }`}
              >
                <span className="mb-0.5 text-[7px] uppercase tracking-wider text-red-600/90 sm:text-[8px] dark:text-red-400/90">
                  ENCRYPTED TEXT
                </span>
                <p className="line-clamp-3 break-all text-[9px] leading-snug sm:text-[10px]">
                  {dbPayload}
                </p>
              </div>

              {/* Bottom Status */}
              <div className="text-center">
                <span className="block whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.14em] text-red-600/90 sm:text-[8px] dark:text-red-500/90">
                  {stage === 'storing' ? 'STORED IN DB' : 'ENCRYPTED AT REST'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EncryptionPage;