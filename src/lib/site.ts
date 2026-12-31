import { getTranslations } from 'next-intl/server';
import { size } from '@/app/[locale]/opengraph-image';

// Source unique pour l'URL canonique du site. Le slash final est retiré ici
// pour qu'aucun consommateur ne produise de `//` en concaténant un href qui
// commence déjà par `/` (cf. STU — double slash dans llms.txt / sitemap).
// `WEBSITE_SITE_URL` peut être défini avec ou sans slash final.
export const SITE_URL = (process.env.WEBSITE_SITE_URL ?? 'https://studio-foundation.org').replace(/\/+$/, '');

// EN sans préfixe, FR avec /fr — cf. routing `localePrefix: 'as-needed'`
export const enUrl = (href: string) => (href === '/' ? SITE_URL : `${SITE_URL}${href}`);
export const frUrl = (href: string) => (href === '/' ? `${SITE_URL}/fr` : `${SITE_URL}/fr${href}`);

// Canonical + hreflang d'une page précise, pour `metadata.alternates`.
export function pageAlternates(locale: string, href: string) {
  return {
    canonical: locale === 'fr' ? frUrl(href) : enUrl(href),
    languages: {
      en: enUrl(href),
      fr: frUrl(href),
      'x-default': enUrl(href),
    },
  };
}

const OG_LOCALES: Record<string, string> = { en: 'en_US', fr: 'fr_CA' };

interface PageMetadataInput {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}

// Métadonnées complètes d'une page. Next.js remplace l'objet `openGraph` (et
// `twitter`) de la racine au lieu de le fusionner : une page qui pose le sien
// perd l'image et l'URL. Toutes les pages passent donc par ici.
export async function pageMetadata(locale: string, href: string, input: PageMetadataInput) {
  const alternates = pageAlternates(locale, href);
  const t = await getTranslations({ locale, namespace: 'meta' });
  const ogImage = {
    url: locale === 'fr' ? frUrl('/opengraph-image') : enUrl('/opengraph-image'),
    ...size,
    alt: t('og_title'),
  };
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;
  return {
    alternates,
    title: input.title,
    description: input.description,
    openGraph: {
      type: 'website' as const,
      siteName: 'studio:',
      title: ogTitle,
      description: ogDescription,
      url: alternates.canonical,
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}
