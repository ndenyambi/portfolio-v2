import { useTranslations } from 'next-intl';
import { Container, PageHeader, SectionHeading, ArrowLink, Shot, DotList } from '@/components/ui';

interface ProjectsScreenProps {
  lang: string;
}

interface Featured {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  metric: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  image: string;
  url: string;
}

interface ProjectItem {
  title: string;
  description: string;
  details?: string;
  highlights?: string[];
  stack?: string[];
  github: string;
  live?: string;
  image?: string;
}

export default function ProjectsScreen({ lang: _lang }: ProjectsScreenProps) {
  const t = useTranslations('projects');

  const featured = t.raw('featured') as Featured[];
  const items = t.raw('items') as ProjectItem[];
  const otherItems = t.raw('other_items') as ProjectItem[];
  const withShots = items.filter((p) => p.image);
  const withoutShots = items.filter((p) => !p.image);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('heading')} intro={t('subheading')} />

      {/* ── Case studies ─────────────────────────────────────── */}
      <section aria-labelledby="case-studies" className="py-16 sm:py-20">
        <Container>
          <h2 id="case-studies" className="sr-only">{t('featured_title')}</h2>
          <div className="space-y-24 sm:space-y-32">
            {featured.map((p, i) => (
              <article key={p.slug} id={p.slug} className="scroll-mt-28">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <Shot
                      src={p.image}
                      alt={`${p.title} — ${p.summary}`}
                      sizes="(max-width: 1024px) 100vw, 680px"
                      preload={i === 0}
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.015em] text-ink sm:text-[2.6rem] sm:leading-tight">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-lg leading-relaxed text-ink-soft">{p.summary}</p>
                    <dl className="mt-6 border-t border-line text-sm">
                      <div className="flex justify-between gap-4 border-b border-line py-3">
                        <dt className="text-muted">{t('role_label')}</dt>
                        <dd className="text-right text-ink">{p.role}</dd>
                      </div>
                    </dl>
                    <p className="flex justify-between gap-4 border-b border-line py-3 text-sm">
                      <span className="text-muted">{p.company}</span>
                      <span className="shrink-0 font-mono text-ink">{p.period}</span>
                    </p>
                    {p.url && (
                      <div className="mt-6">
                        <ArrowLink href={p.url} external>
                          {t('visit_site')}
                        </ArrowLink>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
                  <p className="leading-relaxed text-ink-soft lg:col-span-7 lg:text-[1.05rem]">{p.details}</p>
                  <div className="lg:col-span-5">
                    <p className="eyebrow">{t('outcomes')}</p>
                    <ul className="mt-4 space-y-3">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-ink">
                          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="eyebrow mt-8">{t('stack_label')}</p>
                    <DotList items={p.stack} className="mt-3 text-[0.95rem]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Open source with live demos ──────────────────────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading title={t('open_source_title')} />
          <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {withShots.map((p) => (
              <article key={p.title}>
                <Shot src={p.image!} alt={`${p.title} — ${p.description}`} sizes="(max-width: 768px) 100vw, 520px" />
                <h3 className="mt-6 font-display text-2xl font-medium text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.details ?? p.description}</p>
                {p.highlights && (
                  <ul className="mt-4 space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[0.95rem] text-ink-soft">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {p.stack && <DotList items={p.stack} className="mt-4" />}
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {p.live && <ArrowLink href={p.live} external>{t('live_demo')}</ArrowLink>}
                  <ArrowLink href={p.github} external>{t('view_code')}</ArrowLink>
                </div>
              </article>
            ))}
          </div>

          <ul className="mt-20 border-t border-line">
            {[...withoutShots, ...otherItems].map((p) => (
              <li key={p.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6">
                <h3 className="font-display text-xl font-medium text-ink md:col-span-4">{p.title}</h3>
                <div className="md:col-span-6">
                  <p className="leading-relaxed text-ink-soft">{p.description}</p>
                  {p.stack && <DotList items={p.stack} className="mt-2" />}
                </div>
                <div className="flex gap-5 md:col-span-2 md:flex-col md:items-end md:gap-1 md:pt-1">
                  {p.live && <ArrowLink href={p.live} external>{t('live_demo')}</ArrowLink>}
                  <ArrowLink href={p.github} external>{t('view_code')}</ArrowLink>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-ink-soft">
            {t('more_on_github_prefix')}{' '}
            <a href="https://github.com/ndenyambi" target="_blank" rel="noopener noreferrer me" className="text-link text-ink">
              {t('more_on_github_link')}
            </a>
          </p>
        </Container>
      </section>
    </>
  );
}
