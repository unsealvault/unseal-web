"use client";

import { useEffect, useRef } from "react";
import envconfig from "@/config/envConfig";
import { registerTurnstile, setTurnstileToken } from "@/lib/turnstile";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null; // পরের বার আবার চেষ্টা
        reject(new Error("Could not load Turnstile"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

// ফর্মের ভেতরে বসান: <TurnstileWidget />। Site key না থাকলে কিছুই দেখায় না।
// Cloudflare "managed" মোডে বেশিরভাগ ইউজারের জন্য এটা অদৃশ্য থাকে।
export function TurnstileWidget({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const siteKey = envconfig.turnstileSiteKey;
    if (!siteKey) return;

    let widgetId: string | undefined;
    let cancelled = false;

    // script লোড হওয়ার আগেই "widget আছে" জানিয়ে রাখি — যাতে তাড়াতাড়ি submit করলে fetch layer অপেক্ষা করে
    registerTurnstile(() => {
      if (widgetId) window.turnstile?.reset(widgetId);
    });

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: "auto",
          // appearance: "interaction-only", // ← নতুন
          // size: "flexible",
          callback: (token: string) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(null),
          "error-callback": () => setTurnstileToken(null),
        });
      })
      .catch(() => setTurnstileToken(null));

    return () => {
      cancelled = true;
      registerTurnstile(null);
      setTurnstileToken(null);
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, []);

  if (!envconfig.turnstileSiteKey) return null;
  return <div ref={containerRef} className={className} />;
}
