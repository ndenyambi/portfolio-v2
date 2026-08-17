'use client';

interface VideoPlayerProps {
  src: string;
  title?: string;
  poster?: string;
  unsupportedText?: string;
}

export default function VideoPlayer({ src, title, poster, unsupportedText = 'Your browser does not support HTML5 video playback.' }: VideoPlayerProps) {
  const streamUrl = src.startsWith('/media')
    ? `/api/media?path=${encodeURIComponent(src)}`
    : src;
  const posterUrl = poster
    ? poster.startsWith('/media')
      ? `/api/media?path=${encodeURIComponent(poster)}`
      : poster
    : undefined;

  return (
    <div
      role="region"
      aria-label={title ?? 'Video player'}
      className="rounded-xl border border-gray-800 bg-gray-950 shadow-2xl"
      /* NOTE: No overflow-hidden here — that clips GPU-composited video layers
         on Linux Chrome/Chromium, making the video invisible while audio plays. */
    >
      {/* ── Title bar ── */}
      {title && (
        <div className="flex items-center gap-2.5 rounded-t-xl bg-gray-900 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          </span>
          <span className="ml-1 truncate text-xs font-medium tracking-wide text-gray-400">
            {title}
          </span>
        </div>
      )}

      {/*
        ── Video element ──
        aspect-ratio is set DIRECTLY on the <video> so the browser allocates
        the correct height before the first frame loads — this is the most
        reliable cross-browser pattern and avoids the absolute-position +
        overflow-hidden GPU-layer compositing bug on Linux.
      */}
      <video
        controls
        preload="metadata"
        playsInline
        poster={posterUrl}
        src={streamUrl}
        aria-label={title}
        style={{ aspectRatio: '16/9', display: 'block' }}
        className={`w-full bg-black ${title ? 'rounded-b-xl' : 'rounded-xl'}`}
      >
        {unsupportedText}
      </video>
    </div>
  );
}
