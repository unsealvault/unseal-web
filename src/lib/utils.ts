export { cn } from "cn"

// src/lib/utils.ts (এর নিচে যুক্ত করুন)
export function calculateDeliveryDate(duration: string): string {
  const targetDate = new Date();
  switch (duration) {
    case '6_months':
      targetDate.setMonth(targetDate.getMonth() + 6);
      break;
    case '1_year':
      targetDate.setFullYear(targetDate.getFullYear() + 1);
      break;
    case '2_year':
      targetDate.setFullYear(targetDate.getFullYear() + 2);
      break;
    case '3_years':
      targetDate.setFullYear(targetDate.getFullYear() + 3);
      break;
    case '5_years':
      targetDate.setFullYear(targetDate.getFullYear() + 5);
      break;
    case '10_years':
      targetDate.setFullYear(targetDate.getFullYear() + 10);
      break;
    default:
      targetDate.setFullYear(targetDate.getFullYear() + 1);
  }
  return targetDate.toISOString();
}