// use-payment.ts - Unseal Points top-up: Paddle checkout + wait for points, and payment history.
// Flow: startCheckout(packageId) → Paddle overlay → checkout.completed → webhook adds points (poll) → refresh balance
// The server (webhook) adds the points, so a page refresh loses nothing; only the "added" message is skipped.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useApolloClient, useMutation, useQuery } from "@apollo/client/react";
import { toast } from "@/lib/toast";
import {
  CREATE_PAYMENT_CHECKOUT,
  MY_PAYMENTS,
  MY_REFUND_QUOTE,
  PAYMENT_STATUS,
} from "@/graphql/payment";
import { MY_POINTS } from "@/graphql/points";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import { loadPaddle, subscribePaddleEvents } from "@/lib/paddle";
import type { PaymentHistoryItem, RefundQuote } from "@/types";

// idle       = nothing running
// opening    = creating/opening checkout
// confirming = paid, waiting for points to be added
// delayed    = taking long (user can press "Check again")
// external   = Paddle.js not loaded; payment continues in a new tab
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
  /** Called once after the points are added to the balance */
  onCredited?: (points: number) => void;
}

// Webhook may take a few seconds; poll every 2s for up to ~30s
const POLL_INTERVAL_MS = 2000;
const POLL_ATTEMPTS = 15;
// Delay (ms) before closing the Paddle overlay after a successful payment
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
  const awaitingRef = useRef(false); // Paddle overlay is open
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
        // If the transaction can't be identified, waiting is pointless
        if (/not found|invalid/i.test(getGraphQLErrorMessage(err, ""))) {
          return { state: "gone" };
        }
        return { state: "pending" }; // Network issue: retry next time
      }
    },
    [client],
  );

  // Wait for the points after payment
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
            // Refetch balance and history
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

  // Paddle overlay events
  useEffect(() => {
    return subscribePaddleEvents((event) => {
      if (!awaitingRef.current) return;

      if (event.name === "checkout.completed") {
        awaitingRef.current = false;
        // Let the user read the success message, then close the overlay automatically
        setTimeout(() => window.Paddle?.Checkout.close(), OVERLAY_AUTO_CLOSE_MS);
        if (activeTxnRef.current) void waitForCredit(activeTxnRef.current);
      } else if (event.name === "checkout.closed") {
        awaitingRef.current = false;
        if (!confirmingRef.current) setPhase("idle");
      }
    });
  }, [waitForCredit]);

  // Price/points are set by the server; only the package is sent here (login required)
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
          // If Paddle.js fails to load, open the hosted checkout link in a new tab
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
        toast.error(getGraphQLErrorMessage(err, "Could not start checkout. Please try again."));
      } finally {
        startingRef.current = false;
      }
    },
    [createCheckout],
  );

  // "Check again" / "I've paid" button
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

// Payment History page: the logged-in user's own payments (the server identifies the user from the JWT)
export const useMyPayments = () => {
  const { data, loading, error, refetch } = useQuery<MyPaymentsData>(
    MY_PAYMENTS,
    { fetchPolicy: "cache-and-network" },
  );

  return {
    payments: data?.myPayments ?? [],
    // On background refresh (data already present) don't show the skeleton/spinner again
    isLoading: loading && !data,
    error: error?.message || null,
    refetch,
  };
};

interface RefundQuoteData {
  myRefundQuote: RefundQuote;
}

// Refund estimate for one payment; runs only when `enabled` is true (the server asks Paddle)
export const useRefundQuote = (
  transactionId: string | null | undefined,
  enabled: boolean,
) => {
  const { data, loading, error } = useQuery<RefundQuoteData>(MY_REFUND_QUOTE, {
    variables: { transactionId: transactionId ?? "" },
    skip: !enabled || !transactionId,
    fetchPolicy: "network-only",
  });

  return {
    quote: data?.myRefundQuote ?? null,
    isLoading: loading,
    error: error
      ? getGraphQLErrorMessage(error, "Could not load the refund estimate.")
      : null,
  };
};
