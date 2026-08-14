import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import AboutScreen from '@/screens/AboutScreen';

interface AboutPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'about.meta' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Nfor Nde Nyambi biography', 'NdeTek founder', 'Software engineer Buea Cameroon',
      'MTech University of Buea', 'EduPulse AI system', 'Tech entrepreneur Africa',
    ],
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'profile',
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
      images: [{ url: '/images/nde_in_office.jpeg', alt: 'Nfor Nde Nyambi in office' }],
    },
    alternates: {
      canonical: `/${lang}/about`,
      languages: { en: '/en/about', fr: '/fr/about' },
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { lang } = await params;
  return <AboutScreen lang={lang} />;
}
