import type { Metadata, Viewport } from 'next';
import { DICTS, type Locale } from './i18n';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://itscanopy.com';

export function siteMetadata(locale: Locale): Metadata {
  const t = DICTS[locale].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: locale === 'he' ? '/he' : '/', languages: { en: '/', he: '/he' } },
    openGraph: {
      title: 'Canopy', description: t.description, url: locale === 'he' ? '/he' : '/', siteName: 'Canopy', locale: locale === 'he' ? 'he_IL' : 'en_US',
      images: [{ url: `/og-${locale}.jpg`, width: 1200, height: 630, alt: t.title }],
    },
    twitter: { card: 'summary_large_image', title: 'Canopy', description: t.description, images: [`/og-${locale}.jpg`] },
    icons: {
      icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.svg', type: 'image/svg+xml' }],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/site.webmanifest',
    appleWebApp: { title: 'Canopy', statusBarStyle: 'default' },
  };
}

// Browser bar colour on phones: the paper background.
export const siteViewport: Viewport = { themeColor: '#F2F2F2' };
