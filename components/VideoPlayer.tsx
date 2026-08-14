'use client';

interface VideoPlayerProps {
  src: string;
  title?: string;
  poster?: string;
}

export default function VideoPlayer({ src, title, poster }: VideoPlayerProps) {
  return (
    <div className="video-wrapper" role="region" aria-label={title ?? 'Video player'}>
      <video
        controls
        preload="metadata"
        poster={poster}
        style={{ width: '100%', display: 'block', maxHeight: '520px' }}
        aria-label={title}
      >
        <source src={src} type="video/mp4" />
        <source src={src} type="video/webm" />
        Your browser does not support the HTML5 video element.
      </video>
    </div>
  );
}
