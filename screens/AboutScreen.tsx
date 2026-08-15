'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

interface AboutScreenProps {
  lang: string;
}

export default function AboutScreen({ lang }: AboutScreenProps) {
  const t = useTranslations('about');

  const metrics = [
    { number: '6+', label: t('metrics.years') },
    { number: '2,400+', label: t('metrics.users') },
    { number: '7+', label: t('metrics.events') },
    { number: 'Highest', label: t('metrics.distinction') },
  ];

  const highlights = t.raw('highlights') as string[];

  return (
    <>
      {/* ── Page Header ── */}
      <div className="border-b border-gray-200 py-10 sm:py-14">
        <div className="container">
          <h1 className="mb-2 text-2xl font-extrabold sm:text-3xl">{t('heading')}</h1>
          <p className="text-base text-gray-500">{t('subheading')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            {/* ── Left: Text ── */}
            <div>
              <p className="mb-5">{t('bio_1')}</p>
              <p className="mb-5">{t('bio_2')}</p>
              <p className="mb-8">{t('bio_3')}</p>

              {/* Metrics */}
              <div className="about-metrics">
                {metrics.map((m) => (
                  <div className="about-metric" key={m.label}>
                    <span className="about-metric-number">{m.number}</span>
                    <span className="about-metric-label">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="mt-8">
                <h2 className="mb-4 text-lg font-bold">{t('highlights_title')}</h2>
                <ul className="about-highlights">
                  {highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={`/${lang}/events`} className="btn btn-primary">
                  {t('cta_events')}
                </Link>
                <Link href={`/${lang}/contact`} className="btn btn-secondary">
                  {t('cta_contact')}
                </Link>
              </div>
            </div>

            {/* ── Right: Photo ── */}
            <div className="about-photo-wrap">
              <Image
                src="/images/nde_in_office.jpeg"
                alt="Nfor Nde Nyambi, Senior Software Engineer and CEO of NdeTek, photographed in office"
                width={320}
                height={420}
                className="about-photo aspect-[3/4] h-auto w-full rounded-xl border border-gray-200 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
