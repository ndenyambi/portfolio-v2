import type { MetadataRoute } from 'next';
import { portfolioEvents } from '@/lib/eventsData';

const BASE_URL = 'https://nde.ndetek.com';
const LOCALES = ['en', 'fr'] as const;

function localizedAlternates(path: string) {
  return {
    languages: Object.fromEntries(
      LOCALES.map((locale) => [locale, `${BASE_URL}/${locale}${path}`])
    ),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/experience', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/events', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
  ];

  const staticEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    staticRoutes.map(({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: localizedAlternates(path),
    }))
  );

  const eventEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    portfolioEvents.map((event) => ({
      url: `${BASE_URL}/${locale}/events/${event.id}`,
      lastModified: new Date(event.dateSort),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
      alternates: localizedAlternates(`/events/${event.id}`),
    }))
  );

  return [...staticEntries, ...eventEntries];
}
