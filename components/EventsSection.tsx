'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { portfolioEvents } from '@/lib/eventsData';
import { Language, translations } from '@/lib/i18n';
import { Calendar, ChevronRight, Layers } from 'lucide-react';

interface EventsSectionProps {
  lang: Language;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ lang }) => {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredEvents =
    activeCategory === 'all'
      ? portfolioEvents
      : portfolioEvents.filter((evt) => evt.category === activeCategory);

  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            {t.events.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Major Events, Publications & Articles
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {t.events.sectionSubtitle}
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {[
            { key: 'all', label: t.events.filterAll },
            { key: 'research', label: t.events.filterResearch },
            { key: 'mentorship', label: t.events.filterMentorship },
            { key: 'interviews', label: t.events.filterInterviews },
            { key: 'jury', label: t.events.filterJury },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeCategory === cat.key
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:border-slate-700 transition flex flex-col justify-between"
            >
              <div className="relative h-48 sm:h-52 w-full bg-slate-950 overflow-hidden">
                {evt.featuredImage ? (
                  <Image
                    src={evt.featuredImage}
                    alt={evt.title[lang]}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-950 text-slate-700">
                    <Layers className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800 text-[11px] font-mono text-blue-400 font-bold uppercase">
                  {evt.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{evt.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition line-clamp-2">
                    {evt.title[lang]}
                  </h3>
                  {evt.subtitle && (
                    <p className="text-xs font-medium text-cyan-400 line-clamp-1">
                      {evt.subtitle[lang]}
                    </p>
                  )}
                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                    {evt.summary[lang]}
                  </p>
                </div>

                <Link
                  href={`/${lang}/events/${evt.id}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white font-semibold text-xs transition"
                >
                  <span>Read Dedicated Article Page</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
