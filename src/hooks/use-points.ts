// use-points.ts - Unseal Points: ব্যালেন্স, প্যাকেজ, রেফারেল, বোনাস অফার ক্লেইম, জন্মতারিখ + অ্যাডমিন ক্যাম্পেইন।
"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  ADMIN_BONUS_CAMPAIGNS,
  ADMIN_CREATE_BONUS_CAMPAIGN,
  ADMIN_UPDATE_BONUS_CAMPAIGN,
  CLAIM_BONUS_CAMPAIGN,
  MY_BIRTH_DATE,
  MY_BONUS_CAMPAIGNS,
  MY_POINTS,
  MY_REFERRAL,
  POINT_PACKAGES,
  SET_MY_BIRTH_DATE,
} from "@/graphql/points";
import type {
  BonusCampaign,
  CreateBonusCampaignInput,
  MyPoints,
  PointPackage,
  ReferralInfo,
  UpdateBonusCampaignInput,
} from "@/types";

// ---------- Queries ----------

// enabled = false হলে (গেস্ট) কোনো রিকোয়েস্ট যায় না
export const useMyPoints = (enabled = true) => {
  const { data, loading, error, refetch } = useQuery<{ myPoints: MyPoints }>(
    MY_POINTS,
    { fetchPolicy: "cache-and-network", skip: !enabled },
  );

  return {
    points: data?.myPoints ?? null,
    isLoading: loading && !data,
    error: error?.message || null,
    refetch,
  };
};

export const usePointPackages = () => {
  const { data, loading, error } = useQuery<{ pointPackages: PointPackage[] }>(
    POINT_PACKAGES,
  );

  return {
    packages: data?.pointPackages ?? [],
    isLoading: loading && !data,
    error: error?.message || null,
  };
};

export const useMyReferral = (enabled = true) => {
  const { data, loading, error } = useQuery<{ myReferral: ReferralInfo }>(
    MY_REFERRAL,
    { fetchPolicy: "cache-and-network", skip: !enabled },
  );

  return {
    referral: data?.myReferral ?? null,
    isLoading: loading && !data,
    error: error?.message || null,
  };
};

export const useMyBonusCampaigns = (enabled = true) => {
  const { data, loading, error, refetch } = useQuery<{
    myBonusCampaigns: BonusCampaign[];
  }>(MY_BONUS_CAMPAIGNS, { fetchPolicy: "cache-and-network", skip: !enabled });

  return {
    campaigns: data?.myBonusCampaigns ?? [],
    isLoading: loading && !data,
    error: error?.message || null,
    refetch,
  };
};

export const useMyBirthDate = () => {
  const { data, loading } = useQuery<{ myBirthDate: string | null }>(
    MY_BIRTH_DATE,
    { fetchPolicy: "cache-and-network" },
  );

  return { birthDate: data?.myBirthDate ?? null, isLoading: loading && !data };
};

// ---------- Mutations (এরর throw করে; কলার getGraphQLErrorMessage দিয়ে toast দেখাবে) ----------

export const useClaimBonus = () => {
  const [mutate, { loading }] = useMutation<
    { claimBonusCampaign: { points: number; balance: MyPoints } },
    { campaignId: string }
  >(CLAIM_BONUS_CAMPAIGN, {
    // ব্যালেন্স ও অফারের তালিকা (claimed ফ্ল্যাগ) নতুন করে আনা
    refetchQueries: [MY_POINTS, MY_BONUS_CAMPAIGNS],
    awaitRefetchQueries: true,
  });

  const claim = async (campaignId: string) => {
    const res = await mutate({ variables: { campaignId } });
    return res.data?.claimBonusCampaign ?? null;
  };

  return { claim, isLoading: loading };
};

export const useSetBirthDate = () => {
  const [mutate, { loading }] = useMutation<
    { setMyBirthDate: string },
    { birthDate: string }
  >(SET_MY_BIRTH_DATE, {
    refetchQueries: [MY_BIRTH_DATE, MY_BONUS_CAMPAIGNS],
    awaitRefetchQueries: true,
  });

  const setBirthDate = async (birthDate: string) => {
    const res = await mutate({ variables: { birthDate } });
    return res.data?.setMyBirthDate ?? null;
  };

  return { setBirthDate, isLoading: loading };
};

// ---------- Admin ----------

export const useAdminCampaigns = () => {
  const { data, loading, error } = useQuery<{
    adminBonusCampaigns: BonusCampaign[];
  }>(ADMIN_BONUS_CAMPAIGNS, { fetchPolicy: "cache-and-network" });

  return {
    campaigns: data?.adminBonusCampaigns ?? [],
    isLoading: loading && !data,
    error: error?.message || null,
  };
};

export const useCreateCampaign = () => {
  const [mutate, { loading }] = useMutation<
    { adminCreateBonusCampaign: BonusCampaign },
    { input: CreateBonusCampaignInput }
  >(ADMIN_CREATE_BONUS_CAMPAIGN, {
    refetchQueries: [ADMIN_BONUS_CAMPAIGNS],
    awaitRefetchQueries: true,
  });

  const createCampaign = async (input: CreateBonusCampaignInput) => {
    const res = await mutate({ variables: { input } });
    return res.data?.adminCreateBonusCampaign ?? null;
  };

  return { createCampaign, isLoading: loading };
};

// রেসপন্সে _id সহ সব ফিল্ড আসে, তাই Apollo cache-এ তালিকা নিজেই আপডেট হয়
export const useUpdateCampaign = () => {
  const [mutate, { loading }] = useMutation<
    { adminUpdateBonusCampaign: BonusCampaign },
    { id: string; input: UpdateBonusCampaignInput }
  >(ADMIN_UPDATE_BONUS_CAMPAIGN);

  const updateCampaign = async (id: string, input: UpdateBonusCampaignInput) => {
    const res = await mutate({ variables: { id, input } });
    return res.data?.adminUpdateBonusCampaign ?? null;
  };

  return { updateCampaign, isLoading: loading };
};
