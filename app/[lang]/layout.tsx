import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';

const locales = ['en', 'fr'];

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { lang } = await params;

  if (!locales.includes(lang)) {
    notFound();
  }

  setRequestLocale(lang);

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages} locale={lang}>
      <JsonLd lang={lang} />
      <Navbar lang={lang} />
      <main>{children}</main>
      <Footer lang={lang} />
    </NextIntlClientProvider>
  );
}
