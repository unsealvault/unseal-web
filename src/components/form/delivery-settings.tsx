'use client';

import { Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface DeliverySettingsProps {
  audience: 'self' | 'someone_else';
  duration: string;
  email: string;
  customDate: string;
  onDurationChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onCustomDateChange: (value: string) => void;
}

const LABEL =
  'text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-white/50 block';
const FIELD =
  'w-full rounded-lg bg-white/60 border border-black/10 px-3 text-xs text-zinc-900 box-border dark:bg-white/5 dark:border-white/10 dark:text-white';
const FOCUS_RING =
  'focus:ring-1 focus:ring-[#991b1b] focus:border-[#991b1b]';
const HINT_MUTED = 'text-zinc-500 dark:text-white/40 ml-2 font-mono text-[10px]';
const HINT_ROSE =
  'text-rose-600 dark:text-rose-400/80 ml-2 font-mono text-[10px]';

export function DeliverySettings({
  audience,
  duration,
  email,
  customDate,
  onDurationChange,
  onEmailChange,
  onCustomDateChange,
}: DeliverySettingsProps) {
  // সর্বোচ্চ ১০ বছর
  const getMaxDateString = () => {
    const max = new Date();
    max.setDate(max.getDate() + 10 * 365);
    const year = max.getFullYear();
    const month = String(max.getMonth() + 1).padStart(2, '0');
    const day = String(max.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getTomorrowString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="-mt-5 w-full space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full items-start">
        {/* Duration Dropdown */}
        <div className="space-y-1.5 w-full">
          <label className={LABEL}>Unseal after</label>

          <Select
            value={duration}
            onValueChange={(value) => {
              // নিশ্চিতভাবে স্ট্রিং ভ্যালু হ্যান্ডেল করা
              if (value) {
                onDurationChange(value);
              }
            }}
          >
            <SelectTrigger
              style={{ height: '44px' }}
              className={`${FIELD} ${FOCUS_RING} flex items-center justify-between`}
            >
              <SelectValue placeholder="When should this open?" />
            </SelectTrigger>

            <SelectContent className="max-h-64 bg-white border-black/10 text-zinc-900 dark:bg-[#0c0d12] dark:border-white/10 dark:text-white text-xs py-1 z-50">
              <SelectItem value="6_months" className="cursor-pointer py-2.5">
                <span className="font-medium">6 Months</span>
                <span className={HINT_MUTED}>— Mid-Year Reflection</span>
              </SelectItem>

              <SelectItem value="1_year" className="cursor-pointer py-2.5">
                <span className="font-medium">1 Year</span>
                <span className={HINT_MUTED}>— Next Year's Self</span>
              </SelectItem>

              <SelectItem value="2_year" className="cursor-pointer py-2.5">
                <span className="font-medium">2 Year</span>
                <span className={HINT_MUTED}>— Two Year Capsule</span>
              </SelectItem>

              <SelectItem value="3_years" className="cursor-pointer py-2.5">
                <span className="font-medium">3 Years</span>
                <span className={HINT_ROSE}>— Career & Growth</span>
              </SelectItem>

              <SelectItem value="5_years" className="cursor-pointer py-2.5">
                <span className="font-medium">5 Years</span>
                <span className={HINT_ROSE}>— Long-term Capsule</span>
              </SelectItem>

              <SelectItem value="10_years" className="cursor-pointer py-2.5">
                <span className="font-medium">10 Years</span>
                <span className={HINT_ROSE}>— Decade Capsule</span>
              </SelectItem>

              <SelectItem value="custom" className="cursor-pointer py-2.5">
                <span className="font-medium">Specific Date</span>
                <span className={HINT_ROSE}>— Pick calendar date (up to 10 years)</span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Destination Email */}
        <div className="space-y-1.5 w-full">
          <label className={LABEL}>
            {audience === 'self' ? 'Your Future Email' : 'Recipient Email'}
          </label>

          <Input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            required
            // disabled={audience === 'self' && !!email}
            placeholder={
              audience === 'self'
                ? 'your.email@address.com'
                : 'recipient.email@address.com'
            }
            style={{ height: '44px' }}
            className={`${FIELD} placeholder:text-zinc-500 dark:placeholder:text-white/40 focus-visible:ring-1 focus-visible:ring-[#991b1b] focus-visible:border-[#991b1b] disabled:opacity-70 disabled:cursor-not-allowed`}
          />
        </div>
      </div>

      {/* Specific / Custom Date Picker */}
      {duration === 'custom' && (
        <div className="w-full space-y-1.5 pt-1 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Target Unseal Date</span>
            </label>

            <span className="text-[10px] font-mono text-zinc-500 dark:text-white/40">
              Future date, up to 10 years
            </span>
          </div>

          <Input
            type="date"
            required={duration === 'custom'}
            min={getTomorrowString()}
            max={getMaxDateString()}
            value={customDate}
            onChange={(e) => {
              onCustomDateChange(e.target.value);
            }}
            style={{ height: '44px' }}
            className="w-full rounded-lg bg-white/60 border border-rose-300/60 text-zinc-900 dark:bg-white/5 dark:border-rose-900/40 dark:text-white focus-visible:border-rose-500/50 text-xs cursor-pointer px-3 box-border [color-scheme:light] dark:[color-scheme:dark]"
          />
        </div>
      )}
    </div>
  );
}