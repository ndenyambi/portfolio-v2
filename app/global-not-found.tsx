import type { Metadata } from 'next';
import { getMessages, getTranslations } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { cookies } from 'next/headers';
import NotFoundScreen from '@/screens/NotFoundScreen';
import { fontVariables } from '@/lib/fonts';
import './globals.css';

const LOCALES = ['en', 'fr'] as const;
type Locale = (typeof LOCALES)[number];

async function getLocale(): Promise<Locale> {
  const cookie = (await cookies()).get('NEXT_LOCALE')?.value;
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

/** 404 for URLs that match no route at all (outside /en and /fr). */
export default async function GlobalNotFound() {
  const lang = await getLocale();
  const messages = await getMessages({ locale: lang });

  return (
    <html lang={lang} className={fontVariables}>
      <body className="min-h-screen bg-white text-ink antialiased">
        <NextIntlClientProvider locale={lang} messages={messages}>
          <NotFoundScreen lang={lang} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
