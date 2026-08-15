'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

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
    <>
      <nav className="nav">
        <div className="container nav-inner">
          {/* Logo matching PHP Navbar style (Badge N + NDE NYAMBI) */}
          <Link href={`/${lang}`} className="nav-logo">
            <span className="nav-logo-badge">N</span>
            <span className="nav-logo-labels">
              <span className="nav-logo-text">NDE NYAMBI</span>
              <span className="nav-logo-sub">Senior Software Engineer</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="nav-links">
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={isActive(href) ? 'active' : ''}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side: lang switch */}
          <div className="nav-right flex items-center gap-4">
            <div className="lang-switch flex items-center gap-1" aria-label="Language switcher">
              <Globe size={14} className="ml-1 text-gray-500" />
              <Link
                href={lang === 'en' ? pathname : alternatePath}
                className={lang === 'en' ? 'active' : ''}
                hrefLang="en"
              >
                {tCommon('lang_en')}
              </Link>
              <Link
                href={lang === 'fr' ? pathname : alternatePath}
                className={lang === 'fr' ? 'active' : ''}
                hrefLang="fr"
              >
                {tCommon('lang_fr')}
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {navItems.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
          >
            {label}
          </Link>
        ))}
        <div className="flex items-center gap-4 border-b border-gray-100 px-6 py-3.5">
          <Globe size={16} className="text-gray-500" />
          <Link
            href={lang === 'en' ? pathname : alternatePath}
            className={`text-sm font-semibold ${lang === 'en' ? 'text-blue-600' : 'text-gray-500'}`}
            onClick={() => setMobileOpen(false)}
          >
            {tCommon('lang_english_label')}
          </Link>
          <Link
            href={lang === 'fr' ? pathname : alternatePath}
            className={`text-sm font-semibold ${lang === 'fr' ? 'text-blue-600' : 'text-gray-500'}`}
            onClick={() => setMobileOpen(false)}
          >
            {tCommon('lang_french_label')}
          </Link>
        </div>
      </div>
    </>
  );
}
