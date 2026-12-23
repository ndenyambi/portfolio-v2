import { useTranslations } from 'next-intl';
import { photos } from '@/lib/photos';
import { Container, PageHeader, SectionHeading, Button, Photo, DotList } from '@/components/ui';

interface ExperienceScreenProps {
  lang: string;
}

interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  skills: string[];
}

interface Degree {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  description: string;
}

export default function ExperienceScreen({ lang: _lang }: ExperienceScreenProps) {
  const t = useTranslations('experience');
  const tPhotos = useTranslations('photos');
  const jobs = t.raw('jobs') as Job[];
  const degrees = t.raw('degrees') as Degree[];

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('heading')} intro={t('subheading')} />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title={t('work_title')} action={
            <Button href="/resume.pdf" download="Nfor_Nde_Nyambi_CV.pdf" variant="secondary">{t('cv_cta')}</Button>
          } />
          <ol className="mt-6">
            {jobs.map((job) => (
              <li key={job.company} className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className="font-mono text-sm text-ink">{job.period}</p>
                  <p className="mt-1 text-sm text-muted">{job.location}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-display text-2xl font-medium text-ink sm:text-[1.75rem]">{job.company}</h3>
                  <p className="mt-1 text-accent">{job.role}</p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{job.description}</p>
                  <DotList items={job.skills} className="mt-4" />
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading title={t('edu_title')} />
          <div className="mt-6 grid gap-12 lg:grid-cols-12">
            <ol className="lg:col-span-8">
              {degrees.map((d) => (
                <li key={d.degree} className="border-b border-line py-10 first:pt-6">
                  <p className="font-mono text-sm text-ink">{d.period}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">{d.degree}</h3>
                  <p className="mt-1 text-ink-soft">{d.institution} · {d.location}</p>
                  <p className="mt-3 text-sm font-medium text-accent">{d.grade}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{d.description}</p>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-4 lg:pt-6">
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
    </>
  );
}
