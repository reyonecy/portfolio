import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { categories } from '@/lib/blog-categories';
import { siteConfig } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const base = siteConfig.url;

  return [
    { url: base, priority: 1 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.9 },
    ...categories
      .filter((c) => posts.some((p) => p.category === c.slug))
      .map((c) => ({
        url: `${base}/blog/category/${c.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.date,
      priority: 0.8,
    })),
  ];
}