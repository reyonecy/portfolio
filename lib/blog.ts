import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {getCategory} from '@/lib/blog-categories'
const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

export function getAllPosts() {
  const files = fs.readdirSync(POSTS_DIR);

  const posts = files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
      const { data, content } = matter(raw);

      for (const field of ['title', 'description', 'date', 'category']) {
      if (!data[field]) {
        throw new Error(`[blog] "${file}" is missing "${field}" in its frontmatter.`);
      }
    }
      if (!getCategory(data.category)) {
      throw new Error(`[blog] "${file}" has an unknown category "${data.category}".`);
}

      
 
      return {
        slug: file.replace(/\.mdx$/, ''),
        title: data.title,
        description: data.description,
        date: data.date,
        category: data.category,
        draft: Boolean(data.draft),
        content,
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return posts;
}



export function getPostBySlug(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}



export function getPostsByCategory(categorySlug: string) {
  return getAllPosts().filter((post) => post.category === categorySlug);
}


export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}


