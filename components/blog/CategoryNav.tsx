import Link from 'next/link';
import { categories } from '@/lib/blog-categories';
import { getAllPosts } from '@/lib/blog';

export default function CategoryNav({ active }: { active?: string }) {
  const posts = getAllPosts();

  const items = [
    { slug: '', name: 'All', href: '/blog', count: posts.length },
    ...categories
      .map((c) => ({
        slug: c.slug,
        name: c.name,
        href: `/blog/category/${c.slug}`,
        count: posts.filter((p) => p.category === c.slug).length,
      }))
      .filter((c) => c.count > 0),
  ];

  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2 mb-12">
      {items.map((item) => {
        const isActive = (active ?? '') === item.slug;
        return (
          <Link
            key={item.slug || 'all'}
            href={item.href}
            className={`text-sm px-4 py-1.5 rounded-full border transition-colors duration-300 ${
              isActive
                ? 'bg-ink text-background border-ink'
                : 'border-line text-ink-soft hover:border-accent hover:text-ink'
            }`}
          >
            {item.name}
            <span className="ml-1.5 text-xs opacity-60">{item.count}</span>
          </Link>
        );
      })}
    </nav>
  );
}