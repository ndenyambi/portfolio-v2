'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { PortfolioEvent, slugifyForFilename, mediaSrc } from '@/lib/eventsData';
import { Container, DotList } from '@/components/ui';

const VideoPlayer = dynamic(() => import('@/components/VideoPlayer'), { ssr: false });
const PdfViewer = dynamic(() => import('@/components/PdfViewer'), { ssr: false });
const PptxViewer = dynamic(() => import('@/components/PptxViewer'), { ssr: false });
const ImageGallery = dynamic(() => import('@/components/ImageGallery'), { ssr: false });

interface EventDetailScreenProps {
  event: PortfolioEvent;
  lang: string;
}

export default function EventDetailScreen({ event, lang }: EventDetailScreenProps) {
  const t = useTranslations('event_detail');
  const tEvents = useTranslations('events');
  const tLinks = useTranslations('link_labels');
  const tSocials = useTranslations('social_labels');
  const locale = lang as 'en' | 'fr';

  const media = event.media ?? [];
  const images = media.filter((m) => m.type === 'image').map((m) => ({ type: 'image' as const, url: m.url, alt: m.alt }));
  const videos = media.filter((m) => m.type === 'video');
  const pdfs = media.filter((m) => m.type === 'pdf');
  const pptxFiles = media.filter((m) => m.type === 'pptx');
  const linkedinEmbeds = media.filter((m) => m.type === 'linkedin-embed');

  const paragraphs = event.fullWriteUp[locale].split('\n\n').filter((p) => p.trim().length > 0);
  const isHeading = (p: string) => p.length < 90 && !p.includes('.') && (p === p.toUpperCase() || p.trim().endsWith(':'));

  const sidebarHeading = 'eyebrow mb-4';

  return (
    <article>
      <header className="border-b border-line pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Container>
          <Link href={`/${lang}/events`} className="text-sm text-muted hover:text-ink">
            ← {t('back')}
          </Link>
          <p className="eyebrow mt-10">
            <time dateTime={event.dateSort}>{event.date}</time> · {tEvents(`filter_${event.category}` as Parameters<typeof tEvents>[0])}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[2.2rem] font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
            {event.title[locale]}
          </h1>
          {event.subtitle && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl">{event.subtitle[locale]}</p>}
        </Container>
      </header>

      {event.featuredImage && (
        <Container className="pt-10 sm:pt-14">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] border border-line bg-mist">
            <Image
              src={mediaSrc(event.featuredImage)}
              alt={event.title[locale]}
              fill
              preload
              sizes="(max-width: 1152px) 100vw, 1088px"
              className="object-cover object-top"
            />
          </div>
        </Container>
      )}

      <Container className="grid gap-14 py-12 sm:py-16 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-8">
          <div className="max-w-[68ch] text-[1.075rem] leading-[1.75] text-ink-soft">
            {paragraphs.map((p, i) =>
              isHeading(p) ? (
                <h2 key={i} className="mb-3 mt-10 font-display text-2xl font-medium text-ink first:mt-0">
                  {p.replace(/:$/, '')}
                </h2>
              ) : (
                <p key={i} className="mb-5">{p}</p>
              ),
            )}
          </div>

          {images.length > 0 && (
            <section>
              <h2 className="border-t border-ink pt-5 font-display text-2xl font-medium text-ink">{t('media_title')}</h2>
              <div className="mt-6">
                <ImageGallery items={images} locale={locale} />
              </div>
            </section>
          )}

          {(videos.length > 0 || pdfs.length > 0 || pptxFiles.length > 0 || linkedinEmbeds.length > 0) && (
            <section className="space-y-10">
              <h2 className="border-t border-ink pt-5 font-display text-2xl font-medium text-ink">{t('documents_title')}</h2>
              {videos.map((v) => (
                <div key={v.url} className="space-y-3">
                  <p className="eyebrow">{t('video_title')} — {v.caption[locale]}</p>
                  <VideoPlayer src={v.url} title={v.caption[locale]} unsupportedText={t('video_unsupported')} />
                </div>
              ))}
              {linkedinEmbeds.map((embed) => (
                <div key={embed.url} className="space-y-3">
                  <p className="eyebrow">{t('linkedin_embed')}</p>
                  <div className="overflow-hidden rounded-[4px] border border-line">
                    <iframe src={embed.url} height="400" className="w-full border-0 bg-mist" allowFullScreen title={embed.caption[locale]} loading="lazy" />
                  </div>
                </div>
              ))}
              {pdfs.map((pdf) => (
                <div key={pdf.url} className="space-y-3">
                  <p className="eyebrow">{t('pdf_view')}</p>
                  <PdfViewer
                    url={pdf.url}
                    title={pdf.caption[locale]}
                    downloadLabel={t('pdf_download')}
                    prevLabel={t('prev_page')}
                    nextLabel={t('next_page')}
                    loadingLabel={t('loading_pdf')}
                    fileName={`Nfor-Nde-Nyambi-${slugifyForFilename(pdf.caption.en)}`}
                    initialPage={event.id === 'interview-emmanuella-curioscope' ? 8 : 1}
                  />
                </div>
              ))}
              {pptxFiles.map((pptx) => (
                <PptxViewer
                  key={pptx.url}
                  url={pptx.url}
                  title={pptx.caption[locale]}
                  downloadLabel={t('pptx_download')}
                  description={t('pptx_description')}
                  fileName={`Nfor-Nde-Nyambi-${slugifyForFilename(pptx.caption.en)}`}
                />
              ))}
            </section>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          {event.tools && event.tools.length > 0 && (
            <div className="border-t border-line pt-5">
              <p className={sidebarHeading}>{t('tools_used')}</p>
              <DotList items={event.tools} className="text-[0.95rem] leading-relaxed text-ink" />
            </div>
          )}

          {event.links && event.links.length > 0 && (
            <div className="border-t border-line pt-5">
              <p className={sidebarHeading}>{t('links')}</p>
              <ul className="space-y-3">
                {event.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="group inline-flex gap-2 text-ink">
                      <span className="text-link">{tLinks(link.label as Parameters<typeof tLinks>[0])}</span>
                      <span aria-hidden>↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {event.references && event.references.length > 0 && (
            <div className="border-t border-line pt-5">
              <p className={sidebarHeading}>{t('references')}</p>
              <ul className="space-y-6">
                {event.references.map((ref) => (
                  <li key={ref.name}>
                    <p className="font-medium text-ink">{ref.name}</p>
                    <p className="text-sm text-muted">{ref.role}</p>
                    {ref.contact && (
                      <a href={`tel:${ref.contact.replace(/\s/g, '')}`} className="mt-1 block font-mono text-sm text-ink-soft hover:text-ink">
                        {ref.contact}
                      </a>
                    )}
                    {ref.socials && ref.socials.length > 0 && (
                      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        {ref.socials.map((s) => (
                          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-link text-ink-soft">
                            {tSocials(s.label as Parameters<typeof tSocials>[0])}
                          </a>
                        ))}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>
    </article>
  );
}
