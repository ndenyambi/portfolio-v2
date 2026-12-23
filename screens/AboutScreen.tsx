import { useTranslations } from 'next-intl';
import { photos, type PhotoKey } from '@/lib/photos';
import { Container, SectionHeading, Button, Photo } from '@/components/ui';

interface AboutScreenProps {
  lang: string;
}

interface Degree {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  description: string;
}

/** Shown uncropped, at each photo's own shape. */
const GALLERY: PhotoKey[] = [
  'speakingMicrophone',
  'panelDiscussion',
  'odcClubTeam',
  'speakingAudience',
  'portraitListening',
  'odcEngageForChange',
  'portraitSmiling',
  'odcCohort',
];

export default function AboutScreen({ lang }: AboutScreenProps) {
  const t = useTranslations('about');
  const tPhotos = useTranslations('photos');
  const tExp = useTranslations('experience');

  const bio = t.raw('bio') as string[];
  const facts = t.raw('facts') as { label: string; value: string }[];
  const degrees = tExp.raw('degrees') as Degree[];

  return (
    <>
      <section className="pb-16 pt-12 sm:pb-24 sm:pt-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-6xl">
              {t('heading')}
            </h1>
            <div className="prose-body mt-10 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {bio.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            <div className="mt-12 border-t border-line">
              <h2 className="sr-only">{t('facts_title')}</h2>
              <dl>
                {facts.map((f) => (
                  <div key={f.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className="eyebrow pt-1">{f.label}</dt>
                    <dd className="text-ink sm:col-span-2">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`/${lang}/contact`}>{t('cta_contact')}</Button>
              <Button href="/resume.pdf" download="Nfor_Nde_Nyambi_CV.pdf" variant="secondary">
                {t('cta_cv')}
              </Button>
            </div>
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

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading title={t('education_title')} />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-8">
              {degrees.map((d) => (
                <li key={d.degree} className="border-b border-line py-6 first:pt-0">
                  <p className="font-mono text-sm text-muted">{d.period}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">{d.degree}</h3>
                  <p className="mt-1 text-ink-soft">{d.institution}</p>
                  <p className="mt-3 text-sm font-medium text-accent">{d.grade}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{d.description}</p>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-4">
              <Photo
                photo={photos.graduationMtech}
                alt={tPhotos('graduationMtech.alt')}
                caption={tPhotos('graduationMtech.caption')}
                natural
                sizes="(max-width: 1024px) 100vw, 360px"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading title={t('gallery_title')} intro={t('gallery_intro')} />
          <div className="mt-10 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-8 [&>*]:break-inside-avoid">
            {GALLERY.map((k) => (
              <Photo
                key={k}
                photo={photos[k]}
                alt={tPhotos(`${k}.alt`)}
                caption={tPhotos(`${k}.caption`)}
                natural
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
