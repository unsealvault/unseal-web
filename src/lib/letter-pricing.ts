// letter-pricing.ts — Unseal Points: letter cost calculation (for display only).
// The real charge is always computed by the server (api/src/modules/points/points.constants.ts) — this file mirrors it exactly.
// ⚠️ If the API numbers change, change them here too.
//   total = text cost (character tier) + file cost  (no base points)
//   file cost: 20 points per 10 MB (or part) of total media; max 10 files and 50 MB total
//   Images are compressed before upload, but the user and price use the original (pre-compression) size.
//   No extra cost for the delivery period (max 10 years).

export const POINTS_PER_USD = 100;

export const ONE_DAY_MS = 24 * 60 * 60 * 1000;
export const YEAR_MS = 365.25 * ONE_DAY_MS;
// 1-day tolerance for small timezone/calendar-year differences (same on the server)
export const DATE_TOLERANCE_MS = ONE_DAY_MS;

export const MAX_DELIVERY_YEARS = 10;

export const MAX_LETTER_CHARS = 20000;
export const MAX_ATTACHMENT_FILES = 10;
export const MAX_ATTACHMENT_MB = 50;
export const BYTES_PER_MB = 1024 * 1024;

// File price (mirrors the server's points.constants.ts): 20 points per 10 MB (or part)
export const MB_PER_POINT_STEP = 10;
export const POINTS_PER_STEP = 20;

// Fee to change a letter's recipient email. Deleting a letter is free.
export const LETTER_UPDATE_POINTS = 15;
// Fee to unseal before the delivery date
export const LETTER_UNSEAL_NOW_POINTS = 15;
// Fee to switch a public letter back to private (making it public is free)
export const LETTER_MAKE_PRIVATE_POINTS = 50;

// Text cost (mirrors the server's points.constants.ts); no base points, charged from the first tier
export const CHARACTER_TIERS = [
  { max: 5000, extraPoints: 20 },
  { max: 10000, extraPoints: 40 },
  { max: 15000, extraPoints: 60 },
  { max: 20000, extraPoints: 80 },
] as const;

// Price of the cheapest letter (text only, ≤5k chars, no files)
export const MIN_LETTER_POINTS = CHARACTER_TIERS[0].extraPoints;

// "Unseal after" dropdown value → years (keys match delivery-settings.tsx)
export const DURATION_YEARS: Record<string, number> = {
  '6_months': 0.5,
  '1_year': 1,
  '2_year': 2,
  '3_years': 3,
  '5_years': 5,
  '10_years': 10,
};

/** Total media size (MB, rounded up) → points. 1–10 MB = 20, 11–20 = 40 ... 41–50 = 100; 0 with no files */
export function getAttachmentPoints(input: {
  totalFiles: number;
  sizeMB: number;
}): number {
  const { totalFiles, sizeMB } = input;
  if (totalFiles === 0) return 0;
  const steps = Math.max(1, Math.ceil(sizeMB / MB_PER_POINT_STEP));
  return steps * POINTS_PER_STEP;
}

/** Message when file limits are exceeded, null if OK (like the server's checkAttachmentLimits) */
export function checkAttachmentLimits(input: {
  totalFiles: number;
  sizeMB: number;
}): string | null {
  const { totalFiles, sizeMB } = input;
  if (totalFiles === 0) return null;
  if (totalFiles > MAX_ATTACHMENT_FILES) {
    return `You can attach at most ${MAX_ATTACHMENT_FILES} files to a letter.`;
  }
  if (sizeMB > MAX_ATTACHMENT_MB) {
    return `Attachments are too large (max ${MAX_ATTACHMENT_MB} MB in total).`;
  }
  return null;
}

export interface LetterCostInput {
  chars: number;
  images: number;
  audio: number;
  videos: number;
  files: number;
  totalBytes: number;
}

export interface LetterCost {
  attachmentUpgrade: number;
  charUpgrade: number;
  totalPoints: number;
}

export function calculateLetterCost(input: LetterCostInput): LetterCost {
  const totalFiles = input.images + input.audio + input.videos + input.files;
  const sizeMB = Math.ceil(input.totalBytes / BYTES_PER_MB);

  const attachmentUpgrade = getAttachmentPoints({ totalFiles, sizeMB });

  // Above the limit, use the top tier price (same as the server)
  const charTier =
    CHARACTER_TIERS.find((t) => input.chars <= t.max) ??
    CHARACTER_TIERS[CHARACTER_TIERS.length - 1];
  const charUpgrade = charTier.extraPoints;

  return {
    attachmentUpgrade,
    charUpgrade,
    totalPoints: attachmentUpgrade + charUpgrade,
  };
}

/** Total size (bytes) of selected files — original size of everything, images included; shown to the user and used for points */
export function totalAttachmentBytes(files: File[]): number {
  return files.reduce((sum, f) => sum + f.size, 0);
}

export function countAttachments(files: File[]) {
  const counts = { images: 0, audio: 0, videos: 0, files: 0 };
  for (const f of files) {
    if (f.type.startsWith('image/')) counts.images += 1;
    else if (f.type.startsWith('audio/')) counts.audio += 1;
    else if (f.type.startsWith('video/')) counts.videos += 1;
    else counts.files += 1;
  }
  return counts;
}

/** Whether this delivery date is within 10 years */
export function isWithinMaxDelivery(deliverAtMs: number, now = Date.now()): boolean {
  return deliverAtMs <= now + MAX_DELIVERY_YEARS * YEAR_MS + DATE_TOLERANCE_MS;
}

export interface SpendPreview {
  enough: boolean;
  // Points still missing (0 if enough)
  shortBy: number;
}

// Same as the server's spend(): deducted from a single balance
export function previewSpend(cost: number, balance: { total: number }): SpendPreview {
  const total = Math.max(0, balance.total);
  const enough = cost <= total;
  return { enough, shortBy: enough ? 0 : cost - total };
}
