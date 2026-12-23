import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AboutScreen from '@/screens/AboutScreen';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMetadata, LOCALES } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface AboutPageProps {
  params: Promise<{ lang: string }>;
}

const CRUMB = { en: 'About', fr: 'À propos' };

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'about.meta' });
  return buildMetadata({
    lang,
    path: '/about',
    title: t('title'),
    description: t('description'),
    type: 'profile',
    image: { url: '/images/me/portrait-formal.jpg', alt: 'Nfor Nde Nyambi', width: 1280, height: 1600 },
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return (
    <>
      <BreadcrumbJsonLd lang={lang} items={[{ name: CRUMB[lang as 'en' | 'fr'] ?? CRUMB.en, path: '/about' }]} />
      <AboutScreen lang={lang} />
    </>
  );
}
