// lib/paddle.ts - Helper to load and initialize Paddle.js. Browser only, not server-side.
import envconfig from "@/config/envConfig";

export interface PaddleEvent {
  name?: string;
  data?: unknown;
}

export interface PaddleCheckoutOpenOptions {
  transactionId?: string;
  items?: Array<{ priceId: string; quantity: number }>;
  customer?: { email?: string };
  customData?: Record<string, string | number | boolean | null>;
  settings?: Record<string, unknown>;
}

export interface PaddleInstance {
  Environment: { set: (env: "sandbox" | "production") => void };
  Initialize: (options: {
    token: string;
    eventCallback?: (event: PaddleEvent) => void;
    checkout?: {
      settings?: Record<string, unknown>;
    };
  }) => void;
  Checkout: {
    open: (options: PaddleCheckoutOpenOptions) => void;
    close: () => void;
  };
}

declare global {
  interface Window {
    Paddle?: PaddleInstance;
  }
}

const PADDLE_SCRIPT_URL = "https://cdn.paddle.com/paddle/v2/paddle.js";

// Paddle.Initialize runs once, so eventCallback is set once.
// Previously loadPaddle(onEvent) kept only the first caller's callback; now everyone subscribes.
type PaddleListener = (event: PaddleEvent) => void;
const listeners = new Set<PaddleListener>();

export function subscribePaddleEvents(listener: PaddleListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function dispatchPaddleEvent(event: PaddleEvent) {
  listeners.forEach((listener) => {
    try {
      listener(event);
    } catch (err) {
      console.error("Paddle event listener failed:", err);
    }
  });
}

let paddlePromise: Promise<PaddleInstance> | null = null;

/** Paddle.js loads and initializes once; later calls get the same instance. */
export function loadPaddle(): Promise<PaddleInstance> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Paddle can only load in the browser"));
  }
  if (paddlePromise) return paddlePromise;

  paddlePromise = new Promise<PaddleInstance>((resolve, reject) => {
    const init = () => {
      const paddle = window.Paddle;
      const token = envconfig.paddleClientToken;
      if (!paddle) return reject(new Error("Paddle failed to load"));
      if (!token) {
        return reject(new Error("Paddle client token is not configured"));
      }

      // In sandbox, set the environment before Initialize
      if (envconfig.paddleEnv === "sandbox") {
        paddle.Environment.set("sandbox");
      }

      paddle.Initialize({
        token,
        eventCallback: dispatchPaddleEvent,
        checkout: {
          settings: {
            displayMode: "overlay",
            theme: "dark",
            locale: "en",
            // successUrl is intentionally omitted: redirecting after payment
            // lost the text and attached files in the capsule form.
            // Now the 'checkout.completed' event is used to wait for the purchase to take effect on the same page.
          },
        },
      });
      resolve(paddle);
    };

    if (window.Paddle) return init();

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${PADDLE_SCRIPT_URL}"]`
    );
    if (existingScript) {
      existingScript.addEventListener("load", init, { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Could not load Paddle.js")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = PADDLE_SCRIPT_URL;
    script.async = true;
    script.onload = init;
    script.onerror = () => reject(new Error("Could not load Paddle.js"));
    document.head.appendChild(script);
  }).catch((err) => {
    paddlePromise = null; // Allow reloading on the next attempt
    throw err;
  });

  return paddlePromise;
}