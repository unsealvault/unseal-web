// lib/turnstile.ts
// Small store for the Turnstile token. <TurnstileWidget /> saves the token; the fetch layer (auth-fetch.ts) takes it
// when sending a protected mutation, puts it in the `x-turnstile-token` header and resets the widget (single-use token).
// So each form only needs <TurnstileWidget /> — no hook/submit changes.
import envconfig from "@/config/envConfig";

export const TURNSTILE_HEADER = "x-turnstile-token";

let currentToken: string | null = null;
let resetWidget: (() => void) | null = null; // null = no widget on this page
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

/** Gets a token for protected requests. Returns null at once if there's no widget (no config / logged-in user). */
export async function consumeTurnstileToken(timeoutMs = 20000): Promise<string | null> {
  if (!envconfig.turnstileSiteKey || !resetWidget) return null;

  let token = currentToken;
  if (!token) {
    // If the user submits before finishing the challenge, wait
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

/** New challenge in place of a used token */
export function resetTurnstile() {
  currentToken = null;
  resetWidget?.();
}
