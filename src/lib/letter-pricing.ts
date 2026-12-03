// letter-pricing.ts — প্রতিটি চিঠির মূল্য সংক্রান্ত শেয়ার্ড হেল্পার।
// ২ বছর পর্যন্ত ফ্রি; তার বেশি হলে ওই চিঠির জন্য একবার পেমেন্ট (গেস্ট বা লগইন — দুজনেই)।
// শুধু দেখানোর জন্য; আসল চার্জ সার্ভার নিজে হিসাব করে (api/payment.constants.ts)।

export const FREE_YEARS = 2;
export const MIN_PAID_YEARS = 3;
export const MAX_PAID_YEARS = 10;

// ✅ ডুপ্লিকেট ফিক্স (web): `365.25 * 24 * 60 * 60 * 1000` (এক বছর, মিলিসেকেন্ডে) আগে capsule-form.tsx-এ
// দুই জায়গায় (একটা ইনলাইন, একটা লোকাল `YEAR_MS`) লেখা ছিল। এখন একটাই কনস্ট্যান্ট;
// api/payment.constants.ts-এর YEAR_MS-এর সাথে মান একই রাখা হয়েছে।
export const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;

// ✅ ডুপ্লিকেট ফিক্স (web): পেইড duration → বছর ম্যাপ আগে capsule-form.tsx-এ দুটো ফাংশনে
// (isOverTwoYears ও getRequiredYears) আলাদা করে লেখা ছিল। নতুন পেইড অপশন যোগ করলে শুধু এখানে যোগ করলেই হবে।
// (key গুলো delivery-settings.tsx-এর duration value-র সাথে মেলে)
export const PAID_DURATION_YEARS: Record<string, number> = {
  '3_years': 3,
  '5_years': 5,
  '10_years': 10,
};

// Year 3 -> $2.99, Year 4 -> $3.99, ..., Year 10 -> $9.99
export const getLetterPrice = (years: number): number => {
  const clamped = Math.min(Math.max(years, MIN_PAID_YEARS), MAX_PAID_YEARS);
  return Number((clamped - 0.01).toFixed(2));
};
