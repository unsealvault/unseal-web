// src/app/contact/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler } from "react-hook-form";
import {
  Mail,
  CreditCard,
  Send,
  CheckCircle2,
  ArrowLeft,
  Clock,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ReusableForm from "@/components/reuse/ReusableForm"; 
import { FormSelect } from "@/components/reuse/form-select";
import { FormTextarea } from "@/components/reuse/form-textarea";
import { useContact } from "@/hooks/use-contact";
import { FormInput } from "@/components/reuse/form-input"; 
import { TurnstileWidget } from "@/components/turnstile-widget";

const TOPICS = [
  "General Support",
  "Billing & Refunds",
  "Privacy & Data",
  "Abuse / Legal Report",
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address"),
  topic: z.enum(TOPICS),
  orderId: z.string().trim().max(100, "Order ID is too long").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be under 5000 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

const TOPIC_OPTIONS = TOPICS.map((t) => ({ label: t, value: t }));

const ContactPage = () => {
  const { sendMessage, isLoading } = useContact();
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    ticketId?: string;
  } | null>(null);

  const onSubmit: SubmitHandler<ContactValues> = async (data) => {
    const res = await sendMessage(data);
    if (res?.success) {
      setSubmitted({
        name: data.name,
        email: data.email,
        ticketId: res.ticketId,
      });
    }
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
      {/* Subtle Dual Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-140 h-65 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[130px] rounded-full" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between border-b border-border/70">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#991b1b] opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#991b1b] shadow-[0_0_10px_#991b1b]" />
          </span>
          <span className="font-serif text-sm tracking-[0.22em] text-foreground uppercase">
            UNSEAL
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>RETURN TO VAULT</span>
        </Link>
      </header>

      {/* Main Split Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 flex-1">
        {/* Title Row */}
        <div className="max-w-2xl mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#991b1b] dark:text-rose-400">
            <span>Direct Dispatch</span>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground">24–48h Response</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-foreground">
            Get in Touch
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
            Questions about time-locked capsules, letter encryption, or a
            payment/refund for an Extended Capsule letter? Send a note directly to
            our desk.
          </p>
        </div>

        {/* Asymmetric Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Message Composer (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-10 px-4 text-center space-y-4">
                <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-serif text-2xl font-normal text-foreground">
                    Dispatch Logged
                  </h2>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Thank you,{" "}
                    <strong className="text-foreground">{submitted.name}</strong>.
                    We&apos;ll reply to{" "}
                    <span className="font-mono text-foreground">
                      {submitted.email}
                    </span>{" "}
                    within 24–48 hours.
                  </p>
                  {submitted.ticketId && (
                    <p className="text-[11px] font-mono text-muted-foreground">
                      REFERENCE:{" "}
                      <span className="text-foreground">{submitted.ticketId}</span>
                    </p>
                  )}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSubmitted(null)}
                  className="h-9 px-4 text-xs font-mono cursor-pointer"
                >
                  NEW MESSAGE
                </Button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-border/60 pb-4">
                  <h2 className="font-serif text-xl font-normal text-foreground">
                    Write a Message
                  </h2> 
                </div>

                <ReusableForm<ContactValues>
                  onSubmit={onSubmit}
                  resolver={zodResolver(contactSchema)}
                  defaultValues={{
                    name: "",
                    email: "",
                    topic: "General Support",
                    orderId: "",
                    message: "",
                  }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                      name="name"
                      label="Name"
                      required
                      placeholder="Your name"
                      className="dark:bg-transparent"
                    />
                    <FormInput
                      name="email"
                      label="Email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="dark:bg-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormSelect
                      name="topic"
                      label="Category"
                      options={TOPIC_OPTIONS}
                      className="dark:bg-transparent"
                    />
                    <FormInput
                      name="orderId"
                      label="Order ID (Optional)"
                      placeholder="ord_..."
                      className="dark:bg-transparent"
                    />
                  </div>

                  <FormTextarea
                    name="message"
                    label="Message"
                    required 
                    placeholder="Share your question, order reference, or request..."
                    className="min-h-30 sm:min-h-37.5 dark:bg-transparent"
                  />

                  <TurnstileWidget />

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto h-10 px-6 gap-2 text-xs sm:text-sm rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <span className="size-3.5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="size-3.5" />
                        <span>Send Dispatch</span>
                      </>
                    )}
                  </Button>
                </ReusableForm>
              </div>
            )}
          </div>

          {/* Right: Structured Channels & Paddle Info (5 cols) */}
          <aside className="lg:col-span-5 space-y-5">
            {/* Mailboxes */}
            <div className="rounded-2xl border border-border/80 bg-card/60 p-6 space-y-4">
              <h2 className="font-serif text-lg font-normal text-foreground">
                Direct Channels
              </h2>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#991b1b] dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Support & Billing</p>
                    <a
                      href="mailto:support@unsealme.com"
                      className="font-mono text-foreground underline underline-offset-4 hover:text-[#991b1b] dark:hover:text-rose-400"
                    >
                      support@unsealme.com
                    </a>
                  </div>
                </div>

               

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#991b1b] dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Turnaround</p>
                    <p className="text-foreground font-medium">
                      24–48 hours (1–2 business days)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operator & Address */}
            <div className="rounded-2xl border border-border/80 bg-card/60 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#991b1b] dark:text-rose-400" />
                <h2 className="font-serif text-lg font-normal text-foreground">
                  Address & Contact
                </h2>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground leading-relaxed"> 
                <p>
                  <strong className="text-foreground font-medium">Address:</strong>{" "}
                  <span className="font-mono text-foreground">
                    Cuet, Raozan, Chattogram, Bangladesh.
                  </span>
                </p>
                <p>
                  <strong className="text-foreground font-medium">Contact:</strong>{" "}
                  <span className="font-mono text-foreground">
                    +88 01851 363745
                  </span>
                </p>
              </div>
            </div>

            {/* Merchant of Record Note */}
            <div className="rounded-2xl border border-border/80 bg-muted/30 p-5 space-y-2.5 text-xs text-muted-foreground leading-relaxed">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <CreditCard className="w-4 h-4 text-[#991b1b] dark:text-rose-400" />
                <span>Merchant of Record (Paddle)</span>
              </div>
              <p>
                Payments on UnSeal are processed by{" "}
                <strong className="text-foreground font-medium">Paddle</strong>.
                Review our{" "}
                <Link
                  href="/refund"
                  className="underline underline-offset-4 text-foreground hover:text-[#991b1b] dark:hover:text-rose-400"
                >
                  Refund Policy
                </Link>
                ,{" "}
                <Link
                  href="/terms"
                  className="underline underline-offset-4 text-foreground hover:text-[#991b1b] dark:hover:text-rose-400"
                >
                  Terms
                </Link>
                , and{" "}
                <Link
                  href="/privacy"
                  className="underline underline-offset-4 text-foreground hover:text-[#991b1b] dark:hover:text-rose-400"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;