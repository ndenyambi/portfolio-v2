import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function resolveFilePath(mediaPathRel: string) {
  // Sanitize path to prevent directory traversal
  const cleanPath = path.normalize(mediaPathRel).replace(/^(\.\.[\/\\])+/, '');
  // Map /media/... or relative paths to private_media directory
  const relativeSubPath = cleanPath.startsWith('media/')
    ? cleanPath.substring(6)
    : cleanPath.startsWith('/media/')
    ? cleanPath.substring(7)
    : cleanPath;

  return path.join(process.cwd(), 'private_media', 'media', relativeSubPath);
}

function getContentType(filePath: string) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.webm') return 'video/webm';
  if (ext === '.mp4') return 'video/mp4';
  if (ext === '.mov') return 'video/quicktime';
  if (ext === '.pdf') return 'application/pdf';
  if (ext === '.jpeg' || ext === '.jpg') return 'image/jpeg';
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.pptx') return 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
  return 'application/octet-stream';
}

/**
 * Builds a safe Content-Disposition value. Callers can pass ?name=<label>
 * (without extension) to get a descriptive filename, e.g.
 * "Nfor-Nde-Nyambi-MTech-Thesis-Presentation.pptx" instead of the generic
 * on-disk filename. Falls back to the real file's basename.
 *
 * Always "attachment": this only affects direct navigation / <a download>
 * clicks. <img>/<video src> and react-pdf's fetch() both load the resource
 * directly and ignore Content-Disposition, so this is safe for inline
 * rendering too.
 */
function buildContentDisposition(filePath: string, requestedName: string | null) {
  const ext = path.extname(filePath);
  const rawName = requestedName ? `${requestedName}${ext}` : path.basename(filePath);
  // Strip characters that are unsafe in a filename / header value
  const safeName = rawName.replace(/["\r\n]/g, '').replace(/[/\\]/g, '-');
  const encoded = encodeURIComponent(safeName);
  return `attachment; filename="${safeName}"; filename*=UTF-8''${encoded}`;
}

// Some browsers (notably Safari/iOS) probe media with a HEAD request before
// issuing ranged GETs. Without this, that probe 405s and playback silently
// falls back to a bare, dimension-less control bar.
export async function HEAD(request: NextRequest) {
  const url = new URL(request.url);
  const mediaPathRel = url.searchParams.get('path');
  if (!mediaPathRel) {
    return new NextResponse(null, { status: 400 });
  }

  const filePath = resolveFilePath(mediaPathRel);
  if (!fs.existsSync(filePath)) {
    return new NextResponse(null, { status: 404 });
  }

  const stat = fs.statSync(filePath);
  const name = url.searchParams.get('name');
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Content-Length': stat.size.toString(),
      'Content-Type': getContentType(filePath),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=3600',
      'Content-Disposition': buildContentDisposition(filePath, name),
    },
  });
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const mediaPathRel = url.searchParams.get('path');

  if (!mediaPathRel) {
    return new NextResponse('Media path missing', { status: 400 });
  }

  const filePath = resolveFilePath(mediaPathRel);

  if (!fs.existsSync(filePath)) {
    return new NextResponse(`File not found`, { status: 404 });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = request.headers.get('range');
  const contentType = getContentType(filePath);
  const name = url.searchParams.get('name');
  const contentDisposition = buildContentDisposition(filePath, name);

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    // 8MB chunks: large enough for smooth playback/seeking without a huge
    // number of round trips, small enough to avoid buffering an entire
    // multi-hundred-MB file into memory at once.
    const CHUNK_SIZE = 8 * 1024 * 1024;
    const end = parts[1] ? parseInt(parts[1], 10) : Math.min(start + CHUNK_SIZE - 1, fileSize - 1);

    if (start >= fileSize) {
      return new NextResponse('Requested range not satisfiable', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      });
    }

    const chunksize = end - start + 1;
    const fileStream = fs.createReadStream(filePath, { start, end });

    const stream = new ReadableStream({
      start(controller) {
        fileStream.on('data', (chunk) => controller.enqueue(chunk));
        fileStream.on('end', () => controller.close());
        fileStream.on('error', (err) => controller.error(err));
      },
      cancel() {
        fileStream.destroy();
      }
    });

    return new NextResponse(stream as any, {
      status: 206,
      headers: {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize.toString(),
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
        'Content-Disposition': contentDisposition,
      },
    });
  } else {
    // Serve full file stream in 1MB chunks
    const fileStream = fs.createReadStream(filePath, { highWaterMark: 1024 * 1024 });
    const stream = new ReadableStream({
      start(controller) {
        fileStream.on('data', (chunk) => controller.enqueue(chunk));
        fileStream.on('end', () => controller.close());
        fileStream.on('error', (err) => controller.error(err));
      },
      cancel() {
        fileStream.destroy();
      }
    });

    return new NextResponse(stream as any, {
      status: 200,
      headers: {
        'Content-Length': fileSize.toString(),
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=3600',
        'Content-Disposition': contentDisposition,
      },
    });
  }
}
