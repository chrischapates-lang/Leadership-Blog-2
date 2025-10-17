import { DefaultSeoProps } from 'next-seo';

const config: DefaultSeoProps = {
  titleTemplate: '%s — Leadership Commons',
  defaultTitle: 'Leadership Commons',
  description: 'Evidence-based leadership stories and tools.',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    site_name: 'Leadership Commons',
  },
  twitter: {
    cardType: 'summary_large_image',
  },
};
export default config;
