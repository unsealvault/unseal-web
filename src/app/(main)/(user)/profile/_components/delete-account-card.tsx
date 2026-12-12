"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "@/lib/toast";
import { logout } from "@/actions/auth";
import { useDeleteAccount } from "@/hooks/use-user";
import { apolloClient } from "@/lib/apollo-client";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import { useUser } from "@/providers/user.provider";
import { errorTextClass, inputClass, labelClass } from "./styles";

const CONFIRM_WORD = "DELETE";

export function DeleteAccountCard() {
  const router = useRouter();
  const { setUser } = useUser();
  const { deleteAccount, isLoading } = useDeleteAccount();

  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const canSubmit =
    confirmText.trim() === CONFIRM_WORD && password.length > 0 && !isLoading;

  const close = () => {
    setOpen(false);
    setPassword("");
    setConfirmText("");
    setError(null);
  };

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setError(null);

    try {
      await deleteAccount(password);
    } catch (err) {
      // Wrong password etc. — show it in the form; the account is unchanged
      setError(getGraphQLErrorMessage(err, "Could not delete your account."));
      return;
    }

    // The API already cleared the auth cookies; now clear local state and go home
    try {
      await logout(); // Extra cookies on the Next host, if any
      await apolloClient.clearStore();
    } catch (cleanupError) {
      console.error("Post-delete cleanup failed:", cleanupError);
    }
    setUser(null);
    toast.success("Your account has been deleted. Take care!");
    router.replace("/");
    router.refresh();
  };

  return (
    <div className="bg-rose-50/90 dark:bg-rose-950/15 border border-rose-300/80 dark:border-rose-900/40 rounded-2xl p-6 sm:p-8 space-y-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-500 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-base font-medium text-rose-900 dark:text-rose-200">
            Delete Account
          </h3>
          <p className="text-xs text-rose-700/85 dark:text-rose-300/70 mt-1">
            Permanently delete your account and personal details. This cannot be undone. You can sign up again later with the same email, but it will be a new, empty account and the signup bonus is not given a second time.
          </p>
        </div>
      </div>

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium px-5 py-2 rounded-xl transition cursor-pointer"
        >
          Delete my account
        </button>
      ) : (
        <form onSubmit={handleDelete} className="space-y-4">
          <ul className="text-xs text-rose-800/90 dark:text-rose-200/80 list-disc pl-5 space-y-1">
            <li>
              Every letter you sealed — <strong>including ones still waiting to be
              delivered</strong> — is deleted and will never reach its recipient.
            </li>
            <li>Your profile, pen name and bio are erased, and you are signed out everywhere.</li>
            <li>
              Payment records are kept for accounting. Purchased points are not refunded automatically. Within 14 days of a purchase, unused
              points can be refunded on request; contact support for help with a payment.
            </li>
            <li>Letters other people sent to your email are not affected.</li>
          </ul>

          <div>
            <label htmlFor="delete-password" className={labelClass}>
              Your password
            </label>
            <input
              id="delete-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="delete-confirm" className={labelClass}>
              Type {CONFIRM_WORD} to confirm
            </label>
            <input
              id="delete-confirm"
              type="text"
              autoComplete="off"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className={errorTextClass}>
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 rounded-xl transition cursor-pointer"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {isLoading ? "Deleting..." : "Permanently delete account"}
            </button>
            <button
              type="button"
              onClick={close}
              disabled={isLoading}
              className="text-sm text-zinc-700 dark:text-zinc-300 px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
