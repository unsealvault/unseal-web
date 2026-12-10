'use client';

import React, { forwardRef } from 'react';
import { useFormContext } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label?: string;
  error?: string;
  containerClassName?: string;
  helperText?: string;
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  (
    { name, label, error, helperText, className, containerClassName, id, required, rows = 5, ...props },
    ref
  ) => {
    const formContext = useFormContext();

    // Registers automatically when used with react-hook-form
    const registerProps = formContext?.register(name);
    const fieldError = formContext?.formState?.errors[name]?.message as string | undefined;
    const displayError = error || fieldError;

    const textareaId = id || name;

    return (
      <div className={cn('w-full space-y-1.5', containerClassName)}>
        {label && (
          <Label
            htmlFor={textareaId}
            className="block text-[11px] font-mono font-normal uppercase tracking-wider text-muted-foreground"
          >
            {label}
            {required && (
              <span className="text-[#991b1b] dark:text-rose-400 ml-1">*</span>
            )}
          </Label>
        )}

        <Textarea
          id={textareaId}
          rows={rows}
          required={required}
          className={cn(
            'w-full resize-none rounded-lg bg-background border border-border px-3 py-2.5 text-sm dark:placeholder:text-muted-foreground/80 transition-colors',
            'focus-visible:ring-1 focus-visible:ring-[#991b1b] focus-visible:border-[#991b1b]',
            displayError && 'border-red-500/50 focus-visible:ring-red-500',
            className
          )}
          {...registerProps}
          {...props}
          ref={(e) => {
            if (registerProps?.ref) registerProps.ref(e);
            if (typeof ref === 'function') ref(e);
            else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = e;
          }}
        />

        {displayError ? (
          <p className="text-[11px] font-mono text-[#991b1b] dark:text-rose-400">
            {displayError}
          </p>
        ) : (
          helperText && (
            <p className="text-[11px] font-mono text-muted-foreground">{helperText}</p>
          )
        )}
      </div>
    );
  }
);

FormTextarea.displayName = 'FormTextarea';