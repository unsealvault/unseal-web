'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Gift, MailCheck } from 'lucide-react';
import { FieldValues, SubmitHandler } from 'react-hook-form'; 
import ReusableForm from '@/components/reuse/ReusableForm';
import { useRegister, useResendVerification } from '@/hooks/use-auth';
import { FormInput } from '@/components/reuse/form-input';
import { TurnstileWidget } from '@/components/turnstile-widget';
import { GoogleLoginSection } from '@/components/google-login-button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    captureReferralFromUrl,
    clearStoredReferralCode,
    sanitizeReferralCode,
    storeReferralCode,
} from '@/lib/referral';

const RESEND_COOLDOWN_SECONDS = 60;

const Register = () => {
    const [error, setError] = useState<string | null>(null);
    const [sentTo, setSentTo] = useState<string | null>(null);
    const [cooldown, setCooldown] = useState(0);
    // Referral code (optional): auto-filled from a ?ref=CODE link; users can also type it
    const [referralCode, setReferralCode] = useState('');
    const { register, isLoading } = useRegister();
    const { resend, isLoading: isResending } = useResendVerification();

    useEffect(() => {
        setReferralCode(captureReferralFromUrl());
    }, []);

    // Countdown for the resend button (backend has a 60s cooldown)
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
            const code = sanitizeReferralCode(referralCode);
            // Remember the code so it also works with Google sign-in; cleared after a successful signup
            if (code) storeReferralCode(code);
            const result = await register(name, email, password, code || undefined);

            // Signup no longer logs in; show the "check your email" screen
            if (result?.success) {
                clearStoredReferralCode();
                setSentTo(email.trim().toLowerCase());
                setCooldown(RESEND_COOLDOWN_SECONDS);
            }
        } catch (err: any) {
            // Toast is already shown in the hook; also show it above the form here
            setError(err?.message || 'Registration failed.');
        }
    };

    const handleResend = async () => {
        if (!sentTo || cooldown > 0) return;
        try {
            await resend(sentTo);
            setCooldown(RESEND_COOLDOWN_SECONDS);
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

            {/* Main Container */}
            <div className="page-pt page-pb relative z-10 w-full max-w-lg mx-auto px-4 sm:px-6 flex-1 flex flex-col justify-center">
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
                                <p className="text-[13px] text-muted-foreground font-normal">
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
                        <p className="text-[13px] text-muted-foreground font-normal">
                            Store, protect, and track all your scheduled letters in one place.
                        </p>
                    </div>

                    {/* Error Notice */}
                    {error && (
                        <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-rose-300 text-xs text-center font-mono">
                            {error}
                        </div>
                    )}

                    <GoogleLoginSection />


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

                        <div className="space-y-1.5 pt-4">
                            <Label
                                htmlFor="referralCode"
                                className="block text-[11px] font-mono font-normal uppercase tracking-wider text-muted-foreground"
                            >
                                Referral code <span className="normal-case">(optional)</span>
                            </Label>
                            <Input
                                id="referralCode"
                                value={referralCode}
                                onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                                placeholder="e.g. K7M2QX9A"
                                maxLength={32}
                                autoComplete="off"
                                className="h-11 font-mono tracking-wider uppercase"
                            />
                            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                <Gift className="size-3.5 text-[#991b1b] dark:text-rose-400" />
                                Have a friend&apos;s code? You both get bonus points after you verify your email.
                            </p>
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

                    <p className="text-[11px] text-center text-muted-foreground pt-3">
                        By creating an account you agree to our{' '}
                        <Link href="/terms" className="underline underline-offset-2">Terms</Link> and{' '}
                        <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
                    </p>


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
        </div>
    );
};

export default Register;