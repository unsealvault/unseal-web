'use client';

import { useEffect, useState, useRef } from 'react';
import imageCompression from 'browser-image-compression';

import { LetterComposer } from '@/components/form/letter-composer'; 
import ReusableForm from '../reuse/ReusableForm';
import { CapsuleError } from '../capsule/capsule-error';
import { SealButton } from '../capsule/seal-button';

import { calculateDeliveryDate } from '@/lib/utils';
import { uploadFiles } from '@/lib/uploadthing';

import { AudienceSwitcher } from './audience-switcher';
import { PrivacySetting } from './privacy-settings';
import { DeliverySettings } from './delivery-settings';
import { MediaUploader } from '../capsule/media-uploader';
import { PaidLetterCheckout } from '../capsule/paid-letter-checkout';

import { useUser } from '@/providers/user.provider';
import { useSealLetter } from '@/hooks/use-letter';
import { usePaymentCheckout } from '@/hooks/use-payment';
import {
  FREE_YEARS,
  MAX_PAID_YEARS,
  PAID_DURATION_YEARS,
  YEAR_MS,
  getLetterPrice,
} from '@/lib/letter-pricing';
import { VaultSealCard, VaultStatus } from './seal-modal';

/* =========================================================
   Component
========================================================= */

export function CapsuleForm() {
  const { user } = useUser();
  const currentUser = user?._id;

  /* =========================================================
     STATE
  ========================================================= */

  const [audience, setAudience] = useState<'self' | 'someone_else'>('self');
  const [visibility, setVisibility] = useState<'private' | 'public'>('private');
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

  // state async আপডেট হয়, তাই দুবার সাবমিট (click + form submit) ঠেকাতে ref লক
  const sealingLockRef = useRef(false);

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

  /* =========================================================
     ইউজার লগইন থাকলে 'self' অডিয়েন্সে ডিফল্ট ইমেইল বসানো
  ========================================================= */

  useEffect(() => {
    if (audience === 'self' && user?.email && !email) {
      setEmail(user.email);
    }
  }, [audience, user?.email, email]);

  /* =========================================================
     LOGIC: CHECK IF DELIVERY DATE IS MORE THAN 2 YEARS
  ========================================================= */

  const isOverTwoYears = (): boolean => {
    // ✅ ডুপ্লিকেট ফিক্স: আগে এখানে '3_years' / '5_years' / '10_years' হাতে লেখা ছিল; এখন শেয়ার্ড ম্যাপ থেকে
    if (PAID_DURATION_YEARS[duration] !== undefined) {
      return true;
    }

    if (duration === 'custom' && customDate) {
      const selectedTime = new Date(
        `${customDate}T00:00:00.000Z`,
      ).getTime();

      const twoYearsInMs = FREE_YEARS * YEAR_MS; // ✅ ইনলাইন 365.25*24*60*60*1000 সরিয়ে শেয়ার্ড YEAR_MS
      const twoYearsFromNow = Date.now() + twoYearsInMs;

      return selectedTime > twoYearsFromNow;
    }

    return false;
  };

  const requiresPayment = isOverTwoYears();

  /* =========================================================
     PER-LETTER PAYMENT: ২ বছরের বেশি হলে এই চিঠির জন্য একবার পেমেন্ট
     (গেস্ট বা লগইন — দুজনের জন্যই একই নিয়ম)
  ========================================================= */

  // ✅ ডুপ্লিকেট ফিক্স: এখানকার লোকাল `const YEAR_MS = ...` সরানো হয়েছে (ওপরে ইমপোর্ট হচ্ছে)।
  // তাছাড়া আগে YEAR_MS এখানে ঘোষণা হতো isOverTwoYears() কল হওয়ার পরে — ইমপোর্ট করায় সেই ক্রমের ঝুঁকিও গেল।

  const getRequiredYears = (): number => {
    const fixedYears = PAID_DURATION_YEARS[duration]; // ✅ 3/5/10 হাতে না লিখে শেয়ার্ড ম্যাপ থেকে
    if (fixedYears !== undefined) return fixedYears;
    if (duration === 'custom' && customDate) {
      const selectedTime = new Date(`${customDate}T00:00:00.000Z`).getTime();
      return Math.max(3, Math.ceil((selectedTime - Date.now()) / YEAR_MS));
    }
    return 0;
  };

  const requiredYears = requiresPayment ? getRequiredYears() : 0;

  // পেমেন্ট confirm হলে সঙ্গে সঙ্গে চিঠি সিল হয় (executeSealingProcess নিচে সংজ্ঞায়িত)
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

  // এই চিঠির জন্য অপর্যাপ্ত, কিন্তু আগে কেনা পেমেন্ট থাকলে তার সর্বোচ্চ বছর
  const smallerPaidYears = needsPayment
    ? payment.paidList.reduce((max, p) => Math.max(max, p.years), 0)
    : 0;

  /* =========================================================
     FORM VALIDATION
  ========================================================= */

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

  /* =========================================================
     SEAL EXECUTION
  ========================================================= */

  const executeSealingProcess = async (paymentToken?: string) => {
    console.log('🔐 Starting sealing process...');

    // useRef থেকে লেটেস্ট ডাটা নেওয়া হচ্ছে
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
      // ইউজার টাইপ করলে সেই ইমেইল অগ্রাধিকার পাবে, খালি থাকলে লগইন ইউজারের ইমেইল যাবে
      const finalEmail = (
        currentEmail.trim() ||
        (currentAudience === 'self' ? currentUserData?.email || '' : '')
      ).trim();

      if (!finalEmail) {
        throw new Error('Recipient email is required.');
      }

      /* -----------------------------------------------
1. COMPRESS IMAG
      ------------------------------------------------ */

      console.log('📦 Preparing files...');

      const compressionOptions = {
        maxSizeMB: 0.4,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };

      const preparedFiles = await Promise.all(
        currentFiles.map(async (file) => {
          if (file.type.startsWith('image/')) {
            try {
              const compressedBlob = await imageCompression(
                file,
                compressionOptions,
              );

              return new File([compressedBlob], file.name, {
                type: file.type,
                lastModified: Date.now(),
              });
            } catch (err) {
              console.warn('⚠️ Image compression fallback:', err);

              return file;
            }
          }

          return file;
        }),
      );

      /* -----------------------------------------------
2. UPLOAD FILES
      ------------------------------------------------ */

      const images: string[] = [];
      const audio: string[] = [];
      const videos: string[] = [];
      const files: string[] = [];

      if (preparedFiles.length > 0) {
        console.log(`📤 Uploading ${preparedFiles.length} file(s)...`);

        const uploadRes = await uploadFiles('letterAttachment', {
          files: preparedFiles,
        });

        uploadRes.forEach((uploaded: { url: string }, index: number) => {
          const originalFile = preparedFiles[index];
          const fileType = originalFile?.type || '';

          if (fileType.startsWith('image/')) {
            images.push(uploaded.url);
          } else if (fileType.startsWith('audio/')) {
            audio.push(uploaded.url);
          } else if (fileType.startsWith('video/')) {
            videos.push(uploaded.url);
          } else {
            files.push(uploaded.url);
          }
        });

        console.log('✅ Files uploaded');
      }

      /* -----------------------------------------------
3. LETTER CONTENT
         চিঠির লেখা TLS-এর ওপর দিয়ে সার্ভারে যায়; সার্ভার প্রতি চিঠির আলাদা চাবিতে
         AES-256-GCM দিয়ে এনক্রিপ্ট করে সংরক্ষণ করে।
      ------------------------------------------------ */

      /* -----------------------------------------------
4. CALCULATE DELIVERY DATE
      ------------------------------------------------ */

      let deliverAt: string;

      if (currentDuration === 'custom') {
        const target = new Date(currentCustomDate);
        const now = new Date();

        target.setHours(now.getHours(), now.getMinutes(), now.getSeconds());

        deliverAt = target.toISOString();
      } else {
        deliverAt = calculateDeliveryDate(currentDuration);
      }

      console.log('📅 Delivery date:', deliverAt);

      /* -----------------------------------------------
5. SAVE TO BACKEND
      ------------------------------------------------ */

      console.log('🚀 SEAL LETTER PAYLOAD:', {
        userId: currentUser,
        recipientEmail: finalEmail,
        contentLength: currentContent?.length,
        deliverAt,
        audience: currentAudience,
        visibility: currentVisibility,
        authorName: currentAuthorName.trim() || 'Anonymous',
        images,
        audio,
        videos,
        files,
      });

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
        // ২ বছরের বেশি হলে এই চিঠির পেমেন্টের গোপন টোকেন
        ...(paymentToken ? { paymentToken } : {}),
      });

      console.log('saveSealLetter', saveSealLetter);
      if (!saveSealLetter) {
        throw new Error('Failed to seal letter on the server.');
      }

      console.log('✅ Letter Sealed Successfully:', saveSealLetter);

      // সার্ভার পেমেন্ট "খরচ" করলেই (paymentId ফেরত এলে) টোকেন মুছি; নইলে ভবিষ্যতের জন্য থাকে
      if (
        paymentToken &&
        (saveSealLetter as { paymentId?: string | null }).paymentId
      ) {
        payment.removePayment(paymentToken);
      }

      /* -----------------------------------------------
6. SHOW SUCCESS CARD
      ------------------------------------------------ */

      setTimeout(() => {
        setVaultStatus('sealed');
      }, 1200);
    } catch (error: any) {
      console.error('❌ Failed to seal capsule:', error);

      setErrorMessage(
        error?.message || 'Error uploading files or connecting to vault.',
      );

      sealingLockRef.current = false;
      setVaultStatus('idle');
    }
  };

  /* =========================================================
     FORM SUBMIT HANDLER
  ========================================================= */

  const handleSeal = async () => {
    console.log('=================================');
    console.log('🔵 SEAL BUTTON CLICKED');
    console.log('=================================');

    console.log('isFormValid:', isFormValid);
    console.log('requiresPayment:', requiresPayment);

    if (!isFormValid || isSealing || sealingLockRef.current) {
      console.warn(
        '❌ Seal blocked: form invalid or sealing already in progress.',
      );
      return;
    }

    // পেমেন্ট শুরু/confirm চলাকালীন আবার চাপলে কিছু হবে না
    if (payment.isBusy) return;

    /* =====================================================
       PAID LETTER (২ বছরের বেশি): আগে পেমেন্ট, confirm হলে স্বয়ংক্রিয়ভাবে সিল
    ===================================================== */

    if (requiresPayment) {
      if (!usablePayment) {
        setErrorMessage(null);
        await payment.startPayment(requiredYears);
        return;
      }

      await executeSealingProcess(usablePayment.token);
      return;
    }

    /* =====================================================
       FREE LETTER (২ বছর পর্যন্ত)
    ===================================================== */

    await executeSealingProcess();
  };

  // পেমেন্ট confirm হওয়ার পর hook এটি ডাকে
  sealWithPaymentRef.current = async (token: string) => {
    if (sealingLockRef.current) return;
    await executeSealingProcess(token);
  };

  /* =========================================================
     RESET FORM
  ========================================================= */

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

  /* =========================================================
     SUCCESS CARD
  ========================================================= */

  if (isSealed) {
    return (
      <div className="w-full">
        <VaultSealCard
          status={vaultStatus}
          email={(email.trim() || user?.email || '').trim()}
          filesCount={attachedFiles.length}
          onReset={resetForm}
        />
      </div>
    );
  }

  /* =========================================================
     MAIN FORM
  ========================================================= */

  return (
    <div
      className={`relative w-full rounded-2xl border border-white/10 bg-[#0c0d12]/70 backdrop-blur-xl shadow-2xl shadow-black/90 ring-1 ring-red-500/10 overflow-hidden transition-all duration-500 ${
        isSealing
          ? 'h-96 p-4 flex items-center justify-center'
          : 'p-4 sm:p-5 space-y-4'
      }`}
    >
      {/* SEALING STATE */}
      {isSealing && (
        <VaultSealCard
          status="sealing"
          email={(email.trim() || user?.email || '').trim()}
          filesCount={attachedFiles.length}
          onReset={resetForm}
        />
      )}

      {/* FORM CONTENT */}
      <div className={isSealing ? 'hidden' : 'space-y-5'}>
        <CapsuleError message={errorMessage} />

        {/* AUDIENCE SWITCHER */}
        <AudienceSwitcher
          audience={audience}
          onChange={(newAudience) => {
            setAudience(newAudience);
            if (newAudience === 'self' && user?.email) {
              setEmail(user.email);
            }
          }}
        />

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
            onDurationChange={(val) => {
              setDuration(val);
            }}
            onEmailChange={setEmail}
            onCustomDateChange={(val) => {
              setCustomDate(val);
            }}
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

          <div onClick={() => !isSealing && handleSeal()}>
            <SealButton
              disabled={isSealing || payment.isBusy}
              isValid={isFormValid}
              label={
                needsPayment
                  ? `Pay $${getLetterPrice(requiredYears).toFixed(2)} & Seal This Letter`
                  : 'Seal This Letter'
              }
            />
          </div>
        </ReusableForm>
      </div>
    </div>
  );
}