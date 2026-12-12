// app/not-found.tsx - Global 404 page (Next.js returns the 404 status automatically).
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Page Not Found — UnSeal",
  robots: { index: false, follow: false },
};

const NotFound = () => {
  return (
    <div>
      <Navbar />
      <main className="relative flex min-h-screen flex-col bg-background text-foreground selection:bg-[#991b1b]/20 selection:text-[#991b1b] dark:selection:bg-[#991b1b]/40 dark:selection:text-rose-200">
        {/* Crimson ambient glow */}
        <div className="pointer-events-none absolute inset-0 flex justify-center overflow-hidden">
          <div className="h-80 w-162.5 rounded-full bg-[#991b1b]/10 blur-[140px] dark:bg-[#991b1b]/15" />
        </div>

        <div className="page-pt page-pb relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 sm:px-6">
          <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-7 text-center text-card-foreground shadow-xl shadow-black/5 dark:shadow-2xl dark:shadow-black/60 sm:p-9">
            {/* Sealed icon */}
            <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-[#991b1b]/30 bg-[#991b1b]/10 text-[#991b1b] dark:text-rose-400">
              <Lock className="size-6" />
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#991b1b] dark:text-rose-400">
                Error 404
              </p>
              <h1 className="font-serif text-6xl font-normal tracking-tight sm:text-7xl">404</h1>
              <h2 className="font-serif text-xl font-medium tracking-tight">
                This page could not be found.
              </h2>
              <p className="text-[13px] font-normal leading-relaxed text-muted-foreground">
                Like a letter addressed to the wrong date, this page is not here. It may have
                been moved, or the link may be mistyped.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#991b1b] text-xs font-medium uppercase tracking-wider text-white shadow-lg shadow-[#991b1b]/25 transition-colors hover:bg-[#7f1d1d]"
              >
                <ArrowLeft className="size-4" />
                Back to Home
              </Link>
              <Link
                href="/contact"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:bg-muted"
              >
                <Mail className="size-4" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
