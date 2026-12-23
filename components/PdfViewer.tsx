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
  prevLabel?: string;
  nextLabel?: string;
  loadingLabel?: string;
  /** Descriptive filename (without extension) used for the downloaded file. */
  fileName?: string;
  /** Page to display on first render. Defaults to 1. */
  initialPage?: number;
}

export default function PdfViewer({
  url,
  title,
  downloadLabel = 'Download PDF',
  prevLabel = 'Prev',
  nextLabel = 'Next',
  loadingLabel = 'Loading PDF Document…',
  fileName,
  initialPage = 1,
}: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [containerWidth, setContainerWidth] = useState(600);

  // Route local file paths through the media streaming API, with a
  // descriptive filename so downloads don't show up as "media.pdf".
  const streamUrl = url.startsWith('/media')
    ? `/api/media?path=${encodeURIComponent(url)}${fileName ? `&name=${encodeURIComponent(fileName)}` : ''}`
    : url;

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
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white" role="region" aria-label={title ?? 'PDF Document Viewer'}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-100 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <ChevronLeft size={14} /> {prevLabel}
          </button>
          <span className="text-xs font-medium text-slate-500">
            {loading ? '…' : `${currentPage} / ${numPages}`}
          </span>
          <button
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={currentPage >= numPages}
            onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
            aria-label="Next page"
          >
            {nextLabel} <ChevronRight size={14} />
          </button>
        </div>

        <a
          href={streamUrl}
          download
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 hover:text-blue-800"
          aria-label={downloadLabel}
        >
          <Download size={14} /> {downloadLabel}
        </a>
      </div>

      {/* PDF Canvas or Fallback iframe */}
      <div className="flex justify-center bg-slate-100/60 p-4" ref={containerRef}>
        {error ? (
          <div className="h-[600px] w-full">
            <iframe
              src={`${streamUrl}#toolbar=1`}
              width="100%"
              height="100%"
              className="rounded border-0"
              title={title ?? 'PDF Document'}
            />
          </div>
        ) : (
          <Document
            file={streamUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="flex items-center justify-center gap-2 p-10 text-center text-slate-500">
                <FileText size={20} className="animate-pulse" /> {loadingLabel}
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
