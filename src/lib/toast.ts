// lib/toast.ts
// নিজস্ব টোস্ট + কনফার্ম ডায়ালগ স্টোর (কোনো এক্সটারনাল লাইব্রেরি ছাড়া)।
// API sonner-এর মতো: toast.success('...'), toast.error('...'), toast.info('...'), toast.warning('...')
// ব্রাউজারের window.confirm এর বদলে: if (!(await confirmDialog({...}))) return;

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastOptions {
  /** মেসেজের নিচে ছোট করে দেখানো অতিরিক্ত লেখা */
  description?: string;
  /** মিলিসেকেন্ডে; Infinity দিলে নিজে থেকে বন্ধ হবে না */
  duration?: number;
}

export interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
  description?: string;
  duration: number;
  leaving: boolean;
}

export interface ConfirmOptions {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  /** true হলে কনফার্ম বাটন লাল হবে আর ডিফল্ট ফোকাস Cancel-এ থাকবে */
  destructive?: boolean;
}

export interface ConfirmItem extends ConfirmOptions {
  id: number;
  resolve: (value: boolean) => void;
}

interface Snapshot {
  toasts: ToastItem[];
  confirms: ConfirmItem[];
}

const MAX_VISIBLE = 4;
const EXIT_MS = 220;
const DEFAULT_DURATION: Record<ToastType, number> = {
  success: 3500,
  info: 4000,
  warning: 5000,
  error: 5500,
};

let nextId = 1;
let toasts: ToastItem[] = [];
let confirms: ConfirmItem[] = [];
let snapshot: Snapshot = { toasts, confirms };
const listeners = new Set<() => void>();

function emit() {
  snapshot = { toasts, confirms };
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSnapshot = () => snapshot;
const serverSnapshot: Snapshot = { toasts: [], confirms: [] };
export const getServerSnapshot = () => serverSnapshot;

function removeToast(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

function dismissToast(id?: number) {
  const targets = id === undefined ? toasts.map((t) => t.id) : [id];
  if (!targets.length) return;

  toasts = toasts.map((t) => (targets.includes(t.id) ? { ...t, leaving: true } : t));
  emit();
  setTimeout(() => targets.forEach(removeToast), EXIT_MS);
}

function push(type: ToastType, message: string, options: ToastOptions = {}) {
  if (typeof window === 'undefined') return -1;

  // একই মেসেজ ইতিমধ্যে স্ক্রিনে থাকলে ডুপ্লিকেট দেখাবো না
  const existing = toasts.find((t) => !t.leaving && t.type === type && t.message === message);
  if (existing) return existing.id;

  const id = nextId++;
  const item: ToastItem = {
    id,
    type,
    message,
    description: options.description,
    duration: options.duration ?? DEFAULT_DURATION[type],
    leaving: false,
  };

  toasts = [...toasts, item];

  // বেশি জমে গেলে সবচেয়ে পুরোনোগুলো সরিয়ে দাও
  const active = toasts.filter((t) => !t.leaving);
  if (active.length > MAX_VISIBLE) {
    active.slice(0, active.length - MAX_VISIBLE).forEach((t) => dismissToast(t.id));
  }

  emit();
  return id;
}

export const toast = {
  success: (message: string, options?: ToastOptions) => push('success', message, options),
  error: (message: string, options?: ToastOptions) => push('error', message, options),
  info: (message: string, options?: ToastOptions) => push('info', message, options),
  warning: (message: string, options?: ToastOptions) => push('warning', message, options),
  dismiss: (id?: number) => dismissToast(id),
};

/** window.confirm এর বদলি। true = Confirm, false = Cancel/Esc/বাইরে ক্লিক */
export function confirmDialog(options: ConfirmOptions | string): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);

  const opts: ConfirmOptions = typeof options === 'string' ? { message: options } : options;

  return new Promise<boolean>((resolve) => {
    confirms = [...confirms, { ...opts, id: nextId++, resolve }];
    emit();
  });
}

export function resolveConfirm(id: number, value: boolean) {
  const item = confirms.find((c) => c.id === id);
  if (!item) return;
  confirms = confirms.filter((c) => c.id !== id);
  emit();
  item.resolve(value);
}
