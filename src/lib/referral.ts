// referral.ts - রেফার কোড (?ref=CODE) ব্রাউজারে মনে রাখা, যাতে ইউজার লিংক খুলে সরাসরি Google দিয়ে ঢুকলেও কোড হারিয়ে না যায়।
// সার্ভার কোড যাচাই করে; ভুল কোড দিলেও সাইনআপ আটকায় না।

export const REFERRAL_PARAM = "ref";
const STORAGE_KEY = "unseal.referralCode";

export function sanitizeReferralCode(value: string | null | undefined): string {
  const code = (value ?? "").trim().toUpperCase();
  return /^[A-Z0-9]{4,32}$/.test(code) ? code : "";
}

export function getStoredReferralCode(): string {
  if (typeof window === "undefined") return "";
  try {
    return sanitizeReferralCode(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return "";
  }
}

export function storeReferralCode(code: string) {
  const clean = sanitizeReferralCode(code);
  if (!clean || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, clean);
  } catch {
    /* storage বন্ধ থাকলেও সাইনআপ চলবে */
  }
}

export function clearStoredReferralCode() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

// URL-এ ?ref=CODE থাকলে সেভ করে ফেরত দেয়; না থাকলে আগে সেভ করা কোড (বা "")
export function captureReferralFromUrl(): string {
  if (typeof window === "undefined") return "";
  const fromUrl = sanitizeReferralCode(
    new URLSearchParams(window.location.search).get(REFERRAL_PARAM),
  );
  if (fromUrl) {
    storeReferralCode(fromUrl);
    return fromUrl;
  }
  return getStoredReferralCode();
}

// অন্যকে শেয়ার করার লিংক
export function buildReferralLink(code: string): string {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}/register?${REFERRAL_PARAM}=${encodeURIComponent(code)}`;
}
