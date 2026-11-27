import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Clock, ArrowRight, ArrowUpRight } from 'lucide-react';

import { POSTS, BLOG_AUTHOR, formatDate } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog — UnSeal',
  description:
    'Guides, ideas and reflections on writing letters to your future self, plus how UnSeal handles encryption and scheduled delivery.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'The UnSeal Blog',
    description:
      'Guides, ideas and reflections on writing letters to your future self.',
    url: '/blog',
    type: 'website',
  },
};

export default function BlogPage() {
  const [featured, ...rest] = POSTS;

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#991b1b]/8 blur-[120px] dark:bg-[#991b1b]/12" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10">
        <header className="mx-auto max-w-3xl space-y-3 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#991b1b]/30 bg-[#991b1b]/5 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#991b1b] dark:text-rose-400 sm:text-xs">
            <BookOpen className="size-3" aria-hidden="true" />
            <span>BLOG</span>
          </div>
          <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
            The UnSeal Blog
          </h1>
          <p className="mx-auto max-w-2xl text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
            Guides, ideas and reflections on writing to your future self, and
            notes on how UnSeal works.
          </p>
        </header>

        {/* Featured */}
        <article className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-5 shadow-lg backdrop-blur-md transition-colors hover:border-[#991b1b]/40 sm:p-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-muted-foreground sm:text-xs">
              <span className="rounded-md border border-[#991b1b]/30 bg-[#991b1b]/10 px-2 py-1 font-semibold text-[#991b1b] dark:text-rose-400">
                LATEST
              </span>
              <span>{featured.category}</span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3" aria-hidden="true" />
                {featured.readTime}
              </span>
            </div>

            <h2 className="font-serif text-2xl leading-tight sm:text-3xl lg:text-4xl">
              <Link
                href={`/blog/${featured.slug}`}
                className="transition-colors after:absolute after:inset-0 group-hover:text-[#991b1b] dark:group-hover:text-rose-400"
              >
                {featured.title}
              </Link>
            </h2>

            <p className="font-serif text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
              {featured.description}
            </p>

            <div className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
              <span>
                {BLOG_AUTHOR} ·{' '}
                <time dateTime={featured.publishedAt}>
                  {formatDate(featured.publishedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono font-semibold uppercase tracking-wider text-[#991b1b] dark:text-rose-400">
                Read article
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </article>

        {/* Grid */}
        <section
          aria-label="More articles"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {rest.map((post) => (
            <article
              key={post.slug}
              className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#991b1b]/40 hover:shadow-lg sm:p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                  <span className="rounded-md border border-border bg-muted/50 px-2 py-1">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-xl leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors after:absolute after:inset-0 group-hover:text-[#991b1b] dark:group-hover:text-rose-400"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="line-clamp-3 font-serif text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <time dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
                <ArrowUpRight
                  className="size-4 text-[#991b1b] dark:text-rose-400"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </section>

        {/* CTA (no fake newsletter form) */}
        <section className="mx-auto max-w-3xl rounded-2xl border border-border/80 bg-card/70 p-6 text-center sm:p-8">
          <h2 className="font-serif text-2xl sm:text-3xl">
            Ready to write your first letter?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm font-light text-muted-foreground">
            Seal a message today and have it delivered to your future self, or
            to someone you care about.
          </p>
          <Link
            href="/register"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[#991b1b] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#7f1d1d]"
          >
            Get started
          </Link>
        </section>
      </div>
    </main>
  );
}
