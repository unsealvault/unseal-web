'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, MailCheck, ShieldCheck } from 'lucide-react';
import { FieldValues, SubmitHandler } from 'react-hook-form'; 
import ReusableForm from '@/components/reuse/ReusableForm';
import { useRegister, useResendVerification } from '@/hooks/use-auth';
import { FormInput } from '@/components/reuse/form-input';
import { TurnstileWidget } from '@/components/turnstile-widget';
import { GoogleLoginSection } from '@/components/google-login-button';

const RESEND_COOLDOWN_SECONDS = 60;

const Register = () => {
    const [error, setError] = useState<string | null>(null);
    const [sentTo, setSentTo] = useState<string | null>(null);
    const [cooldown, setCooldown] = useState(0);
    const { register, isLoading } = useRegister();
    const { resend, isLoading: isResending } = useResendVerification();

    // resend বাটনের countdown (backend-এ 60s cooldown আছে)
    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    const onSubmit: SubmitHandler<FieldValues> = async (data) => {
        setError(null);

        const { name, email, password, confirmPassword } = data;

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            const result = await register(name, email, password);

            // সাইন-আপে আর লগইন হয় না; ইউজারকে "ইমেইল চেক করো" স্ক্রিন দেখানো হবে
            if (result?.success) {
                setSentTo(email.trim().toLowerCase());
                setCooldown(RESEND_COOLDOWN_SECONDS);
            }
        } catch (err: any) {
            // toast hook-এই দেখানো হয়েছে; এখানে ফর্মের উপরেও দেখাচ্ছি
            setError(err?.message || 'Registration failed.');
        }
    };

    const handleResend = async () => {
        if (!sentTo || cooldown > 0) return;
        try {
            await resend(sentTo);
            setCooldown(RESEND_COOLDOWN_SECONDS);
        } catch {
            /* toast hook-এই দেখানো হয়েছে */
        }
    };

    return (
        <main className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
            {/* Crimson Wax Ambient Glow */}
            <div className="pointer-events-none fixed inset-0 flex justify-center overflow-hidden">
                <div className="w-162.5 h-80 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[140px] rounded-full" />
            </div>

            {/* Main Container */}
            <div className="relative z-10 w-full max-w-lg mx-auto px-4 pt-32 pb-20 flex-1 flex flex-col justify-center">
                <div className="rounded-2xl border border-border/80 bg-card text-card-foreground p-7 sm:p-9 shadow-xl shadow-black/5 dark:shadow-2xl dark:shadow-black/60 space-y-6">
                    {sentTo ? (
                        <div className="space-y-5 text-center">
                            <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-[#991b1b]/20 bg-[#991b1b]/5">
                                <MailCheck className="size-6 text-[#991b1b] dark:text-rose-400" />
                            </div>
                            <div className="space-y-1.5">
                                <h1 className="text-2xl font-serif font-medium tracking-tight text-foreground">
                                    Check your email
                                </h1>
                                <p className="text-[13px] text-muted-foreground font-light">
                                    We sent a verification link to{' '}
                                    <span className="font-medium text-foreground">{sentTo}</span>.
                                    Click it to activate your account. The link expires in 24 hours.
                                </p>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleResend}
                                disabled={isResending || cooldown > 0}
                                className="w-full h-11 text-xs tracking-wider uppercase font-medium rounded-lg cursor-pointer"
                            >
                                {isResending
                                    ? 'Sending...'
                                    : cooldown > 0
                                        ? `Resend email in ${cooldown}s`
                                        : 'Resend verification email'}
                            </Button>

                            <p className="text-[11px] text-muted-foreground">
                                Didn&apos;t get it? Check your spam folder, or{' '}
                                <button
                                    type="button"
                                    onClick={() => setSentTo(null)}
                                    className="text-[#991b1b] dark:text-rose-400 hover:underline cursor-pointer"
                                >
                                    use a different email
                                </button>
                                .
                            </p>

                            <div className="pt-2 border-t border-border/60">
                                <Link href="/login" className="text-xs text-[#991b1b] dark:text-rose-400 font-medium hover:underline">
                                    Back to Log In
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>

                    {/* Header */}
                    <div className="space-y-1.5 text-center">
                        <h1 className="text-2xl font-serif font-medium tracking-tight text-foreground">
                            Create Account
                        </h1>
                        <p className="text-[13px] text-muted-foreground font-light">
                            Store, protect, and track all your scheduled letters in one place.
                        </p>
                    </div>

                    {/* Error Notice */}
                    {error && (
                        <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-rose-300 text-xs text-center font-mono">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <ReusableForm onSubmit={onSubmit}>
                        <div className="space-y-4">
                            <FormInput
                                name="name"
                                label="Full Name"
                                type="text"
                                required
                                placeholder="John Doe"
                            />

                            <FormInput
                                name="email"
                                label="Email"
                                type="email"
                                required
                                placeholder="name@gmail.com"
                            />

                            <FormInput
                                name="password"
                                label="Password"
                                type="password"
                                required
                                placeholder="At least 8 characters"
                            />

                            <FormInput
                                name="confirmPassword"
                                label="Confirm Password"
                                type="password"
                                required
                                placeholder="Repeat your password"
                            />
                        </div>

                        <TurnstileWidget className="flex justify-center pt-4" />

                        <div className="pt-4">
                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-11 text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-lg shadow-[#991b1b]/25 transition-all cursor-pointer"
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="size-3.5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                                        Creating Account...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        <span>Create Account</span>
                                        <ArrowRight className="size-3.5 text-rose-200" />
                                    </span>
                                )}
                            </Button>
                        </div>
                    </ReusableForm>

                    <GoogleLoginSection />

                    {/* Footer Card */}
                    <div className="pt-2 border-t border-border/60 text-center space-y-2.5">
                        <p className="text-xs text-muted-foreground">
                            Already have an account?{' '}
                            <Link href="/login" className="text-[#991b1b] dark:text-rose-400 font-medium hover:underline">
                                Log In
                            </Link>
                        </p>
                    </div>
                        </>
                    )}
                </div>
            </div>
        </main>
    );
};

export default Register;