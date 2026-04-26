import { defineConfig } from 'astro/config';
import remarkHeadingId from 'remark-heading-id';

export default defineConfig({
  site: 'https://reflexe-ia.com',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkHeadingId],
  },
});
