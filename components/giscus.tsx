import React from 'react';
import Giscus from '@giscus/react';

export function DiscussionEmbed() {
  // Replace the values below with your public repo to enable comments.
  // Instructions: https://giscus.app/
  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO || '';
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID || '';
  const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY || '';
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || '';

  if (!repo || !repoId || !category || !categoryId) {
    return (
      <div className="text-sm text-neutral-500">
        Comments are not configured. Set NEXT_PUBLIC_GISCUS_* env vars to enable.
      </div>
    )
  }

  return (
    <Giscus
      repo={repo}
      repoId={repoId}
      category={category}
      categoryId={categoryId}
      mapping="pathname"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme="preferred_color_scheme"
      lang="en"
      loading="lazy"
    />
  );
}
