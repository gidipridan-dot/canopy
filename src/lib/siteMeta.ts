import type { Metadata } from 'next';
import { DICTS, type Locale } from './i18n';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://itscanopy.com';

export function siteMetadata(locale: Locale): Metadata {
  const t = DICTS[locale].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: locale === 'he' ? '/he' : '/', languages: { en: '/', he: '/he' } },
    openGraph: { title: 'Canopy', description: t.description, url: locale === 'he' ? '/he' : '/', siteName: 'Canopy', locale: locale === 'he' ? 'he_IL' : 'en_US' },
  };
}
