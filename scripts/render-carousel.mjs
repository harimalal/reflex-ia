#!/usr/bin/env node
// Rend un carrousel Reflex IA en PNG (Instagram, Pinterest, TikTok) et en PDF (LinkedIn).
// Usage : node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json [instagram,pinterest,tiktok,linkedin]
// Prérequis (sans toucher package.json) : npm install --no-save playwright
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , jsonPath, only] = process.argv;
if (!jsonPath || !fs.existsSync(jsonPath)) {
  console.error('Usage : node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json [formats]');
  process.exit(2);
}
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { console.error('Playwright manquant : npm install --no-save playwright'); process.exit(2); }

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const template = fs.readFileSync(path.join(root, 'CONTENT_FACTORY/carrousel/template.html'), 'utf8');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const SIZES = { instagram: [1080, 1350], linkedin: [1080, 1350], pinterest: [1080, 1620], tiktok: [1080, 1920] };
const formats = (only || 'instagram,pinterest,tiktok,linkedin').split(',');
const outDir = path.join(path.dirname(jsonPath), 'carrousel');

const exe = ['/opt/pw-browsers/chromium'].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
for (const fmt of formats) {
  const [w, h] = SIZES[fmt];
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const html = template.replace('/*DATA*/', `window.CAROUSEL = ${JSON.stringify(data)}; window.FORMAT = ${JSON.stringify(fmt)};`);
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const dir = path.join(outDir, fmt);
  fs.mkdirSync(dir, { recursive: true });
  if (fmt === 'linkedin') {
    await page.addStyleTag({ content: 'body{background:none}.slide{margin:0;page-break-after:always}' });
    await page.pdf({ path: path.join(dir, 'carrousel-linkedin.pdf'), width: `${w}px`, height: `${h}px`, printBackground: true });
  } else {
    const slides = await page.$$('.slide');
    for (let i = 0; i < slides.length; i++) await slides[i].screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, '0')}.png`) });
  }
  // Contrôle : aucun texte ne doit dépasser de sa slide
  const overflow = await page.$$eval('.slide', (els) => els.map((s, i) => {
    const r = s.getBoundingClientRect();
    const bad = [...s.querySelectorAll('*')].some((e) => { const b = e.getBoundingClientRect(); return b.bottom > r.bottom + 1 || b.right > r.right + 1; });
    return bad ? i + 1 : 0;
  }).filter(Boolean));
  console.log(`${fmt} : ${overflow.length ? '✗ débordement slides ' + overflow.join(', ') : '✓'} → ${dir}`);
  await page.close();
}
await browser.close();
