import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const videoPathRel = url.searchParams.get('path');

  if (!videoPathRel) {
    return new NextResponse('Video path missing', { status: 400 });
  }

  // Sanitize path to prevent directory traversal
  const cleanPath = path.normalize(videoPathRel).replace(/^(\.\.[\/\\])+/, '');
  // Map /media/... or relative paths to private_media directory
  const relativeSubPath = cleanPath.startsWith('media/')
    ? cleanPath.substring(6)
    : cleanPath.startsWith('/media/')
    ? cleanPath.substring(7)
    : cleanPath;

  const filePath = path.join(process.cwd(), 'private_media', 'media', relativeSubPath);

  if (!fs.existsSync(filePath)) {
    return new NextResponse(`File not found: ${relativeSubPath}`, { status: 404 });
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = request.headers.get('range');

  // Determine content type
  const ext = path.extname(filePath).toLowerCase();
  let contentType = 'video/mp4';
  if (ext === '.webm') contentType = 'video/webm';
  if (ext === '.pdf') contentType = 'application/pdf';
  if (ext === '.jpeg' || ext === '.jpg') contentType = 'image/jpeg';
  if (ext === '.png') contentType = 'image/png';
  if (ext === '.pptx') contentType = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    // Limit chunk size to max 1MB (1048576 bytes) for smooth streaming even on slow networks
    const CHUNK_SIZE = 1024 * 1024;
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
      },
    });
  }
}
