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

  // নতুন চিঠি: লগইন করা recipient/owner হলে ডেলিভারি তারিখের পর সার্ভার লেখাটা পাঠায়।
  const { singleLetterById: letter, isLoading, error: fetchError } =
    useMyLetterById(letterId) as any;

  // শুধু পুরনো (ব্রাউজারে এনক্রিপ্ট করা) চিঠির জন্য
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
    <main className="relative min-h-screen bg-[#07080a] text-foreground flex flex-col justify-between selection:bg-red-900 selection:text-white">
      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 pt-28 pb-16 sm:pt-36 sm:pb-24 flex-1 flex flex-col justify-center">
        {isLoading && !letter ? (
          <div className="text-center space-y-2 py-12 animate-pulse">
            <div className="text-xs font-mono text-white/50 tracking-widest uppercase">
              Connecting to Time Capsule Vault...
            </div>
          </div>
        ) : needsLogin ? (
          <div className={`${shellCard} border-white/10 bg-[#0c0d12]/90`}>
            <div className="inline-flex p-2.5 rounded-full bg-red-500/10 text-red-400">
              <Lock className="w-5 h-5" />
            </div>
            <p className="text-sm text-white/80">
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
          <div className={`${shellCard} border-red-500/20 bg-red-950/20`}>
            <div className="inline-flex p-2.5 rounded-full bg-red-500/10 text-red-400">
              <AlertCircle className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-red-300 font-mono">
              {fetchError || "Letter not found in the vault."}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
              className="text-xs border-white/10 text-white hover:bg-white/5 cursor-pointer"
            >
              Retry Connection
            </Button>
          </div>
        ) : isServerMode && stillSealed ? (
          <div className={`${shellCard} border-white/10 bg-[#0c0d12]/90`}>
            <div className="inline-flex p-3.5 rounded-full bg-red-950/40 border border-red-800/40 text-red-500">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-serif tracking-wide text-white">
              Still sealed
            </h2>
            <p className="text-xs text-white/50 max-w-sm mx-auto">
              This capsule opens on{" "}
              {new Date(letter.deliverAt).toLocaleDateString()}.
            </p>
          </div>
        ) : isServerMode && message === null ? (
          <div className={`${shellCard} border-red-500/20 bg-red-950/20`}>
            <p className="text-xs sm:text-sm text-red-300 font-mono">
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
              <p className="mt-3 text-center text-xs text-red-300 font-mono">
                {legacyError}
              </p>
            )}
          </>
        ) : (
          /* আনলক হওয়ার পর মূল কন্টেন্ট */
          <div className="rounded-2xl border border-red-900/30 bg-[#0c0d12]/95 backdrop-blur-xl p-6 sm:p-9 space-y-8 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-red-400">
                <Sparkles className="w-3.5 h-3.5" /> Successfully Unsealed
              </span>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                {isServerMode ? "Encrypted at rest · AES-256-GCM" : "Decrypted Locally"}
              </span>
            </div>

            <div className="py-2">
              <p className="text-base sm:text-lg leading-relaxed text-[#fbf8f3] whitespace-pre-wrap font-serif">
                {message}
              </p>
            </div>

            <UnsealMediaViewer mediaUrls={mediaUrls} />

            <div className="pt-4 border-t border-white/10 text-xs text-white/40 flex justify-between items-center font-mono text-[11px]">
              <span>To: {letter.recipientEmail}</span>
              <span>AES-GCM-256</span>
            </div>
          </div>
        )}
      </div>

      {/* ইমেজ লাইটবক্স মডাল */}
      <ImageLightbox
        media={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />
    </main>
  );
}
