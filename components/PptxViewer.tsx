'use client';

interface PptxViewerProps {
  url: string;
  title?: string;
  downloadLabel?: string;
}

export default function PptxViewer({ url, title, downloadLabel = 'Download Presentation' }: PptxViewerProps) {
  return (
    <div className="pptx-viewer" role="region" aria-label={title ?? 'PowerPoint Presentation'}>
      <div className="pptx-icon" aria-hidden="true">📊</div>
      <h4 style={{ fontWeight: 700, color: '#111827', marginBottom: 8 }}>
        {title ?? 'PowerPoint Presentation'}
      </h4>
      <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: 20, maxWidth: 400, margin: '0 auto 20px' }}>
        This presentation file is available for download. Open it with Microsoft PowerPoint, LibreOffice Impress, or Google Slides.
      </p>
      <a
        href={url}
        download
        className="btn btn-primary"
        aria-label={downloadLabel}
      >
        ↓ {downloadLabel}
      </a>
    </div>
  );
}
