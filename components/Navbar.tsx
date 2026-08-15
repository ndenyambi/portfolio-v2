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
          <Link href={`/${lang}`} className="nav-logo" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #2563eb, #6366f1)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.2rem',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
              flexShrink: 0
            }}>
              N
            </span>
            <span style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="nav-logo-text" style={{ whiteSpace: 'nowrap', fontWeight: 800, letterSpacing: '-0.02em', fontSize: '1.1rem' }}>
                NDE NYAMBI
              </span>
              <span className="nav-logo-sub" style={{ whiteSpace: 'nowrap', fontSize: '0.72rem', color: '#64748b' }}>
                Senior Software Engineer
              </span>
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
          <div className="nav-right" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="lang-switch" aria-label="Language switcher" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Globe size={14} style={{ color: '#6b7280', marginLeft: '4px' }} />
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
        <div style={{ display: 'flex', gap: 16, padding: '14px 24px', borderBottom: '1px solid #f3f4f6', alignItems: 'center' }}>
          <Globe size={16} style={{ color: '#6b7280' }} />
          <Link
            href={lang === 'en' ? pathname : alternatePath}
            style={{ fontWeight: 600, fontSize: '0.85rem', color: lang === 'en' ? '#2563eb' : '#6b7280' }}
            onClick={() => setMobileOpen(false)}
          >
            {tCommon('lang_english_label')}
          </Link>
          <Link
            href={lang === 'fr' ? pathname : alternatePath}
            style={{ fontWeight: 600, fontSize: '0.85rem', color: lang === 'fr' ? '#2563eb' : '#6b7280' }}
            onClick={() => setMobileOpen(false)}
          >
            {tCommon('lang_french_label')}
          </Link>
        </div>
      </div>
    </>
  );
}
