import type { Metadata } from 'next';

export const SITE_URL = 'https://nde.ndetek.com';
export const SITE_NAME = 'Nfor Nde Nyambi';
export const LOCALES = ['en', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_OG_IMAGE = '/images/og-image.jpg';

interface PageSeo {
  lang: string;
  /** Path after the locale, starting with "/" (or "" for the home page). */
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  type?: 'website' | 'profile' | 'article';
  keywords?: string[];
  publishedTime?: string;
}

/**
 * One place that decides what every page tells search engines and social
 * previews: canonical URL, hreflang alternates (with x-default), Open Graph
 * and Twitter cards. Pages only supply their own title, description and image.
 */
export function buildMetadata({
  lang,
  path,
  title,
  description,
  image,
  type = 'website',
  keywords,
  publishedTime,
}: PageSeo): Metadata {
  const ogImage = image ?? { url: DEFAULT_OG_IMAGE, alt: SITE_NAME, width: 1200, height: 630 };
  const isFr = lang === 'fr';

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: {
        en: `/en${path}`,
        fr: `/fr${path}`,
        'x-default': `/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: SITE_NAME,
      type,
      locale: isFr ? 'fr_FR' : 'en_GB',
      alternateLocale: isFr ? 'en_GB' : 'fr_FR',
      images: [ogImage],
      ...(type === 'article' && publishedTime ? { publishedTime, authors: [SITE_NAME] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  };
}
