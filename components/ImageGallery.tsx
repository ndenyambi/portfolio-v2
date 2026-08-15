'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

interface GalleryItem {
  type: 'image' | 'video' | 'linkedin-embed';
  url: string;
  alt: string;
}

interface ImageGalleryProps {
  items: GalleryItem[];
}

export default function ImageGallery({ items }: ImageGalleryProps) {
  const t = useTranslations('gallery');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!items || items.length === 0) return null;

  const firstItem = items[0];
  const remainingItems = items.slice(1);
  const displayRemainders = remainingItems.slice(0, 4);
  const hiddenCount = remainingItems.length - 4;

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
  };

  const next = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % items.length);
  };

  const getItemUrl = (url: string) => url.startsWith('/media') ? `/api/video?path=${encodeURIComponent(url)}` : url;

  return (
    <>
      {/* Grid: 2 columns layout */}
      <div style={{ display: 'grid', gridTemplateColumns: items.length > 1 ? '1fr 1fr' : '1fr', gap: '12px' }}>
        
        {/* Left Column: First Primary Item */}
        <div 
          onClick={() => openLightbox(0)}
          style={{ height: '320px', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', position: 'relative', border: '1px solid #e5e7eb', background: '#0f172a' }}
        >
          {firstItem.type === 'video' ? (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#020617', color: '#fff' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#2563eb', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{t('play_video')}</div>
              </div>
            </div>
          ) : (
            <Image
              src={getItemUrl(firstItem.url)}
              alt={firstItem.alt}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              style={{ objectFit: 'cover' }}
            />
          )}
        </div>

        {/* Right Column: 2x2 grid of remainders */}
        {remainingItems.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '12px', height: '320px' }}>
            {displayRemainders.map((item, idx) => {
              const itemIndex = idx + 1;
              const isLastCard = idx === 3 && hiddenCount > 0;

              return (
                <div
                  key={item.url + idx}
                  onClick={() => openLightbox(itemIndex)}
                  style={{ borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', position: 'relative', border: '1px solid #e5e7eb', background: '#0f172a', height: '100%' }}
                >
                  <Image
                    src={getItemUrl(item.url)}
                    alt={item.alt}
                    fill
                    sizes="250px"
                    style={{ objectFit: 'cover' }}
                  />
                  {isLastCard && (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.25rem', fontWeight: 700 }}>
                      +{hiddenCount + 1}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Overlay */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">✕</button>

            {items[lightboxIndex].type === 'video' ? (
              <video controls autoPlay src={getItemUrl(items[lightboxIndex].url)} style={{ maxWidth: '90vw', maxHeight: '80vh', borderRadius: 8 }} />
            ) : (
              <Image
                src={getItemUrl(items[lightboxIndex].url)}
                alt={items[lightboxIndex].alt}
                width={1200}
                height={900}
                className="lightbox-img"
                style={{ objectFit: 'contain', maxWidth: '88vw', maxHeight: '80vh', borderRadius: 8 }}
              />
            )}

            {items.length > 1 && (
              <div className="lightbox-nav" style={{ marginTop: 12 }}>
                <button className="lightbox-btn" onClick={prev}>← {t('prev')}</button>
                <span className="lightbox-counter">{lightboxIndex + 1} / {items.length}</span>
                <button className="lightbox-btn" onClick={next}>{t('next')} →</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
