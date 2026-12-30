import { MetadataRoute } from 'next';
import { nearbyAlternates, places } from '@/lib/nearby';
import { routing } from '@/i18n/routing';
import { getBaseUrl } from '@/lib/env';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales = routing.locales;
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  for (const path of ['/manizales-travel-map', '/nearby', ...places.map(({ slug }) => `/nearby/${slug}`)]) {
    const languages = nearbyAlternates(path);
    for (const locale of locales) {
      sitemap.push({ url: languages[locale], alternates: { languages } });
    }
  }

  return sitemap;
}
