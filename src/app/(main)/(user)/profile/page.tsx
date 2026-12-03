"use client";

import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  ShieldCheck,
  KeyRound,
  Bell,
  Trash2,
  CheckCircle2,
  Lock,
  Copy,
  RefreshCw,
  Eye,
  EyeOff,
  Save,
  Sparkles,
  AlertTriangle,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

type TabType = "general" | "security" | "preferences";
type ThemeMode = "dark" | "light" | "system";

export default function UserProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>("dark");

  // User Profile State
  const [profile, setProfile] = useState({
    displayName: "Morshed Alam",
    penName: "Midnight Wanderer",
    primaryEmail: "web.unseal@gmail.com",
    backupEmail: "",
    bio: "Locking fleeting thoughts today to rediscover them years later.",
    joinedDate: "October 2026",
    sealedCount: 12,
    unsealedCount: 4,
    hasActiveSeal: true,
  });

  // Preferences State
  const [preferences, setPreferences] = useState({
    defaultPublicAnonymous: true,
    reminderOneMonth: true,
    reminderOneWeek: true,
    newsletterOptIn: false,
  });

  // Security State
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [recoveryKey, setRecoveryKey] = useState("UNSL-8849-XK92-ZM10-V44B");
  const [showRecoveryKey, setShowRecoveryKey] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  useEffect(() => {
    const savedTheme = localStorage.getItem("unseal-theme") as ThemeMode | null;
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      setTheme(savedTheme);
    } else if (document.documentElement.classList.contains("dark")) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (mode: ThemeMode) => {
      const shouldUseDark =
        mode === "dark" || (mode === "system" && mediaQuery.matches);
      root.classList.toggle("dark", shouldUseDark);
      root.style.colorScheme = shouldUseDark ? "dark" : "light";
    };

    applyTheme(theme);
    localStorage.setItem("unseal-theme", theme);

    if (theme !== "system") return;

    const handleSystemChange = () => applyTheme("system");
    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, [theme]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSaving(false);
    triggerToast("Profile details updated successfully.");
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      triggerToast("New passwords do not match.");
      return;
    }
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSaving(false);
    setPasswords({ current: "", new: "", confirm: "" });
    triggerToast("Password updated successfully.");
  };

  const regenerateRecoveryKey = () => {
    const randomPart = () =>
      Math.random().toString(36).substring(2, 6).toUpperCase();
    setRecoveryKey(
      `UNSL-${randomPart()}-${randomPart()}-${randomPart()}-${randomPart()}`
    );
    triggerToast("New recovery key generated. Save it somewhere safe.");
  };

  const copyRecoveryKey = () => {
    navigator.clipboard.writeText(recoveryKey);
    triggerToast("Recovery key copied to clipboard.");
  };

  return (
    <div className="min-h-screen relative overflow-hidden pb-20 transition-colors duration-300">
      {/* Ambient Crimson Glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-rose-500/10 dark:bg-rose-950/25 blur-[130px] rounded-full" />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-white/95 dark:bg-zinc-900/95 border border-rose-500/40 text-zinc-900 dark:text-zinc-100 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 relative z-10">
        {/* Top Profile Overview Card */}
        <div className="bg-white/90 dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm dark:shadow-none">
          <div className="flex items-center gap-5">
            {/* Wax Seal Avatar */}
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-700 via-rose-900 to-zinc-950 border-2 border-rose-500/40 flex items-center justify-center shadow-[0_0_25px_rgba(225,29,72,0.25)]">
                <span className="font-serif text-3xl font-bold text-rose-100 tracking-wider">
                  U
                </span>
              </div>
              <span
                title="AES-256 Protected"
                className="absolute -bottom-1 -right-1 bg-white dark:bg-zinc-950 border border-emerald-500/40 p-1.5 rounded-full text-emerald-600 dark:text-emerald-400"
              >
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                  {profile.displayName}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 font-medium">
                  @{profile.penName}
                </span>
                {profile.hasActiveSeal && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-medium">
                    Active Seal
                  </span>
                )}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                {profile.primaryEmail}
              </p>
              <p className="text-xs text-zinc-500 mt-1.5 flex items-center gap-2 flex-wrap">
                <span>Member since {profile.joinedDate}</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400/90 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> AES-256 Encryption Active
                </span>
              </p>
            </div>
          </div>

          {/* Quick Letter Stats */}
          <div className="flex items-center gap-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-zinc-200 dark:border-zinc-800/80">
            <div className="flex-1 md:flex-initial bg-zinc-100/90 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800/80 rounded-xl px-4 py-3 text-center">
              <div className="text-xl font-semibold text-zinc-900 dark:text-white">
                {profile.sealedCount}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
                Sealed
              </div>
            </div>
            <div className="flex-1 md:flex-initial bg-zinc-100/90 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800/80 rounded-xl px-4 py-3 text-center">
              <div className="text-xl font-semibold text-rose-600 dark:text-rose-400">
                {profile.unsealedCount}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
                Unsealed
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800/80 mb-8 overflow-x-auto pb-px">
          <button
            onClick={() => setActiveTab("general")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "general"
                ? "border-rose-500 text-zinc-900 dark:text-white"
                : "border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <User className="w-4 h-4" />
            Profile & Identity
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "security"
                ? "border-rose-500 text-zinc-900 dark:text-white"
                : "border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <KeyRound className="w-4 h-4" />
            Security & Keys
          </button>

          <button
            onClick={() => setActiveTab("preferences")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "preferences"
                ? "border-rose-500 text-zinc-900 dark:text-white"
                : "border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Bell className="w-4 h-4" />
            Preferences
          </button>
        </div>

        {/* TAB 1: GENERAL PROFILE & UPDATE */}
        {activeTab === "general" && (
          <form
            onSubmit={handleSaveGeneral}
            className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none"
          >
            <div>
              <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
                Profile Details & Pen Name
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Your pen name appears when you share a letter to the public archive.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={profile.displayName}
                  onChange={(e) =>
                    setProfile({ ...profile, displayName: e.target.value })
                  }
                  className="w-full bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                  Public Pen Name
                </label>
                <div className="relative">
                  <Sparkles className="w-4 h-4 text-rose-500/80 dark:text-rose-400/70 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={profile.penName}
                    onChange={(e) =>
                      setProfile({ ...profile, penName: e.target.value })
                    }
                    placeholder="Anonymous"
                    className="w-full bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                  Primary Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={profile.primaryEmail}
                    onChange={(e) =>
                      setProfile({ ...profile, primaryEmail: e.target.value })
                    }
                    className="w-full bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                  Backup Email
                </label>
                <input
                  type="email"
                  value={profile.backupEmail}
                  onChange={(e) =>
                    setProfile({ ...profile, backupEmail: e.target.value })
                  }
                  placeholder="long-term-contact@example.com"
                  className="w-full bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60 transition"
                />
                <p className="text-[11px] text-zinc-500 mt-1.5">
                  Helpful for long-horizon letters if your primary address changes over time.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                Bio
              </label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60 transition resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 rounded-xl shadow-[0_0_20px_rgba(225,29,72,0.3)] transition cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: SECURITY & KEYS */}
        {activeTab === "security" && (
          <div className="space-y-6">
            {/* Password Update */}
            <form
              onSubmit={handlePasswordUpdate}
              className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm dark:shadow-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
                    Change Password
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    Update your account password to keep your session and access secure.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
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
                  placeholder="Current password"
                  value={passwords.current}
                  onChange={(e) =>
                    setPasswords({ ...passwords, current: e.target.value })
                  }
                  className="bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60"
                />
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="New password"
                  value={passwords.new}
                  onChange={(e) =>
                    setPasswords({ ...passwords, new: e.target.value })
                  }
                  className="bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60"
                />
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="Confirm new password"
                  value={passwords.confirm}
                  onChange={(e) =>
                    setPasswords({ ...passwords, confirm: e.target.value })
                  }
                  className="bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500/60"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>

            {/* Recovery Key */}
            <div className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm dark:shadow-none">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-medium text-zinc-900 dark:text-white flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                    Recovery Key
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                    Store a backup copy of this recovery key offline in case you lose account access.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRecoveryKey(!showRecoveryKey)}
                    className="text-xs bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-transparent px-3 py-2 rounded-lg transition cursor-pointer"
                  >
                    {showRecoveryKey ? "Hide Key" : "Reveal Key"}
                  </button>
                  <button
                    type="button"
                    onClick={regenerateRecoveryKey}
                    className="text-xs bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-transparent px-3 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Regenerate
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/90 rounded-xl px-4 py-3 font-mono text-sm">
                <span className="tracking-widest text-amber-700 dark:text-amber-300/90">
                  {showRecoveryKey
                    ? recoveryKey
                    : "UNSL-••••-••••-••••-••••"}
                </span>
                <button
                  type="button"
                  onClick={copyRecoveryKey}
                  className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1.5 text-xs font-sans cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy
                </button>
              </div>
            </div>

            {/* 2FA Toggle */}
            <div className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 flex items-center justify-between gap-4 shadow-sm dark:shadow-none">
              <div>
                <h3 className="text-base font-medium text-zinc-900 dark:text-white">
                  Two-Factor Authentication (2FA)
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                  Require an extra verification step when signing in to your account.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTwoFactorEnabled(!twoFactorEnabled);
                  triggerToast(
                    !twoFactorEnabled
                      ? "Two-factor authentication enabled."
                      : "Two-factor authentication disabled."
                  );
                }}
                className={`w-12 h-6 rounded-full transition-colors p-1 shrink-0 cursor-pointer ${
                  twoFactorEnabled
                    ? "bg-rose-600"
                    : "bg-zinc-300 dark:bg-zinc-700"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    twoFactorEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: APPEARANCE, PREFERENCES & DANGER ZONE */}
        {activeTab === "preferences" && (
          <div className="space-y-6">
            {/* Appearance Card */}
            <div className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-3 shadow-sm dark:shadow-none">
              <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
                Appearance
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 pb-1">
                Choose your preferred interface theme for your profile session.
              </p>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                {[
                  { id: "dark" as const, label: "Dark", icon: Moon },
                  { id: "light" as const, label: "Light", icon: Sun },
                  { id: "system" as const, label: "System", icon: Monitor },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTheme(item.id);
                        triggerToast(`Appearance set to ${item.label}.`);
                      }}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-medium transition cursor-pointer ${
                        theme === item.id
                          ? "border-rose-500 bg-rose-500/10 text-rose-700 dark:text-white"
                          : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/90 dark:bg-zinc-900/40 border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none">
              <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
                Delivery & Notification Preferences
              </h2>

              {[
                {
                  key: "reminderOneMonth" as const,
                  title: "30-Day Unseal Reminder",
                  desc: "Receive an email reminder 30 days before a scheduled letter unlocks.",
                },
                {
                  key: "reminderOneWeek" as const,
                  title: "7-Day Countdown Alert",
                  desc: "Receive a final reminder 7 days before your scheduled delivery date.",
                },
                {
                  key: "defaultPublicAnonymous" as const,
                  title: "Default to Anonymous on Public Letters",
                  desc: "Display 'Anonymous' by default instead of your pen name on public submissions.",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800/60 pb-4 last:border-none last:pb-0"
                >
                  <div>
                    <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreferences({
                        ...preferences,
                        [item.key]: !preferences[item.key],
                      });
                      triggerToast("Preferences updated.");
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-1 shrink-0 cursor-pointer ${
                      preferences[item.key]
                        ? "bg-rose-600"
                        : "bg-zinc-300 dark:bg-zinc-700"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        preferences[item.key] ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>

            {/* Delete Account */}
            <div className="bg-rose-50/90 dark:bg-rose-950/15 border border-rose-300/80 dark:border-rose-900/40 rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-medium text-rose-900 dark:text-rose-200">
                    Delete Account Permanently
                  </h3>
                  <p className="text-xs text-rose-700/85 dark:text-rose-300/70 mt-1">
                    Permanently removes your account profile, scheduled letters, and associated data. This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="text"
                  placeholder='Type "DELETE" to confirm'
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className="bg-white dark:bg-zinc-950/90 border border-rose-300 dark:border-rose-900/50 rounded-xl px-4 py-2 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-rose-500"
                />
                <button
                  type="button"
                  disabled={deleteConfirmText !== "DELETE"}
                  onClick={() =>
                    triggerToast("Account deletion request triggered.")
                  }
                  className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 rounded-xl transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Permanently
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}