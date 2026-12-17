import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { rangeResponse } from '../../lib/rangeResponse';

type AssetsEnv = { ASSETS?: { fetch: (input: Request | string) => Promise<Response> } };

/** Sert /videos/* depuis public/video-files avec prise en charge des requÃªtes Range. */
export const ALL: APIRoute = async ({ params, request, url }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405 });
  }
  const file = String(params.file ?? '');
  if (!/^[\w.-]+\.mp4$/i.test(file)) {
    return new Response('Not found', { status: 404 });
  }

  let bytes: Buffer;
  try { bytes = await readFile(resolve(process.cwd(), 'public/video-files', file)); }
  catch { return new Response('Not found', {status:404}); }
  return rangeResponse(request, Uint8Array.from(bytes).buffer, {
    'Content-Type': 'video/mp4',
    'Cache-Control': 'public, max-age=2592000, stale-while-revalidate=86400',
    'X-Content-Type-Options': 'nosniff',
  });
};
