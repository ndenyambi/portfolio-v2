import { getTranslations } from 'next-intl/server';
import { SITE_URL, SITE_NAME } from '@/lib/seo';
import { mediaSrc, type PortfolioEvent } from '@/lib/eventsData';

const PERSON_ID = `${SITE_URL}/#person`;

function Script({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Site-wide structured data: who Nfor is, the site, and the company he works at. */
export default async function JsonLd({ lang }: { lang: string }) {
  const t = await getTranslations({ locale: lang, namespace: 'jsonld' });
  const isFr = lang === 'fr';

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_NAME,
        alternateName: 'Nfor Nde',
        jobTitle: t('job_title'),
        url: `${SITE_URL}/${lang}`,
        image: `${SITE_URL}/images/me/portrait-listening.jpg`,
        email: 'mailto:nfornde8@gmail.com',
        worksFor: [
          { '@type': 'Organization', name: 'NdeTek', url: 'https://ndetek.com' },
          { '@type': 'Organization', name: 'Nkwa Tech Ltd', url: 'https://mynkwa.com' },
        ],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: isFr ? 'Université de Buea' : 'University of Buea',
        },
        knowsAbout: ['Software engineering', 'Next.js', 'NestJS', 'React Native', 'TypeScript', 'Laravel', 'MySQL', 'PostgreSQL'],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Buea',
          addressRegion: isFr ? 'Sud-Ouest' : 'South West',
          addressCountry: 'CM',
        },
        sameAs: [
          'https://www.linkedin.com/in/ndenyambi/',
          'https://github.com/ndenyambi',
          'https://x.com/ndenyambi',
          'https://www.instagram.com/ndenyambi/',
          'https://www.facebook.com/ndenyambi/',
          'https://www.tiktok.com/@ndenyambi',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ['en', 'fr'],
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Organization',
        name: 'NdeTek',
        url: 'https://ndetek.com',
        description: t('org_description'),
        employee: { '@id': PERSON_ID },
      },
    ],
  };

  return <Script data={graph} />;
}

/** Breadcrumb trail for an inner page: Home › …items. */
export function BreadcrumbJsonLd({ lang, items }: { lang: string; items: { name: string; path: string }[] }) {
  const all = [{ name: lang === 'fr' ? 'Accueil' : 'Home', path: '' }, ...items];
  return (
    <Script
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: all.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: `${SITE_URL}/${lang}${item.path}`,
        })),
      }}
    />
  );
}

/** A talk, training or interview, described as an article written by Nfor. */
export function EventJsonLd({ lang, event }: { lang: string; event: PortfolioEvent }) {
  const locale = lang as 'en' | 'fr';
  return (
    <Script
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: event.title[locale].slice(0, 110),
        description: event.summary[locale],
        datePublished: event.dateSort,
        inLanguage: lang,
        url: `${SITE_URL}/${lang}/events/${event.id}`,
        ...(event.featuredImage ? { image: `${SITE_URL}${mediaSrc(event.featuredImage)}` } : {}),
        author: { '@type': 'Person', '@id': PERSON_ID, name: SITE_NAME },
      }}
    />
  );
}
