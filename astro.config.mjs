import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Advanced apps are listed only in the catalog's Avanzado section, never promoted:
// their pages stay out of the sitemap (and carry noindex).
const unlisted = ['/apps/music/', '/apps/tube/', '/apps/torrent/'];

// GitHub Pages serves the site under /campesino-web/. With a custom domain, set
// SITE_URL to it and SITE_BASE to "/" in the deploy workflow.
const site = process.env.SITE_URL ?? 'https://horaciobosio.github.io';
const base = process.env.SITE_BASE ?? '/campesino-web';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !unlisted.some((path) => page.endsWith(path)) })],
  build: { inlineStylesheets: 'auto' },
});
