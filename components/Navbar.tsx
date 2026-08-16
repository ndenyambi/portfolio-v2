'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe, Download } from 'lucide-react';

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
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-panel border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <Link href={`/${lang}`} className="flex items-center space-x-3 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
              N
            </span>
            <div className="flex flex-col">
              <span className="font-black text-lg tracking-wider text-white group-hover:text-indigo-400 transition-colors">
                NDE NYAMBI
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase -mt-1">
                Engineer & Founder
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
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Action Bar (Lang Switch + CV + Mobile Menu) */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-2 bg-slate-900/80 border border-white/10 rounded-full pl-3 pr-1.5 py-1.5 text-xs">
              <Globe size={13} className="text-indigo-400 shrink-0" />
              <div className="flex items-center space-x-1">
                <Link
                  href={lang === 'en' ? pathname : alternatePath}
                  className={`px-2 py-0.5 rounded-full transition-all font-semibold ${
                    lang === 'en'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tCommon('lang_en')}
                </Link>
                <span className="text-slate-600">|</span>
                <Link
                  href={lang === 'fr' ? pathname : alternatePath}
                  className={`px-2 py-0.5 rounded-full transition-all font-semibold ${
                    lang === 'fr'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tCommon('lang_fr')}
                </Link>
              </div>
            </div>

            {/* Download CV CTA */}
            <div className="hidden lg:block">
              <a
                href="/assets/cv/nfor_nde_nyambi_cv.pdf"
                download
                className="gradient-border-btn"
              >
                <span className="gradient-border-btn-inner text-xs">
                  <Download size={14} /> Download CV
                </span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-900/80 text-slate-300 hover:text-white border border-white/10 focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-2">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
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
            ))}
          </div>

          <div className="pt-4 border-t border-white/10">
            <a
              href="/assets/cv/nfor_nde_nyambi_cv.pdf"
              download
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center space-x-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 transition-all"
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
