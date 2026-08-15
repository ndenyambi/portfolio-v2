'use client';

import { useState, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { Download, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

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

  // Route URL through media streaming API
  const streamUrl = url.startsWith('/media') ? `/api/video?path=${encodeURIComponent(url)}` : url;

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
  }, []);

  const onDocumentLoadError = useCallback((err: any) => {
    console.error('PDF load error:', err);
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
            <ChevronLeft size={16} /> Prev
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
            Next <ChevronRight size={16} />
          </button>
        </div>

        <a
          href={streamUrl}
          download
          className="btn btn-secondary"
          style={{ fontSize: '0.78rem', padding: '5px 12px' }}
          aria-label={downloadLabel}
        >
          <Download size={14} /> {downloadLabel}
        </a>
      </div>

      {/* PDF Canvas or Fallback iframe */}
      <div className="pdf-canvas-area" ref={containerRef}>
        {error ? (
          <div style={{ width: '100%', height: '600px' }}>
            <iframe
              src={`${streamUrl}#toolbar=1`}
              width="100%"
              height="100%"
              style={{ border: 'none', borderRadius: '4px' }}
              title={title ?? 'PDF Document'}
            />
          </div>
        ) : (
          <Document
            file={streamUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div style={{ padding: '40px', color: '#6b7280', textAlign: 'center', display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                <FileText size={20} className="animate-pulse" /> Loading PDF Document…
              </div>
            }
          >
            <Page
              pageNumber={currentPage}
              width={Math.min(containerWidth, 800)}
              renderAnnotationLayer={false}
              renderTextLayer={false}
            />
          </Document>
        )}
      </div>
    </div>
  );
}
