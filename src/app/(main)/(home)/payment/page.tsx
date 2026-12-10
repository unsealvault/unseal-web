import Link from "next/link";

// Fallback page after payment (e.g. returning after finishing checkout in a new tab).
// The server (Paddle webhook) adds the points, so no letter is sealed here.
export default function PaymentReceivedPage() {
  return (
    <div className="page-pt page-pb mx-auto max-w-md px-4 text-center space-y-4">
      <h1 className="text-2xl font-medium">Payment received ✦</h1>
      <p className="text-sm text-muted-foreground">
        Your Unseal Points are added to your account as soon as the payment is
        confirmed, usually within a few seconds. You can check your balance on
        the Points page.
      </p>
      <div className="flex justify-center gap-4 text-sm">
        <Link href="/points" className="underline">
          My Points
        </Link>
        <Link href="/payment-history" className="underline">
          Payment history
        </Link>
      </div>
    </div>
  );
}
