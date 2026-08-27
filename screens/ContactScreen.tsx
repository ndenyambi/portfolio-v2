'use client';

import { useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, ArrowRight, MessageSquare } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, hoverLift } from '@/components/motion/Reveal';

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

const FacebookIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XTwitterIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

interface ContactScreenProps {
  lang: string;
}

const channels = [
  {
    key: 'phone',
    icon: <Phone size={22} className="text-emerald-400" />,
    labelKey: 'phone_label',
    value: '+237 6 75 87 40 66',
    href: 'tel:+237675874066',
    cta: { label: 'whatsapp_cta', href: 'https://wa.me/237675874066' },
  },
  {
    key: 'email',
    icon: <Mail size={22} className="text-indigo-400" />,
    labelKey: 'email_label',
    value: 'nfornde8@gmail.com',
    href: 'mailto:nfornde8@gmail.com',
    cta: { label: 'email_cta', href: 'mailto:nfornde8@gmail.com' },
  },
  {
    key: 'linkedin',
    icon: <LinkedinIcon size={22} />,
    labelKey: 'linkedin_label',
    value: 'linkedin.com/in/ndenyambi',
    href: 'https://www.linkedin.com/in/ndenyambi/',
  },
  {
    key: 'github',
    icon: <GithubIcon size={22} />,
    labelKey: 'github_label',
    value: 'github.com/ndenyambi',
    href: 'https://github.com/ndenyambi',
  },
  {
    key: 'x',
    icon: <XTwitterIcon size={22} />,
    labelKey: 'x_label',
    value: 'x.com/ndenyambi',
    href: 'https://x.com/ndenyambi',
  },
  {
    key: 'instagram',
    icon: <InstagramIcon size={22} />,
    labelKey: 'instagram_label',
    value: 'instagram.com/ndenyambi',
    href: 'https://www.instagram.com/ndenyambi/',
  },
  {
    key: 'facebook',
    icon: <FacebookIcon size={22} />,
    labelKey: 'facebook_label',
    value: 'facebook.com/ndenyambi',
    href: 'https://www.facebook.com/ndenyambi/',
  },
  {
    key: 'tiktok',
    icon: <TikTokIcon size={22} />,
    labelKey: 'tiktok_label',
    value: '@ndenyambi',
    href: 'https://www.tiktok.com/@ndenyambi',
  },
  {
    key: 'location',
    icon: <MapPin size={22} className="text-purple-400" />,
    labelKey: 'location_label',
    valueKey: 'location_value',
  },
];

export default function ContactScreen({ lang: _lang }: ContactScreenProps) {
  const t = useTranslations('contact');

  return (
    <div className="pt-24 space-y-16 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Banner Header */}
      <section className="relative py-12 border-b border-white/5 bg-slate-900/40 rounded-3xl">
        <Reveal className="max-w-3xl space-y-3 px-6 sm:px-8">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-3.5 py-1.5 rounded-full border border-indigo-500/20 text-xs font-semibold uppercase tracking-wider">
            <MessageSquare size={14} />
            <span>{t('badge')}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mt-5">
            {t('heading')}
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">{t('subheading')}</p>
        </Reveal>
      </section>

      {/* Direct Contact Cards Grid */}
      <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.08}>
        {channels.map((ch) => {
          const value = ch.valueKey ? t(ch.valueKey as Parameters<typeof t>[0]) : ch.value!;
          return (
            <StaggerItem
              key={ch.key}
              {...hoverLift}
              className="glass-panel p-8 rounded-3xl border border-white/10 glass-card-hover flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-200">
                  {ch.icon}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t(ch.labelKey as Parameters<typeof t>[0])}
                  </p>
                  {ch.href ? (
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-lg font-bold text-white hover:text-indigo-400 transition-colors block mt-1 break-all"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-lg font-bold text-white mt-1">{value}</p>
                  )}
                </div>
              </div>

              {ch.cta && (
                <div className="pt-2">
                  <a
                    href={ch.cta.href}
                    target={ch.cta.href.startsWith('http') ? '_blank' : undefined}
                    rel={ch.cta.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <span>{t(ch.cta.label as Parameters<typeof t>[0])}</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              )}
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </div>
  );
}
