"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Receipt,
    Download,
    Search,
    CheckCircle2,
    RotateCcw,
    AlertCircle,
    Sparkles,
    ExternalLink,
    X,
    Loader2,
} from "lucide-react";
import { useMyPayments, useRefundQuote } from "@/hooks/use-payment";
import type { PaymentHistoryItem } from "@/types";
 
type PaymentStatus = "Paid" | "Partially refunded" | "Refunded" | "Disputed";

const STATUS_FILTERS = ["All", "Paid", "Partially refunded", "Refunded", "Disputed"] as const;

function toUiStatus(status: string): PaymentStatus {
    if (status === "refunded") return "Refunded";
    if (status === "partially_refunded") return "Partially refunded";
    if (status === "chargeback") return "Disputed";
    return "Paid";
}

function formatMoney(cents?: number | null, currency?: string | null): string {
    if (cents == null) return "—";
    try {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency || "USD",
        }).format(cents / 100);
    } catch {
        return `${(cents / 100).toFixed(2)} ${currency ?? ""}`.trim();
    }
}

function formatDate(iso?: string | null): string {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });
}

// If there is no Paddle invoice number (old records), show the transaction id
const invoiceLabel = (p: PaymentHistoryItem) =>
    p.invoiceNumber || p.transactionId || "—";

// Package name + total points (e.g. "Plus · 1,250 pts")
const packageLabel = (p: PaymentHistoryItem) =>
    p.packageName
        ? `${p.packageName} · ${p.points.toLocaleString()} pts`
        : `${p.points.toLocaleString()} pts`;

// base + extra split (most useful info for the user)
function pointsBreakdown(p: PaymentHistoryItem): string | null {
    if (!p.points) return null;
    return p.extraPoints > 0
        ? `${p.basePoints.toLocaleString()} base + ${p.extraPoints.toLocaleString()} extra`
        : `${p.basePoints.toLocaleString()} points`;
}

function StatusBadge({ status }: { status: PaymentStatus }) {
    if (status === "Paid") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Paid
            </span>
        );
    }
    if (status === "Partially refunded") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-sky-500/10 text-sky-400 border border-sky-500/25">
                <RotateCcw className="w-3.5 h-3.5" />
                Partially refunded
            </span>
        );
    }
    if (status === "Disputed") {
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/25">
                <AlertCircle className="w-3.5 h-3.5" />
                Disputed
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/25">
            <RotateCcw className="w-3.5 h-3.5" />
            Refunded
        </span>
    );
}

// Refund estimate for one payment (loaded on demand because the server asks Paddle)
function RefundEstimate({ payment }: { payment: PaymentHistoryItem }) {
    const [enabled, setEnabled] = useState(false);
    const { quote, isLoading, error } = useRefundQuote(payment.transactionId, enabled);

    const mailto = `mailto:support@unsealme.com?subject=${encodeURIComponent(
        `Refund request ${payment.transactionId ?? ""}`
    )}&body=${encodeURIComponent(
        `Please refund my unused points.\nTransaction ID: ${payment.transactionId ?? ""}\nEmail used at checkout: `
    )}`;

    return (
        <div className="no-print rounded-xl border border-border/70 bg-muted/30 p-4 text-xs space-y-2.5">
            <div className="font-medium text-foreground text-sm">Refund</div>

            {!enabled && (
                <>
                    <p className="text-muted-foreground leading-relaxed">
                        Within 14 days of purchase, unused purchased points can be refunded.
                    </p>
                    <button
                        type="button"
                        onClick={() => setEnabled(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
                    >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Check refund estimate
                    </button>
                </>
            )}

            {enabled && isLoading && (
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Calculating…
                </div>
            )}

            {enabled && error && (
                <p role="alert" className="text-rose-500">
                    {error}
                </p>
            )}

            {quote && quote.eligible && (
                <div className="space-y-2">
                    <p className="text-muted-foreground leading-relaxed">
                        You would get back about{" "}
                        <strong className="text-foreground font-semibold">
                            {formatMoney(quote.refundAmountCents, quote.currency)}
                        </strong>{" "}
                        for {quote.refundPoints.toLocaleString()} refundable points. Used:{" "}
                        {quote.usedPoints.toLocaleString()}, extra points (not refundable):{" "}
                        {quote.extraPoints.toLocaleString()}. Unused points of this package will be
                        removed from your balance.
                    </p>
                    <a
                        href={mailto}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition-colors"
                    >
                        Request this refund
                    </a>
                </div>
            )}

            {quote && !quote.eligible && (
                <p className="text-muted-foreground leading-relaxed">
                    {quote.reason ?? "This payment cannot be refunded."}
                </p>
            )}
        </div>
    );
}

export default function PaymentHistoryPage() {
    const { payments, isLoading, error, refetch } = useMyPayments();
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<"All" | PaymentStatus>("All");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const selectedInvoice = useMemo(
        () => payments.find((p) => p._id === selectedId) ?? null,
        [payments, selectedId]
    );

    // Close the receipt modal on Esc
    useEffect(() => {
        if (!selectedId) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedId(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [selectedId]);

    const filteredPayments = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return payments.filter((item) => {
            const matchesStatus =
                statusFilter === "All" || toUiStatus(item.status) === statusFilter;
            const matchesQuery =
                !q ||
                invoiceLabel(item).toLowerCase().includes(q) ||
                (item.transactionId ?? "").toLowerCase().includes(q) ||
                packageLabel(item).toLowerCase().includes(q) ||
                (item.paymentMethod ?? "").toLowerCase().includes(q);
            return matchesStatus && matchesQuery;
        });
    }, [payments, searchQuery, statusFilter]);

    // Total Paid / Points: completed payments only (excludes refunded, partially refunded and disputed)
    const { totalSpent, paidCount, pointsBought } = useMemo(() => {
        const paid = payments.filter((p) => p.status === "completed");
        const cents = paid.reduce((acc, p) => acc + (p.amountCents ?? 0), 0);
        return {
            totalSpent: formatMoney(cents, paid[0]?.currency),
            paidCount: paid.length,
            pointsBought: paid.reduce((acc, p) => acc + p.points, 0),
        };
    }, [payments]);

    const ready = !isLoading && !error;

    return (
        <div className="relative">
            {/* Subtle Ambient Glow */}
            <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-162.5 h-75 bg-rose-500/5 dark:bg-rose-950/20 blur-[120px] rounded-full" />

            <div className="max-w-5xl mx-auto relative z-10 space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
                    <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-rose-500">
                            <Receipt className="w-3.5 h-3.5" />
                            <span>Billing & Receipts</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                            Payment History
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            View your Unseal Points purchases and download receipts.
                        </p>
                    </div>
                </div>

                {/* Summary Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl border border-border bg-card p-5">
                        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                            Total Paid
                        </div>
                        <div className="text-2xl font-semibold mt-1.5">
                            {ready ? totalSpent : "—"}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                            Across {ready ? paidCount : 0} completed orders
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-5">
                        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                            Points Purchased
                        </div>
                        <div className="text-2xl font-semibold mt-1.5 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-rose-500" />
                            <span>{ready ? pointsBought.toLocaleString() : "—"}</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                            Base + extra points from completed orders
                        </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-5">
                        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                            Total Transactions
                        </div>
                        <div className="text-2xl font-semibold mt-1.5">
                            {ready ? payments.length : "—"}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                            Includes paid, refunded, and disputed records
                        </div>
                    </div>
                </div>

                {/* Search & Status Filter Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by invoice #, package, or method..."
                            className="w-full h-10 rounded-lg border border-input bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-rose-500/60 transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-1.5 bg-card border border-border p-1 rounded-lg overflow-x-auto">
                        {STATUS_FILTERS.map((status) => (
                            <button
                                key={status}
                                type="button"
                                onClick={() => setStatusFilter(status)}
                                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${statusFilter === status
                                        ? "bg-rose-600 text-white"
                                        : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16 text-muted-foreground">
                        <Loader2 className="mb-2.5 size-5 animate-spin text-rose-500" />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                            Loading payment history...
                        </span>
                    </div>
                )}

                {/* Error */}
                {error && !isLoading && (
                    <div className="flex flex-col gap-3 rounded-xl border border-red-500/20 bg-red-950/5 p-4 font-mono text-xs text-red-600 dark:bg-red-950/20 dark:text-rose-300 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-center gap-2.5">
                            <AlertCircle className="size-4 shrink-0 text-red-500" />
                            <span className="truncate">{error}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => refetch()}
                            className="h-8 shrink-0 rounded-md border border-border px-3 text-[10px] font-mono text-foreground hover:bg-muted cursor-pointer"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Transactions Table */}
                {ready && (
                    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-border bg-muted/40 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                                        <th className="py-3.5 px-4">Invoice</th>
                                        <th className="py-3.5 px-4">Date</th>
                                        <th className="py-3.5 px-4">Package</th>
                                        <th className="py-3.5 px-4">Payment Method</th>
                                        <th className="py-3.5 px-4">Status</th>
                                        <th className="py-3.5 px-4 text-right">Amount</th>
                                        <th className="py-3.5 px-4 text-right">Receipt</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border text-sm">
                                    {filteredPayments.length > 0 ? (
                                        filteredPayments.map((item) => {
                                            const status = toUiStatus(item.status);
                                            const usage = pointsBreakdown(item);
                                            return (
                                                <tr
                                                    key={item._id}
                                                    className="hover:bg-muted/25 transition-colors"
                                                >
                                                    <td className="py-4 px-4 font-mono text-xs font-medium max-w-40 truncate">
                                                        {invoiceLabel(item)}
                                                    </td>
                                                    <td className="py-4 px-4 text-muted-foreground text-xs whitespace-nowrap">
                                                        {formatDate(item.paidAt)}
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <div className="text-xs text-muted-foreground">
                                                            {packageLabel(item)}
                                                        </div>
                                                        {usage && (
                                                            <div className="text-[11px] text-muted-foreground mt-0.5 max-w-52 truncate">
                                                                {usage}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="py-4 px-4 text-xs font-mono text-muted-foreground whitespace-nowrap">
                                                        {item.paymentMethod ?? "—"}
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <StatusBadge status={status} />
                                                    </td>
                                                    <td
                                                        className={`py-4 px-4 text-right font-mono font-medium whitespace-nowrap ${status === "Refunded"
                                                                ? "line-through text-muted-foreground"
                                                                : ""
                                                            }`}
                                                    >
                                                        {formatMoney(item.amountCents, item.currency)}
                                                    </td>
                                                    <td className="py-4 px-4 text-right">
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedId(item._id)}
                                                            className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-500 hover:text-rose-400 transition-colors cursor-pointer"
                                                        >
                                                            <Download className="w-3.5 h-3.5" />
                                                            <span>View</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="py-12 px-4 text-center text-sm text-muted-foreground"
                                            >
                                                {payments.length === 0 ? (
                                                    <div className="space-y-1.5">
                                                        <div className="text-foreground font-medium">
                                                            No payments yet
                                                        </div>
                                                        <p className="text-xs max-w-sm mx-auto">
                                                            Top up Unseal Points to seal bigger letters and longer
                                                            delivery. Your receipts will appear here.
                                                        </p>
                                                        <Link
                                                            href="/points"
                                                            className="inline-block text-xs font-medium text-rose-500 hover:text-rose-400"
                                                        >
                                                            Get points
                                                        </Link>
                                                    </div>
                                                ) : (
                                                    "No matching payment records found."
                                                )}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Receipt Preview Modal */}
            {selectedInvoice && (
                <div
                    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
                    onClick={() => setSelectedId(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Payment receipt"
                >
                    {/* Print only the receipt (not the whole page); stays readable in dark mode */}
                    <style>{`
                        @media print {
                            body * { visibility: hidden !important; }
                            #receipt-print-area, #receipt-print-area * {
                                visibility: visible !important;
                                color: #111 !important;
                                background: #fff !important;
                            }
                            #receipt-print-area {
                                position: fixed !important;
                                top: 2rem; left: 0; right: 0;
                                margin: 0 auto; max-width: 28rem;
                                box-shadow: none !important;
                                border: 1px solid #ddd !important;
                            }
                            .no-print { display: none !important; }
                        }
                    `}</style>

                    <div
                        id="receipt-print-area"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md rounded-2xl border border-border bg-card text-card-foreground p-6 shadow-2xl space-y-5"
                    >
                        <div className="flex items-start justify-between border-b border-border pb-4">
                            <div className="min-w-0">
                                <div className="text-[11px] font-mono uppercase tracking-widest text-rose-500">
                                    Unseal Receipt
                                </div>
                                <h2 className="text-lg font-semibold mt-0.5 break-all">
                                    {invoiceLabel(selectedInvoice)}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedId(null)}
                                aria-label="Close receipt"
                                className="no-print p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Status</span>
                                <StatusBadge status={toUiStatus(selectedInvoice.status)} />
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Package</span>
                                <span>{selectedInvoice.packageName ?? "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Date</span>
                                <span>{formatDate(selectedInvoice.paidAt)}</span>
                            </div>
                            {selectedInvoice.refundedAt && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                        {selectedInvoice.status === "chargeback"
                                            ? "Disputed on"
                                            : selectedInvoice.status === "partially_refunded"
                                                ? "Partially refunded on"
                                                : "Refunded on"}
                                    </span>
                                    <span>{formatDate(selectedInvoice.refundedAt)}</span>
                                </div>
                            )}
                            {selectedInvoice.transactionId && (
                                <div className="flex justify-between gap-4">
                                    <span className="text-muted-foreground shrink-0">Transaction ID</span>
                                    <span className="font-mono text-xs break-all text-right">
                                        {selectedInvoice.transactionId}
                                    </span>
                                </div>
                            )}
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Payment Method</span>
                                <span className="font-mono text-xs">
                                    {selectedInvoice.paymentMethod ?? "—"}
                                </span>
                            </div>
                            <div className="flex justify-between gap-4">
                                <span className="text-muted-foreground shrink-0">Points</span>
                                <span className="text-xs text-right">
                                    {selectedInvoice.points.toLocaleString()} total
                                    {pointsBreakdown(selectedInvoice) && (
                                        <span className="block text-muted-foreground">
                                            {pointsBreakdown(selectedInvoice)}
                                        </span>
                                    )}
                                </span>
                            </div>
                            <div className="flex justify-between items-center pt-3 border-t border-border">
                                <span className="font-medium">Total</span>
                                <span className="text-lg font-semibold font-mono text-rose-500">
                                    {formatMoney(selectedInvoice.amountCents, selectedInvoice.currency)}
                                </span>
                            </div>
                        </div>

                        {selectedInvoice.status === "completed" && selectedInvoice.transactionId && (
                            <RefundEstimate key={selectedInvoice._id} payment={selectedInvoice} />
                        )}

                        <div className="no-print flex items-center justify-end gap-2.5 pt-2">
                            <Link
                                href="/points"
                                className="mr-auto inline-flex items-center gap-1 text-xs font-medium text-rose-500 hover:text-rose-400"
                            >
                                My points
                            </Link>
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition-colors cursor-pointer"
                            >
                                <Download className="w-3.5 h-3.5" />
                                <span>Print / Save PDF</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setSelectedId(null)}
                                className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                            >
                                <span>Close</span>
                                <ExternalLink className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}