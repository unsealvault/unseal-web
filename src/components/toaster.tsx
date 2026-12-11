// components/toaster.tsx
'use client';

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { CircleCheck, CircleX, Info, TriangleAlert, X } from 'lucide-react';
import {
  getServerSnapshot,
  getSnapshot,
  resolveConfirm,
  subscribe,
  toast,
  type ConfirmItem,
  type ToastItem,
  type ToastType,
} from '@/lib/toast';

const STYLES: Record<
  ToastType,
  { icon: typeof Info; iconClass: string; barClass: string }
> = {
  success: {
    icon: CircleCheck,
    iconClass: 'text-emerald-600 dark:text-emerald-400',
    barClass: 'bg-emerald-500',
  },
  error: {
    icon: CircleX,
    iconClass: 'text-rose-600 dark:text-rose-400',
    barClass: 'bg-rose-500',
  },
  warning: {
    icon: TriangleAlert,
    iconClass: 'text-amber-600 dark:text-amber-400',
    barClass: 'bg-amber-500',
  },
  info: {
    icon: Info,
    iconClass: 'text-sky-600 dark:text-sky-400',
    barClass: 'bg-sky-500',
  },
};

function ToastCard({ item }: { item: ToastItem }) {
  const { icon: Icon, iconClass, barClass } = STYLES[item.type];
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const remaining = useRef(item.duration);
  const startedAt = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);
  const finite = Number.isFinite(item.duration);

  const start = useCallback(() => {
    if (!finite) return;
    startedAt.current = Date.now();
    timer.current = setTimeout(() => toast.dismiss(item.id), remaining.current);
    if (barRef.current) barRef.current.style.animationPlayState = 'running';
  }, [finite, item.id]);

  const pause = useCallback(() => {
    if (!finite || !timer.current) return;
    clearTimeout(timer.current);
    timer.current = null;
    remaining.current -= Date.now() - startedAt.current;
    if (barRef.current) barRef.current.style.animationPlayState = 'paused';
  }, [finite]);

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [start]);

  return (
    <div
      role={item.type === 'error' ? 'alert' : 'status'}
      onPointerEnter={(e) => e.pointerType === 'mouse' && pause()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && start()}
      className={`pointer-events-auto relative w-full overflow-hidden rounded-xl border border-border/80 bg-background/95 shadow-xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#0c0d12]/95 dark:shadow-black/40 ${
        item.leaving ? 'us-toast-out' : 'us-toast-in'
      }`}
    >
      <div className="flex items-start gap-3 px-4 py-3.5">
        <Icon className={`mt-0.5 size-5 shrink-0 ${iconClass}`} aria-hidden />

        <div className="min-w-0 flex-1">
          <p className="wrap-break-word text-sm font-medium leading-snug text-foreground">
            {item.message}
          </p>
          {item.description && (
            <p className="mt-1 wrap-break-word text-xs leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          )}
        </div>

        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => toast.dismiss(item.id)}
          className="-mr-1 -mt-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      </div>

      {finite && (
        <div
          ref={barRef}
          className={`us-toast-bar absolute bottom-0 left-0 h-0.5 w-full origin-left ${barClass}`}
          style={{ animationDuration: `${item.duration}ms` }}
        />
      )}
    </div>
  );
}

function ConfirmModal({ item }: { item: ConfirmItem }) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const titleId = `us-confirm-title-${item.id}`;
  const messageId = `us-confirm-message-${item.id}`;

  useEffect(() => {
    // ধ্বংসাত্মক অ্যাকশনে ভুলে Enter চাপলে যেন কিছু না হয়, তাই Cancel-এ ফোকাস
    (item.destructive ? cancelRef.current : confirmRef.current)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        resolveConfirm(item.id, false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [item.id, item.destructive]);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div
        className="us-fade-in absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => resolveConfirm(item.id, false)}
        aria-hidden
      />

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
        className="us-pop-in relative w-full max-w-sm rounded-2xl border border-border/80 bg-background p-5 shadow-2xl shadow-black/30 dark:border-white/10 dark:bg-[#0c0d12] sm:p-6"
      >
        <div className="flex items-start gap-3">
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
              item.destructive
                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                : 'bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-300'
            }`}
          >
            {item.destructive ? <TriangleAlert className="size-4.5" /> : <Info className="size-4.5" />}
          </div>

          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="font-serif text-base font-semibold text-foreground">
              {item.title ?? 'Are you sure?'}
            </h2>
            <p id={messageId} className="mt-1.5 wrap-break-word text-sm leading-relaxed text-muted-foreground">
              {item.message}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={() => resolveConfirm(item.id, false)}
            className="h-9 cursor-pointer rounded-lg border border-border/80 px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991b1b] dark:border-white/10"
          >
            {item.cancelText ?? 'Cancel'}
          </button>
          <button
            ref={confirmRef}
            type="button"
            onClick={() => resolveConfirm(item.id, true)}
            className={`h-9 cursor-pointer rounded-lg px-4 text-xs font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991b1b] ${
              item.destructive ? 'bg-rose-600 hover:bg-rose-700' : 'bg-[#991b1b] hover:bg-[#7f1d1d]'
            }`}
          >
            {item.confirmText ?? 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Toaster() {
  const { toasts, confirms } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const activeConfirm = confirms[0];

  return (
    <>
      <style>{`
        @keyframes us-toast-in { from { opacity: 0; transform: translateY(12px) scale(.97); } to { opacity: 1; transform: none; } }
        @keyframes us-toast-out { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateX(16px) scale(.97); } }
        @keyframes us-toast-bar { from { transform: scaleX(1); } to { transform: scaleX(0); } }
        @keyframes us-fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes us-pop-in { from { opacity: 0; transform: translateY(8px) scale(.96); } to { opacity: 1; transform: none; } }
        .us-toast-in { animation: us-toast-in .22s cubic-bezier(.2,.8,.2,1) both; }
        .us-toast-out { animation: us-toast-out .22s ease-in both; }
        .us-toast-bar { animation-name: us-toast-bar; animation-timing-function: linear; animation-fill-mode: forwards; }
        .us-fade-in { animation: us-fade-in .18s ease-out both; }
        .us-pop-in { animation: us-pop-in .2s cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .us-toast-in, .us-toast-out, .us-fade-in, .us-pop-in { animation-duration: .01ms; }
        }
      `}</style>

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
      >
        {toasts.map((t) => (
          <div key={t.id} className="w-full sm:w-96">
            <ToastCard item={t} />
          </div>
        ))}
      </div>

      {activeConfirm && <ConfirmModal key={activeConfirm.id} item={activeConfirm} />}
    </>
  );
}
