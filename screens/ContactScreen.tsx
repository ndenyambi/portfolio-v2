import { useTranslations } from 'next-intl';
import { photos } from '@/lib/photos';
import { Container, Button, Photo } from '@/components/ui';
import { EMAIL, PHONE_DISPLAY, WHATSAPP_URL } from '@/components/Footer';

interface ContactScreenProps {
  lang: string;
}

const ELSEWHERE = [
  { label: 'LinkedIn', handle: 'in/ndenyambi', href: 'https://www.linkedin.com/in/ndenyambi/' },
  { label: 'GitHub', handle: 'ndenyambi', href: 'https://github.com/ndenyambi' },
  { label: 'X', handle: '@ndenyambi', href: 'https://x.com/ndenyambi' },
  { label: 'Instagram', handle: '@ndenyambi', href: 'https://www.instagram.com/ndenyambi/' },
  { label: 'Facebook', handle: 'ndenyambi', href: 'https://www.facebook.com/ndenyambi/' },
  { label: 'TikTok', handle: '@ndenyambi', href: 'https://www.tiktok.com/@ndenyambi' },
];

export default function ContactScreen({ lang: _lang }: ContactScreenProps) {
  const t = useTranslations('contact');
  const tPhotos = useTranslations('photos');

  const rows = [
    { label: t('email_label'), value: EMAIL, href: `mailto:${EMAIL}` },
    { label: t('phone_label'), value: PHONE_DISPLAY, href: WHATSAPP_URL },
    { label: t('location_label'), value: t('location_value') },
  ];

  return (
    <section className="pb-8 pt-12 sm:pt-20">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1 className="mt-6 font-display text-5xl font-medium tracking-[-0.03em] text-ink sm:text-7xl">{t('heading')}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{t('subheading')}</p>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-10 inline-block break-all font-display text-2xl text-accent underline decoration-1 underline-offset-[6px] hover:text-accent-deep sm:text-4xl"
          >
            {EMAIL}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`mailto:${EMAIL}`} external>{t('email_cta')}</Button>
            <Button href={WHATSAPP_URL} external variant="secondary">{t('whatsapp_cta')}</Button>
          </div>

          <dl className="mt-14 border-t border-line">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-3 sm:gap-6">
                <dt className="eyebrow pt-1">{r.label}</dt>
                <dd className="text-ink sm:col-span-2">
                  {r.href ? (
                    <a href={r.href} className="text-link" {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className="eyebrow mt-14">{t('elsewhere')}</h2>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {ELSEWHERE.map((s) => (
              <li key={s.href} className="border-b border-line">
                <a href={s.href} target="_blank" rel="noopener noreferrer me" className="group flex items-baseline justify-between py-3">
                  <span className="text-ink group-hover:text-accent">{s.label}</span>
                  <span className="font-mono text-xs text-muted">{s.handle} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Photo
              photo={photos.portraitSeated}
              alt={tPhotos('portraitSeated.alt')}
              className="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 440px"
              preload
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
