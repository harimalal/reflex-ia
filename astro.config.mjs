import { defineConfig } from 'astro/config';
import remarkHeadingId from 'remark-heading-id';

export default defineConfig({
  site: 'https://reflexi-ai.com',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkHeadingId],
  },
});
