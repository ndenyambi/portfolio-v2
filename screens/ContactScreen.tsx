'use client';

import { useTranslations } from 'next-intl';

interface ContactScreenProps {
  lang: string;
}

const channels = [
  {
    key: 'phone',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.07 3.4a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"/></svg>
    ),
    labelKey: 'phone_label',
    value: '+237 6 75 87 40 66',
    href: 'tel:+237675874066',
    cta: { label: 'whatsapp_cta', href: 'https://wa.me/237675874066' },
  },
  {
    key: 'email',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    ),
    labelKey: 'email_label',
    value: 'nfornde8@gmail.com',
    href: 'mailto:nfornde8@gmail.com',
    cta: { label: 'email_cta', href: 'mailto:nfornde8@gmail.com' },
  },
  {
    key: 'linkedin',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
    ),
    labelKey: 'linkedin_label',
    value: 'linkedin.com/in/nfor-nde',
    href: 'https://www.linkedin.com/in/nfor-nde/',
  },
  {
    key: 'github',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
    ),
    labelKey: 'github_label',
    value: 'github.com/nfor-nde',
    href: 'https://github.com/nfor-nde',
  },
  {
    key: 'tiktok',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.87a8.18 8.18 0 0 0 4.78 1.52V6.94a4.85 4.85 0 0 1-1.01-.25z"/></svg>
    ),
    labelKey: 'tiktok_label',
    value: '@nfornde',
    href: 'https://www.tiktok.com/@nfornde',
  },
  {
    key: 'location',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    labelKey: 'location_label',
    valueKey: 'location_value',
  },
];

export default function ContactScreen({ lang: _lang }: ContactScreenProps) {
  const t = useTranslations('contact');

  return (
    <>
      {/* ── Page Header ── */}
      <div style={{ padding: '56px 0 40px', borderBottom: '1px solid #e5e7eb' }}>
        <div className="container">
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>{t('heading')}</h1>
          <p style={{ color: '#6b7280', fontSize: '1rem', maxWidth: 560 }}>{t('subheading')}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {channels.map((ch) => {
              const value = ch.valueKey ? t(ch.valueKey as Parameters<typeof t>[0]) : ch.value!;
              return (
                <div key={ch.key} className="contact-channel">
                  <div className="contact-channel-icon">
                    {ch.icon}
                  </div>
                  <div className="contact-channel-label">{t(ch.labelKey as Parameters<typeof t>[0])}</div>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="contact-channel-value"
                      aria-label={`${t(ch.labelKey as Parameters<typeof t>[0])}: ${value}`}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="contact-channel-value" style={{ color: '#111827', fontWeight: 600 }}>
                      {value}
                    </span>
                  )}
                  {ch.cta && (
                    <a
                      href={ch.cta.href}
                      target={ch.cta.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.cta.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="contact-cta-link"
                    >
                      {t(ch.cta.label as Parameters<typeof t>[0])} →
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
