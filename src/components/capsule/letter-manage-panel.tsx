'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Globe2, Loader2, Mail, Settings2, Trash2, Unlock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  useDeleteLetter,
  useMakeLetterPublic,
  useUnsealLetterNow,
  useUpdateLetterRecipient,
} from '@/hooks/use-letter';
import { getGraphQLErrorMessage } from '@/lib/graphql-error';
import { LETTER_UNSEAL_NOW_POINTS, LETTER_UPDATE_POINTS } from '@/lib/letter-pricing';
import { UserLetter } from '@/types';

interface LetterManagePanelProps {
  letter: UserLetter;
  /** ডেলিভারির সময় এখনো আসেনি */
  isLocked: boolean;
  /** চিঠি বদলের পর নতুন করে আনার জন্য */
  onChanged?: () => unknown;
}

// শুধু চিঠির owner-এর জন্য (পেজ নিজেই owner যাচাই করে দেখায়; সার্ভার আবার যাচাই করে)।
// চারটি কাজ: recipient বদল (ডেলিভারির আগে, ফি ১৫ পয়েন্ট), ডেলিভারির আগেই আনসিল (ফি ১৫ পয়েন্ট, ফেরানো যায় না),
// পরে public করা (একমুখী), চিঠি মুছে ফেলা (ফেরতযোগ্য নয়)।
export function LetterManagePanel({
  letter,
  isLocked,
  onChanged,
}: LetterManagePanelProps) {
  const router = useRouter();

  const { updateRecipient, isLoading: isSavingEmail } = useUpdateLetterRecipient();
  const { makePublic, isLoading: isPublishing } = useMakeLetterPublic();
  const { deleteLetter, isLoading: isDeleting } = useDeleteLetter();
  const { unsealNow, isLoading: isUnsealing } = useUnsealLetterNow();

  const [email, setEmail] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [confirmPublic, setConfirmPublic] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmUnseal, setConfirmUnseal] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState(false);

  // পুরনো (browser-encrypted) চিঠির key-ই recipient-এর ইমেইল, তাই সেগুলোতে বদল/public চলে না
  const isLegacy = letter.encryptionMode === 'client';
  const canChangeRecipient = isLocked && !isLegacy;
  const canMakePublic = letter.visibility !== 'public' && !isLegacy;

  const handleSaveEmail = async () => {
    const next = email.trim();
    if (!next) return;

    try {
      await updateRecipient(letter._id, next);
      toast.success(`Recipient updated. ${LETTER_UPDATE_POINTS} points used.`);
      setEmail('');
      setConfirmEmail(false);
      await onChanged?.();
    } catch (error) {
      setConfirmEmail(false);
      toast.error(getGraphQLErrorMessage(error, 'Could not change the recipient.'));
    }
  };

  const handleUnseal = async () => {
    try {
      await unsealNow(letter._id);
      toast.success(`Letter unsealed. ${LETTER_UNSEAL_NOW_POINTS} points used. The delivery email will go out shortly.`);
      setConfirmUnseal(false);
      await onChanged?.();
    } catch (error) {
      setConfirmUnseal(false);
      toast.error(getGraphQLErrorMessage(error, 'Could not unseal the letter.'));
    }
  };

  const handleMakePublic = async () => {
    try {
      await makePublic(letter._id, authorName);
      toast.success(
        isLocked
          ? 'Done. This letter will appear on the public page after its delivery date.'
          : 'Done. This letter is now on the public page.',
      );
      setConfirmPublic(false);
      await onChanged?.();
    } catch (error) {
      setConfirmPublic(false);
      toast.error(getGraphQLErrorMessage(error, 'Could not make the letter public.'));
    }
  };

  const handleDelete = async () => {
    try {
      const ok = await deleteLetter(letter._id);
      if (!ok) throw new Error('Not deleted');
      toast.success('Letter deleted.');
      router.push('/dashboard');
    } catch (error) {
      setConfirmDelete(false);
      toast.error(getGraphQLErrorMessage(error, 'Could not delete the letter.'));
    }
  };

  const busy = isSavingEmail || isPublishing || isDeleting || isUnsealing;

  return (
    <section className="w-full space-y-5 rounded-xl border border-border bg-card/80 p-3.5 shadow-sm sm:rounded-2xl sm:p-5 md:p-6">
      <div className="flex items-center gap-2 border-b border-border/60 pb-3">
        <Settings2 className="size-4 text-[#991b1b]" />
        <h2 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-foreground sm:text-xs">
          Manage this letter
        </h2>
      </div>

      {/* RECIPIENT */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <Mail className="size-3.5" />
          <span>Recipient email</span>
        </div>

        {canChangeRecipient ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Currently <span className="font-medium text-foreground">{letter.recipientEmail}</span>.
              You can change it until the delivery date. Changing it costs{' '}
              <span className="font-medium text-foreground">{LETTER_UPDATE_POINTS} points</span>.
              After delivery the email has already been sent, so it can no longer be changed.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setConfirmEmail(false);
                }}
                placeholder="new-recipient@example.com"
                disabled={busy}
                className="h-9 text-xs"
              />
              {confirmEmail ? (
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    disabled={busy || !email.trim()}
                    onClick={handleSaveEmail}
                    className="h-9 cursor-pointer font-mono text-xs"
                  >
                    {isSavingEmail ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      `Confirm · ${LETTER_UPDATE_POINTS} pts`
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    onClick={() => setConfirmEmail(false)}
                    className="h-9 cursor-pointer font-mono text-xs"
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  disabled={busy || !email.trim()}
                  onClick={() => setConfirmEmail(true)}
                  className="h-9 cursor-pointer font-mono text-xs"
                >
                  Save · {LETTER_UPDATE_POINTS} pts
                </Button>
              )}
            </div>
          </>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {isLegacy
              ? 'This is an older letter that was encrypted in the browser using the recipient’s address, so the address cannot be changed. Contact support if you need help.'
              : 'The delivery date has passed, so the recipient can no longer be changed.'}
          </p>
        )}
      </div>

      {/* UNSEAL NOW (ডেলিভারির তারিখের আগে) */}
      {isLocked && (
        <div className="space-y-2 border-t border-border/60 pt-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <Unlock className="size-3.5" />
            <span>Unseal now</span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Open this letter before{' '}
            <span className="font-medium text-foreground">
              {new Date(letter.deliverAt).toLocaleDateString()}
            </span>
            . It costs{' '}
            <span className="font-medium text-foreground">{LETTER_UNSEAL_NOW_POINTS} points</span> and cannot be undone: the letter opens right away and the recipient gets the delivery email within a minute.
          </p>
          {confirmUnseal ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                disabled={busy}
                onClick={handleUnseal}
                className="h-9 cursor-pointer bg-[#991b1b] font-mono text-xs text-white hover:bg-[#7f1d1d]"
              >
                {isUnsealing ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  `Yes, unseal now · ${LETTER_UNSEAL_NOW_POINTS} pts`
                )}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => setConfirmUnseal(false)}
                className="h-9 cursor-pointer font-mono text-xs"
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirmUnseal(true)}
              className="h-9 cursor-pointer font-mono text-xs"
            >
              Unseal this letter now · {LETTER_UNSEAL_NOW_POINTS} pts
            </Button>
          )}
        </div>
      )}

      {/* PUBLIC */}
      <div className="space-y-2 border-t border-border/60 pt-4">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <Globe2 className="size-3.5" />
          <span>Visibility</span>
        </div>

        {letter.visibility === 'public' ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            This letter is public. Anyone can read it on the public page once it is unsealed, and this cannot be undone.
          </p>
        ) : canMakePublic ? (
          <>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Making a letter public is permanent. Once it is unsealed, anyone can read the text and attachments on the public page, under the name below.
              Your email address and the recipient’s address are never shown.
            </p>
            <Input
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder={`Display name (leave blank to keep "${letter.authorName || 'Anonymous'}")`}
              maxLength={80}
              disabled={busy}
              className="h-9 text-xs"
            />
            {confirmPublic ? (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={busy}
                  onClick={handleMakePublic}
                  className="h-9 cursor-pointer bg-[#991b1b] font-mono text-xs text-white hover:bg-[#7f1d1d]"
                >
                  {isPublishing ? <Loader2 className="size-3.5 animate-spin" /> : 'Yes, make it public'}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() => setConfirmPublic(false)}
                  className="h-9 cursor-pointer font-mono text-xs"
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => setConfirmPublic(true)}
                className="h-9 cursor-pointer font-mono text-xs"
              >
                Make public
              </Button>
            )}
          </>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">
            This older letter was encrypted in the browser using the recipient’s address, so it cannot be made public. Contact support if you need help.
          </p>
        )}
      </div>

      {/* DELETE */}
      <div className="space-y-2 border-t border-border/60 pt-4">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-rose-500">
          <Trash2 className="size-3.5" />
          <span>Delete letter</span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          You can delete this letter at any time, before or after it is delivered. This permanently deletes the letter text, cancels a delivery email that has not been sent yet, and removes the letter from the public page if it was public. Attached files are also deleted from our file provider. Points already spent are not refunded.
        </p>

        {confirmDelete ? (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              disabled={busy}
              onClick={handleDelete}
              className="h-9 cursor-pointer bg-rose-600 font-mono text-xs text-white hover:bg-rose-700"
            >
              {isDeleting ? <Loader2 className="size-3.5 animate-spin" /> : 'Yes, delete forever'}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirmDelete(false)}
              className="h-9 cursor-pointer font-mono text-xs"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirmDelete(true)}
            className="h-9 cursor-pointer border-rose-500/40 font-mono text-xs text-rose-500 hover:bg-rose-500/10"
          >
            Delete this letter
          </Button>
        )}
      </div>
    </section>
  );
}
