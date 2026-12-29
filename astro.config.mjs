// @ts-check
import { defineConfig } from 'astro/config';

// Static output — Vercel detects Astro automatically and serves /dist.
export default defineConfig({
  site: 'https://erislab.vercel.app',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  // Pages that no longer exist go to the homepage.
  redirects: { '/projects/nebula': '/research', '/projects/horizon': '/research' },
});
