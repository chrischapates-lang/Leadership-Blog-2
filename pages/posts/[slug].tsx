import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Layout from '@/components/Layout';
import { getAllSlugs, getPostBySlug, PostData } from '@/lib/posts';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { DiscussionEmbed } from '@/components/giscus';

import 'prismjs/themes/prism-tomorrow.css';

type Props = {
  meta: PostData['meta'];
  mdx: MDXRemoteSerializeResult;
};

export default function PostPage({ meta, mdx }: Props) {
  return (
    <Layout>
      <Head>
        <title>{meta.title} — Leadership Commons</title>
        <meta name="description" content={meta.excerpt || meta.title} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.excerpt || ''} />
      </Head>
      <article className="prose prose-neutral dark:prose-invert max-w-none bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm p-6">
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {new Date(meta.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
          {meta.tags?.length ? ` · ${meta.tags.join(', ')}` : ''}
        </p>
        <h1>{meta.title}</h1>
        <MDXRemote {...mdx} components={MDXComponents} />
        <hr className="my-8 border-neutral-200 dark:border-neutral-800" />
        <DiscussionEmbed />
      </article>
    </Layout>
  );
}

// Fancy shortcodes for MDX
function Callout(props: any) {
  return (
    <div className="my-4 p-4 rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800">
      <strong className="block mb-1">{props.title || 'Note'}</strong>
      <div>{props.children}</div>
    </div>
  );
}

const MDXComponents = { Callout };

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getAllSlugs();
  return { paths: slugs.map(slug => ({ params: { slug } })), fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = String(params?.slug);
  const { meta, content } = getPostBySlug(slug);
  const mdx = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]]
    }
  });
  return { props: { meta, mdx } };
};
