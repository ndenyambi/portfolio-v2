import { useTranslations } from 'next-intl';
import { Container, Button, ArrowLink } from '@/components/ui';

interface NotFoundScreenProps {
  lang: string;
}

export default function NotFoundScreen({ lang }: NotFoundScreenProps) {
  const t = useTranslations('not_found');

  return (
    <section className="py-24 sm:py-36">
      <Container>
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-7xl">
          {t('title')}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{t('description')}</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Button href={`/${lang}`}>{t('cta_home')}</Button>
          <ArrowLink href={`/${lang}/projects`}>{t('cta_work')}</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
