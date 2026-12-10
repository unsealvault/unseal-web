"use client";

import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import {
  CHANGE_MY_PASSWORD,
  ADMIN_USERS,
  DELETE_MY_ACCOUNT,
  GET_MY_LETTER_STATS,
  GET_MY_PROFILE,
  REMOVE_MY_PROFILE_PHOTO,
  UPDATE_MY_PREFERENCES,
  UPDATE_MY_PROFILE_PHOTO,
  SUSPEND_USER,
  UNSUSPEND_USER,
  UPDATE_MY_PROFILE,
} from "@/graphql/user";
import type {
  ChangePasswordInput,
  ILetterStats,
  IUserPreferences,
  IUserProfile,
  UpdatePreferencesInput,
  UpdateProfileInput,
} from "@/types";
import { uploadProfilePhoto } from "@/lib/profile-photo";

// ---------- Queries ----------

export const useMyProfile = () => {
  const { data, loading, error, refetch } = useQuery<{ me: IUserProfile }>(
    GET_MY_PROFILE,
    { fetchPolicy: "cache-and-network" },
  );

  return {
    profile: data?.me ?? null,
    // On background refresh (data already present) don't show the skeleton again
    isLoading: loading && !data,
    error: error?.message || null,
    refetch,
  };
};

export const useMyLetterStats = () => {
  const { data, loading, error } = useQuery<{ myLetterStats: ILetterStats }>(
    GET_MY_LETTER_STATS,
    { fetchPolicy: "cache-and-network" },
  );

  return {
    stats: data?.myLetterStats ?? null,
    isLoading: loading && !data,
    error: error?.message || null,
  };
};

// ---------- Mutations ----------
// Throws errors; the caller shows a toast in try/catch (via getGraphQLErrorMessage)

type ProfileFields = Pick<
  IUserProfile,
  "_id" | "name" | "penName" | "bio" | "backupEmail"
>;

export const useUpdateProfile = () => {
  const [mutate, { loading }] = useMutation<
    { updateMyProfile: ProfileFields },
    { input: UpdateProfileInput }
  >(UPDATE_MY_PROFILE);

  const updateProfile = async (input: UpdateProfileInput) => {
    const res = await mutate({ variables: { input } });
    return res.data?.updateMyProfile ?? null;
  };

  return { updateProfile, isLoading: loading };
};

type PhotoFields = Pick<IUserProfile, "_id" | "profilePhoto">;

// Uploads the image to UploadThing, then saves the returned link through the API.
// The API deletes the previous photo from UploadThing by itself.
export const useUpdateProfilePhoto = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [mutate, { loading }] = useMutation<
    { updateMyProfilePhoto: PhotoFields },
    { input: { url: string } }
  >(UPDATE_MY_PROFILE_PHOTO);

  const updatePhoto = async (file: File) => {
    setIsUploading(true);
    try {
      const url = await uploadProfilePhoto(file);
      const res = await mutate({ variables: { input: { url } } });
      return res.data?.updateMyProfilePhoto.profilePhoto ?? null;
    } finally {
      setIsUploading(false);
    }
  };

  return { updatePhoto, isLoading: isUploading || loading };
};

export const useRemoveProfilePhoto = () => {
  const [mutate, { loading }] = useMutation<{
    removeMyProfilePhoto: PhotoFields;
  }>(REMOVE_MY_PROFILE_PHOTO);

  const removePhoto = async () => {
    await mutate();
  };

  return { removePhoto, isLoading: loading };
};

export const useUpdatePreferences = () => {
  const [mutate, { loading }] = useMutation<
    { updateMyPreferences: { _id: string; preferences: IUserPreferences } },
    { input: UpdatePreferencesInput }
  >(UPDATE_MY_PREFERENCES);

  const updatePreferences = async (input: UpdatePreferencesInput) => {
    const res = await mutate({ variables: { input } });
    return res.data?.updateMyPreferences.preferences ?? null;
  };

  return { updatePreferences, isLoading: loading };
};

export const useChangePassword = () => {
  const [mutate, { loading }] = useMutation<
    { changeMyPassword: { success: boolean; message: string } },
    { input: ChangePasswordInput }
  >(CHANGE_MY_PASSWORD);

  const changePassword = async (input: ChangePasswordInput) => {
    const res = await mutate({ variables: { input } });
    const result = res.data?.changeMyPassword;
    if (!result?.success) {
      throw new Error(result?.message || "Could not update your password.");
    }
    return result.message;
  };

  return { changePassword, isLoading: loading };
};

export const useDeleteAccount = () => {
  const [mutate, { loading }] = useMutation<
    { deleteMyAccount: { success: boolean; message: string } },
    { input: { password: string } }
  >(DELETE_MY_ACCOUNT);

  const deleteAccount = async (password: string) => {
    const res = await mutate({ variables: { input: { password } } });
    const result = res.data?.deleteMyAccount;
    if (!result?.success) {
      throw new Error(result?.message || "Could not delete your account.");
    }
    return result.message;
  };

  return { deleteAccount, isLoading: loading };
};

// ---------- Admin ----------

export interface IAdminUser {
  _id: string;
  name?: string | null;
  email: string;
  role: string;
  status: string;
  isEmailVerified: boolean;
  createdAt: string;
}

export const useAdminUsers = (search: string) => {
  const { data, loading, error } = useQuery<{ adminUsers: IAdminUser[] }>(
    ADMIN_USERS,
    {
      variables: { search: search || undefined, limit: 100 },
      fetchPolicy: "cache-and-network",
    },
  );

  return {
    users: data?.adminUsers ?? [],
    isLoading: loading && !data,
    error: error?.message || null,
  };
};

// The mutation response includes _id + status, so the Apollo cache list updates itself
export const useSetUserSuspended = () => {
  const [suspend, { loading: suspending }] = useMutation<
    { suspendUser: { _id: string; status: string } },
    { userId: string }
  >(SUSPEND_USER);
  const [unsuspend, { loading: unsuspending }] = useMutation<
    { unsuspendUser: { _id: string; status: string } },
    { userId: string }
  >(UNSUSPEND_USER);

  const setSuspended = async (userId: string, suspended: boolean) => {
    if (suspended) await suspend({ variables: { userId } });
    else await unsuspend({ variables: { userId } });
  };

  return { setSuspended, isLoading: suspending || unsuspending };
};
