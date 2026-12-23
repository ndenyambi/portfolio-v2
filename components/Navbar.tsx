'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface NavbarProps {
  lang: string;
}

export default function Navbar({ lang }: NavbarProps) {
  const t = useTranslations('nav');
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);

  const otherLang = lang === 'en' ? 'fr' : 'en';
  const switchTo = (l: string) => pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${l}`);

  const items = [
    { href: `/${lang}/projects`, label: t('work') },
    { href: `/${lang}/experience`, label: t('experience') },
    { href: `/${lang}/about`, label: t('about') },
    { href: `/${lang}/events`, label: t('events') },
    { href: `/${lang}/contact`, label: t('contact') },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-8">
        <Link href={`/${lang}`} className="font-display text-lg font-medium tracking-[-0.01em] text-ink sm:text-xl">
          Nfor Nde Nyambi
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {items.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={`text-[0.95rem] transition-colors ${
                isActive(href)
                  ? 'text-ink underline decoration-1 underline-offset-[10px]'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="font-mono text-xs tracking-wider" aria-label="Language">
            <span className="text-ink" aria-current="true">{lang.toUpperCase()}</span>
            <span aria-hidden className="px-1.5 text-line">/</span>
            <Link href={switchTo(otherLang)} hrefLang={otherLang} lang={otherLang} className="text-muted hover:text-ink">
              {otherLang.toUpperCase()}
            </Link>
          </div>
          <a
            href="/resume.pdf"
            download="Nfor_Nde_Nyambi_CV.pdf"
            className="hidden rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition-colors hover:border-ink lg:inline-flex"
          >
            {t('resume')}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="text-[0.95rem] text-ink md:hidden"
          >
            {open ? t('close') : t('menu')}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-white md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-4">
            {items.map(({ href, label }) => (
              <li key={href} className="border-b border-line last:border-0">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(href) ? 'page' : undefined}
                  className={`block py-4 font-display text-2xl ${isActive(href) ? 'text-accent' : 'text-ink'}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <a href="/resume.pdf" download="Nfor_Nde_Nyambi_CV.pdf" className="text-link text-ink">
                {t('download_cv')}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
