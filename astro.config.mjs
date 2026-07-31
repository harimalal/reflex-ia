import { defineConfig } from 'astro/config';
import remarkHeadingId from 'remark-heading-id';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://reflex-ia.com',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkHeadingId],
  },
});
