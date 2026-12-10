'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { AvatarDropdown } from './avatar-dropdown';
import { PointsBadge } from './points-badge';
import { useUser } from '@/providers/user.provider';
import UnsealLogo from './UnsealLogo';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' }, 
    { label: 'Public Letters', href: '/public-letters' },
    { label: 'Pricing', href: '/pricing' }, 
    { label: 'Blog', href: '/blog' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const homeTopNavbar = isHomePage && !isScrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="page-container pt-3 sm:pt-4">
        <div
          className={`relative flex min-h-16 items-center justify-between rounded-2xl border px-3 backdrop-blur-xl transition-all duration-300 sm:min-h-17 sm:px-5 lg:px-6 ${homeTopNavbar
            ? 'border-black/10 bg-[#faf8f5]/70 text-zinc-900 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#07080a]/70 dark:text-white dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'border-border/80 bg-background/90 text-foreground shadow-lg shadow-black/5 dark:border-white/10 dark:bg-[#07080a]/75 dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            }`}
        >
          {/* LOGO */}
          <Link href="/" onClick={closeMobileMenu} className="group flex shrink-0 items-center gap-2.5 sm:gap-3.5">
            <div className="relative size-10 sm:size-12">
              <UnsealLogo />
            </div>

            <div>
              <span className="text-lg min-[400px]:text-xl sm:text-2xl font-extrabold tracking-tight transition-colors text-[#991b1b] dark:text-rose-500">
                UnSeal
              </span>
              <p className="hidden min-[400px]:block text-[11px] sm:text-xs text-muted-foreground font-normal">
                Written for tomorrow.
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-1 text-[13px] font-medium transition-colors duration-200 xl:text-[14px] ${active
                    ? 'font-semibold text-[#991b1b] dark:text-rose-400'
                    : homeTopNavbar
                      ? 'text-zinc-950 hover:text-black dark:text-white/65 dark:hover:text-white'
                      : 'text-zinc-900 hover:text-black dark:text-muted-foreground dark:hover:text-foreground'
                    }`}
                >
                  {item.label}

                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-linear-to-r from-red-600 via-rose-500 to-transparent shadow-[0_0_8px_rgba(244,20,43,0.5)] dark:shadow-[0_0_8px_rgba(244,20,43,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 lg:gap-3">
            <div className={homeTopNavbar ? 'dark:[&_button]:text-white dark:[&_button:hover]:bg-white/10' : ''}>
              <ThemeToggle />
            </div>

            {user ? (
              <>
                {user.role !== 'ADMIN' && <PointsBadge />}
                <AvatarDropdown />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`hidden px-1.5 py-1.5 text-sm font-medium transition-colors sm:inline-flex ${homeTopNavbar
                    ? 'text-zinc-950 hover:text-black dark:text-white/70 dark:hover:text-white'
                    : 'text-zinc-900 hover:text-black dark:text-muted-foreground dark:hover:text-foreground'
                    }`}
                >
                  Log In
                </Link>

                <Link
                  href="/register"
                  className="group cursor-pointer relative hidden h-9 overflow-hidden rounded-full bg-linear-to-r from-[#b91c1c] via-[#dc2626] to-[#b91c1c] px-4 text-[11px] font-semibold tracking-wider text-white shadow-[0_4px_16px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_6px_24px_rgba(239,68,68,0.45)] active:scale-[0.98] dark:shadow-[0_0_20px_rgba(220,38,38,0.45)] dark:hover:shadow-[0_0_35px_rgba(239,68,68,0.75)] sm:inline-flex sm:h-10 sm:px-5 sm:text-[12px] lg:h-11 lg:px-5 lg:text-[13px]"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-25 w-24 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer-infinite" />
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="hidden sm:inline">Track Your Seals</span>
                    <span className="sm:hidden">Get Started</span>
                    <ChevronRight className="size-4.25 text-white/90 transition-transform duration-300 group-hover:translate-x-1 sm:size-5" />
                  </span>
                </Link>
              </>
            )}

            {/* MOBILE MENU BUTTON */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`size-9 rounded-xl lg:hidden ${homeTopNavbar
                ? 'text-zinc-800 hover:bg-black/5 hover:text-zinc-900 dark:text-white dark:hover:bg-white/10 dark:hover:text-white'
                : 'text-black/80 hover:bg-muted hover:text-black dark:text-muted-foreground dark:hover:text-foreground'
                }`}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>

          {/* MOBILE MENU */}
          {mobileMenuOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-border/80 bg-background/95 p-3 text-foreground shadow-xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#07080a]/95 lg:hidden">
              <nav className="flex flex-col gap-1">
                {navLinks.map((item) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${active
                        ? 'bg-[#991b1b]/10 text-[#991b1b] dark:bg-rose-400/10 dark:text-rose-300'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="size-1.5 rounded-full bg-[#991b1b] dark:bg-rose-400" />}
                    </Link>
                  );
                })}
              </nav>

              {!user && (
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border/60 pt-3 dark:border-white/10">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      closeMobileMenu();
                      router.push('/login');
                    }}
                    className="h-10 rounded-xl text-zinc-900 dark:text-foreground"
                  >
                    Log In
                  </Button>

                  <Button
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      router.push('/register');
                    }}
                    className="h-10 rounded-xl bg-linear-to-r from-[#b91c1c] via-[#dc2626] to-[#b91c1c] text-white shadow-[0_4px_14px_rgba(220,38,38,0.3)] transition-all hover:scale-[1.01] hover:shadow-[0_6px_20px_rgba(239,68,68,0.4)] dark:shadow-[0_0_18px_rgba(220,38,38,0.35)] dark:hover:shadow-[0_0_25px_rgba(239,68,68,0.55)]"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}