import { env } from 'cloudflare:workers';
import type { AdminState, ContentStore } from './types';

const credentials = env as typeof env & { ADMIN_EMAIL?: string; ADMIN_PASSWORD?: string };

function getContent(key: string): Promise<string | null>;
function getContent(key: string, type: 'arrayBuffer'): Promise<ArrayBuffer | null>;
function getContent(key: string, type?: 'arrayBuffer') {
  return type ? env.CONTENT.get(key, type) : env.CONTENT.get(key);
}

export function contentKv(): ContentStore {
  return {
    get: getContent,
    getManyText: (keys) => env.CONTENT.get(keys),
    put: (key, value) => env.CONTENT.put(key, value),
    delete: (key) => env.CONTENT.delete(key),
  };
}

export function adminState(): AdminState {
  const forKey = (key: string) => env.ADMIN_STATE.getByName(key);
  return {
    get: (key) => forKey(key).read(),
    put: (key, value, options) => forKey(key).write(value, options.expirationTtl),
    delete: (key) => forKey(key).remove(),
    increment: (key, expirationTtl) => forKey(key).increment(expirationTtl),
  };
}

export function adminEmail(): string {
  return (credentials.ADMIN_EMAIL ?? '').trim().toLowerCase();
}

export function adminPassword(): string {
  return credentials.ADMIN_PASSWORD ?? '';
}

export function adminClientIp(request: Request): string {
  return request.headers.get('cf-connecting-ip') || 'unknown';
}

export async function readVideo(file: string, url: URL): Promise<ArrayBuffer | null> {
  const asset = await env.ASSETS.fetch(new URL('/video-files/' + file, url));
  if (asset.status === 404) return null;
  if (!asset.ok) throw new Error('Video asset status ' + asset.status);
  return asset.arrayBuffer();
}
