// components/avatar-dropdown.tsx
'use client';

import Link from 'next/link';
import {
  User,
  ScrollText,
  LogOut,
  CreditCard,
  Coins,
  Users,
  Megaphone,
  type LucideIcon,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { useUser } from '@/providers/user.provider';
import { usePathname, useRouter } from 'next/navigation';
import { protectedRoutes } from '@/constant';
import { logout } from '@/actions/auth';
import { logoutUser } from '@/graphql/auth';
import { apolloClient } from '@/lib/apollo-client';

type MenuRoute = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** true হলে শুধু হুবহু মিললে active হবে (যেমন /admin, যাতে /admin/campaigns এ এটা active না থাকে) */
  exact?: boolean;
};

const USER_ROUTES: MenuRoute[] = [
  { label: 'My Time Capsules', href: '/dashboard', icon: ScrollText },
  { label: 'Profile Details', href: '/profile', icon: User },
  { label: 'My Points & Offers', href: '/points', icon: Coins },
  { label: 'Payment History', href: '/payment-history', icon: CreditCard },
];

const ADMIN_ROUTES: MenuRoute[] = [
  { label: 'Users', href: '/admin', icon: Users, exact: true },
  { label: 'Bonus Campaigns', href: '/admin/campaigns', icon: Megaphone },
];

export function AvatarDropdown() {
  const { user, setUser } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const isAdmin = user?.role === 'ADMIN';
  const routes = isAdmin ? ADMIN_ROUTES : USER_ROUTES;

  const isActive = (route: MenuRoute) =>
    route.exact
      ? pathname === route.href
      : pathname === route.href || pathname.startsWith(`${route.href}/`);

  // name can be empty (e.g. some Google accounts), so fall back to the email
  const initials = (user?.name?.trim() || user?.email || 'U')
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    try {
      // 1) Clear API cookies (Set-Cookie in browser); continue local logout even if this fails
      await logoutUser().catch((e) => console.error('API logout failed:', e));
      // 2) Clear extra cookies on the Next host (if any)
      await logout();
      await apolloClient.clearStore(); // Drop the previous user's cached data
      setUser(null);
      router.push('/login');
      if (protectedRoutes.some((route) => pathname.match(route))) {
        router.push('/');
      } else {
        router.refresh();
      }
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative flex rounded-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-transform active:scale-95 cursor-pointer">
        <Avatar className="size-9 sm:size-10 border-2 border-amber-800/80">
          <AvatarImage
            src={user?.profilePhoto ?? undefined}
            alt={user?.name}
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <AvatarFallback className="bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-zinc-200 font-medium text-xs">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 rounded-xl border border-border/80 dark:border-white/10 bg-background/95 dark:bg-[#0c0d12]/95 backdrop-blur-xl p-1.5 shadow-xl shadow-black/20"
      >
        {/* Profile header */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal px-2.5 py-2">
            <div className="flex flex-col space-y-1 leading-none">
              <div className="flex items-center justify-between">
                <span className="font-serif font-medium text-sm text-foreground">
                  {user?.name}
                </span>

                <span
                  className={`text-[9px] font-mono uppercase tracking-wide px-1.5 py-0.5 rounded-md border ${
                    isAdmin
                      ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20'
                      : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.08)]'
                  }`}
                >
                  {isAdmin ? 'Admin' : 'Sealer'}
                </span>
              </div>

              <span className="text-[11px] font-mono text-muted-foreground truncate">
                {user?.email}
              </span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-border/60 dark:bg-white/10 my-1" />

        {/* Menu links: ADMIN হলে admin routes, নইলে user routes */}
        <DropdownMenuGroup className="space-y-0.5">
          {routes.map((route) => {
            const active = isActive(route);
            const Icon = route.icon;

            return (
              <DropdownMenuItem
                key={route.href}
                render={<Link href={route.href} aria-current={active ? 'page' : undefined} />}
                className={`cursor-pointer rounded-lg text-xs py-2 gap-2.5 focus:bg-[#991b1b]/10 focus:text-foreground ${
                  active
                    ? 'bg-[#991b1b]/10 text-[#991b1b] dark:bg-rose-400/10 dark:text-rose-300 font-semibold'
                    : ''
                }`}
              >
                <Icon
                  className={`size-3.5 ${
                    active ? 'text-[#991b1b] dark:text-rose-300' : 'text-muted-foreground'
                  }`}
                />
                <span className="flex-1">{route.label}</span>
                {active && (
                  <span className="size-1.5 rounded-full bg-[#991b1b] dark:bg-rose-400" />
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-border/60 dark:bg-white/10 my-1" />

        {/* Logout button */}
        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer rounded-lg text-xs py-2 text-rose-600 dark:text-rose-400 focus:bg-rose-500/10 focus:text-rose-600 dark:focus:text-rose-400 flex items-center gap-2.5"
        >
          <LogOut className="size-3.5" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}