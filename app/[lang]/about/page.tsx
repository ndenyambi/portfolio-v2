import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AboutScreen from '@/screens/AboutScreen';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }];
}

interface AboutPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'about.meta' });
  const tAbout = await getTranslations({ locale: lang, namespace: 'about' });

  const keywords = lang === 'fr'
    ? [
        'Biographie Nfor Nde Nyambi', 'Fondateur NdeTek', 'Ingénieur logiciel Buea Cameroun',
        'MTech Université de Buea', 'Système IA EduPulse', 'Entrepreneur tech Afrique',
      ]
    : [
        'Nfor Nde Nyambi biography', 'NdeTek founder', 'Software engineer Buea Cameroon',
        'MTech University of Buea', 'EduPulse AI system', 'Tech entrepreneur Africa',
      ];

  return {
    title: t('title'),
    description: t('description'),
    keywords,
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'profile',
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
      images: [{ url: '/images/nde_in_office.jpeg', alt: tAbout('photo_alt') }],
    },
    alternates: {
      canonical: `/${lang}/about`,
      languages: { en: '/en/about', fr: '/fr/about' },
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return <AboutScreen lang={lang} />;
}
