'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { portfolioEvents, PortfolioEvent } from '@/lib/eventsData';

interface EventsScreenProps {
  lang: string;
}

type Category = 'all' | 'research' | 'mentorship' | 'interviews' | 'jury';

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

export default function EventsScreen({ lang }: EventsScreenProps) {
  const t = useTranslations('events');
  const tDetail = useTranslations('event_detail');
  const [activeFilter, setActiveFilter] = useState<Category>('all');

  const locale = lang as 'en' | 'fr';

  const filters: { key: Category; label: string }[] = [
    { key: 'all', label: t('filter_all') },
    { key: 'research', label: t('filter_research') },
    { key: 'mentorship', label: t('filter_mentorship') },
    { key: 'interviews', label: t('filter_interviews') },
    { key: 'jury', label: t('filter_jury') },
  ];

  const filtered: PortfolioEvent[] =
    activeFilter === 'all'
      ? portfolioEvents
      : portfolioEvents.filter((e) => e.category === activeFilter);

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
          {/* ── Filter Tabs ── */}
          <div className="filter-tabs" role="tablist" aria-label="Filter events by category">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                className={`filter-tab ${activeFilter === key ? 'active' : ''}`}
                onClick={() => setActiveFilter(key)}
                role="tab"
                aria-selected={activeFilter === key}
              >
                {key !== 'all' && categoryIcons[key]} {label}
              </button>
            ))}
          </div>

          {/* ── Events Grid ── */}
          <div className="events-grid">
            {filtered.map((event) => (
              <Link
                key={event.id}
                href={`/${lang}/events/${event.id}`}
                className="card event-card"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
                aria-label={event.title[locale]}
              >
                {/* Cover */}
                <div className="event-card-cover">
                  {event.featuredImage ? (
                    <Image
                      src={event.featuredImage}
                      alt={event.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      style={{ objectFit: 'cover', objectPosition: 'center top' }}
                    />
                  ) : (
                    <div className="event-card-cover-placeholder">
                      <span style={{ fontSize: '2.5rem' }}>{categoryIcons[event.category]}</span>
                      <span style={{ textTransform: 'capitalize' }}>{event.category}</span>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="event-card-body">
                  <div className="event-card-meta">
                    <span className={`badge ${categoryColors[event.category]}`}>
                      {categoryIcons[event.category]} {event.category}
                    </span>
                    <span className="event-card-date">{event.date}</span>
                  </div>

                  <h2 className="event-card-title">{event.title[locale]}</h2>
                  <p className="event-card-summary">{event.summary[locale]}</p>

                  <span className="event-card-cta">{tDetail('back')} · Read full article →</span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '40px 0' }}>
              No events found for this category.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
