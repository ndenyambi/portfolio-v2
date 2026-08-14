'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import { Language, translations } from '@/lib/i18n';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <section className="py-16 md:py-24 bg-slate-950 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Title */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>{t.hero.subtitle}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">{t.hero.experienceBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {t.hero.greeting}{' '}
              <span className="text-blue-500">
                Nfor Nde Nyambi
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-300">
              {t.hero.title}
            </h2>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              {t.hero.bio}
            </p>

            {/* Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 max-w-xl">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <GraduationCap className="w-5 h-5 text-blue-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-slate-100">MTech in Software Engineering</p>
                  <p className="text-slate-400">Highest Distinction • Univ. of Buea</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <Briefcase className="w-5 h-5 text-blue-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-slate-100">Founder & CEO @ NdeTek</p>
                  <p className="text-slate-400">Creator of NdeTek Papers (2,400+ Users)</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/${lang}/events`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition"
              >
                <span>{t.hero.downloads}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-sm border border-slate-800 transition"
              >
                <span>{t.hero.getInTouch}</span>
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase">Social Handles:</span>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.tiktok.com/@nfornde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition"
                  title="TikTok @nfornde"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.525 2.015a.056.056 0 0 0-.01 0 9.07 9.07 0 0 1-5.187 1.62c-3.167 0-5.83 2.115-6.62 5.093a6.837 6.837 0 0 0 .74 5.37 6.776 6.776 0 0 0 4.67 3.235c.42.062.845.094 1.272.094 2.82 0 5.286-1.748 6.186-4.38a6.838 6.838 0 0 0-.25-4.992v-.004l.004-.01a.05.05 0 0 0 .004-.018V2.015zm7.38 6.3a8.946 8.946 0 0 1-4.78-1.572v7.195c0 3.79-3.08 6.864-6.87 6.864a6.87 6.87 0 0 1-6.87-6.864c0-3.325 2.37-6.108 5.61-6.732v3.082a3.784 3.784 0 0 0-2.52 3.65c0 2.09 1.69 3.78 3.78 3.78s3.78-1.69 3.78-3.78V.002h3.09c.32 2.27 1.95 4.14 4.19 4.79v3.52z"/>
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/in/nfor-nde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition"
                  title="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                </a>

                <a
                  href="https://github.com/nfor-nde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition"
                  title="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Professional Photo (nde_in_office.jpeg ONLY) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-3 shadow-xl">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-950">
                <Image
                  src="/images/nde_in_office.jpeg"
                  alt="Nfor Nde Nyambi - Senior Software Engineer and CEO of NdeTek"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                  className="object-cover object-center"
                />
              </div>
              <div className="p-3 text-center">
                <p className="text-white font-bold text-base">Nfor Nde Nyambi</p>
                <p className="text-slate-400 text-xs">Senior Software Engineer & CEO of NdeTek</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
