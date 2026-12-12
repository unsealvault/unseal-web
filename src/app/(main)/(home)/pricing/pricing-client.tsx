"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/lib/toast";
import { ArrowRight, Check, ChevronDown, FileText, Globe2, ImageIcon, Lock, Mail, Minus, Music, Plus, Trash2, Unlock, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { CheckoutStatusNote } from "@/components/checkout-status-note";
import { RefundConsent, useRefundConsent } from "@/components/refund-consent";
import { usePointsCheckout } from "@/hooks/use-payment";
import { usePointPackages } from "@/hooks/use-points";
import type { PointPackage } from "@/types";
import { useUser } from "@/providers/user.provider";
import { COMPOSE_URL, LOGIN_THEN_COMPOSE_URL } from "@/lib/scroll-to-form";
import {
    BYTES_PER_MB,
    calculateLetterCost,
    CHARACTER_TIERS,
    LETTER_MAKE_PRIVATE_POINTS,
  LETTER_UNSEAL_NOW_POINTS,
    LETTER_UPDATE_POINTS,
    MAX_ATTACHMENT_FILES,
    MAX_ATTACHMENT_MB,
    MAX_DELIVERY_YEARS,
    MAX_LETTER_CHARS,
    MIN_LETTER_POINTS,
    POINTS_PER_STEP,
    MB_PER_POINT_STEP,
} from "@/lib/letter-pricing";

/* ------------------------------------------------------------------ */
/* Brand styling tokens (brand red #991b1b, with dark-mode variants)   */
/* ------------------------------------------------------------------ */
const brand = {
    solid: "bg-[#991b1b] text-white border-transparent hover:bg-[#7f1d1d] hover:text-white dark:bg-[#b91c1c] dark:hover:bg-[#dc2626]",
    outline: "bg-transparent border-[#991b1b]/30 text-[#991b1b] hover:bg-[#991b1b]/10 hover:text-[#991b1b] dark:border-red-400/30 dark:text-red-300 dark:hover:bg-red-400/10 dark:hover:text-red-200",
    text: "text-[#991b1b] dark:text-red-400",
    border: "border-[#991b1b]/15 dark:border-red-400/15",
    soft: "bg-[#991b1b]/[0.04] dark:bg-red-400/[0.06]",
};

const checkCls = `h-4 w-4 shrink-0 ${brand.text}`;
const featureRowCls = "flex items-center gap-2.5";
const cardBaseCls = `flex flex-col justify-start shadow-none bg-card ${brand.border}`;
const h2Cls = "font-serif text-2xl font-semibold tracking-tight";

interface AttachmentCounts {
    images: number;
    audio: number;
    videos: number;
    others: number;
}

// Character tiers come straight from letter-pricing.ts (server replica), no separate numbers
const CHARACTER_OPTIONS = CHARACTER_TIERS.map((t) => ({
    label: `${t.max / 1000}k`,
    value: t.max,
    extraPoints: t.extraPoints,
}));

// Prices come from calculateLetterCost, so price changes need no edits here
const planPoints = (files: number, mb: number): number =>
    calculateLetterCost({
        chars: CHARACTER_TIERS[0].max,
        images: 0,
        audio: 0,
        videos: 0,
        files,
        totalBytes: mb * BYTES_PER_MB,
    }).totalPoints;

// Points cost of one max-media letter — used to show how many Time Capsule letters a package covers
const CAPSULE_POINTS = planPoints(MAX_ATTACHMENT_FILES, MAX_ATTACHMENT_MB);

// What you can do after sealing (matches letter-manage-panel)
const MANAGE_ACTIONS = [
    {
        icon: Trash2,
        title: "Delete a letter",
        desc: "At any time, before or after delivery. Points already spent are not refunded.",
        cost: "Free",
    },
    {
        icon: Mail,
        title: "Change the recipient email",
        desc: "Before the delivery date.",
        cost: `${LETTER_UPDATE_POINTS} Pts`,
    },
    {
        icon: Unlock,
        title: "Unseal early",
        desc: "Opens the letter right away and cannot be undone.",
        cost: `${LETTER_UNSEAL_NOW_POINTS} Pts`,
    },
    {
        icon: Globe2,
        title: "Make a public letter private again",
        desc: "Making a letter public is free. Switching it back to private takes it off the public page.",
        cost: `${LETTER_MAKE_PRIVATE_POINTS} Pts`,
    },
];

const FAQS = [
    {
        q: "What are Unseal Points?",
        a: `Points are what you spend to seal a letter. 100 points equal $1. A simple text letter (up to ${CHARACTER_TIERS[0].max.toLocaleString()} characters) costs ${CHARACTER_TIERS[0].extraPoints} points; longer text costs more (up to ${CHARACTER_TIERS[CHARACTER_TIERS.length - 1].extraPoints} points for ${MAX_LETTER_CHARS.toLocaleString()} characters), and every ${MB_PER_POINT_STEP} MB of media (or part of it) adds ${POINTS_PER_STEP} points.`,
    },
    {
        q: "What are the limits for one letter?",
        a: `Up to ${MAX_LETTER_CHARS.toLocaleString()} characters, ${MAX_ATTACHMENT_FILES} attachments and ${MAX_ATTACHMENT_MB} MB of media in total, delivered up to ${MAX_DELIVERY_YEARS} years from now.`,
    },
    {
        q: "How is media size counted?",
        a: "By the original size of your files. Photos are counted before they are compressed for upload, so the size you see when you pick a file is the size you are charged for.",
    },
    {
        q: "Do points expire?",
        a: "Purchased points never expire, and that includes the extra points that come with a package. Bonus points, such as signup or seasonal gifts from us, have a fixed validity period.",
    },
    {
        q: "What can I do with Bonus Points?",
        a: `Bonus points are free points we give on occasions like signup or Valentine's Day. They work for every letter, just like purchased points: any text length, any attachments and any delivery date up to ${MAX_DELIVERY_YEARS} years. They have a validity period, so they are used first.`,
    },
    {
        q: "Does a longer delivery time cost more?",
        a: `No. Pick any date up to ${MAX_DELIVERY_YEARS} years ahead for the same price.`,
    },
    {
        q: "Can I change or delete a letter after sealing it?",
        a: `Yes. Deleting is free and works at any time. Changing the recipient email (before the delivery date) costs ${LETTER_UPDATE_POINTS} points, unsealing a letter early costs ${LETTER_UNSEAL_NOW_POINTS} points, and switching a public letter back to private costs ${LETTER_MAKE_PRIVATE_POINTS} points (making it public is free).`,
    },
    {
        q: "Can I get a refund?",
        a: "Yes. Within 14 days of purchase you can get a refund for the purchased points you have not used. The refund is calculated on unused points only, extra points that come with a package are not refundable, and points already spent on letters are not returned.",
    },
    {
        q: "Is there a yearly fee?",
        a: "No. There is no yearly or subscription fee. You spend points when you seal a letter; the optional actions listed under \"After You Seal\" cost points only if you use them.",
    },
];


const PricingPage = ({ initialPackages = null }: { initialPackages?: PointPackage[] | null }) => {
    const router = useRouter();
    const { user, isLoading: isUserLoading } = useUser();
    const checkout = usePointsCheckout();
    const consent = useRefundConsent();
    // Packages are fetched on the server (page.tsx) so the prices are in the HTML itself.
    // The client query only runs as a fallback when the server could not load them.
    const hasInitialPackages = !!initialPackages && initialPackages.length > 0;
    const { packages: livePackages, isLoading: isLivePackagesLoading } = usePointPackages({
        skip: hasInitialPackages,
    });
    const packages = hasInitialPackages ? initialPackages : livePackages;
    const isPackagesLoading = !hasInitialPackages && isLivePackagesLoading;

    // Buy a package: log in first if needed (then buy from /points)
    const handleBuy = (packageSlug: string) => {
        if (!user) {
            toast.info("Please log in to buy points.");
            router.push("/login?redirect=/points");
            return;
        }
        // Buyer must accept the refund terms first
        if (!consent.ensure()) return;
        void checkout.startCheckout(packageSlug);
    };

    const [charLimit, setCharLimit] = useState<number>(CHARACTER_TIERS[0].max);
    const [attachments, setAttachments] = useState<AttachmentCounts>({
        images: 1,
        audio: 0,
        videos: 0,
        others: 0,
    });
    const [sizeMB, setSizeMB] = useState<number>(3);

    const maxFiles = MAX_ATTACHMENT_FILES;
    const maxStorage = MAX_ATTACHMENT_MB;

    const totalFiles =
        attachments.images +
        attachments.audio +
        attachments.videos +
        attachments.others;

    // "Seal This Letter": if logged in, focus the home-page form; otherwise log in first, then return to the form
    const handleSealLetter = () => {
        if (isUserLoading) return;
        if (!user) {
            toast.info("Please log in to seal your letter.");
            router.push(LOGIN_THEN_COMPOSE_URL);
            return;
        }
        router.push(COMPOSE_URL);
    };

    const updateAttachmentCount = (
        type: keyof AttachmentCounts,
        delta: number
    ) => {
        setAttachments((prev) => {
            const currentVal = prev[type];
            const nextVal = currentVal + delta;
            if (nextVal < 0) return prev;
            if (delta > 0 && totalFiles >= maxFiles) return prev;
            return { ...prev, [type]: nextVal };
        });
    };

    // Exact same function as the server's calculation (letter-pricing.ts)
    const breakdown = useMemo(() => {
        const cost = calculateLetterCost({
            chars: charLimit,
            images: attachments.images,
            audio: attachments.audio,
            videos: attachments.videos,
            files: attachments.others,
            totalBytes: totalFiles === 0 ? 0 : sizeMB * BYTES_PER_MB,
        });

        return {
            attachmentUpgrade: cost.attachmentUpgrade,
            charUpgrade: cost.charUpgrade,
            totalPoints: cost.totalPoints,
            usdValue: (cost.totalPoints / 100).toFixed(2),
        };
    }, [attachments, totalFiles, sizeMB, charLimit]);

    return (
        <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
            {/* Cinematic background glow */}
            <div className="pointer-events-none fixed inset-0 flex justify-center">
                <div className="w-187.5 h-90 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[150px] rounded-full" />
            </div>

            <div className="page-container page-pt page-pb relative z-10 flex-1 space-y-16 sm:space-y-24">

                <div className="relative max-w-5xl mx-auto space-y-20">
                    {/* Header Section */}
                    <section className="text-center max-w-2xl mx-auto space-y-4">
                        <Badge
                            variant="secondary"
                            className="px-3 py-1 text-xs font-medium border border-[#991b1b]/20 bg-[#991b1b]/10 text-[#991b1b] hover:bg-[#991b1b]/10 dark:border-red-400/25 dark:bg-red-400/10 dark:text-red-300"
                        >
                            Pay-As-You-Seal • No Subscriptions
                        </Badge>
                        <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-balance">
                            Every memory deserves a future.
                        </h1>
                        <p className="text-muted-foreground text-base sm:text-lg">
                            Pay only for what you use. Seal letters, photos, voice
                            notes, and videos for years to come with points you buy once, with no subscription.
                        </p>
                    </section>

                    {/* Simple pricing principles — no misleading fixed-price plans */}
                    <section className="mx-auto max-w-5xl">
                        <div className={`overflow-hidden rounded-2xl border ${brand.border} bg-card`}>
                            <div className="grid grid-cols-1 divide-y divide-[#991b1b]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-red-400/10">
                                <div className="flex items-start gap-3 p-5 sm:p-6">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#991b1b]/10 dark:bg-red-400/10">
                                        <Lock className={`h-5 w-5 ${brand.text}`} />
                                    </span>
                                    <div className="space-y-1">
                                        <h3 className="font-serif text-base font-semibold">Pay Once</h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">You spend points when you seal. No subscriptions or recurring charges.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-5 sm:p-6">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#991b1b]/10 dark:bg-red-400/10">
                                        <ImageIcon className={`h-5 w-5 ${brand.text}`} />
                                    </span>
                                    <div className="space-y-1">
                                        <h3 className="font-serif text-base font-semibold">Make It Yours</h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">Add photos, audio, videos and files. Pay only for the space you use.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-5 sm:p-6">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#991b1b]/10 dark:bg-red-400/10">
                                        <Check className={`h-5 w-5 ${brand.text}`} />
                                    </span>
                                    <div className="space-y-1">
                                        <h3 className="font-serif text-base font-semibold">Clear Pricing</h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">No yearly fee. Your delivery date never changes the price. Optional changes after sealing are listed below.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="mt-3 text-center text-xs text-muted-foreground">
                            100 Points = $1 · Your exact price is calculated below before you seal.
                        </p>
                    </section>

                    {/* Interactive Letter Pricing Calculator */}
                    <section id="pricing-calculator" className="scroll-mt-10 space-y-6">
                        <div className="space-y-2">
                            <div className="h-1 w-10 rounded-full bg-[#991b1b] dark:bg-red-500" />
                            <h2 className={h2Cls}>Interactive Letter Pricing Calculator</h2>
                            <p className="text-sm text-muted-foreground">
                                Choose your letter length and attachments to see the exact
                                Unseal Points. Delivery date never changes the price.
                            </p>
                        </div>

                        <Card className={`shadow-none bg-card ${brand.border}`}>
                            <CardContent className="p-6 sm:p-8">
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                    {/* Left Controls */}
                                    <div className="lg:col-span-7 space-y-7">
                                        {/* Letter Characters */}
                                        <div className="space-y-2.5">
                                            <div className="flex items-center justify-between">
                                                <label className="text-sm font-medium">
                                                    Letter Characters
                                                </label>
                                                <span
                                                    className={`text-sm font-semibold tabular-nums ${brand.text}`}
                                                >
                                                    {charLimit.toLocaleString()} chars
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-4 gap-2">
                                                {CHARACTER_OPTIONS.map((opt) => {
                                                    const disabled = false;
                                                    const active = charLimit === opt.value;
                                                    return (
                                                        <Button
                                                            key={opt.value}
                                                            type="button"
                                                            size="sm"
                                                            variant={active ? "default" : "outline"}
                                                            disabled={disabled}
                                                            onClick={() => setCharLimit(opt.value)}
                                                            className={`w-full ${active ? brand.solid : brand.outline
                                                                }`}
                                                        >
                                                            {opt.label}
                                                        </Button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Attachments Grid */}
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <label className="text-sm font-medium">Attachments</label>
                                                <Badge
                                                    variant="outline"
                                                    className="tabular-nums border-[#991b1b]/30 text-[#991b1b] dark:border-red-400/30 dark:text-red-300"
                                                >
                                                    Total: {totalFiles} / {maxFiles}
                                                </Badge>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {[
                                                    {
                                                        key: "images" as const,
                                                        label: "Images",
                                                        icon: ImageIcon,
                                                        disabled: false,
                                                    },
                                                    {
                                                        key: "audio" as const,
                                                        label: "Audio",
                                                        icon: Music,
                                                        disabled: false,
                                                    },
                                                    {
                                                        key: "videos" as const,
                                                        label: "Videos",
                                                        icon: Video,
                                                        disabled: false,
                                                    },
                                                    {
                                                        key: "others" as const,
                                                        label: "Other Files",
                                                        icon: FileText,
                                                        disabled: false,
                                                    },
                                                ].map((item) => {
                                                    const Icon = item.icon;
                                                    const count = attachments[item.key];
                                                    const inUse = count > 0 && !item.disabled;
                                                    return (
                                                        <div
                                                            key={item.key}
                                                            className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${item.disabled
                                                                ? "bg-muted/40 opacity-60"
                                                                : inUse
                                                                    ? "bg-[#991b1b]/5 border-[#991b1b]/40 dark:bg-red-400/8 dark:border-red-400/40"
                                                                    : "bg-card"
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-2.5">
                                                                <span
                                                                    className={`flex h-7 w-7 items-center justify-center rounded-md ${item.disabled
                                                                        ? "bg-muted"
                                                                        : "bg-[#991b1b]/10 dark:bg-red-400/10"
                                                                        }`}
                                                                >
                                                                    <Icon
                                                                        className={`h-4 w-4 ${item.disabled
                                                                            ? "text-muted-foreground"
                                                                            : brand.text
                                                                            }`}
                                                                    />
                                                                </span>
                                                                <span className="text-sm font-medium">
                                                                    {item.label}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="icon"
                                                                    className={`h-7 w-7 ${brand.outline}`}
                                                                    disabled={item.disabled || count === 0}
                                                                    onClick={() =>
                                                                        updateAttachmentCount(item.key, -1)
                                                                    }
                                                                >
                                                                    <Minus className="h-3.5 w-3.5" />
                                                                </Button>
                                                                <span className="w-5 text-center text-sm font-medium tabular-nums">
                                                                    {count}
                                                                </span>
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="icon"
                                                                    className={`h-7 w-7 ${brand.outline}`}
                                                                    disabled={
                                                                        item.disabled || totalFiles >= maxFiles
                                                                    }
                                                                    onClick={() =>
                                                                        updateAttachmentCount(item.key, 1)
                                                                    }
                                                                >
                                                                    <Plus className="h-3.5 w-3.5" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Combined File Size Slider */}
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <label className="text-sm font-medium">
                                                    Combined File Size
                                                </label>
                                                <span
                                                    className={`text-sm font-semibold tabular-nums ${brand.text}`}
                                                >
                                                    {totalFiles === 0 ? "0 MB" : `${sizeMB} MB`}
                                                </span>
                                            </div>
                                            <Slider
                                                value={[totalFiles === 0 ? 0 : sizeMB]}
                                                min={1}
                                                max={maxStorage}
                                                step={1}
                                                disabled={totalFiles === 0}
                                                onValueChange={(val) =>
                                                    setSizeMB(typeof val === "number" ? val : val[0])
                                                }
                                                className="**:data-[slot=slider-range]:bg-[#991b1b] **:data-[slot=slider-thumb]:border-[#991b1b] **:data-[slot=slider-track]:bg-[#991b1b]/15 dark:**:data-[slot=slider-range]:bg-red-500 dark:**:data-[slot=slider-thumb]:border-red-500 dark:**:data-[slot=slider-track]:bg-red-400/20"
                                            />
                                            <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                                                <span>1 MB</span>
                                                <span>{maxStorage / 2} MB</span>
                                                <span>{maxStorage} MB</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                Priced on the original file size. Photos are counted before they are compressed.
                                            </p>
                                        </div>
                                    </div>
                                    {/* Right Price Breakdown Card */}
                                    <div className="lg:col-span-5">
                                        <div className="h-full rounded-xl border border-[#991b1b]/20 bg-[#991b1b]/4 p-6 flex flex-col justify-between space-y-6 dark:border-red-400/20 dark:bg-red-400/6">
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-serif font-semibold text-lg">
                                                        Price Breakdown
                                                    </h3>
                                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#991b1b]/10 dark:bg-red-400/10">
                                                        <Lock className={`h-4 w-4 ${brand.text}`} />
                                                    </span>
                                                </div>

                                                <Separator className="bg-[#991b1b]/15 dark:bg-red-400/15" />

                                                <div className="space-y-3 text-sm">
                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Letter text (up to {charLimit.toLocaleString()} chars)
                                                        </span>
                                                        <span className="font-medium tabular-nums">
                                                            {breakdown.charUpgrade} Pts
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Attachments ({totalFiles === 0 ? "none" : `${sizeMB} MB`})
                                                        </span>
                                                        <span className="font-medium tabular-nums">
                                                            {breakdown.attachmentUpgrade} Pts
                                                        </span>
                                                    </div>

                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Delivery date (up to {MAX_DELIVERY_YEARS} years)
                                                        </span>
                                                        <span className="font-medium tabular-nums">Free</span>
                                                    </div>
                                                </div>

                                                <Separator className="bg-[#991b1b]/15 dark:bg-red-400/15" />

                                                <div className="space-y-1 pt-1">
                                                    <div className="flex items-baseline justify-between">
                                                        <span className="text-sm font-medium">
                                                            Total required points
                                                        </span>
                                                        <span
                                                            className={`text-xl font-bold tabular-nums ${brand.text}`}
                                                        >
                                                            {breakdown.totalPoints} Pts
                                                        </span>
                                                    </div>
                                                    <div className="flex items-baseline justify-between text-sm text-muted-foreground">
                                                        <span>Equivalent value</span>
                                                        <span className="font-medium text-xl text-zinc-900 dark:text-zinc-300 tabular-nums">
                                                            ${breakdown.usdValue}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <Button
                                                    type="button"
                                                    onClick={handleSealLetter}
                                                    className={`w-full gap-2 ${brand.solid}`}
                                                >
                                                    Seal This Letter
                                                    <ArrowRight className="h-4 w-4" />
                                                </Button>
                                                <p className="text-[11px] text-center text-muted-foreground">
                                                    {POINTS_PER_STEP} pts per {MB_PER_POINT_STEP} MB • Pay once
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </section>

                    {/* Points Purchase Packages */}
                    <section className="space-y-6">
                        <div className="space-y-2">
                            <div className="h-1 w-10 rounded-full bg-[#991b1b] dark:bg-red-500" />
                            <h2 className={h2Cls}>Top Up Unseal Points</h2>
                            <p className="text-sm text-muted-foreground">
                                Purchased points, including the extra points, never expire. Every point
                                works for every letter: any length, any attachments, any delivery date.
                            </p>
                        </div>

                        <RefundConsent consent={consent} className="mx-auto mt-4 max-w-xl md:max-w-2xl" />
                        <CheckoutStatusNote phase={checkout.phase} onRecheck={checkout.recheck} />

                        {isPackagesLoading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-busy="true">
                                {[0, 1, 2, 3].map((i) => (
                                    <div key={i} className={`h-64 animate-pulse rounded-xl border bg-muted/40 ${brand.border}`} />
                                ))}
                            </div>
                        ) : packages.length === 0 ? (
                            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                                Point packages could not be loaded. Please refresh the page.
                            </p>
                        ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {packages.map((pkg) => {
                                const extraPct = Math.round((pkg.extraPoints / pkg.basePoints) * 100);
                                const essentialLetters = Math.floor(pkg.totalPoints / MIN_LETTER_POINTS);
                                const capsuleLetters = Math.floor(pkg.totalPoints / CAPSULE_POINTS);
                                const highlighted = pkg.priceUsd === 10;
                                const bestValue = pkg.priceUsd === Math.max(...packages.map((p) => p.priceUsd));
                                const badgeLabel = highlighted ? "Most popular" : "Best value";

                                return (
                                    <Card
                                        key={pkg.id}
                                        className={`flex flex-col justify-between shadow-none bg-card ${highlighted
                                            ? "border-2 border-[#991b1b] shadow-md shadow-[#991b1b]/10 dark:border-red-500"
                                            : brand.border
                                            }`}
                                    >
                                        <CardHeader className="pb-3">
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                                <CardTitle className="font-serif text-base font-semibold">
                                                    {pkg.name}
                                                </CardTitle>
                                                {(highlighted || bestValue) && (
                                                    <Badge
                                                        variant={highlighted ? "default" : "outline"}
                                                        className={`px-2 py-0 text-[10px] ${highlighted
                                                            ? brand.solid
                                                            : "border-[#991b1b]/30 text-[#991b1b] dark:border-red-400/30 dark:text-red-300"
                                                            }`}
                                                    >
                                                        {badgeLabel}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-baseline justify-between gap-2 pt-2">
                                                <span
                                                    className={`font-serif text-3xl font-bold ${highlighted ? brand.text : ""
                                                        }`}
                                                >
                                                    ${pkg.priceUsd}
                                                </span>
                                                <Badge
                                                    variant="secondary"
                                                    className="text-[11px] bg-[#991b1b]/10 text-[#991b1b] hover:bg-[#991b1b]/10 dark:bg-red-400/10 dark:text-red-300"
                                                >
                                                    +{extraPct}% extra
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pb-4 space-y-3 text-xs text-muted-foreground">
                                            <div className="space-y-1">
                                                <div className="text-sm font-semibold text-foreground tabular-nums">
                                                    {pkg.totalPoints.toLocaleString()} Total Points
                                                </div>
                                                <div className="tabular-nums">
                                                    {pkg.basePoints.toLocaleString()} base + {pkg.extraPoints.toLocaleString()} extra
                                                </div>
                                            </div>
                                            <Separator className="bg-[#991b1b]/15 dark:bg-red-400/15" />
                                            <div className="space-y-1.5">
                                                <div className={featureRowCls}>
                                                    <Check className="h-3.5 w-3.5 shrink-0 text-[#991b1b] dark:text-red-400" />
                                                    <span>
                                                        <span className="font-medium text-foreground tabular-nums">
                                                            {essentialLetters.toLocaleString()}
                                                        </span>{" "}
                                                        Text letters
                                                    </span>
                                                </div>
                                                <div className={featureRowCls}>
                                                    <Check className="h-3.5 w-3.5 shrink-0 text-[#991b1b] dark:text-red-400" />
                                                    <span>
                                                        <span className="font-medium text-foreground tabular-nums">
                                                            {capsuleLetters.toLocaleString()}
                                                        </span>{" "}
                                                        Time Capsule letters
                                                    </span>
                                                </div>
                                            </div>
                                        </CardContent>
                                        <CardFooter>
                                            <Button
                                                variant={highlighted ? "default" : "outline"}
                                                size="sm"
                                                disabled={checkout.isBusy}
                                                onClick={() => handleBuy(pkg.id)}
                                                className={`w-full cursor-pointer ${highlighted ? brand.solid : brand.outline
                                                    }`}
                                            >
                                                Buy Points
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                );
                            })}
                        </div>
                        )}
                        <p className="text-center text-xs text-muted-foreground">
                            All points from a package, including the extra points, never expire and
                            work for every letter type. Bonus points we give on occasions like signup have a validity period. Prices are in USD; applicable taxes (VAT/GST) are calculated and shown at checkout. Payments are processed by Paddle, our Merchant of Record.
                        </p>
                    </section>


                    {/* Sealed letter management fees */}
                    <section className="space-y-6">
                        <div className="space-y-2">
                            <div className="h-1 w-10 rounded-full bg-[#991b1b] dark:bg-red-500" />
                            <h2 className={h2Cls}>After You Seal</h2>
                            <p className="text-sm text-muted-foreground">
                                What it costs to manage a letter before its delivery date.
                            </p>
                        </div>

                        <Card className={`shadow-none overflow-hidden bg-card ${brand.border}`}>
                            <div className="divide-y divide-[#991b1b]/10 dark:divide-red-400/10">
                                {MANAGE_ACTIONS.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={item.title} className="flex items-center justify-between gap-4 px-6 py-4">
                                            <div className="flex items-start gap-3">
                                                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#991b1b]/10 dark:bg-red-400/10">
                                                    <Icon className={`h-4 w-4 ${brand.text}`} />
                                                </span>
                                                <div className="space-y-0.5">
                                                    <p className="text-sm font-medium">{item.title}</p>
                                                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                                                </div>
                                            </div>
                                            <span className={`shrink-0 text-sm font-semibold tabular-nums ${brand.text}`}>
                                                {item.cost}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    </section>

                    {/* FAQ: native <details>, no extra dependency */}
                    <section className="space-y-6">
                        <div className="space-y-2">
                            <div className="h-1 w-10 rounded-full bg-[#991b1b] dark:bg-red-500" />
                            <h2 className={h2Cls}>Frequently Asked Questions</h2>
                            <p className="text-sm text-muted-foreground">
                                Quick answers about points, limits and delivery.
                            </p>
                        </div>

                        <Card className={`shadow-none overflow-hidden bg-card ${brand.border}`}>
                            <div className="divide-y divide-[#991b1b]/10 dark:divide-red-400/10">
                                {FAQS.map((item) => (
                                    <details key={item.q} className="group px-6 py-4 open:bg-[#991b1b]/4 dark:open:bg-red-400/[0.06]">
                                        <summary
                                            className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                                            {item.q}
                                            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform group-open:rotate-180
                            ${brand.text}`} />
                                        </summary>
                                        <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
                                            {item.a}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </Card>
                    </section>
                </div>
            </div>
        </div>
    );
}
export default PricingPage;