import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategory } from '@/lib/blog-categories';
import { getPostsByCategory } from '@/lib/blog';
import PostCard from '@/components/blog/PostCard';
import CategoryNav from '@/components/blog/CategoryNav';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return { title: `${cat.name} — Blog`, description: cat.description };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const posts = getPostsByCategory(cat.slug);

  return (
    <section className="pt-32 pb-24 md:pt-40">
      <div className="container-wide">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-6">Category</p>
          <h1 className="heading-display text-4xl md:text-6xl mb-6 text-balance">{cat.name}</h1>
          <p className="body-prose text-pretty">{cat.description}</p>
        </div>

        <CategoryNav active={cat.slug} />

        <div className="max-w-3xl">
          {posts.length === 0 ? (
            <p className="body-prose">Nothing here yet.</p>
          ) : (
            posts.map((post) => <PostCard key={post.slug} post={post} />)
          )}
        </div>
      </div>
    </section>
  );
}