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
