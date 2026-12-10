"use client";
import { useEffect, useState } from "react";
import { loadPaddle } from "@/lib/paddle";

// Paddle Dashboard → Checkout → Checkout settings → "Default payment link" should be this page's URL:
//   https://unsealme.com/payment/checkout
// Paddle appends ?_ptxn=txn_... to the URL; once Paddle.js initializes it opens checkout automatically.
export default function PaymentCheckoutPage() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPaddle().catch((e: Error) => setError(e.message));
  }, []);

  return (
    <div className="page-pt page-pb mx-auto max-w-md px-4 text-center space-y-3">
      {error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : (
        <h1 className="text-xl">Opening secure checkout…</h1>
      )}
    </div>
  );
}
