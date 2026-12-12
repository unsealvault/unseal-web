// points.ts - Unseal Points: balance, packages, referral, bonus offers (claim), birth date + admin.
import { gql } from "@apollo/client";

export const MY_POINTS = gql`
  query MyPoints {
    myPoints {
      purchased
      bonus
      total
      bonusExpiresAt
    }
  }
`;

export const MY_GIFTABLE_POINTS = gql`
  query MyGiftablePoints {
    myGiftablePoints {
      purchased
      locked
      giftable
      minimum
      minPurchaseAgeDays
      nextUnlockAt
    }
  }
`;

export const MY_POINT_GIFTS = gql`
  query MyPointGifts($limit: Int) {
    myPointGifts(limit: $limit) {
      _id
      direction
      points
      otherParty
      message
      createdAt
    }
  }
`;

export const SEND_POINT_GIFT = gql`
  mutation SendPointGift($input: SendPointGiftInput!) {
    sendPointGift(input: $input) {
      points
      recipientEmail
      balance {
        purchased
        bonus
        total
        bonusExpiresAt
      }
    }
  }
`;

// Public — the server is the only source of prices
export const POINT_PACKAGES = gql`
  query PointPackages {
    pointPackages {
      id
      name
      priceUsd
      basePoints
      extraPoints
      totalPoints
    }
  }
`;

export const MY_REFERRAL = gql`
  query MyReferral {
    myReferral {
      code
      pointsPerReferral
      friendBonusPoints
      referredCount
      pointsEarned
    }
  }
`;

export const MY_BONUS_CAMPAIGNS = gql`
  query MyBonusCampaigns {
    myBonusCampaigns {
      _id
      title
      description
      kind
      points
      startsAt
      endsAt
      pointsValidityDays
      isActive
      claimed
      canClaim
      claimNote
    }
  }
`;

export const CLAIM_BONUS_CAMPAIGN = gql`
  mutation ClaimBonusCampaign($campaignId: ID!) {
    claimBonusCampaign(campaignId: $campaignId) {
      points
      balance {
        purchased
        bonus
        total
        bonusExpiresAt
      }
    }
  }
`;

export const MY_BIRTH_DATE = gql`
  query MyBirthDate {
    myBirthDate
  }
`;

export const SET_MY_BIRTH_DATE = gql`
  mutation SetMyBirthDate($birthDate: String!) {
    setMyBirthDate(birthDate: $birthDate)
  }
`;

// ---------- ADMIN ----------
const CAMPAIGN_FIELDS = `
  _id
  title
  description
  kind
  points
  startsAt
  endsAt
  pointsValidityDays
  isActive
  claimedCount
`;

export const ADMIN_BONUS_CAMPAIGNS = gql`
  query AdminBonusCampaigns {
    adminBonusCampaigns {
      ${CAMPAIGN_FIELDS}
    }
  }
`;

export const ADMIN_CREATE_BONUS_CAMPAIGN = gql`
  mutation AdminCreateBonusCampaign($input: CreateBonusCampaignInput!) {
    adminCreateBonusCampaign(input: $input) {
      ${CAMPAIGN_FIELDS}
    }
  }
`;

export const ADMIN_UPDATE_BONUS_CAMPAIGN = gql`
  mutation AdminUpdateBonusCampaign($id: ID!, $input: UpdateBonusCampaignInput!) {
    adminUpdateBonusCampaign(id: $id, input: $input) {
      ${CAMPAIGN_FIELDS}
    }
  }
`;
