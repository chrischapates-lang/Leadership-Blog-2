import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export type PostMeta = {
  title: string;
  date: string;
  tags?: string[];
  excerpt?: string;
  draft?: boolean;
  featured?: boolean;
  slug: string;
};

export type PostData = {
  meta: PostMeta;
  content: string;
};

const postsDirectory = path.join(process.cwd(), 'content', 'posts');

export function getAllSlugs(): string[] {
  return fs.readdirSync(postsDirectory)
    .filter(f => f.endsWith('.mdx') || f.endsWith('.md'))
    .map(f => f.replace(/\.(md|mdx)$/i, ''));
}

export function getPostBySlug(slug: string): PostData {
  const fullPathMdx = path.join(postsDirectory, `${slug}.mdx`);
  const fullPathMd = path.join(postsDirectory, `${slug}.md`);
  const fullPath = fs.existsSync(fullPathMdx) ? fullPathMdx : fullPathMd;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const meta: PostMeta = {
    title: data.title || slug,
    date: data.date || new Date().toISOString(),
    tags: data.tags || [],
    excerpt: data.excerpt || '',
    draft: Boolean(data.draft),
    featured: Boolean(data.featured),
    slug
  };
  return { meta, content };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getAllSlugs();
  const posts = slugs.map(s => getPostBySlug(s).meta);
  return posts
    .filter(p => !p.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
