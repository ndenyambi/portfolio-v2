'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Reveal, EASE } from '@/components/motion/Reveal';
import { PortfolioEvent, slugifyForFilename } from '@/lib/eventsData';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Globe,
  Video as VideoIcon,
  FileText,
  Image as ImageIcon,
  Phone,
  Tag,
  Users
} from 'lucide-react';

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

const InstagramIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const YoutubeIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const VideoPlayer = dynamic(() => import('@/components/VideoPlayer'), { ssr: false });
const PdfViewer = dynamic(() => import('@/components/PdfViewer'), { ssr: false });
const PptxViewer = dynamic(() => import('@/components/PptxViewer'), { ssr: false });
const ImageGallery = dynamic(() => import('@/components/ImageGallery'), { ssr: false });

interface EventDetailScreenProps {
  event: PortfolioEvent;
  lang: string;
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  research: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  mentorship: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  interviews: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  jury: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
};

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XTwitterIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const TikTokIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.87a8.18 8.18 0 0 0 4.78 1.52V6.94a4.85 4.85 0 0 1-1.01-.25z"/>
  </svg>
);

const renderLinkIcon = (type: string) => {
  switch (type) {
    case 'linkedin': return <LinkedinIcon size={16} />;
    case 'github': return <GithubIcon size={16} />;
    case 'tiktok': return <TikTokIcon size={16} />;
    case 'facebook': return <FacebookIcon size={16} />;
    case 'x':
    case 'twitter': return <XTwitterIcon size={16} />;
    case 'instagram': return <InstagramIcon size={16} />;
    case 'live':
    case 'website': return <Globe size={16} />;
    default: return <ExternalLink size={16} />;
  }
};

const renderSocialIcon = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes('linkedin')) return <LinkedinIcon size={14} />;
  if (l.includes('github')) return <GithubIcon size={14} />;
  if (l.includes('tiktok')) return <TikTokIcon size={14} />;
  if (l.includes('facebook')) return <FacebookIcon size={14} />;
  if (l.includes('twitter') || l === 'x') return <XTwitterIcon size={14} />;
  if (l.includes('instagram')) return <InstagramIcon size={14} />;
  if (l.includes('youtube')) return <YoutubeIcon size={14} />;
  return <Globe size={14} />;
};

export default function EventDetailScreen({ event, lang }: EventDetailScreenProps) {
  const t = useTranslations('event_detail');
  const tEvents = useTranslations('events');
  const tLinks = useTranslations('link_labels');
  const tSocials = useTranslations('social_labels');
  const locale = lang as 'en' | 'fr';

  const mediaItems = (event.media ?? []).filter((m) => m.type === 'image').map((m) => ({
    type: m.type as 'image' | 'video',
    url: m.url,
    alt: m.alt
  }));

  const videos = (event.media ?? []).filter((m) => m.type === 'video');
  const pdfs = (event.media ?? []).filter((m) => m.type === 'pdf');
  const pptxFiles = (event.media ?? []).filter((m) => m.type === 'pptx');
  const linkedinEmbeds = (event.media ?? []).filter((m) => m.type === 'linkedin-embed');

  const writeUpParagraphs = event.fullWriteUp[locale]
    .split('\n\n')
    .filter((p) => p.trim().length > 0);

  const categoryStyle = categoryColors[event.category] || categoryColors.research;

  return (
    <div className="pt-28 sm:pt-32 space-y-12 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Back Link & Meta */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="space-y-6 border-b border-slate-200 pb-8"
      >
        <Link
          href={`/${lang}/events`}
          className="inline-flex items-center space-x-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>{t('back')}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border}`}>
            {tEvents(`filter_${event.category}` as Parameters<typeof tEvents>[0])}
          </span>
          <span className="inline-flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
            <Calendar size={14} />
            <span>{event.date}</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {event.title[locale]}
        </h1>

        {event.subtitle && (
          <p className="text-lg sm:text-xl text-slate-500 max-w-3xl leading-relaxed font-medium">
            {event.subtitle[locale]}
          </p>
        )}
      </motion.div>

      {/* Main Body Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Prose & Media */}
        <div className="lg:col-span-8 space-y-10">
          {/* Prose Content */}
          <Reveal className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 space-y-6 text-slate-600 leading-relaxed text-base sm:text-lg">
            {writeUpParagraphs.map((para, i) => {
              const isHeader = para.length < 90 && !para.includes('.') && (para === para.toUpperCase() || para.endsWith(':'));
              return isHeader ? (
                <h3 key={i} className="text-xl font-extrabold text-slate-900 tracking-tight pt-4">
                  {para}
                </h3>
              ) : (
                <p key={i}>{para}</p>
              );
            })}
          </Reveal>

          {/* Tools Used */}
          {event.tools && event.tools.length > 0 && (
            <Reveal className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Tag size={18} className="text-blue-600" />
                <span>{t('tools_used')}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {event.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs font-semibold bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-xl text-slate-600"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          {/* Media Gallery (Images) */}
          {mediaItems.length > 0 && (
            <Reveal className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-6">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2.5 border-b border-slate-200 pb-4">
                <ImageIcon size={20} className="text-blue-600" />
                <span>{t('media_title')}</span>
              </h2>
              <ImageGallery items={mediaItems} locale={locale} />
            </Reveal>
          )}

          {/* Video & Documents Section */}
          {(videos.length > 0 || pdfs.length > 0 || pptxFiles.length > 0 || linkedinEmbeds.length > 0) && (
            <Reveal className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-8">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2.5 border-b border-slate-200 pb-4">
                <VideoIcon size={20} className="text-purple-400" />
                <span>{t('documents_title')}</span>
              </h2>

              {/* Native Videos */}
              {videos.map((v) => (
                <div key={v.url} className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                    <VideoIcon size={16} className="text-blue-600" />
                    <span>{t('video_title')} — {v.caption[locale]}</span>
                  </h3>
                  <VideoPlayer src={v.url} title={v.caption[locale]} unsupportedText={t('video_unsupported')} />
                </div>
              ))}

              {/* LinkedIn Embeds */}
              {linkedinEmbeds.map((embed) => (
                <div key={embed.url} className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                    <LinkedinIcon size={16} />
                    <span>{t('linkedin_embed')}</span>
                  </h3>
                  <div className="rounded-2xl overflow-hidden border border-slate-200">
                    <iframe
                      src={embed.url}
                      height="400"
                      className="w-full border-0 bg-slate-100"
                      allowFullScreen
                      title={embed.caption[locale]}
                    />
                  </div>
                </div>
              ))}

              {/* PDFs */}
              {pdfs.map((pdf) => (
                <div key={pdf.url} className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-600 flex items-center gap-2">
                    <FileText size={16} className="text-blue-600" />
                    <span>{t('pdf_view')}</span>
                  </h3>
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

              {/* PPTX Presentations */}
              {pptxFiles.map((pptx) => (
                <div key={pptx.url} className="space-y-3">
                  <PptxViewer
                    url={pptx.url}
                    title={pptx.caption[locale]}
                    downloadLabel={t('pptx_download')}
                    description={t('pptx_description')}
                    fileName={`Nfor-Nde-Nyambi-${slugifyForFilename(pptx.caption.en)}`}
                  />
                </div>
              ))}
            </Reveal>
          )}
        </div>

        {/* Right Sidebar Metadata */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start"
        >
          {/* External Links Card */}
          {event.links && event.links.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('links')}
              </h3>
              <div className="space-y-2.5">
                {event.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 transition-all font-semibold text-xs"
                  >
                    {renderLinkIcon(link.type)}
                    <span className="truncate">{tLinks(link.label as Parameters<typeof tLinks>[0])}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* References Card */}
          {event.references && event.references.length > 0 && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Users size={14} className="text-blue-600" />
                <span>{t('references')}</span>
              </h3>
              <div className="space-y-4">
                {event.references.map((ref) => (
                  <div key={ref.name} className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
                    <p className="text-sm font-bold text-slate-900">{ref.name}</p>
                    <p className="text-xs text-blue-600 font-semibold">{ref.role}</p>
                    {ref.contact && (
                      <a
                        href={`tel:${ref.contact.replace(/\s/g, '')}`}
                        className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
                      >
                        <Phone size={12} />
                        <span>{ref.contact}</span>
                      </a>
                    )}
                    {ref.socials && ref.socials.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {ref.socials.map((s) => (
                          <a
                            key={s.url}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md"
                          >
                            {renderSocialIcon(s.label)}
                            <span>{tSocials(s.label as Parameters<typeof tSocials>[0])}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
