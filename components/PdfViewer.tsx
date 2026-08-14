'use client';

import { useState, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Use CDN worker — most reliable for Next.js App Router
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PdfViewerProps {
  url: string;
  title?: string;
  downloadLabel?: string;
}

export default function PdfViewer({ url, title, downloadLabel = 'Download PDF' }: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [containerWidth, setContainerWidth] = useState(600);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
  }, []);

  const onDocumentLoadError = useCallback(() => {
    setError(true);
    setLoading(false);
  }, []);

  const containerRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      setContainerWidth(node.getBoundingClientRect().width - 32);
    }
  }, []);

  return (
    <div className="pdf-viewer" role="region" aria-label={title ?? 'PDF Document Viewer'}>
      {/* Toolbar */}
      <div className="pdf-toolbar">
        <div className="pdf-toolbar-controls">
          <button
            className="pdf-page-btn"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            ← Prev
          </button>
          <span className="pdf-page-info">
            {loading ? '…' : `${currentPage} / ${numPages}`}
          </span>
          <button
            className="pdf-page-btn"
            disabled={currentPage >= numPages}
            onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
            aria-label="Next page"
          >
            Next →
          </button>
        </div>

        <a
          href={url}
          download
          className="btn btn-secondary"
          style={{ fontSize: '0.78rem', padding: '5px 12px' }}
          aria-label={downloadLabel}
        >
          ↓ {downloadLabel}
        </a>
      </div>

      {/* PDF Canvas */}
      <div className="pdf-canvas-area" ref={containerRef}>
        {error ? (
          <div style={{ textAlign: 'center', color: '#6b7280', padding: '32px' }}>
            <p style={{ marginBottom: 12 }}>Unable to load PDF in browser.</p>
            <a href={url} download className="btn btn-primary">Download to View</a>
          </div>
        ) : (
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div style={{ padding: '40px', color: '#6b7280', textAlign: 'center' }}>
                Loading PDF…
              </div>
            }
          >
            <Page
              pageNumber={currentPage}
              width={Math.min(containerWidth, 800)}
              renderAnnotationLayer
              renderTextLayer
            />
          </Document>
        )}
      </div>
    </div>
  );
}
