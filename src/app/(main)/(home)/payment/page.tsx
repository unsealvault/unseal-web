import Link from "next/link";

// পেমেন্ট এখন প্রতিটি চিঠির সাথে যুক্ত; পেমেন্ট confirm হলে চিঠি নিজে থেকেই সিল হয়।
// এই পেজ শুধু fallback (যেমন নতুন ট্যাবে পেমেন্টের পর ফিরে আসার জন্য)।
export default function PaymentReceivedPage() {
  return (
    <main className="mx-auto max-w-md py-24 text-center space-y-4">
      <h1 className="text-2xl font-medium">Payment received ✦</h1>
      <p className="text-sm text-muted-foreground">
        Go back to your letter — it will be sealed as soon as the payment is
        confirmed.
      </p>
      <Link href="/" className="underline">
        Back to your letter
      </Link>
    </main>
  );
}
