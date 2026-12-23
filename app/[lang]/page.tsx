import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import HomeScreen from '@/screens/HomeScreen';
import { buildMetadata, LOCALES } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'home.meta' });
  return buildMetadata({
    lang,
    path: '',
    title: t('title'),
    description: t('description'),
    type: 'profile',
    keywords: [
      'Nfor Nde Nyambi', 'Shoracy', 'NdeTek', 'Nkwa',
      lang === 'fr' ? 'Ingénieur full-stack Cameroun' : 'Full-stack engineer Cameroon',
      lang === 'fr' ? 'Développeur Next.js Buea' : 'Next.js developer Buea',
      'React Native', 'NestJS',
    ],
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return <HomeScreen lang={lang} />;
}
