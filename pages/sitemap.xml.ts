import { GetServerSideProps } from 'next'
import { getAllSlugs } from '@/lib/posts'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const base = process.env.SITE_URL || 'https://example.com'
  const urls = getAllSlugs().map(slug => `${base}/posts/${slug}`)
  const staticUrls = ['', '/about'].map(p => `${base}${p}`)
  const all = [...staticUrls, ...urls]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${all.map(u => `<url><loc>${u}</loc></url>`).join('')}
  </urlset>`

  res.setHeader('Content-Type', 'application/xml')
  res.write(xml)
  res.end()
  return { props: {} as any }
}

export default function SiteMap() { return null }
