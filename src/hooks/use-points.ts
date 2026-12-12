// use-points.ts - Unseal Points: balance, packages, referral, bonus offer claims, birth date + admin campaigns.
"use client";

import { useMutation, useQuery } from "@apollo/client/react";
import {
  ADMIN_BONUS_CAMPAIGNS,
  ADMIN_CREATE_BONUS_CAMPAIGN,
  ADMIN_UPDATE_BONUS_CAMPAIGN,
  CLAIM_BONUS_CAMPAIGN,
  MY_BIRTH_DATE,
  MY_GIFTABLE_POINTS,
  MY_POINT_GIFTS,
  SEND_POINT_GIFT,
  MY_BONUS_CAMPAIGNS,
  MY_POINTS,
  MY_REFERRAL,
  POINT_PACKAGES,
  SET_MY_BIRTH_DATE,
} from "@/graphql/points";
import type {
  BonusCampaign,
  CreateBonusCampaignInput,
  GiftablePoints,
  MyPoints,
  PointGiftItem,
  SendPointGiftInput,
  PointPackage,
  ReferralInfo,
  UpdateBonusCampaignInput,
} from "@/types";

// ---------- Queries ----------

// No request is sent when enabled = false (guest)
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

// skip = true when the packages were already loaded on the server (Pricing page)
export const usePointPackages = ({ skip = false }: { skip?: boolean } = {}) => {
  const { data, loading, error } = useQuery<{ pointPackages: PointPackage[] }>(
    POINT_PACKAGES,
    { skip },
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

// ---------- Mutations (throw errors; the caller shows a toast via getGraphQLErrorMessage) ----------

export const useClaimBonus = () => {
  const [mutate, { loading }] = useMutation<
    { claimBonusCampaign: { points: number; balance: MyPoints } },
    { campaignId: string }
  >(CLAIM_BONUS_CAMPAIGN, {
    // Refetch balance and the offers list (claimed flag)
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

// ---------- Gifting ----------

export const useMyGiftable = () => {
  const { data, loading, error } = useQuery<{ myGiftablePoints: GiftablePoints }>(
    MY_GIFTABLE_POINTS,
    { fetchPolicy: "cache-and-network" },
  );

  return {
    giftable: data?.myGiftablePoints ?? null,
    isLoading: loading && !data,
    error: error?.message || null,
  };
};

export const useMyPointGifts = (limit = 20) => {
  const { data, loading } = useQuery<{ myPointGifts: PointGiftItem[] }>(
    MY_POINT_GIFTS,
    { variables: { limit }, fetchPolicy: "cache-and-network" },
  );

  return { gifts: data?.myPointGifts ?? [], isLoading: loading && !data };
};

export const useSendPointGift = () => {
  const [mutate, { loading }] = useMutation<
    {
      sendPointGift: {
        points: number;
        recipientEmail: string;
        balance: MyPoints;
      };
    },
    { input: SendPointGiftInput }
  >(SEND_POINT_GIFT, {
    // Refresh balance, giftable amount and history
    refetchQueries: [MY_POINTS, MY_GIFTABLE_POINTS, MY_POINT_GIFTS],
    awaitRefetchQueries: true,
  });

  const sendGift = async (input: SendPointGiftInput) => {
    const res = await mutate({ variables: { input } });
    return res.data?.sendPointGift ?? null;
  };

  return { sendGift, isLoading: loading };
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

// The response includes all fields with _id, so the Apollo cache list updates itself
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
