'use client';

import { useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const LinkedinIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GithubIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

const TikTokIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.87a8.18 8.18 0 0 0 4.78 1.52V6.94a4.85 4.85 0 0 1-1.01-.25z"/>
  </svg>
);

interface ContactScreenProps {
  lang: string;
}

const channels = [
  {
    key: 'phone',
    icon: <Phone size={22} />,
    labelKey: 'phone_label',
    value: '+237 6 75 87 40 66',
    href: 'tel:+237675874066',
    cta: { label: 'whatsapp_cta', href: 'https://wa.me/237675874066' },
  },
  {
    key: 'email',
    icon: <Mail size={22} />,
    labelKey: 'email_label',
    value: 'nfornde8@gmail.com',
    href: 'mailto:nfornde8@gmail.com',
    cta: { label: 'email_cta', href: 'mailto:nfornde8@gmail.com' },
  },
  {
    key: 'linkedin',
    icon: <LinkedinIcon size={22} />,
    labelKey: 'linkedin_label',
    value: 'linkedin.com/in/nfor-nde',
    href: 'https://www.linkedin.com/in/nfor-nde/',
  },
  {
    key: 'github',
    icon: <GithubIcon size={22} />,
    labelKey: 'github_label',
    value: 'github.com/nfor-nde',
    href: 'https://github.com/nfor-nde',
  },
  {
    key: 'tiktok',
    icon: <TikTokIcon size={22} />,
    labelKey: 'tiktok_label',
    value: '@nfornde',
    href: 'https://www.tiktok.com/@nfornde',
  },
  {
    key: 'location',
    icon: <MapPin size={22} />,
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
                      {t(ch.cta.label as Parameters<typeof t>[0])} <ArrowRight size={14} />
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
