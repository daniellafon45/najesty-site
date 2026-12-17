import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { FileKV } from '../admin/local-kv';
import type { AdminState, ContentStore } from './types';

export function contentKv(): ContentStore {
  return new FileKV('content');
}

export function adminState(): AdminState {
  return new FileKV('content');
}

export function adminEmail(): string {
  return (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
}

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || '';
}

export function adminClientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

export async function readVideo(file: string, _url: URL): Promise<ArrayBuffer | null> {
  try {
    return Uint8Array.from(await readFile(resolve(process.cwd(), 'public/video-files', file))).buffer;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw error;
  }
}
