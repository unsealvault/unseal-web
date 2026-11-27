// components/footer.tsx
import Link from "next/link";
import UnsealLogo from "./UnsealLogo";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background text-foreground transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 text-center sm:text-left">

          {/* বাম পাশ: লোগো ও ব্র্যান্ড স্লোগান */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative size-12 ">
              <UnsealLogo />
            </div>

            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight transition-colors text-[#991b1b] dark:text-rose-500">
                UnSeal
              </span>
              <p className="text-[11px] sm:text-xs text-muted-foreground font-light">
                Your thoughts. Forever.
              </p>
            </div>
          </Link>

          {/* ডান পাশ: সোশ্যাল আইকন, লিগ্যাল লিংক ও কপিরাইট */}
          <div className="flex flex-col sm:items-end items-center gap-3.5">

            {/* সোশ্যাল মিডিয়া আইকনসমূহ */}
            <div className="flex items-center gap-4 text-muted-foreground">
              {/* X (Twitter) */}
              <a
                href="https://www.facebook.com/unsealme"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-foreground transition-colors duration-200"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.41h3.128V8.797c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.296h-3.12V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z" />
                </svg>
              </a>
              <a
                href="https://x.com/Unsealme"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="hover:text-foreground transition-colors duration-200"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* GitHub */}
              {/* <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-foreground transition-colors duration-200"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a> */}

              {/* Discord */}
              {/* <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className="hover:text-foreground transition-colors duration-200"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a> */}
              {/* LinkedIn */}
              {/* <a
                href="https://www.linkedin.com/company/unsealme"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-foreground transition-colors duration-200"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.477-.9 1.637-1.852 3.37-1.852 3.599 0 4.267 2.368 4.267 5.455v6.288zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.064 2.063-2.064 1.14 0 2.064.926 2.064 2.065 0 1.138-.925 2.064-2.064 2.064zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.2225z" />
                </svg>
              </a> */}
              {/* YouTube */}
              <a
                href="https://www.youtube.com/@unsealme"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="hover:text-foreground transition-colors duration-200"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a2.994 2.994 0 0 0-2.11-2.11C19.677 3.5 12 3.5 12 3.5s-7.677 0-9.388.576a2.994 2.994 0 0 0-2.11 2.11C0 7.898 0 12 0 12s0 4.102.502 5.814a2.994 2.994 0 0 0 2.11 2.11C4.323 20.5 12 20.5 12 20.5s7.677 0 9.388-.576a2.994 2.994 0 0 0 2.11-2.11C24 16.102 24 12 24 12s0-4.102-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>

            {/* লিগ্যাল লিংক ও কপিরাইট */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-[11px] font-mono text-muted-foreground">
             
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <span className="text-border">•</span>
               <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <span className="text-border">•</span>
              <Link href="/refund" className="hover:text-foreground transition-colors">
                Refund Policy
              </Link>
              <span className="text-border">•</span>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                Contact Us
              </Link>
              <span className="text-border">•</span>
              <span>&copy; {new Date().getFullYear()} Unseal. All rights reserved.</span>
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;