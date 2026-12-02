import Link from 'next/link';
import { formatDate } from '@/lib/blog';
import { getCategory } from '@/lib/blog-categories';

type Props = {
  post: { slug: string; title: string; description: string; date: string; category: string };
};

export default function PostCard({ post }: Props) {
  const category = getCategory(post.category);

  return (
    <article className="py-10 border-t border-line first:border-t-0">
      <p className="eyebrow mb-3">
        {category?.name ?? post.category}
        <span className="mx-2">·</span>
        {formatDate(post.date)}
      </p>
      <h2 className="font-serif text-2xl md:text-3xl text-ink leading-snug mb-3">
        <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors duration-300">
          {post.title}
        </Link>
      </h2>
      <p className="text-ink-soft leading-relaxed text-pretty">{post.description}</p>
    </article>
  );
}