import { defineConfig } from 'astro/config';

const siteUrl = process.env.PUBLIC_SITE_URL?.trim();

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  ...(siteUrl ? { site: siteUrl } : {}),
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
