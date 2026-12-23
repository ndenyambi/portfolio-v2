'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2, Award, Briefcase, GraduationCap, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal, StaggerGroup, StaggerItem, hoverLift, hoverPress, EASE } from '@/components/motion/Reveal';

interface AboutScreenProps {
  lang: string;
}

export default function AboutScreen({ lang }: AboutScreenProps) {
  const t = useTranslations('about');

  const metrics = [
    { number: '6+', label: t('metrics.years'), icon: <Briefcase size={20} className="text-blue-600" /> },
    { number: '2,500+', label: t('metrics.users'), icon: <Building2 size={20} className="text-purple-400" /> },
    { number: '7+', label: t('metrics.events'), icon: <Award size={20} className="text-amber-400" /> },
    { number: 'MTech', label: t('metrics.distinction'), icon: <GraduationCap size={20} className="text-emerald-400" /> },
  ];

  const highlights = (t.raw('highlights') as string[]) || [];

  return (
    <div className="pt-24 space-y-16 pb-20">
      {/* ── Page Header Banner ── */}
      <section className="relative py-12 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-600 px-3.5 py-1.5 rounded-full border border-blue-200 text-xs font-semibold uppercase tracking-wider">
              <span>{t('badge')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-5">
              {t('heading')}
            </h1>
            <p className="text-lg text-slate-500">{t('subheading')}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Bio & Highlights Section ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Text Column */}
          <StaggerGroup className="lg:col-span-7 space-y-8" staggerDelay={0.12}>
            <StaggerItem className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-6 text-slate-600 leading-relaxed text-base sm:text-lg">
              <p>{t('bio_1')}</p>
              <p>{t('bio_2')}</p>
              <p>{t('bio_3')}</p>
            </StaggerItem>

            {/* Metrics Grid */}
            <StaggerItem className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {metrics.map((m) => (
                <motion.div
                  key={m.label}
                  {...hoverLift}
                  className="glass-panel p-5 rounded-2xl border border-slate-200 space-y-2 text-center flex flex-col items-center justify-center"
                >
                  <div className="p-2 rounded-xl bg-slate-100 border border-slate-200 mb-1">
                    {m.icon}
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">{m.number}</span>
                  <span className="text-xs text-slate-500 font-medium">{m.label}</span>
                </motion.div>
              ))}
            </StaggerItem>

            {/* Highlights List */}
            <StaggerItem className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{t('highlights_title')}</h2>
              <div className="space-y-4">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                    className="flex items-start space-x-3 text-slate-600 text-sm sm:text-base"
                  >
                    <CheckCircle2 size={20} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </StaggerItem>

            {/* Actions */}
            <StaggerItem className="flex flex-col sm:flex-row gap-4 pt-2">
              <motion.div {...hoverPress} className="w-full sm:w-auto">
                <Link
                  href={`/${lang}/events`}
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <span>{t('cta_events')}</span>
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div {...hoverPress} className="w-full sm:w-auto">
                <Link
                  href={`/${lang}/contact`}
                  className="w-full sm:w-auto text-center px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-2xl font-semibold border border-slate-200 transition-all block"
                >
                  {t('cta_contact')}
                </Link>
              </motion.div>
            </StaggerItem>
          </StaggerGroup>

          {/* Right Profile Photo Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <Image
                  src="/images/me/work-01-at-desk-office.jpg"
                  alt={t('photo_alt')}
                  width={400}
                  height={520}
                  className="w-full h-[450px] object-cover object-center"
                  priority
                />
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-slate-200 space-y-3 text-center">
                <h3 className="text-lg font-bold text-slate-900">Nfor Nde Nyambi</h3>
                <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">
                  {t('card_slogan')}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('card_bio')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Photo Strip: Snapshots from the work ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl space-y-3 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{t('gallery_title')}</h2>
          <p className="text-slate-500 text-sm sm:text-base">{t('gallery_subtitle')}</p>
        </Reveal>
        <StaggerGroup className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4" staggerDelay={0.06}>
          {[
            { src: '/images/me/headshot-01-odc-closeup.jpg', alt: t('gallery_alt_1') },
            { src: '/images/me/work-03-odc-coding-session.jpg', alt: t('gallery_alt_2') },
            { src: '/images/me/work-04-odc-presenting.jpg', alt: t('gallery_alt_3') },
            { src: '/images/me/milestone-01-mtech-graduation.jpg', alt: t('gallery_alt_4') },
            { src: '/images/me/event-03-odc-cohort-formal.jpg', alt: t('gallery_alt_5') },
            { src: '/images/me/event-01-odc-engage-for-change.jpg', alt: t('gallery_alt_6') },
            { src: '/images/me/work-05-desk-wide-shot.jpg', alt: t('gallery_alt_7') },
            { src: '/images/me/portrait-01-formal-fullbody.jpg', alt: t('gallery_alt_8') },
          ].map((img) => (
            <StaggerItem key={img.src} className="rounded-xl overflow-hidden border border-slate-200">
              <Image
                src={img.src}
                alt={img.alt}
                width={300}
                height={300}
                className="w-full h-40 sm:h-48 object-cover object-center"
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}
