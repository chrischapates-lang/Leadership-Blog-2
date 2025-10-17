import type { AppProps } from 'next/app'
import '@/styles/globals.css'
import { DefaultSeo } from 'next-seo'
import SEO from '@/next-seo.config'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <DefaultSeo {...SEO} />
      {/* Plausible analytics (optional). Replace example domain if you enable it.
      <script defer data-domain="yourdomain.com" src="https://plausible.io/js/plausible.js"></script>
      */}
      <Component {...pageProps} />
    </>
  )
}
