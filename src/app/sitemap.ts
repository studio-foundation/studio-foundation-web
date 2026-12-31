import type { MetadataRoute } from 'next';
import { NAV_HREFS, NAV_KEYS } from '@/lib/nav';
import { enUrl, frUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_KEYS.flatMap((key) => {
    const href = NAV_HREFS[key];
    const languages = {
      en: enUrl(href),
      fr: frUrl(href),
      'x-default': enUrl(href),
    };

    return [languages.en, languages.fr].map((url) => ({
      url,
      changeFrequency: 'monthly' as const,
      priority: key === 'home' ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
