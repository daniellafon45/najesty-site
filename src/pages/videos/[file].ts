import type { APIRoute } from 'astro';
import { rangeResponse } from '../../lib/rangeResponse';
import { readVideo } from '@najesty/runtime';

export const ALL: APIRoute = async ({ params, request, url }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const file = String(params.file ?? '');
  if (!/^[\w.-]+\.mp4$/i.test(file)) {
    return new Response('Not found', { status: 404 });
  }
  const bytes = await readVideo(file, url);
  if (!bytes) return new Response('Not found', { status: 404 });
  return rangeResponse(request, bytes, {
    'Content-Type': 'video/mp4',
    'Cache-Control': 'public, max-age=2592000, stale-while-revalidate=86400',
    'X-Content-Type-Options': 'nosniff',
  });
};
