'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GalleryImage {
  url: string;
  alt: string;
  caption?: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
  };

  const next = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % images.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'Escape') closeLightbox();
  };

  return (
    <>
      <div className="gallery-grid" role="list" aria-label="Image gallery">
        {images.map((img, i) => (
          <button
            key={img.url}
            className="gallery-item"
            onClick={() => openLightbox(i)}
            aria-label={`View ${img.alt}`}
            style={{ padding: 0, background: 'none', border: '1px solid #e5e7eb', cursor: 'pointer', borderRadius: 8, overflow: 'hidden' }}
          >
            <Image
              src={img.url}
              alt={img.alt}
              width={400}
              height={300}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          tabIndex={0}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">✕</button>

            <Image
              src={images[lightboxIndex].url}
              alt={images[lightboxIndex].alt}
              width={1200}
              height={900}
              className="lightbox-img"
              style={{ objectFit: 'contain', maxWidth: '88vw', maxHeight: '78vh', borderRadius: 8 }}
            />

            {images[lightboxIndex].caption && (
              <p className="lightbox-caption">{images[lightboxIndex].caption}</p>
            )}

            {images.length > 1 && (
              <div className="lightbox-nav">
                <button className="lightbox-btn" onClick={prev} aria-label="Previous image">← Prev</button>
                <span className="lightbox-counter">{lightboxIndex + 1} / {images.length}</span>
                <button className="lightbox-btn" onClick={next} aria-label="Next image">Next →</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
