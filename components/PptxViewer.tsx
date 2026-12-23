'use client';

import { Presentation, Download } from 'lucide-react';

interface PptxViewerProps {
  url: string;
  title?: string;
  downloadLabel?: string;
  description?: string;
  /** Descriptive filename (without extension) used for the downloaded file. */
  fileName?: string;
}

export default function PptxViewer({
  url,
  title,
  downloadLabel = 'Download Presentation',
  description = 'This presentation file is available for download. Open it with Microsoft PowerPoint, LibreOffice Impress, or Google Slides.',
  fileName,
}: PptxViewerProps) {
  // Route local file paths through the media streaming API, same as
  // PdfViewer/VideoPlayer, with a descriptive filename for downloads.
  const streamUrl = url.startsWith('/media')
    ? `/api/media?path=${encodeURIComponent(url)}${fileName ? `&name=${encodeURIComponent(fileName)}` : ''}`
    : url;

  return (
    <div
      className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-slate-100 p-8 text-center"
      role="region"
      aria-label={title ?? 'PowerPoint Presentation'}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-orange-400" aria-hidden="true">
        <Presentation size={28} />
      </div>
      <div className="space-y-1.5">
        <h4 className="font-bold text-slate-900">{title ?? 'PowerPoint Presentation'}</h4>
        <p className="mx-auto max-w-[420px] text-sm text-slate-500">
          {description}
        </p>
      </div>
      <a
        href={streamUrl}
        download
        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-700"
        aria-label={downloadLabel}
      >
        <Download size={16} /> {downloadLabel}
      </a>
    </div>
  );
}
