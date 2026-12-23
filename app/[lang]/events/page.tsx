import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import EventsScreen from '@/screens/EventsScreen';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMetadata, LOCALES } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface EventsPageProps {
  params: Promise<{ lang: string }>;
}

const CRUMB = { en: 'Talks & events', fr: 'Interventions' };

export async function generateMetadata({ params }: EventsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'events.meta' });
  return buildMetadata({
    lang,
    path: '/events',
    title: t('title'),
    description: t('description'),
    type: 'website',
    image: { url: '/images/og-image.jpg', alt: 'Nfor Nde Nyambi', width: 1200, height: 630 },
  });
}

export default async function EventsPage({ params }: EventsPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return (
    <>
      <BreadcrumbJsonLd lang={lang} items={[{ name: CRUMB[lang as 'en' | 'fr'] ?? CRUMB.en, path: '/events' }]} />
      <EventsScreen lang={lang} />
    </>
  );
}
