'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { PortfolioEvent } from '@/lib/eventsData';
import { 
  ArrowLeft, 
  Calendar, 
  ExternalLink, 
  Globe, 
  Video as VideoIcon, 
  FileText, 
  Image as ImageIcon, 
  Phone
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

const categoryColors: Record<string, string> = {
  research: 'badge-research',
  mentorship: 'badge-mentorship',
  interviews: 'badge-interviews',
  jury: 'badge-jury',
};

const renderLinkIcon = (type: string) => {
  switch (type) {
    case 'linkedin': return <LinkedinIcon size={16} />;
    case 'github': return <GithubIcon size={16} />;
    case 'live':
    case 'website': return <Globe size={16} />;
    default: return <ExternalLink size={16} />;
  }
};

const renderSocialIcon = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes('linkedin')) return <LinkedinIcon size={14} />;
  if (l.includes('github')) return <GithubIcon size={14} />;
  if (l.includes('instagram')) return <InstagramIcon size={14} />;
  if (l.includes('youtube')) return <YoutubeIcon size={14} />;
  return <Globe size={14} />;
};

export default function EventDetailScreen({ event, lang }: EventDetailScreenProps) {
  const t = useTranslations('event_detail');
  const locale = lang as 'en' | 'fr';

  const mediaItems = (event.media ?? []).filter((m) => m.type === 'image' || m.type === 'video').map(m => ({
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

  return (
    <>
      {/* ── Header ── */}
      <div className="detail-header">
        <div className="container">
          <div className="detail-breadcrumb">
            <Link href={`/${lang}/events`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ArrowLeft size={16} /> {t('back')}
            </Link>
          </div>

          <div className="detail-meta" style={{ marginBottom: 16 }}>
            <span className={`badge ${categoryColors[event.category]}`}>
              {event.category}
            </span>
            <span style={{ fontSize: '0.85rem', color: '#6b7280', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={14} /> {event.date}
            </span>
          </div>

          <h1 className="detail-title">{event.title[locale]}</h1>
          {event.subtitle && (
            <p className="detail-subtitle">{event.subtitle[locale]}</p>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="section">
        <div className="container">
          <div className="detail-body">
            {/* ── Main Content ── */}
            <div>
              {/* Write-up */}
              <div className="detail-prose" style={{ marginBottom: 40 }}>
                {writeUpParagraphs.map((para, i) => {
                  const isHeader = para.length < 80 && !para.includes('.') && (para === para.toUpperCase() || para.endsWith(':'));
                  return isHeader ? (
                    <h3
                      key={i}
                      style={{ fontSize: '1rem', fontWeight: 700, color: '#111827', marginTop: 24, marginBottom: 8 }}
                    >
                      {para}
                    </h3>
                  ) : (
                    <p key={i}>{para}</p>
                  );
                })}
              </div>

              {/* ── Tools Used ── */}
              {event.tools && event.tools.length > 0 && (
                <div style={{ marginBottom: 40 }}>
                  <div className="divider" style={{ marginBottom: 20 }} />
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 12 }}>{t('tools_used')}</h2>
                  <div className="tool-tags">
                    {event.tools.map((tool) => (
                      <span key={tool} className="tool-tag">{tool}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Media Gallery Section (1 primary + 2x2 grid) ── */}
              {mediaItems.length > 0 && (
                <div className="media-section" style={{ marginBottom: 40 }}>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ImageIcon size={18} className="text-blue-600" /> {t('media_title')}
                  </h2>
                  <ImageGallery items={mediaItems} />
                </div>
              )}

              {/* ── Documents & Embeds ── */}
              {(videos.length > 0 || pdfs.length > 0 || pptxFiles.length > 0 || linkedinEmbeds.length > 0) && (
                <div className="media-section">
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #e5e7eb' }}>
                    {t('documents_title')}
                  </h2>

                  {/* Videos */}
                  {videos.map((v) => (
                    <div key={v.url} style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <VideoIcon size={18} className="text-blue-600" /> {t('video_title')}
                      </h3>
                      <VideoPlayer src={v.url} title={v.caption[locale]} />
                    </div>
                  ))}

                  {/* LinkedIn Embeds */}
                  {linkedinEmbeds.map((embed) => (
                    <div key={embed.url} style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <LinkedinIcon size={18} /> {t('linkedin_embed')}
                      </h3>
                      <div className="linkedin-embed">
                        <iframe
                          src={embed.url}
                          height="399"
                          style={{ width: '100%', border: 'none' }}
                          allowFullScreen
                          title={embed.caption[locale]}
                          aria-label={embed.alt}
                        />
                      </div>
                    </div>
                  ))}

                  {/* PDFs */}
                  {pdfs.map((pdf) => (
                    <div key={pdf.url} style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FileText size={18} className="text-blue-600" /> {t('pdf_view')}
                      </h3>
                      <PdfViewer
                        url={pdf.url}
                        title={pdf.caption[locale]}
                        downloadLabel={t('pdf_download')}
                      />
                    </div>
                  ))}

                  {/* PPTX */}
                  {pptxFiles.map((pptx) => (
                    <div key={pptx.url} style={{ marginBottom: 24 }}>
                      <PptxViewer
                        url={pptx.url}
                        title={pptx.caption[locale]}
                        downloadLabel={t('pptx_download')}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── Sidebar ── */}
            <div className="detail-sidebar">
              {/* Links */}
              {event.links && event.links.length > 0 && (
                <div className="sidebar-card">
                  <h4>{t('links')}</h4>
                  <div className="sidebar-links">
                    {event.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sidebar-link"
                        aria-label={link.label}
                      >
                        {renderLinkIcon(link.type)}
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* References */}
              {event.references && event.references.length > 0 && (
                <div className="sidebar-card">
                  <h4>{t('references')}</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {event.references.map((ref) => (
                      <div key={ref.name} className="reference-card">
                        <div className="reference-name">{ref.name}</div>
                        <div className="reference-role">{ref.role}</div>
                        {ref.contact && (
                          <div className="reference-contact" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Phone size={13} /> <a href={`tel:${ref.contact.replace(/\s/g, '')}`}>{ref.contact}</a>
                          </div>
                        )}
                        {ref.socials && ref.socials.length > 0 && (
                          <div className="reference-socials">
                            {ref.socials.map((s) => (
                              <a
                                key={s.url}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="reference-social-link"
                              >
                                {renderSocialIcon(s.label)} {s.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category */}
              <div className="sidebar-card">
                <h4>{t('category_label')}</h4>
                <span className={`badge ${categoryColors[event.category]}`} style={{ textTransform: 'capitalize' }}>
                  {event.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
