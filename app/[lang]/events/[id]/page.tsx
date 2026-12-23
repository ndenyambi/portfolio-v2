import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getEventById, getAllEventIds, mediaSrc } from '@/lib/eventsData';
import { buildMetadata } from '@/lib/seo';
import { BreadcrumbJsonLd, EventJsonLd } from '@/components/JsonLd';
import EventDetailScreen from '@/screens/EventDetailScreen';

interface EventPageProps {
  params: Promise<{ lang: string; id: string }>;
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  const ids = getAllEventIds();
  const locales = ['en', 'fr'];
  return locales.flatMap((lang) => ids.map((id) => ({ lang, id })));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const event = getEventById(id);
  const locale = lang as 'en' | 'fr';

  if (!event) {
    const t = await getTranslations({ locale: lang, namespace: 'event_detail' });
    return { title: t('not_found_title'), robots: { index: false } };
  }

  const title = event.title[locale];
  return buildMetadata({
    lang,
    path: `/events/${id}`,
    title: title.length > 58 ? title : `${title} | Nfor Nde Nyambi`,
    description: event.summary[locale].length > 160 ? `${event.summary[locale].slice(0, 157).trimEnd()}…` : event.summary[locale],
    type: 'article',
    publishedTime: event.dateSort,
    keywords: ['Nfor Nde Nyambi', ...(event.tools ?? [])],
    image: event.featuredImage
      ? { url: mediaSrc(event.featuredImage), alt: title }
      : undefined,
  });
}

export default async function EventPage({ params }: EventPageProps) {
  const { lang, id } = await params;
  setRequestLocale(lang);
  const event = getEventById(id);

  if (!event) notFound();

  const locale = lang as 'en' | 'fr';
  return (
    <>
      <BreadcrumbJsonLd
        lang={lang}
        items={[
          { name: locale === 'fr' ? 'Interventions' : 'Talks & events', path: '/events' },
          { name: event.title[locale], path: `/events/${id}` },
        ]}
      />
      <EventJsonLd lang={lang} event={event} />
      <EventDetailScreen event={event} lang={lang} />
    </>
  );
}
