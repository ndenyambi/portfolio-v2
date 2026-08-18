import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getEventById, getAllEventIds } from '@/lib/eventsData';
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
    const tNotFound = await getTranslations({ locale: lang, namespace: 'event_detail' });
    return { title: tNotFound('not_found_title') };
  }

  const title = `${event.title[locale]} | Nfor Nde Nyambi`;
  const description = event.summary[locale];
  const categoryLabel = await getTranslations({ locale: lang, namespace: 'events' });

  return {
    title,
    description,
    keywords: [
      'Nfor Nde Nyambi', event.title[locale],
      categoryLabel(`filter_${event.category}` as Parameters<typeof categoryLabel>[0]),
      'NdeTek', lang === 'fr' ? "Université de Buea" : 'University of Buea',
      lang === 'fr' ? 'Génie Logiciel Cameroun' : 'Software Engineering Cameroon',
      ...(event.tools ?? []),
    ],
    openGraph: {
      title,
      description,
      type: 'article',
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
      alternateLocale: lang === 'fr' ? 'en_GB' : 'fr_FR',
      images: event.featuredImage
        ? [{ url: event.featuredImage, alt: event.title[locale] }]
        : [{ url: '/images/nde_in_office.jpeg', alt: 'Nfor Nde Nyambi' }],
      publishedTime: event.date,
      authors: ['Nfor Nde Nyambi'],
      tags: [event.category, 'Nfor Nde Nyambi', 'NdeTek'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `/${lang}/events/${id}`,
      languages: { en: `/en/events/${id}`, fr: `/fr/events/${id}` },
    },
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { lang, id } = await params;
  setRequestLocale(lang);
  const event = getEventById(id);

  if (!event) notFound();

  return <EventDetailScreen event={event} lang={lang} />;
}
