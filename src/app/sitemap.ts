import type { MetadataRoute } from 'next';
import { POSTS, SITE_URL } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/about', '/pricing', '/blog', '/contact', '/privacy', '/terms', '/refund', '/public-letters'];

  return [
    ...staticPages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: new Date() })),
    ...POSTS.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt ?? p.publishedAt),
    })),
  ];
}
