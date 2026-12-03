// use-payment.ts - প্রতিটি পেইড চিঠির জন্য Paddle checkout + পেমেন্ট confirm করার হুক।
// ফ্লো: startPayment → Paddle overlay → checkout.completed → webhook confirm (poll) → onPaid(token)
// paymentToken গোপন; পেমেন্ট হয়ে চিঠি সিল না হওয়া পর্যন্ত localStorage-এ রাখা হয়,
// যাতে রিফ্রেশ/নেটওয়ার্ক সমস্যায় ইউজারকে আবার টাকা দিতে না হয়।
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useApolloClient, useMutation, useQuery } from "@apollo/client/react";
import { toast } from "sonner";
import {
  CREATE_PAYMENT_CHECKOUT,
  MY_PAYMENTS,
  PAYMENT_STATUS,
} from "@/graphql/payment";
import { loadPaddle, subscribePaddleEvents } from "@/lib/paddle";
import type { PaymentHistoryItem } from "@/types";

export interface PaidLetter {
  token: string;
  years: number;
}

interface StoredPayment {
  token: string;
  years: number;
  createdAt: number;
}

// idle       = কিছু চলছে না
// opening    = checkout তৈরি/খোলা হচ্ছে
// confirming = পেমেন্ট হয়েছে, webhook-এর confirm-এর অপেক্ষা
// delayed    = confirm আসতে দেরি হচ্ছে (ইউজার "Check again" চাপতে পারবে)
// external   = Paddle.js লোড হয়নি; নতুন ট্যাবে পেমেন্ট চলছে
export type PaymentPhase =
  | "idle"
  | "opening"
  | "confirming"
  | "delayed"
  | "external";

interface CheckoutData {
  createPaymentCheckout: {
    transactionId: string;
    paymentToken: string;
    checkout_url?: string | null;
  };
}

interface CheckoutVariables {
  input: { years: number };
}

interface StatusData {
  paymentStatus: {
    status: string;
    years: number;
    consumed: boolean;
  };
}

type CheckResult =
  | { state: "completed"; years: number }
  | { state: "pending" }
  | { state: "gone" };

interface UsePaymentCheckoutOptions {
  /** পেমেন্ট webhook-এ confirm হলে একবার কল হয় (এরপর চিঠি সিল করা যাবে) */
  onPaid?: (paid: PaidLetter) => void;
}

const STORAGE_KEY = "unseal.letterPayments.v1";
const STALE_MS = 2 * 24 * 60 * 60 * 1000;
const MAX_STORED = 5;

// Webhook আসতে কয়েক সেকেন্ড লাগতে পারে; ২ সেকেন্ড পরপর সর্বোচ্চ ~৩০ সেকেন্ড দেখা হয়
const POLL_INTERVAL_MS = 2000;
const POLL_ATTEMPTS = 15;
// পেমেন্ট সফল হওয়ার পর Paddle overlay কত মিলিসেকেন্ড পরে বন্ধ হবে
const OVERLAY_AUTO_CLOSE_MS = 5000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function readStored(): StoredPayment[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed.filter(
      (p): p is StoredPayment =>
        typeof p?.token === "string" &&
        typeof p?.years === "number" &&
        typeof p?.createdAt === "number" &&
        now - p.createdAt < STALE_MS,
    );
  } catch {
    return [];
  }
}

function writeStored(list: StoredPayment[]) {
  try {
    if (list.length === 0) window.localStorage.removeItem(STORAGE_KEY);
    else
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(list.slice(-MAX_STORED)),
      );
  } catch {
    // storage বন্ধ থাকলেও পেমেন্ট ফ্লো চলবে, শুধু রিফ্রেশ-রিকভারি থাকবে না
  }
}

function getErrorMessage(err: unknown): string {
  if (typeof err === "object" && err !== null) {
    const maybeApollo = err as {
      message?: string;
      graphQLErrors?: Array<{ message?: string }>;
    };
    if (maybeApollo.graphQLErrors?.[0]?.message) {
      return maybeApollo.graphQLErrors[0].message;
    }
    if (maybeApollo.message) return maybeApollo.message;
  }
  return "Could not start checkout";
}

export const usePaymentCheckout = ({
  onPaid,
}: UsePaymentCheckoutOptions = {}) => {
  const client = useApolloClient();
  const [createCheckout] = useMutation<CheckoutData, CheckoutVariables>(
    CREATE_PAYMENT_CHECKOUT,
  );

  const [phase, setPhase] = useState<PaymentPhase>("idle");
  // confirm হয়ে যাওয়া, এখনো কোনো চিঠিতে ব্যবহার না হওয়া পেমেন্ট
  const [paidList, setPaidList] = useState<PaidLetter[]>([]);

  const mountedRef = useRef(true);
  const startingRef = useRef(false);
  const awaitingRef = useRef(false); // Paddle overlay খোলা আছে
  const confirmingRef = useRef(false);
  const activeRef = useRef<StoredPayment | null>(null);
  const onPaidRef = useRef(onPaid);

  useEffect(() => {
    onPaidRef.current = onPaid;
  }, [onPaid]);

  const removePayment = useCallback((token: string) => {
    writeStored(readStored().filter((p) => p.token !== token));
    setPaidList((list) => list.filter((p) => p.token !== token));
  }, []);

  // একবার সার্ভারে পেমেন্টের অবস্থা দেখা
  const checkOnce = useCallback(
    async (payment: StoredPayment): Promise<CheckResult> => {
      try {
        const { data } = await client.query<StatusData>({
          query: PAYMENT_STATUS,
          variables: { paymentToken: payment.token },
          fetchPolicy: "network-only",
        });
        const status = data?.paymentStatus;
        if (!status) return { state: "pending" };

        if (
          status.consumed ||
          status.status === "refunded" ||
          status.status === "chargeback"
        ) {
          removePayment(payment.token);
          return { state: "gone" };
        }
        if (status.status === "completed") {
          setPaidList((list) =>
            list.some((p) => p.token === payment.token)
              ? list
              : [...list, { token: payment.token, years: status.years }],
          );
          return { state: "completed", years: status.years };
        }
        return { state: "pending" };
      } catch (err) {
        // টোকেনই চেনা না গেলে আর অপেক্ষার মানে নেই
        if (/not found|invalid payment/i.test(getErrorMessage(err))) {
          removePayment(payment.token);
          return { state: "gone" };
        }
        // নেটওয়ার্ক সমস্যায় পরের বার আবার চেষ্টা হবে
        return { state: "pending" };
      }
    },
    [client, removePayment],
  );

  // পেমেন্টের পর webhook দিয়ে সার্ভারে confirm হওয়া পর্যন্ত অপেক্ষা
  const waitForConfirmation = useCallback(
    async (payment: StoredPayment) => {
      if (confirmingRef.current) return;
      confirmingRef.current = true;
      setPhase("confirming");

      try {
        for (let i = 0; i < POLL_ATTEMPTS; i++) {
          if (!mountedRef.current) return;

          const result = await checkOnce(payment);
          if (result.state === "completed") {
            if (mountedRef.current) setPhase("idle");
            onPaidRef.current?.({ token: payment.token, years: result.years });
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
    [checkOnce],
  );

  // পেজ খুললে আগের অসম্পূর্ণ পেমেন্ট (টাকা দেওয়া কিন্তু চিঠি সিল হয়নি) ফিরিয়ে আনা
  useEffect(() => {
    mountedRef.current = true;
    const stored = readStored();
    writeStored(stored); // মেয়াদোত্তীর্ণগুলো মুছে ফেলা
    stored.forEach((payment) => {
      void checkOnce(payment);
    });
    return () => {
      mountedRef.current = false;
    };
  }, [checkOnce]);

  // Paddle overlay-র ইভেন্ট
  useEffect(() => {
    return subscribePaddleEvents((event) => {
      if (!awaitingRef.current) return;

      if (event.name === "checkout.completed") {
        awaitingRef.current = false;
        // সাকসেস মেসেজ পড়ার সময় দিয়ে তারপর Paddle overlay নিজে থেকে বন্ধ করি
        // (এর মধ্যে ব্যবহারকারী নিজে বন্ধ করলেও সমস্যা নেই)
        setTimeout(() => window.Paddle?.Checkout.close(), OVERLAY_AUTO_CLOSE_MS);
        if (activeRef.current) void waitForConfirmation(activeRef.current);
      } else if (event.name === "checkout.closed") {
        awaitingRef.current = false;
        if (!confirmingRef.current) setPhase("idle");
      }
    });
  }, [waitForConfirmation]);

  // দাম সার্ভারে নির্ধারিত হয়; এখানে শুধু কত বছরের চিঠি তা পাঠানো হয়
  const startPayment = useCallback(
    async (years: number) => {
      if (startingRef.current || awaitingRef.current || confirmingRef.current) {
        return;
      }
      startingRef.current = true;
      setPhase("opening");

      try {
        const { data } = await createCheckout({
          variables: { input: { years } },
        });

        const checkout = data?.createPaymentCheckout;
        if (!checkout?.transactionId || !checkout.paymentToken) {
          throw new Error("Checkout could not be created");
        }

        // টোকেন সঙ্গে সঙ্গে সংরক্ষণ — পেমেন্টের পর পেজ রিফ্রেশ হলেও চিঠি সিল করা যাবে
        const payment: StoredPayment = {
          token: checkout.paymentToken,
          years,
          createdAt: Date.now(),
        };
        activeRef.current = payment;
        writeStored([...readStored(), payment]);

        try {
          const paddle = await loadPaddle();
          awaitingRef.current = true;
          paddle.Checkout.open({ transactionId: checkout.transactionId });
        } catch (paddleErr) {
          awaitingRef.current = false;
          // Paddle.js লোড না হলে hosted checkout লিংক নতুন ট্যাবে খোলা হয়
          // (একই ট্যাবে গেলে capsule form-এর লেখা হারিয়ে যেত)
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
        toast.error(getErrorMessage(err));
      } finally {
        startingRef.current = false;
      }
    },
    [createCheckout],
  );

  // "Check again" / "I've paid" বাটন
  const recheck = useCallback(() => {
    if (activeRef.current) void waitForConfirmation(activeRef.current);
  }, [waitForConfirmation]);

  // এই চিঠির জন্য ব্যবহারযোগ্য (যথেষ্ট বছরের) সবচেয়ে ছোট পেমেন্ট, না থাকলে null
  const getUsablePayment = useCallback(
    (requiredYears: number): PaidLetter | null => {
      const usable = paidList
        .filter((p) => p.years >= requiredYears)
        .sort((a, b) => a.years - b.years);
      return usable[0] ?? null;
    },
    [paidList],
  );

  return {
    phase,
    paidList,
    startPayment,
    recheck,
    getUsablePayment,
    removePayment,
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
