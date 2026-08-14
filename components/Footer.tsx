'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface FooterProps {
  lang: string;
}

export default function Footer({ lang }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>Nfor Nde Nyambi</div>
        <div style={{ fontSize: '0.82rem' }}>{t('tagline')}</div>

        <div className="footer-links">
          <Link href={`/${lang}`}>{tNav('home')}</Link>
          <Link href={`/${lang}/about`}>{tNav('about')}</Link>
          <Link href={`/${lang}/events`}>{tNav('events')}</Link>
          <Link href={`/${lang}/contact`}>{tNav('contact')}</Link>
          <a href="https://www.linkedin.com/in/nfor-nde/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/nfor-nde" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.tiktok.com/@nfornde" target="_blank" rel="noopener noreferrer">TikTok</a>
        </div>

        <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>
          © {year} Nfor Nde Nyambi. {t('rights')}
        </div>
      </div>
    </footer>
  );
}
