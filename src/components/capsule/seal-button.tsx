'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SealButtonProps {
  disabled: boolean;
  isValid: boolean;
  /** বাটনের লেখা; পেইড চিঠিতে "Pay $X & Seal This Letter" */
  label?: string;
}

export function SealButton({
  disabled,
  isValid,
  label = 'Seal This Letter',
}: SealButtonProps) {
  return (
    <Button
      type="submit"
      disabled={disabled}
      className={`w-full h-11 text-xs tracking-wider uppercase font-medium rounded-lg transition-all duration-300 ${
        isValid
          ? 'bg-[#9f0f24] hover:bg-[#b5122b] text-white shadow-[0_4px_20px_rgba(159,15,36,0.3)] dark:shadow-[0_0_25px_rgba(159,15,36,0.4)] cursor-pointer active:scale-[0.99]'
          : 'bg-black/5 text-black/35 border border-black/10 dark:bg-white/5 dark:text-white/30 dark:border-white/10 cursor-not-allowed'
      }`}
    >
      <span className="flex items-center justify-center gap-2">
        <span>{label}</span>
        <ArrowRight
          className={`w-3.5 h-3.5 ${isValid ? 'text-rose-200' : 'text-current'}`}
        />
      </span>
    </Button>
  );
}