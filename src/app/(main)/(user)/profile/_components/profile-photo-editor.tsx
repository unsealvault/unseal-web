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

interface ProfilePhotoEditorProps {
  photo?: string | null;
  initial: string;
  name: string;
}

export function ProfilePhotoEditor({ photo, initial, name }: ProfilePhotoEditorProps) {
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
      // The Apollo cache already updates the navbar; this just makes sure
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
    <div className="relative">
      <Avatar className="size-20 border-2 border-rose-500/40 shadow-[0_0_25px_rgba(225,29,72,0.25)]">
        {photo && (
          <AvatarImage
            src={photo}
            alt={`${name} profile photo`}
            // Google profile pictures can fail to load when a referrer is sent
            referrerPolicy="no-referrer"
          />
        )}
        <AvatarFallback className="bg-gradient-to-br from-rose-700 via-rose-900 to-zinc-950 font-serif text-3xl font-bold text-rose-100 tracking-wider">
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

      <input
        ref={inputRef}
        type="file"
        accept={PROFILE_PHOTO_ACCEPT}
        className="hidden"
        onChange={handleFile}
        tabIndex={-1}
      />

      {/* এক জায়গায় একটাই ছোট pill: ক্যামেরা (বদলান) + ট্র্যাশ (মুছুন, ছবি থাকলে) */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center divide-x divide-zinc-200 dark:divide-zinc-800 rounded-full border border-rose-500/40 bg-white dark:bg-zinc-950 shadow-sm overflow-hidden">
        <button
          type="button"
          title={photo ? "Change photo" : "Upload photo"}
          aria-label={photo ? "Change profile photo" : "Upload profile photo"}
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className="p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-zinc-900 transition disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <Camera className="w-4 h-4" />
        </button>
        {photo && (
          <button
            type="button"
            title="Remove photo"
            aria-label="Remove profile photo"
            disabled={busy}
            onClick={handleRemove}
            className="p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-zinc-900 transition disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}