import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import HomeScreen from '@/screens/HomeScreen';

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'home.meta' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Nfor Nde Nyambi', 'Senior Software Engineer Cameroon', 'NdeTek', 'NdeTek Papers',
      'MTech Software Engineering University of Buea', 'UK Global Talent Visa Tech',
      'Full Stack Developer Buea', 'AI CRM Chatbot', 'EduPulse', 'Tech Entrepreneur Africa',
    ],
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'website',
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
      alternateLocale: lang === 'fr' ? 'en_GB' : 'fr_FR',
      images: [{ url: '/images/nde_in_office.jpeg', width: 1200, height: 630, alt: 'Nfor Nde Nyambi — Senior Software Engineer & CEO of NdeTek' }],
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
  return <HomeScreen lang={lang} />;
}
