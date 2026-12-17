import { FileKV } from './local-kv';
export function contentKv() { return new FileKV('content'); }
export function adminEmail(): string { return (process.env.ADMIN_EMAIL || '').trim().toLowerCase(); }
export function adminPassword(): string { return process.env.ADMIN_PASSWORD || ''; }
