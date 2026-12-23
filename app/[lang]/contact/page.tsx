import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ContactScreen from '@/screens/ContactScreen';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMetadata, LOCALES } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

interface ContactPageProps {
  params: Promise<{ lang: string }>;
}

const CRUMB = { en: 'Contact', fr: 'Contact' };

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'contact.meta' });
  return buildMetadata({
    lang,
    path: '/contact',
    title: t('title'),
    description: t('description'),
    type: 'website',
    image: { url: '/images/og-image.jpg', alt: 'Nfor Nde Nyambi', width: 1200, height: 630 },
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return (
    <>
      <BreadcrumbJsonLd lang={lang} items={[{ name: CRUMB[lang as 'en' | 'fr'] ?? CRUMB.en, path: '/contact' }]} />
      <ContactScreen lang={lang} />
    </>
  );
}
