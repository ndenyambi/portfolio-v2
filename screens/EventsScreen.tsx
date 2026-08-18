'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { portfolioEvents, PortfolioEvent } from '@/lib/eventsData';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, fadeUpItem, hoverLift, hoverPress, EASE } from '@/components/motion/Reveal';

interface EventsScreenProps {
  lang: string;
}

type Category = 'all' | 'research' | 'mentorship' | 'interviews' | 'jury';

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  research: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  mentorship: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  interviews: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  jury: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/20' },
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
    <div className="pt-24 space-y-16 pb-20">
      {/* Banner Header */}
      <section className="relative py-12 border-b border-white/5 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-3.5 py-1.5 rounded-full border border-indigo-500/20 text-xs font-semibold uppercase tracking-wider">
              <span>{t('badge')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-5">
              {t('heading')}
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl">{t('subheading')}</p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Category Filters */}
        <Reveal className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => handleFilterChange(key)}
              className={`relative px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-colors duration-200 border ${
                activeFilter === key
                  ? 'text-white border-indigo-500'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border-white/10 hover:border-white/20'
              }`}
            >
              {activeFilter === key && (
                <motion.span
                  layoutId="events-filter-active"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-indigo-600 shadow-lg shadow-indigo-500/25"
                />
              )}
              {label}
            </button>
          ))}
        </Reveal>

        {/* Events Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${currentPage}`}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {paginatedEvents.map((event) => {
              const categoryStyle = categoryColors[event.category] || categoryColors.research;
              const coverSrc = event.featuredImage
                ? (event.featuredImage.startsWith('/media') ? `/api/media?path=${encodeURIComponent(event.featuredImage)}` : event.featuredImage)
                : undefined;

              return (
                <motion.div key={event.id} variants={fadeUpItem} {...hoverLift}>
                <Link
                  href={`/${lang}/events/${event.id}`}
                  className="glass-panel rounded-3xl border border-white/10 overflow-hidden glass-card-hover flex flex-col group h-full"
                  aria-label={event.title[locale]}
                >
                  {/* Cover Image */}
                  <div className="relative h-56 w-full bg-slate-900 overflow-hidden">
                    {coverSrc ? (
                      <Image
                        src={coverSrc}
                        alt={event.title[locale]}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500 font-bold uppercase tracking-wider text-xs">
                        {t(`filter_${event.category}` as Parameters<typeof t>[0])}
                      </div>
                    )}

                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-md ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}
                      >
                        {t(`filter_${event.category}` as Parameters<typeof t>[0])}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-400 font-medium">{event.date}</p>
                      <h2 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                        {event.title[locale]}
                      </h2>
                      <p className="text-slate-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                        {event.summary[locale]}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                      <span>{t('read_more')}</span>
                      <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 glass-panel rounded-3xl border border-white/10 text-slate-400"
          >
            {t('no_events')}
          </motion.div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <Reveal className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <motion.button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white font-semibold text-xs disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 transition-colors"
              whileHover={currentPage > 1 ? { scale: 1.05 } : undefined}
              whileTap={currentPage > 1 ? { scale: 0.95 } : undefined}
            >
              <ChevronLeft size={16} /> {t('prev')}
            </motion.button>

            <span className="text-xs font-semibold text-slate-400">
              {t('page')} {currentPage} {t('of')} {totalPages}
            </span>

            <motion.button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white font-semibold text-xs disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 transition-colors"
              whileHover={currentPage < totalPages ? { scale: 1.05 } : undefined}
              whileTap={currentPage < totalPages ? { scale: 0.95 } : undefined}
            >
              {t('next')} <ChevronRight size={16} />
            </motion.button>
          </Reveal>
        )}
      </div>
    </div>
  );
}
