"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { useVerifyEmail } from '@/hooks/use-auth';

type Status = 'loading' | 'success' | 'error';

const VerifyEmail = ({ token }: { token?: string }) => {
    const router = useRouter();
    const { verify } = useVerifyEmail();
    const [status, setStatus] = useState<Status>(token ? 'loading' : 'error');
    const [message, setMessage] = useState<string>(
        token ? '' : 'This verification link is invalid or incomplete.',
    );

    // A token can only be used once. React Strict Mode (dev) runs the effect twice,
    // so the second call returned "invalid" — a ref ensures a single call.
    const hasRun = useRef(false);

    useEffect(() => {
        if (!token || hasRun.current) return;
        hasRun.current = true;

        verify(token)
            .then((res) => {
                setMessage(res.message);
                setStatus('success');
            })
            .catch((err: any) => {
                setMessage(err?.message || 'This verification link is invalid or has expired.');
                setStatus('error');
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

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
                <div className="rounded-2xl border border-border/80 bg-card text-card-foreground p-7 sm:p-9 shadow-xl shadow-black/5 dark:shadow-2xl dark:shadow-black/60 space-y-6 text-center">

                    {status === 'loading' && (
                        <div className="space-y-3">
                            <Loader2 className="mx-auto size-10 animate-spin text-[#991b1b] dark:text-rose-400" />
                            <h1 className="text-2xl font-serif font-medium tracking-tight">Verifying your email...</h1>
                            <p className="text-[13px] text-muted-foreground font-normal">Please wait a moment.</p>
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="space-y-4">
                            <CheckCircle2 className="mx-auto size-10 text-emerald-500" />
                            <h1 className="text-2xl font-serif font-medium tracking-tight">Email verified</h1>
                            <p className="text-[13px] text-muted-foreground font-normal">
                                {message} Redirecting you to log in...
                            </p>
                            <Link
                                href="/login"
                                className="flex w-full h-11 items-center justify-center text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white transition-colors"
                            >
                                Log In Now
                            </Link>
                        </div>
                    )}

                    {status === 'error' && (
                        <div className="space-y-4">
                            <XCircle className="mx-auto size-10 text-rose-500" />
                            <h1 className="text-2xl font-serif font-medium tracking-tight">Verification failed</h1>
                            <p className="text-[13px] text-muted-foreground font-normal">{message}</p>
                            <p className="text-[12px] text-muted-foreground">
                                Log in with your email and password to request a new verification link.
                            </p>
                            <Link
                                href="/login"
                                className="flex w-full h-11 items-center justify-center text-xs tracking-wider uppercase font-medium rounded-lg bg-[#991b1b] hover:bg-[#7f1d1d] text-white transition-colors"
                            >
                                Go to Log In
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerifyEmail;
