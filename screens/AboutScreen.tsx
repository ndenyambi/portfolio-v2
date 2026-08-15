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
      <div style={{ padding: '56px 0 40px', borderBottom: '1px solid #e5e7eb' }}>
        <div className="container">
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>{t('heading')}</h1>
          <p style={{ color: '#6b7280', fontSize: '1rem' }}>{t('subheading')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            {/* ── Left: Text ── */}
            <div>
              <p style={{ marginBottom: 20 }}>{t('bio_1')}</p>
              <p style={{ marginBottom: 20 }}>{t('bio_2')}</p>
              <p style={{ marginBottom: 32 }}>{t('bio_3')}</p>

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
              <div style={{ marginTop: 32 }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16 }}>{t('highlights_title')}</h2>
                <ul className="about-highlights">
                  {highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: 36, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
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
                className="about-photo"
                style={{ objectFit: 'cover', objectPosition: 'center top', borderRadius: 12, border: '1px solid #e5e7eb', width: '100%', height: 'auto', aspectRatio: '3/4' }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
