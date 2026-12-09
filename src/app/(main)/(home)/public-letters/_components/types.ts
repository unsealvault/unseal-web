import { decryptLetterContent, PUBLIC_LETTER_KEY } from '@/lib/crypto';

export interface PublicLetter {
  _id: string;
  __typename?: string;
  audience?: string;
  authorName?: string | null;
  createdAt: string;
  deliverAt: string;
  encryptedContent?: string | null;
  content?: string | null;
  encryptionMode?: string | null;
  recipientEmail?: string | null;
  status?: string;
  visibility?: string;
  tag?: string | null;
  resonates?: number | null;
  archiveNo?: string | null;
  audio?: unknown[];
  files?: unknown[];
  images?: unknown[];
  videos?: unknown[];
}

export interface PublicLetterItem {
  id: string;
  archiveNo: string;
  tag: string;
  authorName: string;
  lockedDays: string;
  sealedDate: string;
  unsealedDate: string;
  excerpt: string;
  fullContent: string;
  resonates: number;
}

export const PUBLIC_LETTER_CATEGORIES = [
  'All Echoes',
  'Future Self',
  'Promises',
  'Reflections',
  'Love & Loss',
  'Milestones',
] as const;

export const PUBLIC_LETTER_STEPS = [
  {
    title: 'Write',
    text: 'Write a letter to your future self, someone you love, or anyone.',
  },
  {
    title: 'Seal',
    text: 'Choose a future open date, encrypt your message, and set visibility to Public.',
  },
  {
    title: 'Open',
    text: 'Once the scheduled date arrives, the unlocked capsule appears here for everyone to read.',
  },
];

/**
 * নতুন চিঠি: সার্ভার ডিক্রিপ্ট করে `content` পাঠায়।
 * পুরনো চিঠি: সিল করার সময় PUBLIC_LETTER_KEY দিয়ে AES-GCM-256 (PBKDF2) এনক্রিপ্ট করা ছিল,
 * তাই এখানে একই কী দিয়ে ডিক্রিপ্ট করা হচ্ছে।
 */
export async function decryptCapsuleContent(
  encryptedContent: string
): Promise<string> {
  if (!encryptedContent) return '';

  try {
    return await decryptLetterContent(encryptedContent, PUBLIC_LETTER_KEY);
  } catch {
    // পুরনো/প্লেইনটেক্সট চিঠি: base64 না হলে বা ডিক্রিপ্ট ব্যর্থ হলে
    const looksLikeBase64 = /^[A-Za-z0-9+/]+={0,2}$/.test(encryptedContent.trim());
    if (!looksLikeBase64) return encryptedContent;
    return 'এই চিঠিটি ডিক্রিপ্ট করা যায়নি।';
  }
}

export function formatShortDate(dateInput: string): string {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return 'UNKNOWN DATE';

  return date
    .toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })
    .toUpperCase();
}

export function calculateLockedDays(createdAt: string, deliverAt: string): string {
  const start = new Date(createdAt).getTime();
  const end = new Date(deliverAt).getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) {
    return 'TIME-LOCKED';
  }

  const diffDays = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  return `${diffDays.toLocaleString()} DAYS SEALED`;
}

export async function mapLetterToPublicItem(
  raw: PublicLetter,
  index = 0
): Promise<PublicLetterItem> {
  const plainText =
    raw.content != null
      ? raw.content
      : raw.encryptionMode === 'server'
        ? ''
        : await decryptCapsuleContent(raw.encryptedContent ?? '');
  const year = new Date(raw.createdAt).getFullYear() || 2026;
  const suffix = raw._id ? raw._id.slice(-4).toUpperCase() : String(index + 1).padStart(3, '0');

  const resolvedAuthor =
    raw.visibility === 'public'
      ? 'Anonymous'
      : raw.authorName?.trim() || 'Anonymous';

  const excerpt =
    plainText.length > 180 ? `${plainText.slice(0, 180).trim()}...` : plainText;

  return {
    id: raw._id,
    archiveNo: raw.archiveNo || `ARC-${year}-${suffix}`,
    tag: raw.tag || 'Reflections',
    authorName: resolvedAuthor,
    lockedDays: calculateLockedDays(raw.createdAt, raw.deliverAt),
    sealedDate: formatShortDate(raw.createdAt),
    unsealedDate: formatShortDate(raw.deliverAt),
    excerpt,
    fullContent: plainText,
    resonates: raw.resonates ?? 0,
  };
}