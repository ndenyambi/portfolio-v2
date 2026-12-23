import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface FooterProps {
  lang: string;
}

export const SOCIALS = [
  { href: 'https://www.linkedin.com/in/ndenyambi/', label: 'LinkedIn' },
  { href: 'https://github.com/ndenyambi', label: 'GitHub' },
  { href: 'https://x.com/ndenyambi', label: 'X' },
  { href: 'https://www.instagram.com/ndenyambi/', label: 'Instagram' },
];

export const EMAIL = 'nfornde8@gmail.com';
export const PHONE_DISPLAY = '+237 675 874 066';
export const WHATSAPP_URL = 'https://wa.me/237675874066';

export default function Footer({ lang }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const year = new Date().getFullYear();

  const pages = [
    { href: `/${lang}/projects`, label: tNav('work') },
    { href: `/${lang}/experience`, label: tNav('experience') },
    { href: `/${lang}/about`, label: tNav('about') },
    { href: `/${lang}/events`, label: tNav('events') },
    { href: `/${lang}/contact`, label: tNav('contact') },
  ];

  const heading = 'eyebrow mb-4';
  const link = 'text-[0.95rem] text-ink-soft transition-colors hover:text-ink';

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href={`/${lang}`} className="font-display text-2xl font-medium text-ink">
            Nfor Nde Nyambi
          </Link>
          <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ink-soft">{t('tagline')}</p>
        </div>

        <nav aria-label={t('pages')} className="md:col-span-2">
          <p className={heading}>{t('pages')}</p>
          <ul className="space-y-2.5">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={link}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className={heading}>{t('elsewhere')}</p>
          <ul className="space-y-2.5">
            {SOCIALS.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer me" className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic md:col-span-3">
          <p className={heading}>{t('contact')}</p>
          <ul className="space-y-2.5">
            <li>
              <a href={`mailto:${EMAIL}`} className={link}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={link}>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="text-[0.95rem] text-ink-soft">{t('location')}</li>
          </ul>
        </address>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} Nfor Nde Nyambi. {t('rights')}
          </p>
          <a href="#main" className="hover:text-ink">
            {t('back_to_top')} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
