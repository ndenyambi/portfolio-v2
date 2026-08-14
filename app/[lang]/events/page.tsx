import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import EventsScreen from '@/screens/EventsScreen';

interface EventsPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: EventsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'events.meta' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Nfor Nde Nyambi career events', 'MTech defence University of Buea',
      'CRTV TechFusion interview', 'Orange Digital Center hackathon jury',
      'PHP training Buea', 'NdeTek Papers Curioscope interview',
    ],
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'website',
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
    },
    alternates: {
      canonical: `/${lang}/events`,
      languages: { en: '/en/events', fr: '/fr/events' },
    },
  };
}

export default async function EventsPage({ params }: EventsPageProps) {
  const { lang } = await params;
  return <EventsScreen lang={lang} />;
}
