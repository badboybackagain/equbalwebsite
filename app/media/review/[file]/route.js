import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { studentMediaEnabled } from '@/components/homepage/media-server.js';

const allowed = new Set([
  'classroom-wide-384.webp', 'classroom-wide-640.webp', 'classroom-wide-768.webp', 'classroom-wide-1280.webp',
  'classroom-hero-poster-512.webp', 'classroom-hero-poster-1024.webp',
  'classroom-study-clip-poster.webp', 'classroom-study-clip.webm',
  'equbal-community-800.webp', 'equbal-community-1600.webp',
  'swaraj-240.webp', 'sachit-shankaran-240.webp', 'shreya-mohun-240.webp', 'livia-susheel-240.webp', 'aarav-sharma-240.webp',
  'swaraj-480.webp', 'sachit-shankaran-480.webp', 'shreya-mohun-480.webp', 'livia-susheel-480.webp', 'aarav-sharma-480.webp',
]);

export const runtime = 'nodejs';

function parseRange(value, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
  return Number.isSafeInteger(start) && start <= end ? { start, end } : null;
}

export async function GET(request, { params }) {
  const { file } = await params;
  const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
  if (!studentMediaEnabled() || !allowed.has(file)) return new Response(null, { status: 404, headers });
  let bytes;
  try {
    bytes = await readFile(path.join(process.cwd(), 'private-media', file));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return new Response(null, { status: 404, headers });
  }
  const video = file.endsWith('.webm');
  headers['Content-Type'] = video ? 'video/webm' : 'image/webp';
  headers['Content-Length'] = String(bytes.length);
  if (video) {
    headers['Accept-Ranges'] = 'bytes';
    const value = request.headers.get('Range');
    if (value) {
      const range = parseRange(value, bytes.length);
      if (!range) return new Response(null, { status: 416, headers: { 'Cache-Control': headers['Cache-Control'], 'Content-Range': `bytes */${bytes.length}` } });
      const { start, end } = range;
      headers['Content-Range'] = `bytes ${start}-${end}/${bytes.length}`;
      const data = bytes.subarray(start, end + 1);
      headers['Content-Length'] = String(data.length);
      return new Response(request.method === 'HEAD' ? null : data, { status: 206, headers });
    }
  }
  return new Response(request.method === 'HEAD' ? null : bytes, { headers });
}

export const HEAD = GET;
