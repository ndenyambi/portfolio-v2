import type { Metadata } from 'next';
import { getTranslations, getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { cookies } from 'next/headers';
import NotFoundScreen from '@/screens/NotFoundScreen';

const LOCALES = ['en', 'fr'] as const;
type Locale = (typeof LOCALES)[number];

async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get('NEXT_LOCALE')?.value;
  return LOCALES.includes(cookie as Locale) ? (cookie as Locale) : 'en';
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = await getTranslations({ locale: lang, namespace: 'not_found' });

  return {
    title: `${t('title')} | Nfor Nde Nyambi`,
    description: t('description'),
    robots: { index: false, follow: false },
  };
}

export default async function NotFound() {
  const lang = await getLocale();
  const messages = await getMessages({ locale: lang });

  return (
    <NextIntlClientProvider locale={lang} messages={messages}>
      <NotFoundScreen lang={lang} />
    </NextIntlClientProvider>
  );
}
