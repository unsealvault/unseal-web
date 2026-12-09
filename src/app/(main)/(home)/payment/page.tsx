import Link from "next/link";

// পেমেন্টের পর fallback পেজ (যেমন নতুন ট্যাবে checkout শেষ করে ফিরে আসার জন্য)।
// পয়েন্ট যোগ করে সার্ভার (Paddle webhook), তাই এখানে চিঠি সিল হওয়ার কথা নেই।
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
