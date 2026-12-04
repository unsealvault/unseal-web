// lib/turnstile.ts
// Turnstile token-এর ছোট store। <TurnstileWidget /> token জমা রাখে; fetch layer (auth-fetch.ts) protected
// mutation পাঠানোর সময় সেটা নিয়ে `x-turnstile-token` header-এ বসায় এবং widget reset করে (token এক-ব্যবহারযোগ্য)।
// ফলে প্রতিটা ফর্মে শুধু <TurnstileWidget /> বসালেই চলে — hook/submit কোড বদলাতে হয় না।
import envconfig from "@/config/envConfig";

export const TURNSTILE_HEADER = "x-turnstile-token";

let currentToken: string | null = null;
let resetWidget: (() => void) | null = null; // null মানে এই page-এ কোনো widget নেই
let waiters: Array<(token: string | null) => void> = [];

export function setTurnstileToken(token: string | null) {
  currentToken = token;
  if (token) {
    const pending = waiters;
    waiters = [];
    pending.forEach((resolve) => resolve(token));
  }
}

export function registerTurnstile(reset: (() => void) | null) {
  resetWidget = reset;
}

/** protected request-এর জন্য token নেয়। widget না থাকলে (কনফিগ নেই / লগইন-করা ইউজার) সাথে সাথে null। */
export async function consumeTurnstileToken(timeoutMs = 20000): Promise<string | null> {
  if (!envconfig.turnstileSiteKey || !resetWidget) return null;

  let token = currentToken;
  if (!token) {
    // ইউজার challenge শেষ হওয়ার আগেই submit করলে অপেক্ষা
    token = await new Promise<string | null>((resolve) => {
      const timer = setTimeout(() => {
        waiters = waiters.filter((w) => w !== onToken);
        resolve(null);
      }, timeoutMs);
      const onToken = (t: string | null) => {
        clearTimeout(timer);
        resolve(t);
      };
      waiters.push(onToken);
    });
  }
  currentToken = null;
  return token;
}

/** ব্যবহার হয়ে যাওয়া token-এর জায়গায় নতুন challenge */
export function resetTurnstile() {
  currentToken = null;
  resetWidget?.();
}
