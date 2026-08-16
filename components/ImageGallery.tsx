'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface GalleryItem {
  type: 'image' | 'video' | 'linkedin-embed';
  url: string;
  alt: { en: string; fr: string };
}

interface ImageGalleryProps {
  items: GalleryItem[];
  locale?: 'en' | 'fr';
}

export default function ImageGallery({ items, locale = 'en' }: ImageGalleryProps) {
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

  const getItemUrl = (url: string) =>
    url.startsWith('/media') ? `/api/media?path=${encodeURIComponent(url)}` : url;

  const getAlt = (item: GalleryItem) => item.alt[locale] ?? item.alt.en;

  return (
    <>
      {/* Grid: stacks to a single column on mobile, 2 columns from sm up */}
      <div className={`grid gap-3 ${items.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>

        {/* Left Column: First Primary Item */}
        <div
          onClick={() => openLightbox(0)}
          className="relative h-56 cursor-pointer overflow-hidden rounded-[10px] border border-white/10 bg-slate-900 sm:h-72 md:h-80"
        >
          {firstItem.type === 'video' ? (
            <div className="flex h-full w-full items-center justify-center bg-slate-950 text-white">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600">
                  <Play size={22} className="translate-x-0.5 fill-current" />
                </div>
                <div className="text-sm font-semibold">{t('play_video')}</div>
              </div>
            </div>
          ) : (
            <Image
              src={getItemUrl(firstItem.url)}
              alt={getAlt(firstItem)}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover object-top"
            />
          )}
        </div>

        {/* Right Column: 2×2 grid of remainders */}
        {remainingItems.length > 0 && (
          <div className="grid h-56 grid-cols-2 grid-rows-2 gap-3 sm:h-72 md:h-80">
            {displayRemainders.map((item, idx) => {
              const itemIndex = idx + 1;
              const isLastCard = idx === 3 && hiddenCount > 0;

              return (
                <div
                  key={item.url + idx}
                  onClick={() => openLightbox(itemIndex)}
                  className="relative h-full cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-slate-900"
                >
                  <Image
                    src={getItemUrl(item.url)}
                    alt={getAlt(item)}
                    fill
                    sizes="250px"
                    className="object-cover object-top"
                  />
                  {isLastCard && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/75 text-lg font-bold text-white sm:text-xl">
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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative flex max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute -top-12 right-0 flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={22} />
            </button>

            {items[lightboxIndex].type === 'video' ? (
              <video
                controls
                autoPlay
                playsInline
                preload="metadata"
                src={getItemUrl(items[lightboxIndex].url)}
                style={{ aspectRatio: '16/9', display: 'block' }}
                className="w-[min(90vw,960px)] rounded-lg bg-black"
              />
            ) : (
              <Image
                src={getItemUrl(items[lightboxIndex].url)}
                alt={getAlt(items[lightboxIndex])}
                width={1200}
                height={900}
                className="max-h-[80vh] max-w-[88vw] rounded-lg object-contain"
              />
            )}

            {items.length > 1 && (
              <div className="mt-4 flex items-center gap-4">
                <button
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  onClick={prev}
                >
                  <ChevronLeft size={16} /> {t('prev')}
                </button>
                <span className="text-xs font-medium text-slate-400">{lightboxIndex + 1} / {items.length}</span>
                <button
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  onClick={next}
                >
                  {t('next')} <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
