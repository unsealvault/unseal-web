// lib/auth-fetch.ts
// accessToken (১৫ মিনিট) মেয়াদ শেষ হলে API UNAUTHENTICATED দেয় — তখন চুপচাপ `refreshToken` mutation চালিয়ে
// একবার retry করা হয়। একসাথে অনেক request ব্যর্থ হলেও refresh কল হয় মাত্র একবার (single-flight)।
// Apollo-র HttpLink আর graphqlRequest — দুটোই এটা ব্যবহার করে।
import envconfig from "@/config/envConfig";
import {
  TURNSTILE_HEADER,
  consumeTurnstileToken,
  resetTurnstile,
} from "@/lib/turnstile";

const REFRESH_BODY = JSON.stringify({
  query: "mutation RefreshToken { refreshToken { success } }",
});

// refreshToken / logout / loginWithGoogle নিজে নিজে retry হবে না
const AUTH_OPERATION = /\b(refreshToken|logout|loginWithGoogle)\s*[({]/;

// যেসব mutation-এ API captcha (Turnstile) চায় — backend-এর TurnstileGuard-এর সাথে মিলিয়ে রাখুন।
// এগুলো retry হয় না (token এক-ব্যবহারযোগ্য; ভুল পাসওয়ার্ডও UNAUTHENTICATED দেয়)।
const CAPTCHA_OPERATION =
  /\b(login|signUp|resendVerificationEmail|requestPasswordReset|sealLetter|sendContactMessage)\s*[({]/;

async function fetchWithCaptcha(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const token = await consumeTurnstileToken();
  const headers = new Headers(init?.headers);
  if (token) headers.set(TURNSTILE_HEADER, token);

  try {
    return await fetch(input, { ...init, headers });
  } finally {
    resetTurnstile(); // সফল/ব্যর্থ — যাই হোক, ব্যবহৃত token বাতিল; নতুন challenge
  }
}

let refreshing: Promise<boolean> | null = null;

function refreshSession(): Promise<boolean> {
  if (!refreshing) {
    refreshing = fetch(envconfig.graphqlApi as string, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: REFRESH_BODY,
    })
      .then(async (res) => {
        const json = await res.json();
        return Boolean(json?.data?.refreshToken?.success);
      })
      .catch(() => false)
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

function isUnauthorized(res: Response, json: any): boolean {
  if (res.status === 401) return true;
  const errors = json?.errors;
  return (
    Array.isArray(errors) &&
    errors.some(
      (e: any) =>
        e?.extensions?.code === "UNAUTHENTICATED" ||
        e?.extensions?.originalError?.statusCode === 401 ||
        e?.message === "Unauthorized",
    )
  );
}

export async function fetchWithRefresh(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const body = typeof init?.body === "string" ? init.body : "";
  if (CAPTCHA_OPERATION.test(body)) return fetchWithCaptcha(input, init);

  const res = await fetch(input, init);
  if (AUTH_OPERATION.test(body)) return res;

  let json: any = null;
  try {
    json = await res.clone().json();
  } catch {
    /* JSON নয় — কিছু করার নেই */
  }
  if (!isUnauthorized(res, json)) return res;

  const refreshed = await refreshSession();
  if (!refreshed) return res; // refresh-ও ব্যর্থ => আসল (unauthorized) response-ই ফেরত

  return fetch(input, init); // নতুন cookie নিয়ে একবার retry
}
