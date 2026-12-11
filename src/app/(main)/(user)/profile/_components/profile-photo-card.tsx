"use client";

import { useRef } from "react";
import { Camera, Loader2, Trash2 } from "lucide-react";
import { toast, confirmDialog } from "@/lib/toast";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { useRemoveProfilePhoto, useUpdateProfilePhoto } from "@/hooks/use-user";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import {
  checkProfilePhotoFile,
  PROFILE_PHOTO_ACCEPT,
} from "@/lib/profile-photo";
import { useUser } from "@/providers/user.provider";
import { cardClass } from "./styles";

interface ProfilePhotoCardProps {
  photo?: string | null;
  initial: string;
  name: string;
}

export function ProfilePhotoCard({ photo, initial, name }: ProfilePhotoCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { updatePhoto, isLoading: isSaving } = useUpdateProfilePhoto();
  const { removePhoto, isLoading: isRemoving } = useRemoveProfilePhoto();
  const { refetchUser } = useUser();

  const busy = isSaving || isRemoving;

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so choosing the same file again still fires onChange
    e.target.value = "";
    if (!file || busy) return;

    const problem = checkProfilePhotoFile(file);
    if (problem) {
      toast.error(problem);
      return;
    }

    try {
      await updatePhoto(file);
      void refetchUser();
      toast.success("Profile photo updated.");
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not update your photo."));
    }
  };

  const handleRemove = async () => {
    if (busy) return;
    if (
      !(await confirmDialog({
        title: "Remove photo?",
        message: "Remove your profile photo?",
        confirmText: "Remove",
        destructive: true,
      }))
    )
      return;

    try {
      await removePhoto();
      void refetchUser();
      toast.success("Profile photo removed.");
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not remove your photo."));
    }
  };

  return (
    <div className={`${cardClass} p-6 sm:p-8`}>
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
        Profile Photo
      </h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Shown on your profile and in the menu. JPG, PNG, WebP, GIF or AVIF, up to 4 MB.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="relative w-fit">
          <Avatar className="size-24 border-2 border-rose-500/40 shadow-[0_0_25px_rgba(225,29,72,0.25)]">
            {photo && (
              <AvatarImage
                src={photo}
                alt={`${name} profile photo`}
                // Google profile pictures can fail to load when a referrer is sent
                referrerPolicy="no-referrer"
              />
            )}
            <AvatarFallback className="bg-gradient-to-br from-rose-700 via-rose-900 to-zinc-950 font-serif text-4xl font-bold text-rose-100 tracking-wider">
              {initial}
            </AvatarFallback>
          </Avatar>

          {busy && (
            <div
              role="status"
              aria-label={isRemoving ? "Removing photo" : "Uploading photo"}
              className="absolute inset-0 rounded-full bg-black/55 flex items-center justify-center"
            >
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            </div>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={PROFILE_PHOTO_ACCEPT}
          className="hidden"
          onChange={handleFile}
          tabIndex={-1}
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 px-4 py-2 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-zinc-900 transition disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            {photo ? "Change photo" : "Upload photo"}
          </button>

          {photo && (
            <button
              type="button"
              disabled={busy}
              onClick={handleRemove}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}