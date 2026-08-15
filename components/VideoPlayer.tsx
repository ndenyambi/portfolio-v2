'use client';

interface VideoPlayerProps {
  src: string;
  title?: string;
  poster?: string;
}

export default function VideoPlayer({ src, title, poster }: VideoPlayerProps) {
  // If local file path starting with /media, stream it via API
  const streamUrl = src.startsWith('/media') ? `/api/video?path=${encodeURIComponent(src)}` : src;
  const posterUrl = poster
    ? (poster.startsWith('/media') ? `/api/video?path=${encodeURIComponent(poster)}` : poster)
    : undefined;

  return (
    <div className="video-wrapper" role="region" aria-label={title ?? 'Video player'}>
      <video
        controls
        preload="metadata"
        poster={posterUrl}
        muted
        playsInline
        src={streamUrl}
        className="block max-h-[520px] w-full bg-slate-900 object-contain aspect-video"
        aria-label={title}
      >
        Your browser does not support HTML5 video playback.
      </video>
    </div>
  );
}
