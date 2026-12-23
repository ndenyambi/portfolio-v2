import { portfolioEvents } from '@/lib/eventsData';

const BASE_URL = 'https://nde.ndetek.com';
const LOCALES = ['en', 'fr'] as const;

type Entry = {
  url: string;
  lastModified: string;
  changeFrequency: string;
  priority: number;
  alternates: string[];
};

function buildEntries(): Entry[] {
  const staticRoutes: { path: string; priority: number; changeFrequency: string }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/experience', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/projects', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/events', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
  ];

  const now = new Date().toISOString();

  const staticEntries: Entry[] = LOCALES.flatMap((locale) =>
    staticRoutes.map(({ path, priority, changeFrequency }) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: LOCALES.map((l) => `${BASE_URL}/${l}${path}`),
    }))
  );

  const eventEntries: Entry[] = LOCALES.flatMap((locale) =>
    portfolioEvents.map((event) => ({
      url: `${BASE_URL}/${locale}/events/${event.id}`,
      lastModified: new Date(event.dateSort).toISOString(),
      changeFrequency: 'yearly',
      priority: 0.7,
      alternates: LOCALES.map((l) => `${BASE_URL}/${l}/events/${event.id}`),
    }))
  );

  return [...staticEntries, ...eventEntries];
}

function alternateLinks(hrefs: string[], locales: readonly string[]): string {
  const links = hrefs.map((href, i) => `    <xhtml:link rel="alternate" hreflang="${locales[i]}" href="${href}"/>`);
  links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${hrefs[0]}"/>`);
  return links.join('\n');
}

function toXml(entries: Entry[]): string {
  const urls = entries
    .map(
      ({ url, lastModified, changeFrequency, priority, alternates }) =>
        `  <url>\n    <loc>${url}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <changefreq>${changeFrequency}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n${alternateLinks(alternates, LOCALES)}\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset\n  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:xhtml="http://www.w3.org/1999/xhtml"\n>\n${urls}\n</urlset>`;
}

export function GET() {
  return new Response(toXml(buildEntries()), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
