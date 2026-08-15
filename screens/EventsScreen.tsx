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
      <div className="border-b border-gray-200 py-10 sm:py-14">
        <div className="container">
          <h1 className="mb-2 text-2xl font-extrabold sm:text-3xl">{t('heading')}</h1>
          <p className="text-base text-gray-500">{t('subheading')}</p>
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
                  className="card event-card flex flex-col no-underline"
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
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="event-card-cover-placeholder">
                        <span className="capitalize">{event.category}</span>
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
            <p className="py-10 text-center text-gray-500">
              {t('no_events')}
            </p>
          )}

          {/* ── Pagination Controls (Max 6 items/page) ── */}
          {totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="btn btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Previous Page"
              >
                <ChevronLeft size={16} /> {t('prev')}
              </button>

              <span className="text-sm font-semibold text-gray-600">
                {t('page')} {currentPage} {t('of')} {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="btn btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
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
