'use client';

import { Presentation, Download } from 'lucide-react';

interface PptxViewerProps {
  url: string;
  title?: string;
  downloadLabel?: string;
}

export default function PptxViewer({ url, title, downloadLabel = 'Download Presentation' }: PptxViewerProps) {
  // Route local file paths through the media streaming API, same as PdfViewer/VideoPlayer
  const streamUrl = url.startsWith('/media') ? `/api/video?path=${encodeURIComponent(url)}` : url;

  return (
    <div className="pptx-viewer" role="region" aria-label={title ?? 'PowerPoint Presentation'}>
      <div className="pptx-icon" aria-hidden="true">
        <Presentation size={28} />
      </div>
      <h4 className="mb-2 font-bold text-gray-900">
        {title ?? 'PowerPoint Presentation'}
      </h4>
      <p className="mx-auto mb-5 max-w-[400px] text-sm text-gray-500">
        This presentation file is available for download. Open it with Microsoft PowerPoint, LibreOffice Impress, or Google Slides.
      </p>
      <a
        href={streamUrl}
        download
        className="btn btn-primary"
        aria-label={downloadLabel}
      >
        <Download size={16} /> {downloadLabel}
      </a>
    </div>
  );
}
