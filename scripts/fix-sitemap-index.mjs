import { readFileSync, writeFileSync } from 'fs';

const path = 'dist/sitemap-index.xml';
const content = readFileSync(path, 'utf8');

if (!content.includes('</sitemapindex>')) {
  writeFileSync(path, content + '</sitemapindex>');
  console.log('sitemap-index.xml: closing tag ajouté');
}
