import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock } from 'lucide-react';

import {
  POSTS,
  BLOG_AUTHOR,
  SITE_URL,
  formatDate,
  getPost,
  type Block,
} from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — UnSeal`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [BLOG_AUTHOR],
    },
  };
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={i} className="mt-10 font-serif text-2xl tracking-tight sm:text-3xl">
          {block.text}
        </h2>
      );
    case 'ul':
      return (
        <ul key={i} className="list-disc space-y-2 pl-6 marker:text-[#991b1b]">
          {block.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={i} className="list-decimal space-y-2 pl-6 marker:text-[#991b1b]">
          {block.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      );
    default:
      return <p key={i}>{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { '@type': 'Organization', name: BLOG_AUTHOR },
    publisher: { '@type': 'Organization', name: 'UnSeal', url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          All articles
        </Link>

        <header className="mt-6 space-y-4 border-b border-border/60 pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="rounded-md border border-border bg-muted/50 px-2 py-1">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
          <h1 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            By {BLOG_AUTHOR} ·{' '}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </p>
        </header>

        <div className="mt-8 space-y-5 font-serif text-base leading-8 text-foreground/90 sm:text-lg">
          {post.content.map(renderBlock)}
        </div>

        <aside className="mt-12 rounded-2xl border border-border/80 bg-card/70 p-6 text-center">
          <h2 className="font-serif text-xl">Write a letter to the future</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Seal a message today and choose when it should arrive.
          </p>
          <Link
            href="/register"
            className="mt-4 inline-flex h-10 items-center rounded-full bg-[#991b1b] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#7f1d1d]"
          >
            Get started
          </Link>
        </aside>

        {related.length > 0 && (
          <section className="mt-12" aria-label="Related articles">
            <h2 className="mb-4 font-serif text-xl">Keep reading</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="block rounded-xl border border-border/80 bg-card/60 p-4 transition-colors hover:border-[#991b1b]/40"
                  >
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {r.category}
                    </span>
                    <span className="mt-1 block font-serif text-base leading-snug">
                      {r.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
