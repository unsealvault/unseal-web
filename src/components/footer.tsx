// components/footer.tsx (column layout)
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import UnsealLogo from "./UnsealLogo";

const COLUMNS = [
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms of Service" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/refund", label: "Refund Policy" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/unsealme",
    label: "Facebook",
    path: "M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.41h3.128V8.797c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.296h-3.12V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z",
  },
  {
    href: "https://x.com/Unsealme",
    label: "X (Twitter)",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    href: "https://www.youtube.com/@unsealme",
    label: "YouTube",
    path: "M23.498 6.186a2.994 2.994 0 0 0-2.11-2.11C19.677 3.5 12 3.5 12 3.5s-7.677 0-9.388.576a2.994 2.994 0 0 0-2.11 2.11C0 7.898 0 12 0 12s0 4.102.502 5.814a2.994 2.994 0 0 0 2.11 2.11C4.323 20.5 12 20.5 12 20.5s7.677 0 9.388-.576a2.994 2.994 0 0 0 2.11-2.11C24 16.102 24 12 24 12s0-4.102-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export function Footer() {
  const pathname = usePathname();

  // Active when on the link's page or any page below it
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <footer className="relative w-full overflow-hidden border-t border-border/40 bg-background text-foreground transition-colors duration-300">
      {/* Soft red glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-red-300/20 blur-[100px] dark:bg-red-950/20"
      />

      <div className="page-container relative pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-6">
            <Link href="/" className="inline-flex items-center gap-3.5 transition-opacity duration-200 hover:opacity-80">
              <div className="relative size-12">
                <UnsealLogo />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-[#991b1b] dark:text-rose-500">
                UnSeal
              </span>
            </Link>

            <p className="mt-4 max-w-sm font-serif text-sm italic leading-relaxed text-muted-foreground">
              Written for tomorrow. Write what matters today, open it when the
              time is right.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#991b1b]/40 hover:text-[#991b1b] dark:hover:text-rose-400"
                >
                  <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="col-span-1 md:col-span-3"
            >
              <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.25em] text-[#991b1b] dark:text-rose-400">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => {
                  const active = isActive(l.href);
                  return (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        aria-current={active ? "page" : undefined}
                        className={`group relative inline-flex items-center text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#991b1b] ${
                          active
                            ? "font-medium text-[#991b1b] dark:text-rose-400"
                            : "text-muted-foreground hover:translate-x-0.5 hover:text-[#991b1b] dark:hover:text-rose-400"
                        }`}
                      >
                        {l.label}
                        {/* Underline: grows on hover, stays full on the active page */}
                        <span
                          aria-hidden="true"
                          className={`absolute -bottom-0.5 left-0 h-px bg-current transition-all duration-300 ${
                            active ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 mx-auto flex flex-col items-center justify-center gap-2 border-t border-border/40 py-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} Unseal. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;