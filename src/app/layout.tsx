import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

// The document (<html>, fonts, styles) lives in [locale]/layout.tsx, which knows the locale from
// its route param. This layout only carries the site-wide metadata: kept here, above [locale],
// so the home page gets the title template and this segment's opengraph-image.
export const metadata: Metadata = {
  title: {
    default: 'studio: — Agentic pipeline runtime',
    template: '%s · studio:',
  },
  description: 'A kernel. An opinion. Studio is a domain-agnostic agentic pipeline runtime with structural validation — strict output contracts, automatic retry, no vendor lock-in.',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    siteName: 'studio:',
    title: 'studio: — A kernel. An opinion.',
    description: 'Domain-agnostic agentic pipeline runtime with structural validation.',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'studio: — A kernel. An opinion.',
    description: 'Domain-agnostic agentic pipeline runtime with structural validation.',
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      fr: `${SITE_URL}/fr`,
      'x-default': SITE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
