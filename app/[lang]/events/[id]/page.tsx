import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getEventById, getAllEventIds } from '@/lib/eventsData';
import EventDetailScreen from '@/screens/EventDetailScreen';

interface EventPageProps {
  params: Promise<{ lang: string; id: string }>;
}

export async function generateStaticParams() {
  const ids = getAllEventIds();
  const locales = ['en', 'fr'];
  return locales.flatMap((lang) => ids.map((id) => ({ lang, id })));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const event = getEventById(id);

  if (!event) return { title: 'Event Not Found' };

  const locale = lang as 'en' | 'fr';
  const title = `${event.title[locale]} | Nfor Nde Nyambi`;
  const description = event.summary[locale];

  return {
    title,
    description,
    keywords: [
      'Nfor Nde Nyambi', event.title.en,
      event.category, 'NdeTek', 'University of Buea', 'Software Engineering Cameroon',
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
  const event = getEventById(id);

  if (!event) notFound();

  return <EventDetailScreen event={event} lang={lang} />;
}
