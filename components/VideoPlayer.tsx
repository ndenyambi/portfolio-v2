'use client';

interface VideoPlayerProps {
  src: string;
  title?: string;
  poster?: string;
}

export default function VideoPlayer({ src, title, poster }: VideoPlayerProps) {
  // If local file path starting with /media, stream it via API
  const streamUrl = src.startsWith('/media') ? `/api/video?path=${encodeURIComponent(src)}` : src;

  return (
    <div className="video-wrapper" role="region" aria-label={title ?? 'Video player'}>
      <video
        controls
        preload="metadata"
        poster={poster}
        style={{ width: '100%', display: 'block', maxHeight: '520px', borderRadius: '8px', aspectRatio: '16/9', objectFit: 'contain', backgroundColor: '#0f172a' }}
        aria-label={title}
      >
        <source src={streamUrl} type="video/mp4" />
        <source src={streamUrl} type="video/webm" />
        Your browser does not support HTML5 video playback.
      </video>
    </div>
  );
}
