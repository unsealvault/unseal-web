// use-payment.ts - Unseal Points টপ-আপ: Paddle checkout + পয়েন্ট যোগ হওয়ার অপেক্ষা, এবং পেমেন্ট হিস্টোরি।
// ফ্লো: startCheckout(packageId) → Paddle overlay → checkout.completed → webhook পয়েন্ট যোগ করে (poll) → ব্যালেন্স রিফ্রেশ
// পয়েন্ট যোগ করে সার্ভার (webhook) — তাই পেজ রিফ্রেশ হলেও টাকা/পয়েন্ট হারায় না; শুধু "যোগ হয়েছে" বার্তা দেখা যায় না।
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useApolloClient, useMutation, useQuery } from "@apollo/client/react";
import { toast } from "sonner";
import {
  CREATE_PAYMENT_CHECKOUT,
  MY_PAYMENTS,
  PAYMENT_STATUS,
} from "@/graphql/payment";
import { MY_POINTS } from "@/graphql/points";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import { loadPaddle, subscribePaddleEvents } from "@/lib/paddle";
import type { PaymentHistoryItem } from "@/types";

// idle       = কিছু চলছে না
// opening    = checkout তৈরি/খোলা হচ্ছে
// confirming = পেমেন্ট হয়েছে, পয়েন্ট যোগ হওয়ার অপেক্ষা
// delayed    = যোগ হতে দেরি হচ্ছে (ইউজার "Check again" চাপতে পারবে)
// external   = Paddle.js লোড হয়নি; নতুন ট্যাবে পেমেন্ট চলছে
export type CheckoutPhase =
  | "idle"
  | "opening"
  | "confirming"
  | "delayed"
  | "external";

interface CheckoutData {
  createPaymentCheckout: {
    transactionId: string;
    checkout_url?: string | null;
  };
}

interface StatusData {
  paymentStatus: { status: string; points: number; credited: boolean };
}

type CheckResult =
  | { state: "credited"; points: number }
  | { state: "pending" }
  | { state: "gone" };

interface UsePointsCheckoutOptions {
  /** পয়েন্ট ব্যালেন্সে যোগ হয়ে গেলে একবার কল হয় */
  onCredited?: (points: number) => void;
}

// Webhook আসতে কয়েক সেকেন্ড লাগতে পারে; ২ সেকেন্ড পরপর সর্বোচ্চ ~৩০ সেকেন্ড দেখা হয়
const POLL_INTERVAL_MS = 2000;
const POLL_ATTEMPTS = 15;
// পেমেন্ট সফল হওয়ার পর Paddle overlay কত মিলিসেকেন্ড পরে বন্ধ হবে
const OVERLAY_AUTO_CLOSE_MS = 5000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const usePointsCheckout = ({
  onCredited,
}: UsePointsCheckoutOptions = {}) => {
  const client = useApolloClient();
  const [createCheckout] = useMutation<
    CheckoutData,
    { input: { packageId: string } }
  >(CREATE_PAYMENT_CHECKOUT);

  const [phase, setPhase] = useState<CheckoutPhase>("idle");

  const mountedRef = useRef(true);
  const startingRef = useRef(false);
  const awaitingRef = useRef(false); // Paddle overlay খোলা আছে
  const confirmingRef = useRef(false);
  const activeTxnRef = useRef<string | null>(null);
  const onCreditedRef = useRef(onCredited);

  useEffect(() => {
    onCreditedRef.current = onCredited;
  }, [onCredited]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const checkOnce = useCallback(
    async (transactionId: string): Promise<CheckResult> => {
      try {
        const { data } = await client.query<StatusData>({
          query: PAYMENT_STATUS,
          variables: { transactionId },
          fetchPolicy: "network-only",
        });
        const status = data?.paymentStatus;
        if (!status) return { state: "pending" };

        if (status.status === "refunded" || status.status === "chargeback") {
          return { state: "gone" };
        }
        if (status.credited) return { state: "credited", points: status.points };
        return { state: "pending" };
      } catch (err) {
        // লেনদেনই চেনা না গেলে আর অপেক্ষার মানে নেই
        if (/not found|invalid/i.test(getGraphQLErrorMessage(err, ""))) {
          return { state: "gone" };
        }
        return { state: "pending" }; // নেটওয়ার্ক সমস্যায় পরের বার আবার চেষ্টা
      }
    },
    [client],
  );

  // পেমেন্টের পর পয়েন্ট যোগ হওয়া পর্যন্ত অপেক্ষা
  const waitForCredit = useCallback(
    async (transactionId: string) => {
      if (confirmingRef.current) return;
      confirmingRef.current = true;
      setPhase("confirming");

      try {
        for (let i = 0; i < POLL_ATTEMPTS; i++) {
          if (!mountedRef.current) return;

          const result = await checkOnce(transactionId);
          if (result.state === "credited") {
            // ব্যালেন্স ও হিস্টোরি নতুন করে আনা
            await client
              .refetchQueries({ include: [MY_POINTS, MY_PAYMENTS] })
              .catch(() => undefined);
            toast.success(
              `${result.points.toLocaleString()} points added to your account.`,
            );
            if (mountedRef.current) setPhase("idle");
            onCreditedRef.current?.(result.points);
            return;
          }
          if (result.state === "gone") {
            if (mountedRef.current) setPhase("idle");
            return;
          }
          await sleep(POLL_INTERVAL_MS);
        }
        if (mountedRef.current) setPhase("delayed");
      } finally {
        confirmingRef.current = false;
      }
    },
    [checkOnce, client],
  );

  // Paddle overlay-র ইভেন্ট
  useEffect(() => {
    return subscribePaddleEvents((event) => {
      if (!awaitingRef.current) return;

      if (event.name === "checkout.completed") {
        awaitingRef.current = false;
        // সাকসেস মেসেজ পড়ার সময় দিয়ে তারপর overlay নিজে থেকে বন্ধ করি
        setTimeout(() => window.Paddle?.Checkout.close(), OVERLAY_AUTO_CLOSE_MS);
        if (activeTxnRef.current) void waitForCredit(activeTxnRef.current);
      } else if (event.name === "checkout.closed") {
        awaitingRef.current = false;
        if (!confirmingRef.current) setPhase("idle");
      }
    });
  }, [waitForCredit]);

  // দাম/পয়েন্ট সার্ভারে নির্ধারিত; এখানে শুধু কোন প্যাকেজ তা পাঠানো হয় (লগইন বাধ্যতামূলক)
  const startCheckout = useCallback(
    async (packageId: string) => {
      if (startingRef.current || awaitingRef.current || confirmingRef.current) {
        return;
      }
      startingRef.current = true;
      setPhase("opening");

      try {
        const { data } = await createCheckout({
          variables: { input: { packageId } },
        });

        const checkout = data?.createPaymentCheckout;
        if (!checkout?.transactionId) {
          throw new Error("Checkout could not be created");
        }
        activeTxnRef.current = checkout.transactionId;

        try {
          const paddle = await loadPaddle();
          awaitingRef.current = true;
          paddle.Checkout.open({ transactionId: checkout.transactionId });
        } catch (paddleErr) {
          awaitingRef.current = false;
          // Paddle.js লোড না হলে hosted checkout লিংক নতুন ট্যাবে খোলা হয়
          if (checkout.checkout_url) {
            const popup = window.open(
              checkout.checkout_url,
              "_blank",
              "noopener,noreferrer",
            );
            if (!popup) {
              toast.error("Popup blocked. Please allow popups and try again.");
              setPhase("idle");
            } else {
              setPhase("external");
            }
            return;
          }
          throw paddleErr;
        }
      } catch (err: unknown) {
        setPhase("idle");
        toast.error(getGraphQLErrorMessage(err, "Could not start checkout"));
      } finally {
        startingRef.current = false;
      }
    },
    [createCheckout],
  );

  // "Check again" / "I've paid" বাটন
  const recheck = useCallback(() => {
    if (activeTxnRef.current) void waitForCredit(activeTxnRef.current);
  }, [waitForCredit]);

  return {
    phase,
    startCheckout,
    recheck,
    isBusy: phase === "opening" || phase === "confirming",
  };
};

interface MyPaymentsData {
  myPayments: PaymentHistoryItem[];
}

// Payment History পেজ: লগইন করা ইউজারের নিজের পেমেন্টের তালিকা (সার্ভার JWT থেকে ইউজার চেনে)
export const useMyPayments = () => {
  const { data, loading, error, refetch } = useQuery<MyPaymentsData>(
    MY_PAYMENTS,
    { fetchPolicy: "cache-and-network" },
  );

  return {
    payments: data?.myPayments ?? [],
    // ব্যাকগ্রাউন্ড রিফ্রেশে (ডাটা আগেই আছে) স্কেলিটন/স্পিনার আবার না দেখানো
    isLoading: loading && !data,
    error: error?.message || null,
    refetch,
  };
};
