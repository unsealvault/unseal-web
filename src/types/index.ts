export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  profilePhoto?: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUserPreferences {
  defaultPublicAnonymous: boolean;
  reminderOneMonth: boolean;
  reminderOneWeek: boolean;
}

export interface IUserProfile {
  _id: string;
  name?: string | null;
  email: string;
  createdAt: string;
  profilePhoto?: string | null;
  penName?: string | null;
  bio?: string | null;
  backupEmail?: string | null;
  preferences: IUserPreferences;
}

// Dashboard's Total / Locked / Unsealed matches with this 
export interface ILetterStats {
  total: number;
  locked: number;
  unsealed: number;
}

// Emty string received = penName / bio / backupEmail will be deleted
export interface UpdateProfileInput {
  name?: string;
  penName?: string;
  bio?: string;
  backupEmail?: string;
}

export type UpdatePreferencesInput = Partial<IUserPreferences>;

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface SealLetterData {
  sealLetter: {
    _id: string;
    userId: string;
    recipientEmail: string;
    deliverAt: string;
    audience: string;
    visibility: string;
    authorName: string;
    images: string[];
    audio: string[];
    videos: string[];
    files: string[]; 
    pointsCost?: number | null;
  };
}

export interface UserLetter {
  _id: string;
  userId?: string | null;
  recipientEmail: string; 
  content?: string | null;
  status: string;
  deliverAt: string;
  createdAt: string;
  audience?: string;
  visibility?: string;
  authorName?: string;
  images?: string[];
  audio?: string[];
  videos?: string[];
  files?: string[]; 
  pointsCost?: number | null;
}

export interface PaymentHistoryItem {
  _id: string;
  transactionId?: string | null;
  invoiceNumber?: string | null;
  paymentMethod?: string | null;
  // completed | partially_refunded | refunded | chargeback
  status: string;
  packageName?: string | null;
  points: number;
  basePoints: number;
  extraPoints: number;
  amountCents?: number | null;
  currency?: string | null;
  paidAt?: string | null;
  refundedAt?: string | null;
}

// Refund estimate for one payment (matches the server's RefundQuote)
export interface RefundQuote {
  transactionId: string;
  eligible: boolean;
  reason?: string | null;
  usedPoints: number;
  unusedPoints: number;
  extraPoints: number;
  refundPoints: number;
  refundAmountCents: number;
  currency: string;
}

// ---------- Unseal Points ----------
export interface MyPoints {
  purchased: number;
  bonus: number;
  total: number;
  bonusExpiresAt?: string | null;
}

export interface GiftablePoints {
  purchased: number;
  locked: number;
  giftable: number;
  minimum: number;
  minPurchaseAgeDays: number;
  nextUnlockAt?: string | null;
}

export interface PointGiftItem {
  _id: string;
  direction: 'sent' | 'received';
  points: number;
  otherParty: string;
  message?: string | null;
  createdAt: string;
}

export interface SendPointGiftInput {
  recipientEmail: string;
  points: number;
  message?: string;
}

export interface PointPackage {
  id: string;
  name: string;
  priceUsd: number;
  basePoints: number;
  extraPoints: number;
  totalPoints: number;
}

export type BonusCampaignKind = 'seasonal' | 'birthday';

export interface BonusCampaign {
  _id: string;
  title: string;
  description?: string | null;
  kind: BonusCampaignKind;
  points: number;
  startsAt: string;
  endsAt: string;
  pointsValidityDays: number;
  isActive: boolean;
  // User-facing (myBonusCampaigns)
  claimed?: boolean | null;
  canClaim?: boolean | null;
  claimNote?: string | null;
  // Admin (adminBonusCampaigns)
  claimedCount?: number | null;
}

export interface ReferralInfo {
  code: string;
  pointsPerReferral: number;
  friendBonusPoints: number;
  referredCount: number;
  pointsEarned: number;
}

export interface CreateBonusCampaignInput {
  title: string;
  description?: string;
  kind: BonusCampaignKind;
  points: number;
  startsAt: string;
  endsAt: string;
  pointsValidityDays?: number;
}

export type UpdateBonusCampaignInput = Partial<
  Omit<CreateBonusCampaignInput, 'kind'>
> & { isActive?: boolean };
