// refund-consent.tsx - checkbox shown before checkout: the buyer accepts the refund terms.
"use client";

import { useCallback, useId, useState } from "react";
import Link from "next/link";

export function useRefundConsent() {
  const [agreed, setAgreedState] = useState(false);
  const [showError, setShowError] = useState(false);

  const setAgreed = useCallback((value: boolean) => {
    setAgreedState(value);
    if (value) setShowError(false);
  }, []);

  // Returns true if the buyer agreed; otherwise highlights the checkbox
  const ensure = useCallback(() => {
    if (agreed) return true;
    setShowError(true);
    return false;
  }, [agreed]);

  return { agreed, showError, setAgreed, ensure };
}

interface RefundConsentProps {
  consent: ReturnType<typeof useRefundConsent>;
  className?: string;
}

export function RefundConsent({ consent, className = "" }: RefundConsentProps) {
  const id = useId();

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-left text-[13px] leading-relaxed transition-colors ${
          consent.showError
            ? "border-rose-500/60 bg-rose-500/5"
            : "border-border/70 bg-card/40"
        }`}
      >
        <input
          id={id}
          type="checkbox"
          checked={consent.agreed}
          onChange={(e) => consent.setAgreed(e.target.checked)}
          aria-invalid={consent.showError}
          className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#991b1b]"
        />
        <span className="text-muted-foreground">
          I understand that within 14 days of purchase only my{" "}
          <strong className="font-medium text-foreground">unused purchased points</strong> can be
          refunded. Extra points, bonus points and points already spent are not refundable. See
          the{" "}
          <Link
            href="/refund"
            target="_blank"
            className="text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400"
          >
            Refund Policy
          </Link>
          .
        </span>
      </label>
      {consent.showError && (
        <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
          Please accept the refund terms to continue.
        </p>
      )}
    </div>
  );
}
