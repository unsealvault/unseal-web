"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast, confirmDialog } from "@/lib/toast";

import {
  useAdminCampaigns,
  useCreateCampaign,
  useUpdateCampaign,
} from "@/hooks/use-points";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import type { BonusCampaign, BonusCampaignKind } from "@/types";
import { AdminNav } from "../_components/admin-nav";

const FIELD =
  "w-full h-10 px-3 rounded-lg bg-background border border-border text-sm focus:outline-none focus:border-[#991b1b]";
const LABEL =
  "block text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5";

interface FormState {
  title: string;
  description: string;
  kind: BonusCampaignKind;
  points: string;
  startsAt: string; // datetime-local
  endsAt: string;
  validityDays: string;
}

const EMPTY: FormState = {
  title: "",
  description: "",
  kind: "seasonal",
  points: "",
  startsAt: "",
  endsAt: "",
  validityDays: "",
};

// ISO → <input type="datetime-local"> value (in browser local time)
function toLocalInput(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

type Phase = "Live" | "Scheduled" | "Ended" | "Disabled";

function phaseOf(c: BonusCampaign): Phase {
  const now = Date.now();
  if (!c.isActive) return "Disabled";
  if (now < new Date(c.startsAt).getTime()) return "Scheduled";
  if (now >= new Date(c.endsAt).getTime()) return "Ended";
  return "Live";
}

const PHASE_STYLE: Record<Phase, string> = {
  Live: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
  Scheduled: "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-300",
  Ended: "border-border bg-muted/40 text-muted-foreground",
  Disabled: "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300",
};

const CampaignsAdmin = () => {
  const { campaigns, isLoading, error } = useAdminCampaigns();
  const { createCampaign, isLoading: isCreating } = useCreateCampaign();
  const { updateCampaign, isLoading: isUpdating } = useUpdateCampaign();

  const [form, setForm] = useState<FormState>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const reset = () => {
    setForm(EMPTY);
    setEditingId(null);
    setFormError(null);
  };

  const startEdit = (c: BonusCampaign) => {
    setEditingId(c._id);
    setFormError(null);
    setForm({
      title: c.title,
      description: c.description ?? "",
      kind: c.kind,
      points: String(c.points),
      startsAt: toLocalInput(c.startsAt),
      endsAt: toLocalInput(c.endsAt),
      validityDays: String(c.pointsValidityDays),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const validate = () => {
    const points = Number(form.points);
    if (!form.title.trim()) return "Title is required.";
    if (!Number.isInteger(points) || points < 1 || points > 100000) {
      return "Points must be a whole number between 1 and 100,000.";
    }
    if (!form.startsAt || !form.endsAt) return "Choose a start and end time.";
    const start = new Date(form.startsAt).getTime();
    const end = new Date(form.endsAt).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
      return "End time must be after the start time.";
    }
    if (form.validityDays.trim()) {
      const v = Number(form.validityDays);
      if (!Number.isInteger(v) || v < 1 || v > 3650) {
        return "Points validity must be between 1 and 3650 days.";
      }
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = validate();
    setFormError(problem);
    if (problem) return;

    const common = {
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      points: Number(form.points),
      startsAt: new Date(form.startsAt).toISOString(),
      endsAt: new Date(form.endsAt).toISOString(),
      pointsValidityDays: form.validityDays.trim()
        ? Number(form.validityDays)
        : undefined,
    };

    try {
      if (editingId) {
        await updateCampaign(editingId, common);
        toast.success("Campaign updated.");
      } else {
        await createCampaign({ ...common, kind: form.kind });
        toast.success("Campaign created.");
      }
      reset();
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not save this campaign."));
    }
  };

  const toggleActive = async (c: BonusCampaign) => {
    const next = !c.isActive;
    const question = next
      ? `Enable "${c.title}" again?`
      : `Disable "${c.title}"? Users will no longer be able to claim it. Points already claimed are not affected.`;
    if (
      !(await confirmDialog({
        title: next ? "Enable campaign?" : "Disable campaign?",
        message: question,
        confirmText: next ? "Enable" : "Disable",
        destructive: !next,
      }))
    )
      return;

    setPendingId(c._id);
    try {
      await updateCampaign(c._id, { isActive: next });
      toast.success(next ? "Campaign enabled." : "Campaign disabled.");
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not update this campaign."));
    } finally {
      setPendingId(null);
    }
  };

  const busy = isCreating || isUpdating;

  return (
    <section className="space-y-6">
      <AdminNav />

      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-medium tracking-tight">Bonus campaigns</h1>
        <p className="text-sm text-muted-foreground">
          Holiday and birthday offers. Users must claim them between the start and end
          time — nothing is added automatically.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-border/80 bg-card p-5"
      >
        <h2 className="text-sm font-medium">
          {editingId ? "Edit campaign" : "New campaign"}
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor="c-title">Title</label>
            <input
              id="c-title"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="Christmas Day gift"
              maxLength={80}
              className={FIELD}
            />
          </div>

          <div>
            <label className={LABEL} htmlFor="c-kind">Type</label>
            <select
              id="c-kind"
              value={form.kind}
              onChange={(e) => set("kind", e.target.value as BonusCampaignKind)}
              disabled={!!editingId}
              className={`${FIELD} disabled:opacity-60`}
            >
              <option value="seasonal">Seasonal (once per user)</option>
              <option value="birthday">Birthday (once a year, on the user&apos;s birthday)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className={LABEL} htmlFor="c-desc">Description (optional)</label>
            <input
              id="c-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Shown to users under the title"
              maxLength={300}
              className={FIELD}
            />
          </div>

          <div>
            <label className={LABEL} htmlFor="c-points">Bonus points</label>
            <input
              id="c-points"
              type="number"
              min={1}
              max={100000}
              value={form.points}
              onChange={(e) => set("points", e.target.value)}
              placeholder="100"
              className={FIELD}
            />
          </div>

          <div>
            <label className={LABEL} htmlFor="c-validity">
              Points valid for (days, optional)
            </label>
            <input
              id="c-validity"
              type="number"
              min={1}
              max={3650}
              value={form.validityDays}
              onChange={(e) => set("validityDays", e.target.value)}
              placeholder="Default: 90"
              className={FIELD}
            />
          </div>

          <div>
            <label className={LABEL} htmlFor="c-start">Claim opens</label>
            <input
              id="c-start"
              type="datetime-local"
              value={form.startsAt}
              onChange={(e) => set("startsAt", e.target.value)}
              className={`${FIELD} [color-scheme:light] dark:[color-scheme:dark]`}
            />
          </div>

          <div>
            <label className={LABEL} htmlFor="c-end">Claim closes</label>
            <input
              id="c-end"
              type="datetime-local"
              value={form.endsAt}
              onChange={(e) => set("endsAt", e.target.value)}
              className={`${FIELD} [color-scheme:light] dark:[color-scheme:dark]`}
            />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Times use your browser&apos;s time zone ({Intl.DateTimeFormat().resolvedOptions().timeZone}).
          {form.kind === "birthday" &&
            " For birthday campaigns this is the period during which birthdays can be claimed (e.g. the whole year)."}
        </p>

        {formError && (
          <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
            {formError}
          </p>
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={busy}
            className="h-10 cursor-pointer rounded-lg bg-[#991b1b] px-5 text-xs uppercase tracking-wider text-white hover:bg-[#7f1d1d] disabled:opacity-60"
          >
            {busy ? "Saving…" : editingId ? "Save changes" : "Create campaign"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="h-10 cursor-pointer rounded-lg border border-border px-4 text-xs hover:bg-muted/60"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && (
        <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-2xl border border-border/80 bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60 text-left text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-normal">Campaign</th>
              <th className="px-4 py-3 font-normal">Points</th>
              <th className="px-4 py-3 font-normal">Claim window</th>
              <th className="px-4 py-3 font-normal">Status</th>
              <th className="px-4 py-3 font-normal">Claimed</th>
              <th className="px-4 py-3 text-right font-normal">Action</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  <Loader2 className="inline size-4 animate-spin" />
                </td>
              </tr>
            )}

            {!isLoading && campaigns.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No campaigns yet.
                </td>
              </tr>
            )}

            {campaigns.map((c) => {
              const phase = phaseOf(c);
              return (
                <tr key={c._id} className="border-b border-border/40 last:border-none">
                  <td className="px-4 py-3">
                    <div className="font-medium">{c.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {c.kind === "birthday" ? "Birthday" : "Seasonal"} · valid {c.pointsValidityDays}d
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular-nums">{c.points.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    <div>{formatDateTime(c.startsAt)}</div>
                    <div>→ {formatDateTime(c.endsAt)}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] ${PHASE_STYLE[phase]}`}>
                      {phase}
                    </span>
                  </td>
                  <td className="px-4 py-3 tabular-nums">{(c.claimedCount ?? 0).toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(c)}
                        className="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-muted/60"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={pendingId === c._id}
                        onClick={() => toggleActive(c)}
                        className="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-muted/60 disabled:opacity-50"
                      >
                        {pendingId === c._id ? "..." : c.isActive ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default CampaignsAdmin;
