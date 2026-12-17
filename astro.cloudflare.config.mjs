// @ts-check
import { fileURLToPath } from 'node:url';
import cloudflare from '@astrojs/cloudflare';
import { defineConfig } from 'astro/config';
import base from './astro.config.mjs';

export default defineConfig({
  ...base,
  outDir: './dist-cloudflare',
  adapter: cloudflare({
    configPath: process.env.NAJESTY_WRANGLER_CONFIG || undefined,
    imageService: 'passthrough',
    remoteBindings: false,
  }),
  session: false,
  vite: {
    ...base.vite,
    resolve: {
      alias: { '@najesty/runtime': fileURLToPath(new URL('./src/lib/runtime/cloudflare.ts', import.meta.url)) },
    },
  },
});
