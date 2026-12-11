"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { toast } from "@/lib/toast";
import { useUpdatePreferences } from "@/hooks/use-user";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import type { IUserPreferences } from "@/types";
import { cardClass } from "./styles";
import { DeleteAccountCard } from "./delete-account-card";

const THEME_OPTIONS = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "system", label: "System", icon: Monitor },
] as const;

const PREFERENCE_ITEMS: {
  key: keyof IUserPreferences;
  title: string;
  desc: string;
}[] = [
  {
    key: "reminderOneMonth",
    title: "30-Day Unseal Reminder",
    desc: "Receive an email reminder 30 days before a scheduled letter unlocks.",
  },
  {
    key: "reminderOneWeek",
    title: "7-Day Countdown Alert",
    desc: "Receive a final reminder 7 days before your scheduled delivery date.",
  },
  {
    key: "defaultPublicAnonymous",
    title: "Default to Anonymous on Public Letters",
    desc: "Display 'Anonymous' by default instead of your pen name on public submissions.",
  },
];

export function PreferencesTab({ initial }: { initial: IUserPreferences }) {
  const [prefs, setPrefs] = useState<IUserPreferences>(initial);
  const [pendingKey, setPendingKey] = useState<keyof IUserPreferences | null>(null);
  const { updatePreferences } = useUpdatePreferences();

  // Theme lives in the browser (next-themes) — not account data, so it isn't saved to the server.
  // mounted guard: theme is unknown during server render; avoids a hydration mismatch.
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = async (key: keyof IUserPreferences) => {
    if (pendingKey === key) return;

    const next = !prefs[key];
    // Update the UI immediately and send to the server; revert on failure
    setPrefs((prev) => ({ ...prev, [key]: next }));
    setPendingKey(key);

    try {
      await updatePreferences({ [key]: next });
      toast.success("Preferences updated.");
    } catch (err) {
      setPrefs((prev) => ({ ...prev, [key]: !next }));
      toast.error(getGraphQLErrorMessage(err, "Could not update your preferences."));
    } finally {
      setPendingKey(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Appearance Card */}
      <div className={`${cardClass} p-6 sm:p-8 space-y-3`}>
        <h2 className="text-lg font-medium text-zinc-900 dark:text-white">Appearance</h2>
        <p className="text-xs text-zinc-700 dark:text-zinc-400 pb-1">
          Choose your preferred interface theme. This is saved in this browser.
        </p>
        <div className="grid grid-cols-3 gap-3 max-w-md">
          {THEME_OPTIONS.map((item) => {
            const Icon = item.icon;
            const isActive = mounted && theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                aria-pressed={isActive}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-white"
                    : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Delivery & Notification Preferences */}
      <div className={`${cardClass} p-6 sm:p-8 space-y-6`}>
        <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
          Delivery & Notification Preferences
        </h2>

        {PREFERENCE_ITEMS.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800/60 pb-4 last:border-none last:pb-0"
          >
            <div>
              <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {item.title}
              </h4>
              <p className="text-xs text-zinc-700 dark:text-zinc-400 mt-0.5">{item.desc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs[item.key]}
              aria-label={item.title}
              disabled={pendingKey === item.key}
              onClick={() => handleToggle(item.key)}
              className={`w-11 h-6 rounded-full transition-colors p-1 shrink-0 cursor-pointer disabled:opacity-60 ${
                prefs[item.key] ? "bg-rose-600" : "bg-zinc-300 dark:bg-zinc-700"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  prefs[item.key] ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <DeleteAccountCard />
    </div>
  );
}
