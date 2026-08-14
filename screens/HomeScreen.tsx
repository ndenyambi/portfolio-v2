'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { portfolioEvents } from '@/lib/eventsData';

interface HomeScreenProps {
  lang: string;
}

const categoryColors: Record<string, string> = {
  research: 'badge-research',
  mentorship: 'badge-mentorship',
  interviews: 'badge-interviews',
  jury: 'badge-jury',
};

const categoryIcons: Record<string, string> = {
  research: '🎓',
  mentorship: '👨‍🏫',
  interviews: '🎙️',
  jury: '⚖️',
};

export default function HomeScreen({ lang }: HomeScreenProps) {
  const t = useTranslations('home');

  // Show only 3 featured events (most recent/impactful)
  const featured = portfolioEvents.slice(0, 3);

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="container hero-grid">
          {/* Left: Text content */}
          <div>
            <div className="hero-eyebrow">
              <span>👋</span>
              {t('hero.greeting')}
            </div>

            <h1 className="hero-name">{t('hero.name')}</h1>
            <p className="hero-title">{t('hero.title')}</p>

            <p className="hero-bio">{t('hero.bio')}</p>

            <div className="hero-badges">
              <span className="hero-badge">🏆 {t('hero.badge_mtech')}</span>
              <span className="hero-badge">⏱️ {t('hero.badge_experience')}</span>
              <span className="hero-badge">🚀 {t('hero.badge_ceo')}</span>
            </div>

            <div className="hero-actions">
              <Link href={`/${lang}/events`} className="btn btn-primary">
                {t('hero.cta_events')} →
              </Link>
              <Link href={`/${lang}/contact`} className="btn btn-secondary">
                {t('hero.cta_contact')}
              </Link>
            </div>
          </div>

          {/* Right: Photo */}
          <div className="hero-photo-wrap">
            <Image
              src="/images/nde_in_office.jpeg"
              alt="Nfor Nde Nyambi — Senior Software Engineer and CEO of NdeTek, Buea Cameroon"
              width={320}
              height={420}
              className="hero-photo"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Featured Events ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h2 className="section-heading">{t('featured.title')}</h2>
            </div>
            <Link href={`/${lang}/events`} className="btn btn-ghost" style={{ fontWeight: 600 }}>
              {t('featured.view_all')} →
            </Link>
          </div>

          <div className="events-grid">
            {featured.map((event) => (
              <Link
                key={event.id}
                href={`/${lang}/events/${event.id}`}
                className="card event-card"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
                aria-label={event.title[lang as 'en' | 'fr']}
              >
                {/* Cover image */}
                <div className="event-card-cover">
                  {event.featuredImage ? (
                    <Image
                      src={event.featuredImage}
                      alt={event.title[lang as 'en' | 'fr']}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      style={{ objectFit: 'cover', objectPosition: 'center' }}
                    />
                  ) : (
                    <div className="event-card-cover-placeholder">
                      <span style={{ fontSize: '2rem' }}>{categoryIcons[event.category]}</span>
                      <span>{event.category}</span>
                    </div>
                  )}
                </div>

                <div className="event-card-body">
                  <div className="event-card-meta">
                    <span className={`badge ${categoryColors[event.category]}`}>
                      {event.category}
                    </span>
                    <span className="event-card-date">{event.date}</span>
                  </div>
                  <h3 className="event-card-title">{event.title[lang as 'en' | 'fr']}</h3>
                  <p className="event-card-summary">{event.summary[lang as 'en' | 'fr']}</p>
                  <span className="event-card-cta">
                    Read more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
