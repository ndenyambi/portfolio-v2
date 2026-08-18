import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ContactScreen from '@/screens/ContactScreen';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }];
}

interface ContactPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'contact.meta' });

  const keywords = lang === 'fr'
    ? [
        'Contacter Nfor Nde Nyambi', 'Contact NdeTek', 'Ingénieur logiciel Buea WhatsApp',
        'Recruter ingénieur logiciel Cameroun', 'Email Nfor Nde',
      ]
    : [
        'Contact Nfor Nde Nyambi', 'NdeTek contact', 'Software engineer Buea WhatsApp',
        'Hire software engineer Cameroon', 'Nfor Nde email',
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
      canonical: `/${lang}/contact`,
      languages: { en: '/en/contact', fr: '/fr/contact' },
    },
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  return <ContactScreen lang={lang} />;
}
