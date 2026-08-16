'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface FooterProps {
  lang: string;
}

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.87a8.18 8.18 0 0 0 4.78 1.52V6.94a4.85 4.85 0 0 1-1.01-.25z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/>
  </svg>
);

export default function Footer({ lang }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const year = new Date().getFullYear();

  const navLinks = [
    { href: `/${lang}`, label: tNav('home') },
    { href: `/${lang}/about`, label: tNav('about') },
    { href: `/${lang}/experience`, label: tNav('experience') },
    { href: `/${lang}/events`, label: tNav('events') },
    { href: `/${lang}/contact`, label: tNav('contact') },
  ];

  const socials = [
    { href: 'https://www.linkedin.com/in/nfor-nde/', label: 'LinkedIn', Icon: LinkedinIcon },
    { href: 'https://github.com/nfor-nde', label: 'GitHub', Icon: GithubIcon },
    { href: 'https://www.tiktok.com/@nfornde', label: 'TikTok', Icon: TikTokIcon },
    { href: 'https://wa.me/237675874066', label: 'WhatsApp', Icon: WhatsAppIcon },
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-400">
      {/* ── Main Footer Content ── */}
      <div className="container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Column 1: Brand */}
          <div>
            <Link href={`/${lang}`} className="mb-4 inline-flex items-center gap-3 no-underline">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-blue-600 text-xl font-extrabold text-white">
                N
              </span>
              <span className="text-[1.1rem] font-extrabold tracking-tight text-white">
                NDE NYAMBI
              </span>
            </Link>
            <p className="mb-5 max-w-[260px] text-sm leading-relaxed text-slate-400">
              {t('tagline')}
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.07] text-slate-300 transition-all hover:bg-blue-600 hover:text-white"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Navigation
            </h3>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-400 no-underline transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact snapshot */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Contact
            </h3>
            <div className="flex flex-col gap-2.5 text-sm text-slate-400">
              <a href="mailto:nfornde8@gmail.com" className="no-underline transition-colors hover:text-white">
                nfornde8@gmail.com
              </a>
              <a href="https://wa.me/237675874066" target="_blank" rel="noopener noreferrer" className="no-underline transition-colors hover:text-white">
                +237 6 75 87 40 66
              </a>
              <span className="text-slate-500">Buea, Cameroon</span>
            </div>

            <div className="mt-6">
              <a
                href="https://wa.me/237675874066"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-700"
              >
                Get in Touch
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-slate-800">
        <div className="container flex flex-col items-start gap-1.5 py-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Nfor Nde Nyambi. {t('rights')}</span>
          <span>
            {t('powered_by')}{' '}
            <a
              href="https://ndetek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-500 no-underline hover:text-blue-400"
            >
              NdeTek
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
