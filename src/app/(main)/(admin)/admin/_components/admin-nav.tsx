'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/admin', label: 'Users' },
  { href: '/admin/campaigns', label: 'Bonus campaigns' },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1.5 border-b border-border/60 pb-3">
      {LINKS.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active
                ? 'bg-[#991b1b] text-white'
                : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
