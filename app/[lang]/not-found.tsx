import NotFoundScreen from '@/screens/NotFoundScreen';
import { getLocale } from 'next-intl/server';

export default async function LocaleNotFound() {
  const lang = await getLocale();
  return <NotFoundScreen lang={lang} />;
}
