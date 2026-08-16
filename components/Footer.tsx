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

  const expertise = [
    'Full Stack Development',
    'Mobile Development',
    'AI / ML & DL',
    'Cybersecurity',
    'Freelancing',
    'Mentorship',
    'IT Training',
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#020617] py-16 z-10 overflow-hidden text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Branding */}
          <div className="space-y-4 lg:col-span-1">
            <Link href={`/${lang}`} className="flex items-center space-x-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/20 shrink-0">
                N
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-xl font-extrabold tracking-wider text-white">NDE NYAMBI</span>
                <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">
                  Engineer & Founder
                </span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Senior Full Stack Engineer developing exceptional, high-performance web systems and AI-powered education solutions. Founder & CEO of NdeTek.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Expertise */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase mb-4">
              Core Expertise
            </h4>
            <div className="flex flex-wrap gap-2">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-medium text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Connect & Socials */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase mb-4">
              Connect
            </h4>
            <div className="flex space-x-3 mb-4">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-indigo-600/30 hover:text-indigo-400 border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 transform hover:-translate-y-1"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Available for contract, fractional tech leadership & full-time roles.
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {year} Nfor Nde Nyambi. {t('rights')}</p>
          <p className="mt-2 sm:mt-0">
            {t('powered_by')}{' '}
            <a
              href="https://ndetek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 font-semibold hover:underline"
            >
              NdeTek
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
