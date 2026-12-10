// lib/auth-fetch.ts
// When accessToken (15 min) expires the API returns UNAUTHENTICATED — we silently run the `refreshToken` mutation and
// retry once. Even if many requests fail together, refresh runs only once (single-flight).
// Both Apollo's HttpLink and graphqlRequest use this.
import envconfig from "@/config/envConfig";
import {
  TURNSTILE_HEADER,
  consumeTurnstileToken,
  resetTurnstile,
} from "@/lib/turnstile";

const REFRESH_BODY = JSON.stringify({
  query: "mutation RefreshToken { refreshToken { success } }",
});

// refreshToken / logout / loginWithGoogle are never retried
const AUTH_OPERATION = /\b(refreshToken|logout|loginWithGoogle)\s*[({]/;

// Mutations where the API requires a captcha (Turnstile) — keep in sync with the backend TurnstileGuard.
// These are not retried (the token is single-use; a wrong password also returns UNAUTHENTICATED).
const CAPTCHA_OPERATION =
  /\b(login|signUp|resendVerificationEmail|requestPasswordReset|sendContactMessage)\s*[({]/;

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
    resetTurnstile(); // Success or failure, the used token is discarded; new challenge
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
    /* Not JSON — nothing to do */
  }
  if (!isUnauthorized(res, json)) return res;

  const refreshed = await refreshSession();
  if (!refreshed) return res; // If refresh also failed, return the original (unauthorized) response

  return fetch(input, init); // Retry once with the new cookies
}
