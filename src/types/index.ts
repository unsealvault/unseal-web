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
  // পুরনো (client-mode) চিঠিতে ciphertext; নতুন চিঠিতে null
  encryptedContent?: string | null;
  // সার্ভার ডিক্রিপ্ট করা লেখা (ডেলিভারি তারিখের পর, শুধু owner/recipient)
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
  // Paddle invoice number (পুরনো রেকর্ডে না-ও থাকতে পারে)
  invoiceNumber?: string | null;
  // "Visa •••• 4242" / "PayPal" ... (অজানা হলে null)
  paymentMethod?: string | null;
  // completed | refunded | chargeback
  status: string;
  years: number;
  // সেন্টে (499 = $4.99)
  amountCents?: number | null;
  currency?: string | null;
  consumed: boolean;
  letterId?: string | null;
  recipientEmail?: string | null;
  deliverAt?: string | null;
  paidAt?: string | null;
  refundedAt?: string | null;
  // লগইন ছাড়া (গেস্ট) পেমেন্ট, ইমেইল মিলে অ্যাকাউন্টে দেখানো হচ্ছে
  paidAsGuest?: boolean;
}
