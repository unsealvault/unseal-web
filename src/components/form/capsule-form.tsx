'use client';

import { useCapsuleForm } from '@/hooks/use-capsule-form';
import { CapsuleFormBody } from './capsule-form-body';
import { CapsuleSealedCard } from './capsule-sealed-card';
import { CapsuleSealingCard } from './capsule-sealing-card';

export function CapsuleForm() {
  const form = useCapsuleForm();
  // With files, show the progress card until the upload finishes
  const showSealing = form.isSealing && form.attachedFiles.length > 0;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border backdrop-blur-xl ring-1
        border-black/10 bg-transparent shadow-xl shadow-black/10 ring-red-500/10
        dark:border-white/10 dark:bg-[#0c0d12]/70 dark:shadow-2xl dark:shadow-black/90 dark:ring-red-500/10 ${
        form.isSealed || showSealing
          ? 'min-h-105 p-6 sm:p-8 flex items-center justify-center'
          : 'p-4 sm:p-5 space-y-4'
      }`}
    >
      {showSealing ? (
        <CapsuleSealingCard
          files={form.attachedFiles}
          phase={form.sealPhase}
          progress={form.uploadProgress}
        />
      ) : form.isSealed ? (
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