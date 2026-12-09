// letter-pricing.ts — Unseal Points: চিঠির খরচের হিসাব (শুধু দেখানোর জন্য)।
// আসল চার্জ সবসময় সার্ভার নিজে হিসাব করে (api/src/modules/points/points.constants.ts) — এই ফাইল সেটার হুবহু প্রতিলিপি।
// ⚠️ API-র সংখ্যা বদলালে এখানেও বদলাতে হবে।
//   total = লেখার খরচ (অক্ষরের স্তর) + ফাইলের খরচ  (বেস পয়েন্ট নেই)
//   ফাইলের খরচ: মোট মিডিয়া সাইজের প্রতি ১০ MB (বা তার অংশ) = ২০ পয়েন্ট; সর্বোচ্চ ১০টি ফাইল ও মোট ৫০ MB
//   ছবি আপলোডের আগে কম্প্রেস হয়, কিন্তু ইউজার ও দাম আসল (কম্প্রেসের আগের) সাইজেই ধরা হয়।
//   ডেলিভারির সময়কালের জন্য কোনো বাড়তি খরচ নেই (সর্বোচ্চ ১০ বছর)।

export const POINTS_PER_USD = 100;

export const ONE_DAY_MS = 24 * 60 * 60 * 1000;
export const YEAR_MS = 365.25 * ONE_DAY_MS;
// টাইমজোন/calendar-year-এর ছোট ফারাক সামলাতে ১ দিনের tolerance (সার্ভারেও একই)
export const DATE_TOLERANCE_MS = ONE_DAY_MS;

export const MAX_DELIVERY_YEARS = 10;

export const MAX_LETTER_CHARS = 20000;
export const MAX_ATTACHMENT_FILES = 10;
export const MAX_ATTACHMENT_MB = 50;
export const BYTES_PER_MB = 1024 * 1024;

// ফাইলের দাম (সার্ভারের points.constants.ts-এর প্রতিলিপি): প্রতি ১০ MB (বা তার অংশ) = ২০ পয়েন্ট
export const MB_PER_POINT_STEP = 10;
export const POINTS_PER_STEP = 20;

// চিঠির recipient ইমেইল বদলের ফি। চিঠি মোছা ফ্রি।
export const LETTER_UPDATE_POINTS = 15;
// ডেলিভারির তারিখের আগে আনসিল করার ফি
export const LETTER_UNSEAL_NOW_POINTS = 15;

// লেখার খরচ (সার্ভারের points.constants.ts-এর প্রতিলিপি); বেস পয়েন্ট নেই, প্রথম স্তর থেকেই চার্জ
export const CHARACTER_TIERS = [
  { max: 5000, extraPoints: 20 },
  { max: 10000, extraPoints: 40 },
  { max: 15000, extraPoints: 60 },
  { max: 20000, extraPoints: 80 },
] as const;

// সবচেয়ে সস্তা চিঠির দাম (শুধু লেখা, ≤৫k অক্ষর, ফাইল ছাড়া)
export const MIN_LETTER_POINTS = CHARACTER_TIERS[0].extraPoints;

// "Unseal after" ড্রপডাউনের মান → বছর (key গুলো delivery-settings.tsx-এর সাথে মেলে)
export const DURATION_YEARS: Record<string, number> = {
  '6_months': 0.5,
  '1_year': 1,
  '2_year': 2,
  '3_years': 3,
  '5_years': 5,
  '10_years': 10,
};

/** মোট মিডিয়া সাইজ (MB, উপরের দিকে round) → পয়েন্ট। ১–১০ MB = ২০, ১১–২০ = ৪০ ... ৪১–৫০ = ১০০; ফাইল না থাকলে ০ */
export function getAttachmentPoints(input: {
  totalFiles: number;
  sizeMB: number;
}): number {
  const { totalFiles, sizeMB } = input;
  if (totalFiles === 0) return 0;
  const steps = Math.max(1, Math.ceil(sizeMB / MB_PER_POINT_STEP));
  return steps * POINTS_PER_STEP;
}

/** ফাইলের সীমা ভাঙলে দেখানোর বার্তা, ঠিক থাকলে null (সার্ভারের checkAttachmentLimits-এর মতো) */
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

  // সীমার বেশি হলে সর্বোচ্চ স্তরের দাম (সার্ভারের মতোই)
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

/** নির্বাচিত ফাইলগুলোর মোট সাইজ (বাইট) — ছবিসহ সবকিছুর আসল সাইজ; ইউজারকে এটাই দেখানো হয় ও এই সাইজেই পয়েন্ট হিসাব হয় */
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

/** এই ডেলিভারি তারিখ সর্বোচ্চ ১০ বছরের মধ্যে কি না */
export function isWithinMaxDelivery(deliverAtMs: number, now = Date.now()): boolean {
  return deliverAtMs <= now + MAX_DELIVERY_YEARS * YEAR_MS + DATE_TOLERANCE_MS;
}

export interface SpendPreview {
  enough: boolean;
  // পয়েন্টে কত কম পড়ছে (enough হলে 0)
  shortBy: number;
}

// সার্ভারের spend()-এর মতোই: একটাই ব্যালেন্স থেকে কাটা হয়
export function previewSpend(cost: number, balance: { total: number }): SpendPreview {
  const total = Math.max(0, balance.total);
  const enough = cost <= total;
  return { enough, shortBy: enough ? 0 : cost - total };
}
