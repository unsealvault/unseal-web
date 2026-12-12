// lib/point-packages-server.ts - Server-only: loads the public point packages (prices) from the API.
// Used by the Pricing page so the prices are rendered into the HTML on the server.
import envconfig from "@/config/envConfig";
import type { PointPackage } from "@/types";

const QUERY = `query PointPackages {
  pointPackages { id name priceUsd basePoints extraPoints totalPoints }
}`;

const REQUEST_TIMEOUT_MS = 4000;
const ATTEMPTS = 2;

/** Returns the packages, or null if the API could not be reached (the client then loads them itself). */
export async function fetchPointPackages(): Promise<PointPackage[] | null> {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const res = await fetch(envconfig.internalGraphqlApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: QUERY }),
        cache: "no-store",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!res.ok) continue;

      const json = await res.json();
      const list = json?.data?.pointPackages;
      if (Array.isArray(list) && list.length > 0) return list as PointPackage[];
    } catch (err) {
      console.error(`Point packages fetch failed (attempt ${attempt}):`, err);
    }
  }
  return null;
}
