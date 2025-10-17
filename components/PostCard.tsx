import Link from 'next/link';
import { PostMeta } from '@/lib/posts';

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="p-5 bg-white rounded-3xl border border-neutral-200 shadow-sm flex flex-col">
      <h4 className="text-lg font-semibold tracking-tight mb-1 line-clamp-2">
        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
      </h4>
      <p className="text-xs text-neutral-500 mb-3">
        {new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
        {post.tags?.length ? ` · ${post.tags.join(', ')}` : ''}
      </p>
      <p className="text-sm text-neutral-700 line-clamp-3">{post.excerpt}</p>
      <div className="mt-auto pt-4">
        <Link href={`/posts/${post.slug}`} className="px-3 py-2 rounded-xl border border-neutral-300 hover:bg-neutral-50">Read</Link>
      </div>
    </article>
  );
}
