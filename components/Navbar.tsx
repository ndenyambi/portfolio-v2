'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { hoverPress, EASE } from '@/components/motion/Reveal';

interface NavbarProps {
  lang: string;
}

export default function Navbar({ lang }: NavbarProps) {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const otherLang = lang === 'en' ? 'fr' : 'en';
  const alternatePath = pathname.replace(`/${lang}`, `/${otherLang}`);

  const navItems = [
    { href: `/${lang}`, label: t('home') },
    { href: `/${lang}/about`, label: t('about') },
    { href: `/${lang}/experience`, label: t('experience') },
    { href: `/${lang}/events`, label: t('events') },
    { href: `/${lang}/contact`, label: t('contact') },
  ];

  const isActive = (href: string) => {
    if (href === `/${lang}`) return pathname === `/${lang}`;
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-panel border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-2 min-w-0">
          {/* Brand Logo */}
          <Link href={`/${lang}`} className="flex items-center space-x-2 sm:space-x-3 group min-w-0 shrink">
            <span className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white font-extrabold text-lg sm:text-xl shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
              N
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-black text-sm sm:text-lg tracking-wider text-white group-hover:text-indigo-400 transition-colors truncate">
                NDE NYAMBI
              </span>
              <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium tracking-widest uppercase -mt-1 truncate">
                {t('slogan')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm tracking-wide font-medium transition-colors relative py-1 ${
                  isActive(href)
                    ? 'text-indigo-400 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
                {isActive(href) && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Action Bar (Lang Switch + CV + Mobile Menu) */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Language Switcher */}
            <div className="relative flex items-center gap-1 sm:gap-2 bg-slate-900/80 border border-white/10 rounded-full pl-2 pr-1 sm:pl-3 sm:pr-1.5 py-1.5 text-xs">
              <Globe size={13} className="text-indigo-400 shrink-0 hidden sm:block" />
              <div className="relative flex items-center space-x-1">
                <Link
                  href={lang === 'en' ? pathname : alternatePath}
                  className={`relative z-10 px-1.5 sm:px-2 py-0.5 rounded-full transition-colors font-semibold ${
                    lang === 'en' ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang === 'en' && (
                    <motion.span
                      layoutId="lang-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-indigo-600 shadow-sm"
                    />
                  )}
                  {tCommon('lang_en')}
                </Link>
                <span className="text-slate-600">|</span>
                <Link
                  href={lang === 'fr' ? pathname : alternatePath}
                  className={`relative z-10 px-1.5 sm:px-2 py-0.5 rounded-full transition-colors font-semibold ${
                    lang === 'fr' ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang === 'fr' && (
                    <motion.span
                      layoutId="lang-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-indigo-600 shadow-sm"
                    />
                  )}
                  {tCommon('lang_fr')}
                </Link>
              </div>
            </div>

            {/* Download CV CTA */}
            <div className="hidden lg:block">
              <motion.a
                href="/resume.pdf"
                download="Nfor_Nde_Nyambi_CV.pdf"
                className="gradient-border-btn"
                {...hoverPress}
              >
                <span className="gradient-border-btn-inner text-xs">
                  <Download size={14} /> {t('download_cv')}
                </span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden shrink-0 p-2 sm:p-2.5 rounded-xl bg-slate-900/80 text-slate-300 hover:text-white border border-white/10 focus:outline-none"
              aria-label={t('toggle_navigation')}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl"
          >
            <div className="px-6 py-6 space-y-4">
              <div className="space-y-2">
                {navItems.map(({ href, label }, idx) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3, ease: EASE }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive(href)
                          ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href="/resume.pdf"
                  download="Nfor_Nde_Nyambi_CV.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center space-x-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 transition-all"
                >
                  <Download size={16} />
                  <span>{t('download_cv')}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
