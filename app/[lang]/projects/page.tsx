import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ProjectsScreen from '@/screens/ProjectsScreen';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMetadata, LOCALES } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface ProjectsPageProps {
  params: Promise<{ lang: string }>;
}

const CRUMB = { en: 'Work', fr: 'Réalisations' };

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'projects.meta' });
  return buildMetadata({
    lang,
    path: '/projects',
    title: t('title'),
    description: t('description'),
    type: 'website',
    image: { url: '/images/projects/shoracy.jpg', alt: 'Shoracy', width: 1600, height: 1000 },
  });
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return (
    <>
      <BreadcrumbJsonLd lang={lang} items={[{ name: CRUMB[lang as 'en' | 'fr'] ?? CRUMB.en, path: '/projects' }]} />
      <ProjectsScreen lang={lang} />
    </>
  );
}
