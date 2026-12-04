'use client';

import { LetterComposer } from '@/components/form/letter-composer';
import ReusableForm from '../reuse/ReusableForm';
import { CapsuleError } from '../capsule/capsule-error';
import { SealButton } from '../capsule/seal-button';
import { MediaUploader } from '../capsule/media-uploader';
import { PaidLetterCheckout } from '../capsule/paid-letter-checkout';

import { AudienceSwitcher } from './audience-switcher';
import { PrivacySetting } from './privacy-settings';
import { DeliverySettings } from './delivery-settings';
import { CapsuleFormState } from '@/hooks/use-capsule-form';
import { TurnstileWidget } from '@/components/turnstile-widget';
import { useUser } from '@/providers/user.provider';
 

interface CapsuleFormBodyProps {
  form: CapsuleFormState;
}

export function CapsuleFormBody({ form }: CapsuleFormBodyProps) {
  // গেস্ট হলেই captcha লাগে (লগইন-করা ইউজারের জন্য API নিজেই বাদ দেয়)
  const { user, isLoading: isUserLoading } = useUser();
  const {
    audience,
    visibility,
    authorName,
    content,
    email,
    duration,
    customDate,
    attachedFiles,
    errorMessage,
    isSealing,
    isFormValid,
    payment,
    requiresPayment,
    requiredYears,
    usablePayment,
    smallerPaidYears,
    sealButtonLabel,
    setContent,
    setEmail,
    setAuthorName,
    setVisibility,
    setAttachedFiles,
    handleAudienceChange,
    handleDurationChange,
    handleCustomDateChange,
    handleSeal,
  } = form;

  return (
    <div
      className={`space-y-5 ${
        isSealing ? 'pointer-events-none opacity-60' : ''
      }`}
    >
      <CapsuleError message={errorMessage} />

      <AudienceSwitcher audience={audience} onChange={handleAudienceChange} />

      <ReusableForm onSubmit={handleSeal} className="space-y-4">
        <LetterComposer
          content={content}
          setContent={setContent}
          audience={audience}
        />

        <DeliverySettings
          audience={audience}
          duration={duration}
          email={email}
          customDate={customDate}
          onDurationChange={handleDurationChange}
          onEmailChange={setEmail}
          onCustomDateChange={handleCustomDateChange}
        />

        <MediaUploader
          attachedFiles={attachedFiles}
          onFilesChange={setAttachedFiles}
          isLongTerm={requiresPayment}
        />

        <PrivacySetting
          visibility={visibility}
          authorName={authorName}
          onVisibilityChange={setVisibility}
          onAuthorNameChange={setAuthorName}
        />

        {requiresPayment && (
          <PaidLetterCheckout
            requiredYears={requiredYears}
            phase={payment.phase}
            isPaid={!!usablePayment}
            smallerPaidYears={smallerPaidYears}
            onRecheck={payment.recheck}
          />
        )}

        {!isUserLoading && !user && <TurnstileWidget className="flex justify-center" />}

        <div onClick={() => !isSealing && handleSeal()}>
          <SealButton
            disabled={isSealing || payment.isBusy}
            isValid={isFormValid}
            label={sealButtonLabel}
          />
        </div>
      </ReusableForm>
    </div>
  );
}
