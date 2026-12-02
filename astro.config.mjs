import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: set your real domain with SITE_URL when building (e.g. SITE_URL=https://oka-amed.com npm run build)
// On Vercel, the production domain is picked up automatically if SITE_URL is not set.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null;
const site = process.env.SITE_URL || vercel || 'https://example.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Ready for a second language: add 'fr' or 'de' here, then create src/pages/fr/ (see README).
  i18n: { defaultLocale: 'en', locales: ['en'] },
  image: { layout: 'constrained' },
  build: { inlineStylesheets: 'auto' },
});
