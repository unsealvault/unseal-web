'use client';

import { useEffect, useRef, useState } from 'react';

import { calculateDeliveryDate } from '@/lib/utils'; 
import {
  FREE_YEARS,
  MAX_PAID_YEARS,
  PAID_DURATION_YEARS,
  YEAR_MS,
  getLetterPrice,
} from '@/lib/letter-pricing';

import { useUser } from '@/providers/user.provider';
import { useSealLetter } from '@/hooks/use-letter';
import { usePaymentCheckout } from '@/hooks/use-payment'; 
import { prepareAndUploadAttachments } from '@/lib/prepare-attachments';

export type Audience = 'self' | 'someone_else';
export type Visibility = 'private' | 'public';

export function useCapsuleForm() {
  const { user } = useUser();
  const currentUser = user?._id;

  const [audience, setAudience] = useState<Audience>('self');
  const [visibility, setVisibility] = useState<Visibility>('private');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [email, setEmail] = useState('');
  const [duration, setDuration] = useState('1_year');
  const [customDate, setCustomDate] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [vaultStatus, setVaultStatus] = useState<VaultStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isSealing = vaultStatus === 'sealing';
  const isSealed = vaultStatus === 'sealed';

  const { sealLetter } = useSealLetter();
  const sealingLockRef = useRef(false);

  /* ---------- latest form values for async callbacks ---------- */
  const formDataRef = useRef({
    email,
    content,
    audience,
    duration,
    customDate,
    visibility,
    authorName,
    attachedFiles,
    user,
  });

  useEffect(() => {
    formDataRef.current = {
      email,
      content,
      audience,
      duration,
      customDate,
      visibility,
      authorName,
      attachedFiles,
      user,
    };
  }, [
    email,
    content,
    audience,
    duration,
    customDate,
    visibility,
    authorName,
    attachedFiles,
    user,
  ]);

  useEffect(() => {
    if (audience === 'self' && user?.email && !email) {
      setEmail(user.email);
    }
  }, [audience, user?.email, email]);

  /* ---------- pricing ---------- */
  const requiresPayment = (() => {
    if (PAID_DURATION_YEARS[duration] !== undefined) return true;

    if (duration === 'custom' && customDate) {
      const selectedTime = new Date(`${customDate}T00:00:00.000Z`).getTime();
      return selectedTime > Date.now() + FREE_YEARS * YEAR_MS;
    }

    return false;
  })();

  const getRequiredYears = (): number => {
    const fixedYears = PAID_DURATION_YEARS[duration];
    if (fixedYears !== undefined) return fixedYears;

    if (duration === 'custom' && customDate) {
      const selectedTime = new Date(`${customDate}T00:00:00.000Z`).getTime();
      return Math.max(3, Math.ceil((selectedTime - Date.now()) / YEAR_MS));
    }

    return 0;
  };

  const requiredYears = requiresPayment ? getRequiredYears() : 0;

  const sealWithPaymentRef = useRef<((token: string) => Promise<void>) | null>(
    null,
  );

  const payment = usePaymentCheckout({
    onPaid: (paid) => {
      void sealWithPaymentRef.current?.(paid.token);
    },
  });

  const usablePayment = requiresPayment
    ? payment.getUsablePayment(requiredYears)
    : null;
  const needsPayment = requiresPayment && !usablePayment;

  const smallerPaidYears = needsPayment
    ? payment.paidList.reduce((max, p) => Math.max(max, p.years), 0)
    : 0;

  const sealButtonLabel = needsPayment
    ? `Pay $${getLetterPrice(requiredYears).toFixed(2)} & Seal This Letter`
    : 'Seal This Letter';

  /* ---------- validation ---------- */
  const effectiveEmail = (
    email.trim() ||
    (audience === 'self' ? user?.email : '') ||
    ''
  ).trim();

  const isDateValid =
    duration !== 'custom' ||
    (customDate.trim().length > 0 && requiredYears <= MAX_PAID_YEARS);

  const isFormValid =
    content.trim().length > 0 && effectiveEmail.length > 0 && isDateValid;

  /* ---------- sealing ---------- */
  const executeSealingProcess = async (paymentToken?: string) => {
    const {
      email: currentEmail,
      content: currentContent,
      audience: currentAudience,
      duration: currentDuration,
      customDate: currentCustomDate,
      visibility: currentVisibility,
      authorName: currentAuthorName,
      attachedFiles: currentFiles,
      user: currentUserData,
    } = formDataRef.current;

    sealingLockRef.current = true;
    setVaultStatus('sealing');
    setErrorMessage(null);

    try {
      const finalEmail = (
        currentEmail.trim() ||
        (currentAudience === 'self' ? currentUserData?.email || '' : '')
      ).trim();

      if (!finalEmail) {
        throw new Error('Recipient email is required.');
      }

      const { images, audio, videos, files } =
        await prepareAndUploadAttachments(currentFiles);

      let deliverAt: string;

      if (currentDuration === 'custom') {
        const target = new Date(currentCustomDate);
        const now = new Date();

        target.setHours(now.getHours(), now.getMinutes(), now.getSeconds());
        deliverAt = target.toISOString();
      } else {
        deliverAt = calculateDeliveryDate(currentDuration);
      }

      const saveSealLetter = await sealLetter({
        userId: currentUser,
        recipientEmail: finalEmail,
        content: currentContent,
        deliverAt,
        audience: currentAudience,
        visibility: currentVisibility,
        authorName: currentAuthorName.trim() || 'Anonymous',
        images,
        audio,
        videos,
        files,
        ...(paymentToken ? { paymentToken } : {}),
      });

      if (!saveSealLetter) {
        throw new Error('Failed to seal letter on the server.');
      }

      if (
        paymentToken &&
        (saveSealLetter as { paymentId?: string | null }).paymentId
      ) {
        payment.removePayment(paymentToken);
      }

      sealingLockRef.current = false;
      setVaultStatus('sealed');
    } catch (error: any) {
      setErrorMessage(
        error?.message || 'Error uploading files or connecting to vault.',
      );
      sealingLockRef.current = false;
      setVaultStatus('idle');
    }
  };

  const handleSeal = async () => {
    if (!isFormValid || isSealing || sealingLockRef.current) return;
    if (payment.isBusy) return;

    if (requiresPayment) {
      if (!usablePayment) {
        setErrorMessage(null);
        await payment.startPayment(requiredYears);
        return;
      }

      await executeSealingProcess(usablePayment.token);
      return;
    }

    await executeSealingProcess();
  };

  sealWithPaymentRef.current = async (token: string) => {
    if (sealingLockRef.current) return;
    await executeSealingProcess(token);
  };

  /* ---------- field handlers ---------- */
  const handleAudienceChange = (newAudience: Audience) => {
    setAudience(newAudience);
    setErrorMessage(null);
    if (newAudience === 'self' && user?.email) {
      setEmail(user.email);
    }
  };

  const handleDurationChange = (val: string) => {
    setDuration(val);
    setErrorMessage(null);
  };

  const handleCustomDateChange = (val: string) => {
    setCustomDate(val);
    setErrorMessage(null);
  };

  const resetForm = () => {
    sealingLockRef.current = false;
    setVaultStatus('idle');
    setContent('');
    setAuthorName('');
    setEmail(user?.email || '');
    setCustomDate('');
    setAttachedFiles([]);
    setErrorMessage(null);
    setAudience('self');
    setVisibility('private');
    setDuration('1_year');
  };

  return {
    // values
    audience,
    visibility,
    authorName,
    content,
    email,
    duration,
    customDate,
    attachedFiles,
    errorMessage,
    effectiveEmail,

    // status
    isSealing,
    isSealed,
    isFormValid,

    // payment
    payment,
    requiresPayment,
    requiredYears,
    usablePayment,
    smallerPaidYears,
    sealButtonLabel,

    // setters / handlers
    setContent,
    setEmail,
    setAuthorName,
    setVisibility,
    setAttachedFiles,
    handleAudienceChange,
    handleDurationChange,
    handleCustomDateChange,
    handleSeal,
    resetForm,
  };
}

export type CapsuleFormState = ReturnType<typeof useCapsuleForm>;
