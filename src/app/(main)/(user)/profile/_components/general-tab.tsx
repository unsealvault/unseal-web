"use client";

import { useState } from "react";
import { Loader2, Mail, Save, Sparkles } from "lucide-react";
import { toast } from "@/lib/toast";
import { useUpdateProfile } from "@/hooks/use-user";
import { getGraphQLErrorMessage } from "@/lib/graphql-error";
import { useUser } from "@/providers/user.provider";
import type { IUserProfile } from "@/types";
import {
  cardClass,
  errorTextClass,
  inputClass,
  inputWithIconClass,
  labelClass,
} from "./styles";

// Must match the API limits (PROFILE_LIMITS)
const NAME_MAX = 60;
const PEN_NAME_MAX = 40;
const BIO_MAX = 280;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Default shown (and saved) when the user has no pen name
const DEFAULT_PEN_NAME = "Anonymous";

interface FormState {
  name: string;
  penName: string;
  backupEmail: string;
  bio: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const toForm = (p: Pick<IUserProfile, "name" | "penName" | "backupEmail" | "bio">): FormState => ({
  name: p.name ?? "",
  penName: p.penName?.trim() || DEFAULT_PEN_NAME,
  backupEmail: p.backupEmail ?? "",
  bio: p.bio ?? "",
});

function validate(form: FormState, primaryEmail: string): FormErrors {
  const errors: FormErrors = {};
  const name = form.name.trim();
  const backup = form.backupEmail.trim().toLowerCase();

  if (!name) errors.name = "Display name is required.";
  else if (name.length > NAME_MAX)
    errors.name = `Display name must be at most ${NAME_MAX} characters.`;

  if (form.penName.trim().length > PEN_NAME_MAX)
    errors.penName = `Pen name must be at most ${PEN_NAME_MAX} characters.`;

  if (backup) {
    if (!EMAIL_RE.test(backup)) errors.backupEmail = "Enter a valid email address.";
    else if (backup === primaryEmail.toLowerCase())
      errors.backupEmail = "Backup email must be different from your primary email.";
  }

  if (form.bio.trim().length > BIO_MAX)
    errors.bio = `Bio must be at most ${BIO_MAX} characters.`;

  return errors;
}

export function GeneralTab({ profile }: { profile: IUserProfile }) {
  const [form, setForm] = useState<FormState>(() => toForm(profile));
  const [errors, setErrors] = useState<FormErrors>({});
  const { updateProfile, isLoading } = useUpdateProfile();
  const { refetchUser } = useUser();

  // `profile` comes live from the Apollo cache; after save it updates and isDirty resets itself
  const saved = toForm(profile);
  const isDirty = (Object.keys(form) as (keyof FormState)[]).some(
    (key) => form[key].trim() !== saved[key],
  );

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !isDirty) return;

    const found = validate(form, profile.email);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      // Sending an empty string clears that field on the server
      const updated = await updateProfile({
        name: form.name.trim(),
        penName: form.penName.trim(),
        backupEmail: form.backupEmail.trim(),
        bio: form.bio.trim(),
      });
      // Show the server-normalized values in the form (e.g. lowercased backup email)
      if (updated) setForm(toForm(updated));
      // Update the navbar name/avatar immediately
      void refetchUser();
      toast.success("Profile details updated successfully.");
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err, "Could not update your profile."));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`${cardClass} p-6 sm:p-8 space-y-6`}>
      <div>
        <h2 className="text-lg font-medium text-zinc-900 dark:text-white">
          Profile Details & Pen Name
        </h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-400 mt-1">
          Your pen name appears when you share a letter to the public archive.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="displayName" className={labelClass}>
            Display Name
          </label>
          <input
            id="displayName"
            type="text"
            value={form.name}
            maxLength={NAME_MAX}
            onChange={(e) => setField("name", e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className={errorTextClass}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="penName" className={labelClass}>
            Public Pen Name
          </label>
          <div className="relative">
            <Sparkles className="w-4 h-4 text-rose-500/80 dark:text-rose-400/70 absolute left-3.5 top-3" />
            <input
              id="penName"
              type="text"
              value={form.penName}
              maxLength={PEN_NAME_MAX}
              onChange={(e) => setField("penName", e.target.value)}
              placeholder="Anonymous"
              className={inputWithIconClass}
            />
          </div>
          {errors.penName && <p className={errorTextClass}>{errors.penName}</p>}
        </div>

        <div>
          <label htmlFor="primaryEmail" className={labelClass}>
            Primary Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-500 absolute left-3.5 top-3" />
            <input
              id="primaryEmail"
              type="email"
              value={profile.email}
              disabled
              readOnly
              className={inputWithIconClass}
            />
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-500 mt-1.5">
            This is your login email, so it can&apos;t be changed here.
          </p>
        </div>

        <div>
          <label htmlFor="backupEmail" className={labelClass}>
            Backup Email
          </label>
          <input
            id="backupEmail"
            type="email"
            value={form.backupEmail}
            onChange={(e) => setField("backupEmail", e.target.value)}
            placeholder="long-term-contact@example.com"
            className={inputClass}
          />
          {errors.backupEmail ? (
            <p className={errorTextClass}>{errors.backupEmail}</p>
          ) : (
            <p className="text-[11px] text-zinc-600 dark:text-zinc-500 mt-1.5">
              Helpful for long-horizon letters if your primary address changes over time.
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="bio" className={labelClass}>
          Bio
        </label>
        <textarea
          id="bio"
          rows={3}
          value={form.bio}
          maxLength={BIO_MAX}
          onChange={(e) => setField("bio", e.target.value)}
          className={`${inputClass} resize-none`}
        />
        <div className="flex justify-between mt-1.5">
          {errors.bio ? (
            <p className="text-[11px] text-rose-600 dark:text-rose-400">{errors.bio}</p>
          ) : (
            <span />
          )}
          <span className="text-[11px] text-zinc-600 dark:text-zinc-500">
            {form.bio.length}/{BIO_MAX}
          </span>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-end gap-3">
        {isDirty && !isLoading && (
          <button
            type="button"
            onClick={() => {
              setForm(toForm(profile));
              setErrors({});
            }}
            className="text-sm text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 cursor-pointer"
          >
            Discard
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading || !isDirty}
          className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-6 py-2.5 rounded-xl shadow-[0_0_20px_rgba(225,29,72,0.3)] transition cursor-pointer"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isLoading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
