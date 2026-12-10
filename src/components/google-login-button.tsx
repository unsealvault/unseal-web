"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import envconfig from "@/config/envConfig";
import { useGoogleLogin } from "@/hooks/use-auth";
import { useUser } from "@/providers/user.provider";
import {
  captureReferralFromUrl,
  clearStoredReferralCode,
  getStoredReferralCode,
} from "@/lib/referral";

type GoogleIdApi = {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    auto_select?: boolean;
  }) => void;
  renderButton: (el: HTMLElement, options: Record<string, unknown>) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleIdApi } };
  }
}

const SCRIPT_SRC = "https://accounts.google.com/gsi/client";

let scriptPromise: Promise<void> | null = null;

function loadGoogleScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null; // Allow a retry next time
        reject(new Error("Could not load Google sign-in"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

// "Continue with Google" button (Google Identity Services). Renders nothing without a Client ID.
// After the click Google returns an ID token (credential); the API verifies it and sets auth cookies.
export function GoogleLoginButton({
  redirect,
  className,
}: {
  redirect?: string;
  className?: string;
}) {
  const router = useRouter();
  const { refetchUser } = useUser();
  const { loginWithGoogle } = useGoogleLogin();
  const containerRef = useRef<HTMLDivElement>(null);

  // Google's callback registers once, so always keep the latest handler in a ref
  const handlerRef = useRef<(credential: string) => void>(() => {});
  useEffect(() => {
    handlerRef.current = async (credential: string) => {
      try {
        const res = await loginWithGoogle(
          credential,
          getStoredReferralCode() || undefined,
        );
        if (res?.loginWithGoogle?.success) {
          clearStoredReferralCode(); // Referral code only works for new accounts; it has been used
          await refetchUser();
          router.push(redirect || "/");
          router.refresh();
        }
      } catch {
        /* Toast is already shown in the hook */
      }
    };
  });

  // Remember ?ref=CODE from the URL so it survives Google sign-in
  useEffect(() => {
    captureReferralFromUrl();
  }, []);

  useEffect(() => {
    const clientId = envconfig.googleClientId;
    if (!clientId) return;

    let cancelled = false;

    loadGoogleScript()
      .then(() => {
        const el = containerRef.current;
        if (cancelled || !el || !window.google?.accounts?.id) return;

        window.google.accounts.id.initialize({
          client_id: clientId,
          auto_select: false,
          callback: (response) => {
            if (response.credential) handlerRef.current(response.credential);
          },
        });

        const isDark = document.documentElement.classList.contains("dark");
        window.google.accounts.id.renderButton(el, {
          type: "standard",
          theme: isDark ? "filled_black" : "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "left",
          // Google button width must be 200–400px
          width: Math.min(400, Math.max(200, el.offsetWidth || 320)),
        });
      })
      .catch(() => {
        /* If the script fails to load, hide the button; email/password login still works */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!envconfig.googleClientId) return null;
  return <div ref={containerRef} className={className} />;
}

// Divider + button, placed above/below the form
export function GoogleLoginSection({ redirect }: { redirect?: string }) {
  if (!envconfig.googleClientId) return null;
  return (
    <div className="space-y-4"> 
      <GoogleLoginButton redirect={redirect} className="flex justify-center min-h-11" />
      <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
        <span className="h-px flex-1 bg-border/70" />
        <span>or</span>
        <span className="h-px flex-1 bg-border/70" />
      </div>
    </div>
  );
}
