import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ExperienceScreen from '@/screens/ExperienceScreen';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }];
}

interface ExperiencePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'experience.meta' });

  const keywords = lang === 'fr'
    ? [
        'Expérience Nfor Nde Nyambi', 'CV Nfor Nde Nyambi', 'CV ingénieur logiciel Buea',
        'Ingénieur principal NdeTek', 'MTech Université de Buea', 'Ingénieur à distance Yaakyi UK',
      ]
    : [
        'Nfor Nde Nyambi experience', 'Nfor Nde Nyambi resume', 'Software engineer resume Buea',
        'NdeTek lead engineer', 'MTech University of Buea', 'Yaakyi UK remote engineer',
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
      canonical: `/${lang}/experience`,
      languages: { en: '/en/experience', fr: '/fr/experience' },
    },
  };
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return <ExperienceScreen lang={lang} />;
}
