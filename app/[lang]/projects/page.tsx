import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ProjectsScreen from '@/screens/ProjectsScreen';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }];
}

interface ProjectsPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'projects.meta' });

  const keywords = lang === 'fr'
    ? [
        'Projets Nfor Nde Nyambi', 'Portfolio GitHub Nfor Nde Nyambi', 'Projets logiciels Buea',
        'Applications Next.js Cameroun', 'Projets Laravel Cameroun',
      ]
    : [
        'Nfor Nde Nyambi projects', 'Nfor Nde Nyambi GitHub portfolio', 'Software projects Buea',
        'Next.js apps Cameroon', 'Laravel projects Cameroon',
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
      canonical: `/${lang}/projects`,
      languages: { en: '/en/projects', fr: '/fr/projects' },
    },
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return <ProjectsScreen lang={lang} />;
}
