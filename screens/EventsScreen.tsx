'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { portfolioEvents, mediaSrc } from '@/lib/eventsData';
import { Container, PageHeader } from '@/components/ui';

interface EventsScreenProps {
  lang: string;
}

type Category = 'all' | 'research' | 'mentorship' | 'interviews' | 'jury';
const CATEGORIES: Category[] = ['all', 'research', 'mentorship', 'interviews', 'jury'];

export default function EventsScreen({ lang }: EventsScreenProps) {
  const t = useTranslations('events');
  const [active, setActive] = useState<Category>('all');
  const locale = lang as 'en' | 'fr';

  const shown = active === 'all' ? portfolioEvents : portfolioEvents.filter((e) => e.category === active);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('heading')} intro={t('subheading')} />

      <section className="py-12 sm:py-16">
        <Container>
          <div role="tablist" aria-label={t('filter_all')} className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                type="button"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`-mb-px border-b py-3 text-[0.95rem] transition-colors ${
                  active === c ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {t(`filter_${c}`)}
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="py-16 text-ink-soft">{t('no_events')}</p>
          ) : (
            <ul className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {shown.map((e, i) => (
                <li key={e.id}>
                  <Link href={`/${lang}/events/${e.id}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-line bg-mist">
                      {e.featuredImage && (
                        <Image
                          src={mediaSrc(e.featuredImage)}
                          alt={e.title[locale]}
                          fill
                          sizes="(max-width: 768px) 100vw, 520px"
                          className="object-cover object-top"
                          preload={i < 2}
                        />
                      )}
                    </div>
                    <p className="eyebrow mt-6">
                      {e.date} · {t(`filter_${e.category}`)}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-ink group-hover:text-accent">
                      {e.title[locale]}
                    </h2>
                    <p className="mt-3 line-clamp-3 leading-relaxed text-ink-soft">{e.summary[locale]}</p>
                    <p className="mt-4 text-[0.95rem] font-medium text-ink">
                      <span className="text-link">{t('read_more')}</span> <span aria-hidden>→</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
