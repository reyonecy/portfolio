import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import PostCard from '@/components/blog/PostCard';
import CategoryNav from '@/components/blog/CategoryNav';

export const metadata: Metadata = {
  title: 'Notes on AI',
  description: 'Writing about new AI technologies, their impact, safety, and the challenges of building with them.',
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <section className="pt-32 pb-24 md:pt-40">
      <div className="container-wide">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-6">Blog</p>
          <h1 className="heading-display text-4xl md:text-6xl mb-6 text-balance">Notes on AI</h1>
          <p className="body-prose text-pretty">
            Writing about new AI technologies, their impact, safety, and the challenges of building with them.
          </p>
        </div>

        <CategoryNav />

        <div className="max-w-3xl">
          {posts.length === 0 ? (
            <p className="body-prose">The first posts are on their way.</p>
          ) : (
            posts.map((post) => <PostCard key={post.slug} post={post} />)
          )}
        </div>
      </div>
    </section>
  );
}