'use client';

import { useCapsuleForm } from '@/hooks/use-capsule-form';
import { CapsuleFormBody } from './capsule-form-body';
import { CapsuleSealedCard } from './capsule-sealed-card';

export function CapsuleForm() {
  const form = useCapsuleForm();

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border backdrop-blur-xl ring-1
        border-black/10 bg-transparent shadow-xl shadow-black/10 ring-red-500/10
        dark:border-white/10 dark:bg-[#0c0d12]/70 dark:shadow-2xl dark:shadow-black/90 dark:ring-red-500/10 ${
        form.isSealed
          ? 'min-h-105 p-6 sm:p-8 flex items-center justify-center'
          : 'p-4 sm:p-5 space-y-4'
      }`}
    >
      {form.isSealed ? (
        <CapsuleSealedCard
          email={form.effectiveEmail}
          filesCount={form.attachedFiles.length}
          onReset={form.resetForm}
        />
      ) : (
        <CapsuleFormBody form={form} />
      )}
    </div>
  );
}