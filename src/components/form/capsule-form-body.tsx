'use client';

import { LetterComposer } from '@/components/form/letter-composer';
import ReusableForm from '@/components/reuse/ReusableForm';
import { CapsuleError } from '@/components/capsule/capsule-error';
import { SealButton } from '@/components/capsule/seal-button';
import { MediaUploader } from '@/components/capsule/media-uploader';
import { PointsCostSummary } from '@/components/capsule/points-cost-summary';

import { AudienceSwitcher } from './audience-switcher';
import { PrivacySetting } from './privacy-settings';
import { DeliverySettings } from './delivery-settings';
import { CapsuleFormState } from '@/hooks/use-capsule-form';

interface CapsuleFormBodyProps {
  form: CapsuleFormState;
}

export function CapsuleFormBody({ form }: CapsuleFormBodyProps) {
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
    isLoggedIn,
    isAuthLoading,
    balance,
    spend,
    insufficientPoints,
    sealButtonLabel,
    attachmentLimitError,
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
          locked={!isLoggedIn && !isAuthLoading}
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
        />

        <PrivacySetting
          visibility={visibility}
          authorName={authorName}
          onVisibilityChange={setVisibility}
          onAuthorNameChange={setAuthorName}
        />

        <PointsCostSummary
          isLoggedIn={isLoggedIn}
          balance={balance}
          spend={spend}
          limitError={attachmentLimitError}
        />

        <SealButton
          disabled={isSealing}
          isValid={isFormValid && !insufficientPoints}
          label={sealButtonLabel}
        />
      </ReusableForm>
    </div>
  );
}