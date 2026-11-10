import { defineConfig } from 'astro/config';
import remarkHeadingId from 'remark-heading-id';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://reflex-ia.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => !page.includes('/landing/') && !page.includes('/preview-home/') && !page.includes('/systemes/'),
  })],
  markdown: {
    remarkPlugins: [remarkHeadingId],
  },
});
