// referral.ts - Remember the referral code (?ref=CODE) in the browser so it isn't lost if the user opens the link and signs in with Google.
// The server validates the code; an invalid code doesn't block signup.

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
    /* Signup still works if storage is blocked */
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

// Saves ?ref=CODE from the URL and returns it; otherwise returns the previously saved code (or "")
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

// Link to share with others
export function buildReferralLink(code: string): string {
  if (typeof window === "undefined") return "";
  return `${window.location.origin}/register?${REFERRAL_PARAM}=${encodeURIComponent(code)}`;
}
