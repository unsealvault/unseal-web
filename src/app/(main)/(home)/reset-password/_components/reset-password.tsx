"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { FieldValues, SubmitHandler } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import ReusableForm from '@/components/reuse/ReusableForm';
import { FormInput } from '@/components/reuse/form-input';
import { useResetPassword } from '@/hooks/use-auth';

// Must match the API's ResetPasswordInput limits
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;

type Status = 'form' | 'success' | 'invalid';

const ResetPassword = ({ token }: { token?: string }) => {
    const router = useRouter();
    const { reset, isLoading } = useResetPassword();
    const [status, setStatus] = useState<Status>(token ? 'form' : 'invalid');
    const [error, setError] = useState<string | null>(
        token ? null : 'This password reset link is invalid or incomplete.',
    );

    const onSubmit: SubmitHandler<FieldValues> = async (data) => {
        if (!token) return;
        setError(null);

        const password = String(data.password ?? '');
        const confirm = String(data.confirm ?? '');

        if (password.length < PASSWORD_MIN) {
            setError(`Password must be at least ${PASSWORD_MIN} characters.`);
            return;
        }
        if (password.length > PASSWORD_MAX) {
            setError(`Password must be at most ${PASSWORD_MAX} characters.`);
            return;
        }
        if (password !== confirm) {
            setError('Passwords do not match.');
            return;
        }

        try {
            await reset(token, password);
            setStatus('success');
        } catch (err: any) {
            // For an invalid/expired link, offer a way to request a new one; other errors (e.g. rate limit) stay in the form
            const message: string = err?.message || 'Could not reset your password.';
            if (/invalid or has expired/i.test(message)) {
                setError(message);
                setStatus('invalid');
            } else {
                setError(message);
            }
        }
    };

    // On success, go to the login page after 3 seconds
    useEffect(() => {
        if (status !== 'success') return;
        const timer = setTimeout(() => router.push('/login'), 3000);
        return () => clearTimeout(timer);
    }, [status, router]);

    return (
        <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200 transition-colors duration-300">
            {/* Crimson Wax Ambient Glow */}
            <div className="pointer-events-none fixed inset-0 flex justify-center overflow-hidden">
                <div className="w-162.5 h-80 bg-[#991b1b]/10 dark:bg-[#991b1b]/15 blur-[140px] rounded-full" />
            </div>

            <div className="page-pt page-pb relative z-10 w-full max-w-lg mx-auto px-4 sm:px-6 flex-1 flex flex-col justify-center">
                <div className="rounded-2xl border border-border/80 bg-card text-card-foreground p-7 sm:p-9 shadow-xl shadow-black/5 dark:shadow-2xl dark:shadow-black/60 space-y-6">
                    {status === 'form' && (
                        <>
                            <div className="space-y-1.5 text-center">
                                <h1 className="text-2xl font-serif font-medium tracking-tight text-foreground">
                                    Choose a new password
                                </h1>
                                <p className="text-xs sm:text-sm text-muted-foreground font-normal">
                                    Use {PASSWORD_MIN}–{PASSWORD_MAX} characters. You&apos;ll be signed out of all other devices.
                                </p>
                            </div>

                            {error && (
                                <div
                                    role="alert"
                                    className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-rose-300 text-xs text-center font-mono"
                                >
                                    {error}
                                </div>
                            )}

                            <ReusableForm onSubmit={onSubmit} className="space-y-4">
                                <FormInput
                                    name="password"
                                    label="New password"
                                    type="password"
                                    required
                                    autoComplete="new-password"
                                    placeholder="••••••••••••"
                                />
                                <FormInput
                                    name="confirm"
                                    label="Confirm new password"
                                    type="password"
                                    required
                                    autoComplete="new-password"
                                    placeholder="••••••••••••"
                                />

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-11 text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-lg shadow-[#991b1b]/25 transition-all cursor-pointer"
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="size-3.5 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                                            Updating...
                                        </span>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            <span>Reset Password</span>
                                            <ArrowRight className="size-3.5 text-rose-200" />
                                        </span>
                                    )}
                                </Button>
                            </ReusableForm>
                        </>
                    )}

                    {status === 'success' && (
                        <div className="space-y-4 text-center">
                            <CheckCircle2 className="mx-auto size-10 text-emerald-500" />
                            <h1 className="text-2xl font-serif font-medium tracking-tight">Password updated</h1>
                            <p className="text-[13px] text-muted-foreground font-normal">
                                Your password has been reset. Redirecting you to log in...
                            </p>
                            <Link
                                href="/login"
                                className="flex w-full h-11 items-center justify-center text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white transition-colors"
                            >
                                Log In Now
                            </Link>
                        </div>
                    )}

                    {status === 'invalid' && (
                        <div className="space-y-4 text-center">
                            <XCircle className="mx-auto size-10 text-rose-500" />
                            <h1 className="text-2xl font-serif font-medium tracking-tight">Link not valid</h1>
                            <p className="text-[13px] text-muted-foreground font-normal">{error}</p>
                            <p className="text-[12px] text-muted-foreground">
                                Reset links expire after 1 hour and work only once.
                            </p>
                            <Link
                                href="/forgot-password"
                                className="flex w-full h-11 items-center justify-center text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white transition-colors"
                            >
                                Request a New Link
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
