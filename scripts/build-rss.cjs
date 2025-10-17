const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const site = process.env.SITE_URL || 'https://example.com';
const postsDir = path.join(process.cwd(), 'content', 'posts');
const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md') || f.endsWith('.mdx'));

const posts = files.map(file => {
  const slug = file.replace(/\.(md|mdx)$/i, '');
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { data } = matter(raw);
  return {
    title: data.title || slug,
    date: data.date || new Date().toISOString(),
    excerpt: data.excerpt || '',
    url: `${site}/posts/${slug}`
  };
}).sort((a,b) => new Date(b.date) - new Date(a.date));

const items = posts.map(p => `
  <item>
    <title><![CDATA[${p.title}]]></title>
    <link>${p.url}</link>
    <pubDate>${new Date(p.date).toUTCString()}</pubDate>
    <guid>${p.url}</guid>
    <description><![CDATA[${p.excerpt}]]></description>
  </item>`).join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Leadership Commons</title>
    <link>${site}</link>
    <description>Evidence-based leadership stories and tools.</description>
    ${items}
  </channel>
</rss>`;

const out = path.join(process.cwd(), 'public', 'feed.xml');
fs.writeFileSync(out, rss);
console.log(`RSS written to ${out}`);
