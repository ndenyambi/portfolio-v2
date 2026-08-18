import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import EventsScreen from '@/screens/EventsScreen';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }];
}

interface EventsPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: EventsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'events.meta' });

  const keywords = lang === 'fr'
    ? [
        'Événements de carrière Nfor Nde Nyambi', 'Soutenance MTech Université de Buea',
        'Interview CRTV TechFusion', 'Jury hackathon Orange Digital Center',
        'Formation PHP Buea', 'Interview NdeTek Papers Curioscope',
      ]
    : [
        'Nfor Nde Nyambi career events', 'MTech defence University of Buea',
        'CRTV TechFusion interview', 'Orange Digital Center hackathon jury',
        'PHP training Buea', 'NdeTek Papers Curioscope interview',
      ];

  return {
    title: t('title'),
    description: t('description'),
    keywords,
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
  setRequestLocale(lang);
  return <EventsScreen lang={lang} />;
}
