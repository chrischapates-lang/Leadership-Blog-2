import Layout from '@/components/Layout';
import PostCard from '@/components/PostCard';
import { getAllPosts, PostMeta } from '@/lib/posts';
import Head from 'next/head';
import { GetStaticProps } from 'next';

type Props = { posts: PostMeta[] };

export default function Home({ posts }: Props) {
  const featured = posts.find(p => p.featured);
  const rest = posts.filter(p => p.slug !== featured?.slug);

  return (
    <Layout>
      <Head>
        <title>Leadership Commons</title>
        <meta name="description" content="Evidence-based leadership stories and tools." />
      </Head>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-700 text-white p-8 sm:p-12 mb-8">
        <div className="max-w-3xl">
          <p className="uppercase tracking-widest text-xs text-white/70 mb-2">Mission</p>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight mb-3">Improve leadership in the real world</h2>
          <p className="text-white/90">I’m pursuing a Doctor of Business Administration focused on leadership and organizational performance. This blog is my way of giving back: honest stories, pragmatic tools, and research that actually helps teams deliver.</p>
        </div>
      </section>

      {featured && (
        <article className="mb-8 grid md:grid-cols-5 gap-6 p-6 bg-white rounded-3xl border border-neutral-200 shadow-sm">
          <div className="md:col-span-3">
            <h3 className="text-2xl font-semibold tracking-tight mb-2">
              <a href={`/posts/${featured.slug}`}>{featured.title}</a>
            </h3>
            <p className="text-sm text-neutral-500 mb-3">
              {new Date(featured.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
              {featured.tags?.length ? ` · ${featured.tags.join(', ')}` : ''}
            </p>
            <p className="text-neutral-700">{featured.excerpt}</p>
            <div className="mt-4 flex items-center gap-2">
              <a href={`/posts/${featured.slug}`} className="px-4 py-2 rounded-xl bg-black text-white">Read</a>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="h-full w-full rounded-2xl bg-neutral-100 grid place-items-center text-neutral-400 text-sm">Feature image</div>
          </div>
        </article>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rest.map(p => <PostCard key={p.slug} post={p} />)}
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  const posts = getAllPosts();
  return { props: { posts } };
};
