"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useUser } from "@/providers/user.provider";

export default function PaymentSuccessPage() {
  const { user, refetchUser } = useUser();

  useEffect(() => {
    if (user?.hasActiveSeal) return;
    const id = setInterval(() => refetchUser(), 2000);
    const stop = setTimeout(() => clearInterval(id), 30000);
    return () => { clearInterval(id); clearTimeout(stop); };
  }, [user?.hasActiveSeal, refetchUser]);

  return (
    <main className="mx-auto max-w-md py-24 text-center space-y-4">
      {user?.hasActiveSeal ? (
        <>
          <h1 className="text-2xl font-medium">Vault Pass unlocked ✦</h1>
          <Link href="/" className="underline">Write a long-term letter</Link>
        </>
      ) : (
        <h1 className="text-xl">Confirming your payment…</h1>
      )}
    </main>
  );
}