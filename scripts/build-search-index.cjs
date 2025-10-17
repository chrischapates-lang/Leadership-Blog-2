const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const postsDir = path.join(process.cwd(), 'content', 'posts');
const outPath = path.join(process.cwd(), 'public', 'search-index.json');

const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md') || f.endsWith('.mdx'));
const docs = files.map(file => {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { data } = matter(raw);
  return {
    id: file.replace(/\.(md|mdx)$/i, ''),
    title: data.title || file,
    excerpt: data.excerpt || '',
    tags: Array.isArray(data.tags) ? data.tags : []
  };
});

fs.writeFileSync(outPath, JSON.stringify(docs, null, 2));
console.log(`Search index written to ${outPath} (${docs.length} docs)`);
