"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  CHANGE_MY_PASSWORD,
  GET_MY_LETTER_STATS,
  GET_MY_PROFILE,
  UPDATE_MY_PREFERENCES,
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

// ---------- Queries ----------

export const useMyProfile = () => {
  const { data, loading, error, refetch } = useQuery<{ me: IUserProfile }>(
    GET_MY_PROFILE,
    { fetchPolicy: "cache-and-network" },
  );

  return {
    profile: data?.me ?? null,
    // ব্যাকগ্রাউন্ড রিফ্রেশে (ডাটা আগেই আছে) স্কেলিটন আবার না দেখানো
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
// এরর throw করে; কলার try/catch-এ toast দেখাবে (getGraphQLErrorMessage দিয়ে)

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
