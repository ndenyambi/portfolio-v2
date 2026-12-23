import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { portfolioEvents } from '@/lib/eventsData';
import { photos, type PhotoKey } from '@/lib/photos';
import { Container, SectionHeading, Button, ArrowLink, Photo, Shot } from '@/components/ui';
import { EMAIL, WHATSAPP_URL } from '@/components/Footer';

interface HomeScreenProps {
  lang: string;
}

interface Featured {
  slug: string;
  title: string;
  company: string;
  period: string;
  role: string;
  summary: string;
  metric: string;
  image: string;
}

interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
}

export default function HomeScreen({ lang }: HomeScreenProps) {
  const t = useTranslations('home');
  const tPhotos = useTranslations('photos');
  const tProjects = useTranslations('projects');
  const tExp = useTranslations('experience');
  const tEvents = useTranslations('events');
  const locale = lang as 'en' | 'fr';

  const featured = tProjects.raw('featured') as Featured[];
  const [lead, ...rest] = featured;
  const jobs = tExp.raw('jobs') as Job[];
  const facts = t.raw('facts') as { value: string; label: string }[];
  const groups = t.raw('stack.groups') as { name: string; items: string[] }[];
  const notes = portfolioEvents.slice(0, 4);

  const alt = (k: PhotoKey) => tPhotos(`${k}.alt`);
  const caption = (k: PhotoKey) => tPhotos(`${k}.caption`);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="pb-16 pt-12 sm:pb-20 sm:pt-20">
        <Container className="grid items-end gap-12 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-7 lg:pb-4">
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <h1 className="mt-6 font-display text-[3.4rem] font-medium leading-[0.95] tracking-[-0.035em] text-ink sm:text-[4.5rem] lg:text-[6.2rem]">
              {t('hero.name')}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
              {t.rich('hero.lead', { strong: (c) => <strong className="font-semibold text-ink">{c}</strong> })}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#work">{t('hero.cta_work')}</Button>
              <Button href="/resume.pdf" download="Nfor_Nde_Nyambi_CV.pdf" variant="secondary">
                {t('hero.cta_cv')}
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted">{t('hero.availability')}</p>
          </div>
          <div className="mx-auto w-full max-w-md md:col-span-5 md:max-w-none">
            <Photo
              photo={photos.portraitListening}
              alt={alt('portraitListening')}
              caption={caption('portraitListening')}
              className="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 420px"
              preload
            />
          </div>
        </Container>

        <Container className="mt-16 sm:mt-20">
          <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`border-b border-line py-6 pr-4 lg:border-b-0 ${i % 2 === 1 ? 'pl-4 sm:pl-6 lg:pl-0' : ''} ${i > 0 ? 'lg:border-l lg:pl-6' : ''}`}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-medium tracking-[-0.02em] text-ink sm:text-[2.75rem]">
                    {f.value}
                  </span>
                  <span className="mt-2 block text-sm leading-snug text-muted">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ── 01 Selected work ─────────────────────────────────── */}
      <section id="work" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <SectionHeading
            index={t('work.index')}
            title={t('work.title')}
            intro={t('work.intro')}
            action={<ArrowLink href={`/${lang}/projects`}>{t('work.view_all')}</ArrowLink>}
          />

          <Link href={`/${lang}/projects#${lead.slug}`} className="group mt-12 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Shot
              src={lead.image}
              alt={`${lead.title} — ${lead.summary}`}
              sizes="(max-width: 1024px) 100vw, 680px"
              className="lg:col-span-7"
            />
            <div className="lg:col-span-5">
              <p className="eyebrow">{lead.company} · {lead.period}</p>
              <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.015em] text-ink group-hover:text-accent sm:text-4xl">
                {lead.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lead.summary}</p>
              <p className="mt-5 font-mono text-sm text-accent">{lead.metric}</p>
              <p className="mt-6 text-[0.95rem] font-medium text-ink">
                <span className="text-link">{t('work.read_case')}</span> <span aria-hidden>→</span>
              </p>
            </div>
          </Link>

          <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {rest.map((p) => (
              <Link key={p.slug} href={`/${lang}/projects#${p.slug}`} className="group block">
                <Shot src={p.image} alt={`${p.title} — ${p.summary}`} sizes="(max-width: 640px) 100vw, 520px" />
                <p className="eyebrow mt-6">{p.company} · {p.period}</p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.01em] text-ink group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.summary}</p>
                <p className="mt-4 font-mono text-sm text-accent">{p.metric}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 02 Experience ────────────────────────────────────── */}
      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            index={t('experience.index')}
            title={t('experience.title')}
            intro={t('experience.intro')}
            action={<ArrowLink href={`/${lang}/experience`}>{t('experience.view_all')}</ArrowLink>}
          />
          <ol className="mt-10">
            {jobs.map((job) => (
              <li key={job.company} className="grid gap-1 border-b border-line py-6 md:grid-cols-12 md:gap-6">
                <p className="font-mono text-sm text-muted md:col-span-3 md:pt-1">{job.period}</p>
                <div className="md:col-span-6">
                  <p className="font-display text-xl font-medium text-ink">{job.company}</p>
                  <p className="text-ink-soft">{job.role}</p>
                </div>
                <p className="text-sm text-muted md:col-span-3 md:pt-1 md:text-right">{job.location}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── 03 Beyond the code ───────────────────────────────── */}
      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading index={t('beyond.index')} title={t('beyond.title')} intro={t('beyond.intro')} />
          <div className="mt-12 grid gap-x-5 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Photo photo={photos.speakingMicrophone} alt={alt('speakingMicrophone')} caption={caption('speakingMicrophone')} className="aspect-[4/5] lg:aspect-auto lg:h-[520px]" sizes="(max-width: 1024px) 100vw, 460px" />
            </div>
            <div className="lg:col-span-7">
              <Photo photo={photos.odcClubTeam} alt={alt('odcClubTeam')} caption={caption('odcClubTeam')} className="aspect-[3/2] lg:aspect-auto lg:h-[520px]" sizes="(max-width: 1024px) 100vw, 640px" />
            </div>
            <div className="space-y-8 sm:grid sm:grid-cols-3 sm:gap-5 sm:space-y-0 lg:col-span-12">
              <Photo photo={photos.odcEngageForChange} alt={alt('odcEngageForChange')} caption={caption('odcEngageForChange')} className="aspect-[4/5]" sizes="(max-width: 640px) 100vw, 360px" />
              <Photo photo={photos.graduationMtech} alt={alt('graduationMtech')} caption={caption('graduationMtech')} className="aspect-[4/5]" sizes="(max-width: 640px) 100vw, 360px" />
              <Photo photo={photos.speakingAudience} alt={alt('speakingAudience')} caption={caption('speakingAudience')} className="aspect-[4/5]" sizes="(max-width: 640px) 100vw, 360px" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── 04 Talks & events ────────────────────────────────── */}
      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            index={t('notes.index')}
            title={t('notes.title')}
            action={<ArrowLink href={`/${lang}/events`}>{t('notes.view_all')}</ArrowLink>}
          />
          <ul className="mt-10">
            {notes.map((e) => (
              <li key={e.id} className="border-b border-line">
                <Link href={`/${lang}/events/${e.id}`} className="group grid gap-1 py-6 md:grid-cols-12 md:gap-6">
                  <p className="font-mono text-sm text-muted md:col-span-3 md:pt-1">{e.date}</p>
                  <p className="font-display text-xl font-medium leading-snug text-ink group-hover:text-accent md:col-span-7">
                    {e.title[locale]}
                  </p>
                  <p className="text-sm text-muted md:col-span-2 md:pt-1 md:text-right">
                    {tEvents(`filter_${e.category}`)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── 05 Stack ─────────────────────────────────────────── */}
      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading index={t('stack.index')} title={t('stack.title')} />
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {groups.map((g) => (
              <div key={g.name}>
                <p className="eyebrow">{g.name}</p>
                <ul className="mt-4 space-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="text-[0.95rem] text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Contact ──────────────────────────────────────────── */}
      <section className="pt-16 sm:pt-24">
        <Container>
          <div className="grid gap-12 border-t border-ink pt-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.025em] text-ink sm:text-6xl">
                {t('contact.title')}
              </h2>
              <p className="mt-6 text-lg text-ink-soft">{t('contact.body')}</p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-8 inline-block break-all font-display text-2xl text-accent underline decoration-1 underline-offset-[6px] hover:text-accent-deep sm:text-4xl"
              >
                {EMAIL}
              </a>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                <ArrowLink href={WHATSAPP_URL} external>{t('contact.whatsapp')}</ArrowLink>
                <ArrowLink href="https://www.linkedin.com/in/ndenyambi/" external>{t('contact.linkedin')}</ArrowLink>
              </div>
            </div>
            <div className="lg:col-span-4">
              <Photo photo={photos.portraitSmiling} alt={alt('portraitSmiling')} className="aspect-[4/5]" sizes="(max-width: 1024px) 100vw, 360px" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
