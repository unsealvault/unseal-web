export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  profilePhoto: string;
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
    paymentId?: string;
  };
}

export interface UserLetter {
  _id: string;
  recipientEmail: string; 
  encryptedContent?: string | null; 
  content?: string | null;
  encryptionMode?: 'server' | 'client' | string;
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
  paymentId?: string;
}

export interface PaymentHistoryItem {
  _id: string;
  transactionId?: string | null; 
  invoiceNumber?: string | null; 
  paymentMethod?: string | null; 
  status: string;
  years: number; 
  amountCents?: number | null;
  currency?: string | null;
  consumed: boolean;
  letterId?: string | null;
  recipientEmail?: string | null;
  deliverAt?: string | null;
  paidAt?: string | null;
  refundedAt?: string | null; 
  paidAsGuest?: boolean;
}
