'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface NavbarProps {
  lang: string;
}

export default function Navbar({ lang }: NavbarProps) {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const otherLang = lang === 'en' ? 'fr' : 'en';

  // Build alternate locale path: swap /en → /fr in current pathname
  const alternatePath = pathname.replace(`/${lang}`, `/${otherLang}`);

  const navItems = [
    { href: `/${lang}`, label: t('home') },
    { href: `/${lang}/about`, label: t('about') },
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
          {/* Logo */}
          <Link href={`/${lang}`} className="nav-logo">
            <Image
              src="/images/logo.png"
              alt="NdeTek logo"
              width={32}
              height={32}
              style={{ objectFit: 'contain' }}
            />
            <span>
              <span className="nav-logo-text">Nfor Nde Nyambi</span>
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

          {/* Right side: lang switch + CTA */}
          <div className="nav-right">
            <div className="lang-switch" aria-label="Language switcher">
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

            <Link href={`/${lang}/contact`} className="btn btn-primary" style={{ display: 'none' }}>
              {t('getInTouch')}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            style={{ display: 'flex' }}
          >
            {mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            )}
          </button>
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
        <div style={{ display: 'flex', gap: 12, padding: '14px 24px', borderBottom: '1px solid #f3f4f6' }}>
          <Link
            href={lang === 'en' ? pathname : alternatePath}
            style={{ fontWeight: 600, fontSize: '0.85rem', color: lang === 'en' ? '#2563eb' : '#6b7280' }}
            onClick={() => setMobileOpen(false)}
          >
            EN
          </Link>
          <Link
            href={lang === 'fr' ? pathname : alternatePath}
            style={{ fontWeight: 600, fontSize: '0.85rem', color: lang === 'fr' ? '#2563eb' : '#6b7280' }}
            onClick={() => setMobileOpen(false)}
          >
            FR
          </Link>
        </div>
        <Link href={`/${lang}/contact`} style={{ padding: '14px 24px', color: '#2563eb', fontWeight: 600 }} onClick={() => setMobileOpen(false)}>
          {t('getInTouch')}
        </Link>
      </div>
    </>
  );
}
