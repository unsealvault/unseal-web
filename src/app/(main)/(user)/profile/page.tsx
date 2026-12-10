"use client";

import { useState } from "react";
import { AlertCircle, Bell, KeyRound, Lock, ShieldCheck, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMyLetterStats, useMyProfile } from "@/hooks/use-user";
import { GeneralTab } from "./_components/general-tab";
import { ProfilePhotoCard } from "./_components/profile-photo-card";
import { PreferencesTab } from "./_components/preferences-tab";
import { ProfileSkeleton } from "./_components/profile-skeleton";
import { SecurityTab } from "./_components/security-tab";

type TabType = "general" | "security" | "preferences";

const TABS: { id: TabType; label: string; icon: typeof User }[] = [
  { id: "general", label: "Profile & Identity", icon: User },
  { id: "security", label: "Security & Keys", icon: KeyRound },
  { id: "preferences", label: "Preferences", icon: Bell },
];

// "October 2026"
function formatMemberSince(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export default function UserProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const { profile, isLoading, error, refetch } = useMyProfile();
  const { stats } = useMyLetterStats();

  const displayName = profile?.name?.trim() || profile?.email || "";
  const initial = displayName.charAt(0).toUpperCase() || "U";
  const hasActiveSeal = (stats?.locked ?? 0) > 0;

  return (
    <div className="relative transition-colors duration-300">
      {/* Ambient Crimson Glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-rose-500/10 dark:bg-rose-950/25 blur-[130px] rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        {isLoading && <ProfileSkeleton />}

        {!isLoading && !profile && (
          <div className="bg-white/90 dark:bg-zinc-900/40 border border-rose-300/80 dark:border-rose-900/40 rounded-2xl p-8 text-center space-y-4">
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
            <div>
              <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
                Couldn&apos;t load your profile
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-400 mt-1">
                {error || "Please try again in a moment."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refetch()}
              className="bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium px-5 py-2 rounded-xl transition cursor-pointer"
            >
              Try again
            </button>
          </div>
        )}

        {profile && (
          <>
            {/* Top Profile Overview Card */}
            <div className="bg-white/90 dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm dark:shadow-none">
              <div className="flex items-center gap-5">
                {/* Profile photo (display only; change it from the Profile Photo card below) */}
                <div className="relative">
                  <Avatar className="size-20 border-2 border-rose-500/40 shadow-[0_0_25px_rgba(225,29,72,0.25)]">
                    {profile.profilePhoto && (
                      <AvatarImage
                        src={profile.profilePhoto}
                        alt={`${displayName} profile photo`}
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <AvatarFallback className="bg-gradient-to-br from-rose-700 via-rose-900 to-zinc-950 font-serif text-3xl font-bold text-rose-100 tracking-wider">
                      {initial}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    title="Signed in"
                    className="absolute -bottom-1 -right-1 bg-white dark:bg-zinc-950 border border-emerald-500/40 p-1.5 rounded-full text-emerald-600 dark:text-emerald-400"
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                      {displayName}
                    </h1>
                    {profile.penName && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 font-medium">
                        @{profile.penName}
                      </span>
                    )}
                    {hasActiveSeal && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-medium">
                        Active Seal
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-400 mt-1">
                    {profile.email}
                  </p>
                  {profile.bio && (
                    <p className="text-sm text-zinc-700 dark:text-zinc-400 mt-1.5 max-w-xl">
                      {profile.bio}
                    </p>
                  )}
                  <p className="text-xs text-zinc-600 dark:text-zinc-500 mt-1.5 flex items-center gap-2 flex-wrap">
                    <span>Member since {formatMemberSince(profile.createdAt)}</span>
                    <span>•</span>
                    <span className="text-emerald-600 dark:text-emerald-400/90 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Encryption Active
                    </span>
                  </p>
                </div>
              </div>

              {/* Quick Letter Stats */}
              <div className="flex items-center gap-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-zinc-200 dark:border-zinc-800/80">
                <div className="flex-1 md:flex-initial bg-zinc-100/90 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800/80 rounded-xl px-4 py-3 text-center">
                  <div className="text-xl font-semibold text-zinc-900 dark:text-white">
                    {stats ? stats.total : "—"}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-500 mt-0.5">
                    Sealed
                  </div>
                </div>
                <div className="flex-1 md:flex-initial bg-zinc-100/90 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800/80 rounded-xl px-4 py-3 text-center">
                  <div className="text-xl font-semibold text-rose-600 dark:text-rose-400">
                    {stats ? stats.unsealed : "—"}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-500 mt-0.5">
                    Unsealed
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div
              role="tablist"
              className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800/80 mb-8 overflow-x-auto pb-px"
            >
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === id
                      ? "border-rose-500 text-zinc-900 dark:text-white"
                      : "border-transparent text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            {activeTab === "general" && (
              <div className="space-y-6">
                <ProfilePhotoCard
                  photo={profile.profilePhoto}
                  initial={initial}
                  name={displayName}
                />
                <GeneralTab key={profile._id} profile={profile} />
              </div>
            )}
            {activeTab === "security" && <SecurityTab />}
            {activeTab === "preferences" && (
              <PreferencesTab key={profile._id} initial={profile.preferences} />
            )}
          </>
        )}
      </div>
    </div>
  );
}