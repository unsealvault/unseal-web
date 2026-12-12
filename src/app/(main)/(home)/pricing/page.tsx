// pricing/page.tsx - Server component. Loads the point packages on the server so the prices are
// part of the HTML (visible to crawlers and Paddle's domain review even without JavaScript).
import { fetchPointPackages } from "@/lib/point-packages-server";
import PricingClient from "./pricing-client";

// Always fetch fresh prices on each request; nothing is baked in at build time
// (the API may not be reachable while building).
export const dynamic = "force-dynamic";

export default async function PricingPage() {
  const packages = await fetchPointPackages();
  return <PricingClient initialPackages={packages} />;
}
