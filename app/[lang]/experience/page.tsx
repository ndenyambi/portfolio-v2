import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ExperienceScreen from '@/screens/ExperienceScreen';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMetadata, LOCALES } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface ExperiencePageProps {
  params: Promise<{ lang: string }>;
}

const CRUMB = { en: 'Experience', fr: 'Expérience' };

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'experience.meta' });
  return buildMetadata({
    lang,
    path: '/experience',
    title: t('title'),
    description: t('description'),
    type: 'website',
    image: { url: '/images/og-image.jpg', alt: 'Nfor Nde Nyambi', width: 1200, height: 630 },
  });
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return (
    <>
      <BreadcrumbJsonLd lang={lang} items={[{ name: CRUMB[lang as 'en' | 'fr'] ?? CRUMB.en, path: '/experience' }]} />
      <ExperienceScreen lang={lang} />
    </>
  );
}
