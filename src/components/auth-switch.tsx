// components/auth-switch.tsx
import Link from 'next/link';

type AuthSwitchProps = {
  /** বর্তমানে কোন পেজে আছি */
  active: 'login' | 'register';
  /** লগইনের পর যেখানে ফিরে যেতে হবে (শুধু Log In লিংকে যোগ হয়) */
  redirect?: string;
};

export function AuthSwitch({ active, redirect }: AuthSwitchProps) {
  const loginHref = redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login';

  const items = [
    { key: 'login', label: 'Log In', href: loginHref },
    { key: 'register', label: 'Register', href: '/register' },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-1 rounded-xl border border-border/60 bg-muted/60 p-1 dark:border-white/10">
      {items.map((item) => {
        const isActive = item.key === active;

        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`flex h-10 items-center justify-center rounded-lg text-xs font-medium uppercase tracking-wider transition-all ${
              isActive
                ? 'bg-[#991b1b] text-white shadow-md shadow-[#991b1b]/25'
                : 'text-muted-foreground hover:bg-background hover:text-foreground'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
