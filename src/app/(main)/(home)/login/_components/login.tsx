"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useUser } from '@/providers/user.provider';
import { FieldValues, SubmitHandler } from "react-hook-form";
import ReusableForm from '@/components/reuse/ReusableForm';
import { FormInput } from '@/components/reuse/form-input';
import { useLogin, useResendVerification } from '@/hooks/use-auth';
import { TurnstileWidget } from '@/components/turnstile-widget';
import { GoogleLoginSection } from '@/components/google-login-button';

type LoginPageProps = {
    redirect?: string;
};


const LoginPage = ({ redirect }: LoginPageProps) => {
    const router = useRouter();

    const [isMagicLink, setIsMagicLink] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);

    const { login, isLoading } = useLogin();
    const { resend, isLoading: isResending } = useResendVerification();
    const { refetchUser } = useUser();


    const onSubmit: SubmitHandler<FieldValues> = async (data) => {
        setError(null);
        setUnverifiedEmail(null);

        try {
            const res = await login(data.email, data.password);

            if (res?.login?.success) {
                await refetchUser();

                const target = redirect || "/";
                router.push(target);
                router.refresh();
            }
        } catch (err: any) {
            // If the email isn't verified, show the resend option
            if (err?.code === 'EMAIL_NOT_VERIFIED') {
                setUnverifiedEmail(String(data.email).trim().toLowerCase());
            }
            console.error("Login Error:", err);
        }
    };

    const handleResend = async () => {
        if (!unverifiedEmail) return;
        try {
            await resend(unverifiedEmail);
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

                    {/* Header */}
                    <div className="space-y-1.5 text-center">
                        <h1 className="text-2xl font-serif font-medium tracking-tight text-foreground">
                            Welcome Back
                        </h1>
                        <p className="text-xs sm:text-sm text-muted-foreground font-normal">
                            Log in to read and manage your future letters.
                        </p>
                    </div>

                    {/* Error Notice */}
                    {error && (
                        <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-rose-300 text-xs text-center font-mono">
                            {error}
                        </div>
                    )}

                    {/* Email not verified notice */}
                    {unverifiedEmail && (
                        <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300 text-xs text-center space-y-2">
                            <p>Your email address isn&apos;t verified yet. Please check your inbox for the verification link.</p>
                            <button
                                type="button"
                                onClick={handleResend}
                                disabled={isResending}
                                className="font-medium underline underline-offset-2 disabled:opacity-60 cursor-pointer"
                            >
                                {isResending ? 'Sending...' : 'Resend verification email'}
                            </button>
                        </div>
                    )}

                    <GoogleLoginSection redirect={redirect} />

                    {/* Login Method Switcher */}
                    {/* <div className="flex p-1 bg-muted/60 rounded-lg border border-border/60 text-xs font-medium">
                        <button
                            type="button"
                            onClick={() => setIsMagicLink(false)}
                            className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer ${!isMagicLink ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Password
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsMagicLink(true)}
                            className={`flex-1 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${isMagicLink ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            <Sparkles className="size-3 text-[#991b1b] dark:text-rose-400" />
                            <span>Email Link</span>
                        </button>
                    </div> */}

                    <ReusableForm onSubmit={onSubmit}>
                        <div className="space-y-4">
                            <FormInput
                                name="email"
                                label="Email"
                                type="email"
                                required
                                placeholder="name@gmail.com"
                            />

                            {!isMagicLink && (
                                <div className="space-y-2">
                                    <FormInput
                                        name="password"
                                        label="Password"
                                        type="password"
                                        required
                                        placeholder="••••••••••••"
                                    />

                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                                            {/* Label is handled inside FormInput; kept here so the forgot-password link stays positioned */}
                                        </span>
                                        <Link
                                            href="/forgot-password"
                                            className="py-2 text-[11px] text-muted-foreground hover:text-[#991b1b] dark:hover:text-rose-400 transition-colors"
                                        >
                                            Forgot password ?
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <TurnstileWidget className="flex justify-center" />

                        <div>
                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-11 text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-lg shadow-[#991b1b]/25 transition-all cursor-pointer"
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="size-3.5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                                        Logging In...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        <span>{isMagicLink ? 'Send Login Link' : 'Log In'}</span>
                                        <ArrowRight className="size-3.5 text-rose-200" />
                                    </span>
                                )}
                            </Button>
                        </div>
                    </ReusableForm>

                    {/* Footer Card */}
                    <div className="pt-2 border-t border-border/60 text-center space-y-2.5">
                        <p className="text-xs text-muted-foreground">
                            Don&apos;t have an account?{' '}
                            <Link href="/register" className="text-[#991b1b] dark:text-rose-400 font-medium hover:underline">
                                Create Account
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default LoginPage;