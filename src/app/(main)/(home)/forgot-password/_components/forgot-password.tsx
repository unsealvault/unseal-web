"use client";
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MailCheck } from 'lucide-react';
import { FieldValues, SubmitHandler } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import ReusableForm from '@/components/reuse/ReusableForm';
import { FormInput } from '@/components/reuse/form-input';
import { TurnstileWidget } from '@/components/turnstile-widget';
import { useRequestPasswordReset } from '@/hooks/use-auth';

const ForgotPassword = () => {
    const { requestReset, isLoading } = useRequestPasswordReset();
    const [sentTo, setSentTo] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FieldValues> = async (data) => {
        const email = String(data.email).trim().toLowerCase();
        try {
            await requestReset(email);
            setSentTo(email);
        } catch {
            /* Toast is already shown in the hook */
        }
    };

    return (
        <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
            {/* Crimson Wax Ambient Glow */}
            <div className="pointer-events-none fixed inset-0 flex justify-center overflow-hidden">
                <div className="w-162.5 h-80 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[140px] rounded-full" />
            </div>

            <div className="page-pt page-pb relative z-10 w-full max-w-lg mx-auto px-4 sm:px-6 flex-1 flex flex-col justify-center">
                <div className="rounded-2xl border border-border/80 bg-card text-card-foreground p-7 sm:p-9 shadow-xl shadow-black/5 dark:shadow-2xl dark:shadow-black/60 space-y-6">
                    {sentTo ? (
                        <div className="space-y-4 text-center">
                            <MailCheck className="mx-auto size-10 text-emerald-500" />
                            <h1 className="text-2xl font-serif font-medium tracking-tight">Check your inbox</h1>
                            <p className="text-[13px] text-muted-foreground font-normal">
                                If an account exists for <span className="font-medium text-foreground">{sentTo}</span>,
                                we&apos;ve sent a link to reset your password. It expires in 1 hour.
                            </p>
                            <p className="text-[12px] text-muted-foreground">
                                Nothing there? Check your spam folder, or{' '}
                                <button
                                    type="button"
                                    onClick={() => setSentTo(null)}
                                    className="underline underline-offset-2 cursor-pointer hover:text-foreground"
                                >
                                    try again
                                </button>
                                .
                            </p>
                            <Link
                                href="/login"
                                className="flex w-full h-11 items-center justify-center text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white transition-colors"
                            >
                                Back to Log In
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-1.5 text-center">
                                <h1 className="text-2xl font-serif font-medium tracking-tight text-foreground">
                                    Forgot your password?
                                </h1>
                                <p className="text-xs sm:text-sm text-muted-foreground font-normal">
                                    Enter your email and we&apos;ll send you a link to choose a new one.
                                </p>
                            </div>

                            <ReusableForm onSubmit={onSubmit} className="space-y-4">
                                <FormInput
                                    name="email"
                                    label="Email"
                                    type="email"
                                    required
                                    placeholder="name@gmail.com"
                                />

                                <TurnstileWidget className="flex justify-center" />

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-11 text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-lg shadow-[#991b1b]/25 transition-all cursor-pointer"
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="size-3.5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                                            Sending...
                                        </span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            <span>Send Reset Link</span>
                                            <ArrowRight className="size-3.5 text-rose-200" />
                                        </span>
                                    )}
                                </Button>
                            </ReusableForm>

                            <div className="pt-2 border-t border-border/60 text-center">
                                <p className="text-xs text-muted-foreground">
                                    Remembered it?{' '}
                                    <Link href="/login" className="text-[#991b1b] dark:text-rose-400 font-medium hover:underline">
                                        Log In
                                    </Link>
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
