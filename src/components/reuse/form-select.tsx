'use client';

import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormSelectProps {
  name: string;
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
  containerClassName?: string;
}

export function FormSelect({
  name,
  options,
  label,
  placeholder = 'Select...',
  error,
  required,
  disabled,
  id,
  className,
  containerClassName,
}: FormSelectProps) {
  // ui/select (base-ui) native input নয়, তাই register-এর বদলে Controller লাগে
  const { control, formState } = useFormContext();
  const fieldError = formState.errors[name]?.message as string | undefined;
  const displayError = error || fieldError;
  const selectId = id || name;

  return (
    <div className={cn('w-full space-y-1.5', containerClassName)}>
      {label && (
        <Label
          htmlFor={selectId}
          className="block text-[11px] font-mono font-normal uppercase tracking-wider text-muted-foreground"
        >
          {label}
          {required && (
            <span className="text-[#991b1b] dark:text-rose-400 ml-1">*</span>
          )}
        </Label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            name={field.name}
            value={field.value ?? ''}
            items={options}
            onValueChange={(value) => {
              // base-ui null পাঠাতে পারে, তাই শুধু স্ট্রিং ভ্যালু হ্যান্ডেল করা
              if (value) field.onChange(value);
            }}
            disabled={disabled}
          >
            <SelectTrigger
              id={selectId}
              style={{ height: '44px' }}
              onBlur={field.onBlur}
              aria-invalid={!!displayError}
              className={cn(
                'w-full rounded-lg border-border bg-background px-3 text-sm',
                'focus-visible:ring-1 focus-visible:ring-[#991b1b] focus-visible:border-[#991b1b]',
                displayError && 'border-red-500/50 focus-visible:ring-red-500',
                className
              )}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      {displayError && (
        <p className="text-[11px] font-mono text-[#991b1b] dark:text-rose-400">
          {displayError}
        </p>
      )}
    </div>
  );
}