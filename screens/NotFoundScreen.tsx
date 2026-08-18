'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

interface NotFoundScreenProps {
  lang: string;
}

export default function NotFoundScreen({ lang }: NotFoundScreenProps) {
  const t = useTranslations('not_found');

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative z-10 max-w-xl w-full text-center space-y-8"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="text-8xl sm:text-9xl font-extrabold tracking-tight gradient-text"
        >
          404
        </motion.h1>

        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('title')}</h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Link
              href={`/${lang}`}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-tr from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-semibold shadow-xl shadow-indigo-500/25 transition-all flex items-center justify-center space-x-2"
            >
              <Home size={18} />
              <span>{t('cta_home')}</span>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Link
              href={`/${lang}/events`}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-semibold border border-white/10 transition-all flex items-center justify-center space-x-2"
            >
              <Search size={18} />
              <span>{t('cta_events')}</span>
            </Link>
          </motion.div>
        </div>

        <Link
          href={`/${lang}`}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors pt-2"
        >
          <ArrowLeft size={16} />
          <span>{t('back_link')}</span>
        </Link>
      </motion.div>
    </div>
  );
}
