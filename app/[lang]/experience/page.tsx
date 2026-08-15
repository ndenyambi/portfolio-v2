import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ExperienceScreen from '@/screens/ExperienceScreen';

interface ExperiencePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'experience.meta' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Nfor Nde Nyambi experience', 'Nfor Nde Nyambi resume', 'Software engineer resume Buea',
      'NdeTek lead engineer', 'MTech University of Buea', 'Yaakyi UK remote engineer',
    ],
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
  return <ExperienceScreen lang={lang} />;
}
