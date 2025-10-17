Leadership Commons — Next.js MDX Blog

Local dev:
- npm install
- npm run dev
- open http://localhost:3000

Write posts:
- Add .mdx files to content/posts with frontmatter: title, date, tags, excerpt, featured.
- See the two sample posts for format.

Build & run production:
- npm run build
- npm start

Deploy (Vercel easiest):
1) Push this folder to a new GitHub repo.
2) In Vercel, Add New Project, import the repo, framework Next.js, deploy.
3) It will give you a live URL. Add a custom domain if you want.

Netlify also works:
- Build command: npm run build
- Publish: .next
- Use Next.js runtime.


## Extras in the Pro build

- Dark mode toggle (remembers preference)
- Full-text search (MiniSearch) with zero config
- RSS at `/feed.xml` (set SITE_URL env at build for canonical links)
- Sitemap at `/sitemap.xml`
- Social meta via `next-seo`
- Syntax highlighting (Prism) for code blocks
- MDX shortcodes (e.g., `<Callout title="Heads up">...</Callout>`) 
- Giscus comments (turn on by setting NEXT_PUBLIC_GISCUS_* env vars)
- Plausible analytics snippet (commented, enable if you want)

### Build notes
This project runs two postbuild scripts:
- `node scripts/build-search-index.cjs`
- `node scripts/build-rss.cjs`

Make sure Node can execute them in your host (most CI/CD providers handle this automatically).
