'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Language, translations } from '@/lib/i18n';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <section className="py-20 bg-slate-900/40 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
            {t.about.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.about.heading}
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-3 shadow-lg">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-950">
                <Image
                  src="/images/nde_in_office.jpeg"
                  alt="Nfor Nde Nyambi in office - Senior Software Engineer"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text & Stats */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {t.about.paragraph1}
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t.about.paragraph2}
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t.about.paragraph3}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-blue-400">6+</p>
                <p className="text-slate-400 text-xs mt-1">{t.about.keyMetrics.years}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-blue-400">2,400+</p>
                <p className="text-slate-400 text-xs mt-1">{t.about.keyMetrics.users}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-blue-400">7</p>
                <p className="text-slate-400 text-xs mt-1">{t.about.keyMetrics.events}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">A+</p>
                <p className="text-slate-400 text-xs mt-1">{t.about.keyMetrics.grade}</p>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5 text-slate-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>Full-Stack Engineering & AI Systems Architecture (Next.js, Python, TypeScript, SQL, Prisma)</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>Technical Leadership & Developer Mentorship (Orange Digital Center Internship Facilitator)</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300 text-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>National Media Recognitions (CRTV TechFusion Broadcast, The Curioscope Newspaper, Wandaprep Interview)</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
