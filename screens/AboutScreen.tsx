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
    { number: '6+', label: t('metrics.years'), icon: <Briefcase size={20} className="text-indigo-400" /> },
    { number: '2,500+', label: t('metrics.users'), icon: <Building2 size={20} className="text-purple-400" /> },
    { number: '7+', label: t('metrics.events'), icon: <Award size={20} className="text-amber-400" /> },
    { number: 'MTech', label: t('metrics.distinction'), icon: <GraduationCap size={20} className="text-emerald-400" /> },
  ];

  const highlights = (t.raw('highlights') as string[]) || [];

  return (
    <div className="pt-24 space-y-16 pb-20">
      {/* ── Page Header Banner ── */}
      <section className="relative py-12 border-b border-white/5 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-3.5 py-1.5 rounded-full border border-indigo-500/20 text-xs font-semibold uppercase tracking-wider">
              <span>{t('badge')}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-5">
              {t('heading')}
            </h1>
            <p className="text-lg text-slate-400">{t('subheading')}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Bio & Highlights Section ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Text Column */}
          <StaggerGroup className="lg:col-span-7 space-y-8" staggerDelay={0.12}>
            <StaggerItem className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6 text-slate-300 leading-relaxed text-base sm:text-lg">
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
                  className="glass-panel p-5 rounded-2xl border border-white/5 space-y-2 text-center flex flex-col items-center justify-center"
                >
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 mb-1">
                    {m.icon}
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-white">{m.number}</span>
                  <span className="text-xs text-slate-400 font-medium">{m.label}</span>
                </motion.div>
              ))}
            </StaggerItem>

            {/* Highlights List */}
            <StaggerItem className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              <h2 className="text-2xl font-bold text-white tracking-tight">{t('highlights_title')}</h2>
              <div className="space-y-4">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                    className="flex items-start space-x-3 text-slate-300 text-sm sm:text-base"
                  >
                    <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" />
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
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center space-x-2"
                >
                  <span>{t('cta_events')}</span>
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div {...hoverPress} className="w-full sm:w-auto">
                <Link
                  href={`/${lang}/contact`}
                  className="w-full sm:w-auto text-center px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-semibold border border-white/10 transition-all block"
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
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="sticky top-28 space-y-6">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

                <div className="relative glass-panel p-3 rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                  <Image
                    src="/images/nde_in_office.jpeg"
                    alt={t('photo_alt')}
                    width={400}
                    height={520}
                    className="rounded-2xl w-full h-[450px] object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    priority
                  />
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3 text-center">
                <h3 className="text-lg font-bold text-white">Nfor Nde Nyambi</h3>
                <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">
                  {t('card_slogan')}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t('card_bio')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
