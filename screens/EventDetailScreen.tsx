'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { PortfolioEvent } from '@/lib/eventsData';

// Dynamically import heavy media components (no SSR)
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

const linkIcons: Record<string, string> = {
  linkedin: '💼',
  github: '🐙',
  live: '🌐',
  tiktok: '🎵',
  website: '🔗',
};

const socialIcons: Record<string, string> = {
  LinkedIn: '💼',
  'LinkedIn Profile': '💼',
  'LinkedIn Post & Video': '💼',
  'LinkedIn Video Post': '💼',
  'LinkedIn Defense Post': '💼',
  GitHub: '🐙',
  TikTok: '🎵',
  'TikTok Profile': '🎵',
  'TikTok Video Post': '🎵',
  YouTube: '▶️',
  Instagram: '📸',
  Website: '🌐',
};

export default function EventDetailScreen({ event, lang }: EventDetailScreenProps) {
  const t = useTranslations('event_detail');
  const locale = lang as 'en' | 'fr';

  // Separate media types
  const images = (event.media ?? []).filter((m) => m.type === 'image');
  const videos = (event.media ?? []).filter((m) => m.type === 'video');
  const pdfs = (event.media ?? []).filter((m) => m.type === 'pdf');
  const pptxFiles = (event.media ?? []).filter((m) => m.type === 'pptx');
  const linkedinEmbeds = (event.media ?? []).filter((m) => m.type === 'linkedin-embed');

  // Parse paragraphs from fullWriteUp
  const writeUpParagraphs = event.fullWriteUp[locale]
    .split('\n\n')
    .filter((p) => p.trim().length > 0);

  return (
    <>
      {/* ── Header ── */}
      <div className="detail-header">
        <div className="container">
          <div className="detail-breadcrumb">
            <Link href={`/${lang}/events`}>← {t('back')}</Link>
          </div>

          <div className="detail-meta" style={{ marginBottom: 16 }}>
            <span className={`badge ${categoryColors[event.category]}`}>
              {event.category}
            </span>
            <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>📅 {event.date}</span>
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
                  // Check if it's a header line (short lines that end without period or are all-caps)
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

              {/* ── Media Section ── */}
              {(videos.length > 0 || pdfs.length > 0 || pptxFiles.length > 0 || linkedinEmbeds.length > 0 || images.length > 0) && (
                <div className="media-section">
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid #e5e7eb' }}>
                    {t('media_title')}
                  </h2>

                  {/* Videos */}
                  {videos.map((v) => (
                    <div key={v.url} style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                        🎬 {t('video_title')}
                      </h3>
                      <VideoPlayer src={v.url} title={v.caption[locale]} />
                      <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: 6 }}>{v.caption[locale]}</p>
                    </div>
                  ))}

                  {/* LinkedIn Embeds */}
                  {linkedinEmbeds.map((embed) => (
                    <div key={embed.url} style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                        💼 {t('linkedin_embed')}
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
                      <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: 6 }}>{embed.caption[locale]}</p>
                    </div>
                  ))}

                  {/* PDFs */}
                  {pdfs.map((pdf) => (
                    <div key={pdf.url} style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                        📄 {t('pdf_view')}
                      </h3>
                      <PdfViewer
                        url={pdf.url}
                        title={pdf.caption[locale]}
                        downloadLabel={t('pdf_download')}
                      />
                      <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: 6 }}>{pdf.caption[locale]}</p>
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

                  {/* Image Gallery */}
                  {images.length > 0 && (
                    <div style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: 12 }}>
                        🖼️ Photos
                      </h3>
                      <ImageGallery
                        images={images.map((img) => ({
                          url: img.url,
                          alt: img.alt,
                          caption: img.caption[locale],
                        }))}
                      />
                    </div>
                  )}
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
                        <span>{linkIcons[link.type] ?? '🔗'}</span>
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
                          <div className="reference-contact">
                            📞 <a href={`tel:${ref.contact.replace(/\s/g, '')}`}>{ref.contact}</a>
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
                                {socialIcons[s.label] ?? '🔗'} {s.label}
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
                <h4>Category</h4>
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
