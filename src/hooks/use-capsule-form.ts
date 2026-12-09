'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { calculateDeliveryDate } from '@/lib/utils';
import {
  BYTES_PER_MB,
  MAX_LETTER_CHARS,
  calculateLetterCost,
  checkAttachmentLimits,
  countAttachments,
  totalAttachmentBytes,
  isWithinMaxDelivery,
  previewSpend,
} from '@/lib/letter-pricing';
import { getGraphQLErrorMessage } from '@/lib/graphql-error';

import { useUser } from '@/providers/user.provider';
import { useSealLetter } from '@/hooks/use-letter';
import { useMyPoints } from '@/hooks/use-points';
import { prepareAndUploadAttachments, type SealPhase } from '@/lib/prepare-attachments';

export type Audience = 'self' | 'someone_else';
export type Visibility = 'private' | 'public';
type SealStatus = 'idle' | 'sealing' | 'sealed';

export function useCapsuleForm() {
  const router = useRouter();
  const { user, isLoading: isUserLoading } = useUser();

  const [audience, setAudience] = useState<Audience>('self');
  const [visibility, setVisibility] = useState<Visibility>('private');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [email, setEmail] = useState('');
  const [duration, setDuration] = useState('1_year');
  const [customDate, setCustomDate] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [sealStatus, setSealStatus] = useState<SealStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sealPhase, setSealPhase] = useState<SealPhase>('preparing');
  const [uploadProgress, setUploadProgress] = useState<number[]>([]);

  const isSealing = sealStatus === 'sealing';
  const isSealed = sealStatus === 'sealed';

  const { sealLetter } = useSealLetter();
  const sealingLockRef = useRef(false);

  // পয়েন্ট ব্যালেন্স (লগইন না থাকলে রিকোয়েস্ট যায় না)
  const { points: balance, isLoading: isBalanceLoading } = useMyPoints(!!user);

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

  /* ---------- delivery date ---------- */
  const deliveryMs: number | null = (() => {
    if (duration === 'custom') {
      if (!customDate) return null;
      return new Date(`${customDate}T00:00:00.000Z`).getTime();
    }
    return new Date(calculateDeliveryDate(duration)).getTime();
  })();

  const deliveryTooFar = deliveryMs !== null && !isWithinMaxDelivery(deliveryMs);

  /* ---------- points cost (আনুমানিক; আসল চার্জ সার্ভার করে) ---------- */
  const counts = countAttachments(attachedFiles);
  const totalBytes = totalAttachmentBytes(attachedFiles);
  const cost = calculateLetterCost({
    chars: content.length,
    ...counts,
    totalBytes,
  });

  // বোনাস + purchased মিলিয়ে মোট ব্যালেন্স থেকে হিসাব; বোনাসের কোনো সীমা নেই
  const spend = balance
    ? previewSpend(cost.totalPoints, balance)
    : null;
  const insufficientPoints = !!user && !!spend && !spend.enough;

  const sealButtonLabel = !user
    ? 'Log in to Seal This Letter'
    : `Seal This Letter · ${cost.totalPoints} pts`;

  /* ---------- validation ---------- */
  const effectiveEmail = (
    email.trim() ||
    (audience === 'self' ? user?.email : '') ||
    ''
  ).trim();

  const isDateValid =
    duration !== 'custom' ||
    (customDate.trim().length > 0 &&
      !deliveryTooFar &&
      (deliveryMs ?? 0) > Date.now());

  // ফাইলের সীমা: সর্বোচ্চ ১০টি ফাইল, মোট ৫০ MB (আসল সাইজে)
  const attachmentLimitError = checkAttachmentLimits({
    totalFiles: attachedFiles.length,
    sizeMB: Math.ceil(totalBytes / BYTES_PER_MB),
  });

  const isWithinLimits =
    content.length <= MAX_LETTER_CHARS && !attachmentLimitError;

  const isFormValid =
    content.trim().length > 0 &&
    effectiveEmail.length > 0 &&
    isDateValid &&
    isWithinLimits;

  /* ---------- sealing ---------- */
  const executeSealingProcess = async () => {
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
    setSealStatus('sealing');
    setSealPhase('preparing');
    setUploadProgress([]);
    setErrorMessage(null);

    try {
      const finalEmail = (
        currentEmail.trim() ||
        (currentAudience === 'self' ? currentUserData?.email || '' : '')
      ).trim();

      if (!finalEmail) {
        throw new Error('Recipient email is required.');
      }

      // ছবি কম্প্রেস হয়ে আপলোড হয়; imageOriginalSizes-এ আসল সাইজ যায় (পয়েন্ট সেই সাইজেই ধরা হয়)
      const { images, audio, videos, files, imageOriginalSizes } =
        await prepareAndUploadAttachments(currentFiles, {
          onPhase: setSealPhase,
          onProgress: setUploadProgress,
        });
      setSealPhase('finalizing');

      let deliverAt: string;

      if (currentDuration === 'custom') {
        const target = new Date(currentCustomDate);
        const now = new Date();

        target.setHours(now.getHours(), now.getMinutes(), now.getSeconds());
        deliverAt = target.toISOString();
      } else {
        deliverAt = calculateDeliveryDate(currentDuration);
      }

      // userId পাঠানো হয় না — সার্ভার JWT থেকে নেয়; খরচ সার্ভারে হিসাব হয়ে পয়েন্ট কাটা হয়
      const saveSealLetter = await sealLetter({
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
        ...(images.length > 0 ? { imageOriginalSizes } : {}),
      });

      if (!saveSealLetter) {
        throw new Error('Failed to seal letter on the server.');
      }

      sealingLockRef.current = false;
      setSealStatus('sealed');
    } catch (error: unknown) {
      setErrorMessage(
        getGraphQLErrorMessage(
          error,
          'Error uploading files or connecting to the server.',
        ),
      );
      sealingLockRef.current = false;
      setSealStatus('idle');
    }
  };

  const handleSeal = async () => {
    if (!isFormValid || isSealing || sealingLockRef.current) return;
    if (isUserLoading) return;

    // সিল করতে লগইন লাগে (পয়েন্ট অ্যাকাউন্টে থাকে)
    if (!user) {
      toast.info('Please log in to seal your letter.');
      router.push('/login');
      return;
    }

    if (insufficientPoints && spend) {
      setErrorMessage(
        `You need ${spend.shortBy.toLocaleString()} more points to seal this letter.`,
      );
      return;
    }

    await executeSealingProcess();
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
    setSealStatus('idle');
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
    sealPhase,
    uploadProgress,
    isFormValid,

    // points
    isLoggedIn: !!user,
    isBalanceLoading,
    balance,
    cost,
    spend,
    insufficientPoints,
    sealButtonLabel,
    attachmentLimitError,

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
