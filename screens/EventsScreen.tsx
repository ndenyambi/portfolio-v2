'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { portfolioEvents, PortfolioEvent } from '@/lib/eventsData';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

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

const ITEMS_PER_PAGE = 6;

export default function EventsScreen({ lang }: EventsScreenProps) {
  const t = useTranslations('events');
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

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

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE) || 1;
  const paginatedEvents = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFilterChange = (cat: Category) => {
    setActiveFilter(cat);
    setCurrentPage(1);
  };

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
                onClick={() => handleFilterChange(key)}
                role="tab"
                aria-selected={activeFilter === key}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Events Grid (Max 6 per page) ── */}
          <div className="events-grid">
            {paginatedEvents.map((event) => {
              const coverSrc = event.featuredImage
                ? (event.featuredImage.startsWith('/media') ? `/api/video?path=${encodeURIComponent(event.featuredImage)}` : event.featuredImage)
                : undefined;

              return (
                <Link
                  key={event.id}
                  href={`/${lang}/events/${event.id}`}
                  className="card event-card"
                  style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
                  aria-label={event.title[locale]}
                >
                  {/* Cover */}
                  <div className="event-card-cover">
                    {coverSrc ? (
                      <Image
                        src={coverSrc}
                        alt={event.title[locale]}
                        fill
                        sizes="(max-width: 768px) 100vw, 350px"
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    ) : (
                      <div className="event-card-cover-placeholder">
                        <span style={{ textTransform: 'capitalize' }}>{event.category}</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="event-card-body">
                    <div className="event-card-meta">
                      <span className={`badge ${categoryColors[event.category]}`}>
                        {event.category}
                      </span>
                      <span className="event-card-date">{event.date}</span>
                    </div>

                    <h2 className="event-card-title">{event.title[locale]}</h2>
                    <p className="event-card-summary">{event.summary[locale]}</p>

                    <span className="event-card-cta">{t('read_more')} <ArrowRight size={14} /></span>
                  </div>
                </Link>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '40px 0' }}>
              {t('no_events')}
            </p>
          )}

          {/* ── Pagination Controls (Max 6 items/page) ── */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '48px' }}>
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="btn btn-secondary"
                style={{ opacity: currentPage <= 1 ? 0.5 : 1, cursor: currentPage <= 1 ? 'not-allowed' : 'pointer' }}
                aria-label="Previous Page"
              >
                <ChevronLeft size={16} /> {t('prev')}
              </button>

              <span style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: 600 }}>
                {t('page')} {currentPage} {t('of')} {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="btn btn-secondary"
                style={{ opacity: currentPage >= totalPages ? 0.5 : 1, cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer' }}
                aria-label="Next Page"
              >
                {t('next')} <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
