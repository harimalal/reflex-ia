#!/usr/bin/env node
// Rend un carrousel Reflex IA en PNG (Instagram, Pinterest, TikTok, X) et en PDF (LinkedIn).
// Usage : node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json [instagram,pinterest,tiktok,linkedin,x]
// X (1600x900) : seulement les slides marquées "x": true (la couverture si aucune), 4 au plus.
// Prérequis (sans toucher package.json) : npm install --no-save playwright simple-icons @iconify-json/logos @lobehub/icons-static-svg
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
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
const require = createRequire(import.meta.url);
const template = fs.readFileSync(path.join(root, 'CONTENT_FACTORY/carrousel/template.html'), 'utf8');
const jsonDir = path.dirname(jsonPath);
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const SIZES = { instagram: [1080, 1350], linkedin: [1080, 1350], pinterest: [1080, 1620], tiktok: [1080, 1920], x: [1600, 900] };
const formats = (only || 'instagram,pinterest,tiktok,linkedin,x').split(',');
const unknown = formats.filter((f) => !SIZES[f]);
if (unknown.length) { console.error(`Format inconnu : ${unknown.join(', ')}`); process.exit(2); }
const outDir = path.join(jsonDir, 'carrousel');

const mime = (f) => ({ '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }[path.extname(f).toLowerCase()]);
const dataUri = (f) => `data:${mime(f)};base64,${fs.readFileSync(f).toString('base64')}`;
const tryLoad = (m) => { try { return require(m); } catch { return null; } };

// Images de slide (art, ui) : chemins relatifs au JSON -> data URI
for (const s of data.slides) for (const k of ['art', 'ui']) if (s[k] && !s[k].startsWith('data:')) {
  const f = path.resolve(jsonDir, s[k]);
  if (!fs.existsSync(f)) { console.error(`Image introuvable : ${s[k]}`); process.exit(2); }
  s[k] = dataUri(f);
}

// Logos. Priorité : fichier fourni > Lobe Icons (`lh`, outils IA) > Iconify « logos » (`il`) > Simple Icons (`si`) > initiales.
const logoDir = path.join(root, 'CONTENT_FACTORY/carrousel/logos');
const iconify = tryLoad('@iconify-json/logos/icons.json');
const simple = tryLoad('simple-icons');
const lobe = path.join(root, 'node_modules/@lobehub/icons-static-svg/icons');
const missing = [];
for (const [name, t] of Object.entries(data.tools || {})) {
  const slug = t.logo;
  const file = slug && ['svg', 'png'].map((e) => path.join(logoDir, `${slug}.${e}`)).find((f) => fs.existsSync(f));
  if (file) { t.img = dataUri(file); continue; }
  const lh = t.lh && [`${t.lh}-color.svg`, `${t.lh}.svg`].map((n) => path.join(lobe, n)).find((f) => fs.existsSync(f));
  if (lh) { t.img = dataUri(lh); continue; }
  const il = t.il && iconify?.icons?.[t.il];
  if (il) { const w = il.width ?? iconify.width, h = il.height ?? iconify.height; t.img = 'data:image/svg+xml;base64,' + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${il.body}</svg>`).toString('base64'); continue; }
  const si = t.si && simple?.['si' + t.si[0].toUpperCase() + t.si.slice(1)];
  if (si) { t.path = si.path; t.color = '#' + si.hex; continue; }
  missing.push(name);
}
if (missing.length) console.warn(`⚠ Logos manquants (initiales utilisées) : ${missing.join(', ')}. Déposez <slug>.svg dans CONTENT_FACTORY/carrousel/logos/ et ajoutez "logo":"<slug>" dans tools.`);

const exe = ['/opt/pw-browsers/chromium'].find((p) => fs.existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
let failed = false;
for (const fmt of formats) {
  const [w, h] = SIZES[fmt];
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  let d = data;
  if (fmt === 'x') {
    const marked = data.slides.filter((s) => s.x);
    if (marked.length > 4) { console.error('X : 4 images au plus par post, ' + marked.length + ' slides marquées "x"'); process.exit(2); }
    d = { ...data, slides: (marked.length ? marked : [data.slides[0]]).map((s) => ({ ...s, bg: data.slides.indexOf(s) })) };
  }
  const html = template.replace('/*DATA*/', `window.CAROUSEL = ${JSON.stringify(d)}; window.FORMAT = ${JSON.stringify(fmt)};`);
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForFunction('window.__ready === true', null, { timeout: 30000 });
  const dir = path.join(outDir, fmt);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  if (fmt === 'linkedin') {
    await page.addStyleTag({ content: 'body{background:none}.slide{margin:0;page-break-after:always}' });
    await page.pdf({ path: path.join(dir, 'carrousel-linkedin.pdf'), width: `${w}px`, height: `${h}px`, printBackground: true });
  } else {
    const slides = await page.$$('.slide');
    for (let i = 0; i < slides.length; i++) await slides[i].screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, '0')}.png`) });
  }
  const problems = await page.evaluate('window.__problems');
  if (problems.length) failed = true;
  console.log(`${fmt} ${w}x${h} : ${problems.length ? '✗ texte ou image hors zone sûre, slides ' + problems.join(', ') : '✓'} → ${dir}`);
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
