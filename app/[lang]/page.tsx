import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import HomeScreen from '@/screens/HomeScreen';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }];
}

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'home.meta' });
  const tHero = await getTranslations({ locale: lang, namespace: 'home.hero' });

  const keywords = lang === 'fr'
    ? [
        'Nfor Nde Nyambi', 'Ingénieur Logiciel Senior Cameroun', 'NdeTek', 'NdeTek Papers',
        'MTech Génie Logiciel Université de Buea', 'Développeur Full Stack Buea',
        'Chatbot IA CRM', 'EduPulse', 'Entrepreneur Tech Afrique',
      ]
    : [
        'Nfor Nde Nyambi', 'Senior Software Engineer Cameroon', 'NdeTek', 'NdeTek Papers',
        'MTech Software Engineering University of Buea', 'UK Global Talent Visa Tech',
        'Full Stack Developer Buea', 'AI CRM Chatbot', 'EduPulse', 'Tech Entrepreneur Africa',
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
      alternateLocale: lang === 'fr' ? 'en_GB' : 'fr_FR',
      images: [{ url: '/images/nde_in_office.jpeg', width: 1200, height: 630, alt: tHero('photo_alt') }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/images/nde_in_office.jpeg'],
    },
    alternates: {
      canonical: `/${lang}`,
      languages: { en: '/en', fr: '/fr' },
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return <HomeScreen lang={lang} />;
}
