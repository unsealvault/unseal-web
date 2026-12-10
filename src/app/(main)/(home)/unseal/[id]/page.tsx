// src/app/unseal/[id]/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { decryptLetterContent } from "@/lib/crypto";
import { useMyLetterById } from "@/hooks/use-letter";
import { Sparkles, AlertCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UnsealUnlockCard } from "../_components/unseal-unlock-card";
import { UnsealMediaViewer } from "../_components/unseal-media-viewer";
import { ImageLightbox } from "../_components/image-lightbox";

export default function UnsealLetterPage() {
  const params = useParams();
  const letterId = params?.id as string;

  // New letters: for the logged-in recipient/owner, the server sends the text after the delivery date.
  const { singleLetterById: letter, isLoading, error: fetchError } =
    useMyLetterById(letterId) as any;

  // Only for old (browser-encrypted) letters
  const [secretKeyInput, setSecretKeyInput] = useState("");
  const [legacyMessage, setLegacyMessage] = useState<string | null>(null);
  const [legacyError, setLegacyError] = useState<string | null>(null);

  const [selectedMedia, setSelectedMedia] = useState<{
    url: string;
    type: "image" | "video";
  } | null>(null);

  const handleLegacyDecrypt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!letter?.encryptedContent || !secretKeyInput) return;

    try {
      setLegacyError(null);
      const plainText = await decryptLetterContent(
        letter.encryptedContent,
        secretKeyInput.trim(),
      );
      setLegacyMessage(plainText);
    } catch (err) {
      console.error(err);
      setLegacyError("Decryption failed! Wrong key or recipient email.");
    }
  };

  const needsLogin =
    !!fetchError && /unauthori[sz]ed|jwt|token|forbidden/i.test(fetchError);

  const isServerMode = letter?.encryptionMode === "server";
  const deliverAtMs = letter?.deliverAt ? new Date(letter.deliverAt).getTime() : NaN;
  const stillSealed = !Number.isNaN(deliverAtMs) && deliverAtMs > Date.now();

  const message: string | null = isServerMode
    ? (letter?.content ?? null)
    : legacyMessage;

  const mediaUrls: string[] = letter
    ? [
        ...(letter.images ?? []),
        ...(letter.videos ?? []),
        ...(letter.audio ?? []),
        ...(letter.files ?? []),
      ]
    : [];

  const shellCard =
    "p-6 text-center border backdrop-blur-xl rounded-2xl space-y-3";

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-red-200 selection:text-red-950 dark:selection:bg-red-900 dark:selection:text-white">
      <div className="page-pt page-pb relative z-10 w-full max-w-2xl mx-auto px-4 sm:px-6 flex-1 flex flex-col justify-center">
        {isLoading && !letter ? (
          <div className="text-center space-y-2 py-12 animate-pulse">
            <div className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
              Loading your letter...
            </div>
          </div>
        ) : needsLogin ? (
          <div className={`${shellCard} border-border bg-card/90`}>
            <div className="inline-flex p-2.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
              <Lock className="w-5 h-5" />
            </div>
            <p className="text-sm text-foreground/80">
              Log in with the email address this capsule was sent to, to open it.
            </p>
            <Link
              href={`/login?redirect=${encodeURIComponent(`/unseal/${letterId}`)}`}
              className="inline-flex items-center justify-center h-10 px-5 rounded-md bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-mono uppercase tracking-wider"
            >
              Log in to unseal
            </Link>
          </div>
        ) : fetchError || !letter ? (
          <div className={`${shellCard} border-red-500/30 bg-red-50 dark:border-red-500/20 dark:bg-red-950/20`}>
            <div className="inline-flex p-2.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-red-700 dark:text-red-300 font-mono">
              {fetchError || "Letter not found."}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
              className="text-xs border-border text-foreground hover:bg-muted cursor-pointer"
            >
              Retry Connection
            </Button>
          </div>
        ) : isServerMode && stillSealed ? (
          <div className={`${shellCard} border-border bg-card/90`}>
            <div className="inline-flex p-3.5 rounded-full bg-red-100 border border-red-200 text-red-600 dark:bg-red-950/40 dark:border-red-800/40 dark:text-red-500">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-serif tracking-wide text-foreground">
              Still sealed
            </h2>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              This capsule opens on{" "}
              {new Date(letter.deliverAt).toLocaleDateString()}.
            </p>
          </div>
        ) : isServerMode && message === null ? (
          <div className={`${shellCard} border-red-500/30 bg-red-50 dark:border-red-500/20 dark:bg-red-950/20`}>
            <p className="text-xs sm:text-sm text-red-700 dark:text-red-300 font-mono">
              This letter can&apos;t be opened right now. Please try again later.
            </p>
          </div>
        ) : !isServerMode && !legacyMessage ? (
          <>
            <UnsealUnlockCard
              ciphertext={letter.encryptedContent}
              secretKeyInput={secretKeyInput}
              onKeyChange={setSecretKeyInput}
              onSubmit={handleLegacyDecrypt}
            />
            {legacyError && (
              <p className="mt-3 text-center text-xs text-red-700 dark:text-red-300 font-mono">
                {legacyError}
              </p>
            )}
          </>
        ) : (
          /* Main content after unlocking */
          <div className="rounded-2xl border border-red-900/20 bg-card/95 dark:border-red-900/30 backdrop-blur-xl p-6 sm:p-9 space-y-8 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-red-600 dark:text-red-400">
                <Sparkles className="w-3.5 h-3.5" /> Successfully Unsealed
              </span>
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                {isServerMode ? "Encrypted at rest" : "Decrypted Locally"}
              </span>
            </div>

            <div className="py-2">
              <p className="text-base sm:text-lg leading-relaxed text-foreground whitespace-pre-wrap font-serif">
                {message}
              </p>
            </div>

            <UnsealMediaViewer mediaUrls={mediaUrls} />

            <div className="pt-4 border-t border-border text-xs text-muted-foreground flex justify-between items-center font-mono text-[11px]">
              <span>To: {letter.recipientEmail}</span>
            </div>
          </div>
        )}
      </div>

      {/* Image lightbox modal */}
      <ImageLightbox
        media={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />
    </div>
  );
}
