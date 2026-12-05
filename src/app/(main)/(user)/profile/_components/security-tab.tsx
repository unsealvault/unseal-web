"use client";

import { useState } from "react";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useChangePassword } from "@/hooks/use-user";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import { cardClass, inputClass } from "./styles";

// API-র ChangePasswordInput-এর সীমার সাথে মিল রাখতে হবে
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;

const EMPTY = { current: "", next: "", confirm: "" };

export function SecurityTab() {
  const [form, setForm] = useState(EMPTY);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { changePassword, isLoading } = useChangePassword();

  const setField = (key: keyof typeof EMPTY, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const validate = (): string | null => {
    if (form.next.length < PASSWORD_MIN)
      return `New password must be at least ${PASSWORD_MIN} characters.`;
    if (form.next.length > PASSWORD_MAX)
      return `New password must be at most ${PASSWORD_MAX} characters.`;
    if (form.next !== form.confirm) return "New passwords do not match.";
    if (form.next === form.current)
      return "New password must be different from your current password.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    try {
      await changePassword({
        currentPassword: form.current,
        newPassword: form.next,
      });
      setForm(EMPTY);
      setError(null);
      toast.success("Password updated successfully.");
    } catch (err) {
      const message = getGraphQLErrorMessage(err, "Could not update your password.");
      setError(message);
      toast.error(message);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className={`${cardClass} p-6 sm:p-8 space-y-5`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
              Change Password
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Update your account password. You'll stay signed in here, but every other device will be signed out.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPass((v) => !v)}
            className="text-xs text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-transparent px-3 py-1.5 rounded-lg cursor-pointer"
          >
            {showPass ? (
              <>
                <EyeOff className="w-3.5 h-3.5" /> Hide
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" /> Show
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type={showPass ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Current password"
            value={form.current}
            onChange={(e) => setField("current", e.target.value)}
            className={inputClass}
          />
          <input
            type={showPass ? "text" : "password"}
            required
            autoComplete="new-password"
            placeholder="New password"
            value={form.next}
            onChange={(e) => setField("next", e.target.value)}
            className={inputClass}
          />
          <input
            type={showPass ? "text" : "password"}
            required
            autoComplete="new-password"
            placeholder="Confirm new password"
            value={form.confirm}
            onChange={(e) => setField("confirm", e.target.value)}
            className={inputClass}
          />
        </div>

        {error && (
          <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
            {error}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isLoading ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>

      {/* 2FA এখনো তৈরি হয়নি — আগে এখানে একটা কাজ-না-করা টগল ছিল */}
      <div className={`${cardClass} p-6 flex items-center justify-between gap-4`}>
        <div>
          <h3 className="text-base font-medium text-zinc-900 dark:text-white flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            Two-Factor Authentication (2FA)
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
            An extra verification step when signing in to your account.
          </p>
        </div>
        <span className="shrink-0 text-xs px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 font-medium">
          Coming soon
        </span>
      </div>
    </div>
  );
}
