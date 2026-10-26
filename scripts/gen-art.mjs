#!/usr/bin/env node
// Génère les images SANS TEXTE d'un carrousel à partir de brief.prompts (SKILL_CAROUSEL_FACTORY_V2.md §5).
// Usage : node scripts/gen-art.mjs CONTENT/[dossier]/carrousel.json [--force]
// Fournisseur choisi par la clé présente : OPENAI_API_KEY (gpt-image) ou GEMINI_API_KEY (Nano Banana).
// Garde-fous : saute une image déjà présente (sauf --force), 5 images max, plafond mensuel ART_BUDGET_USD (défaut 25)
// suivi dans CONTENT_FACTORY/carrousel/depenses-images.json. Aucun texte ne doit être demandé dans le prompt.
import fs from 'node:fs';
import path from 'node:path';

const [, , jsonPath, flag] = process.argv;
if (!jsonPath || !fs.existsSync(jsonPath)) { console.error('Usage : node scripts/gen-art.mjs CONTENT/[dossier]/carrousel.json [--force]'); process.exit(2); }
const dir = path.dirname(jsonPath);
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const prompts = (data.brief?.prompts || []).filter((p) => p.fichier && p.prompt && !/fait à la main|SVG/i.test(p.prompt));
if (!prompts.length) { console.log('Aucun prompt d’image à générer (brief.prompts vide ou visuels faits à la main).'); process.exit(0); }
if (prompts.length > 5) { console.error('Plus de 5 images : réduire brief.prompts.'); process.exit(2); }

const OPENAI = process.env.OPENAI_API_KEY, GEMINI = process.env.GEMINI_API_KEY;
if (!OPENAI && !GEMINI) { console.error('Aucune clé : définir OPENAI_API_KEY ou GEMINI_API_KEY (et autoriser le domaine dans le réseau de l’environnement).'); process.exit(2); }
const PRICE = OPENAI ? { hero: 0.17, def: 0.05 } : { hero: 0.134, def: 0.067 }; // estimations, voir production_log 2026-10-24
const NO_TEXT = ' Absolutely no text, letters, numbers, logos or watermark anywhere in the image.';

const ledgerFile = path.resolve('CONTENT_FACTORY/carrousel/depenses-images.json');
const month = new Date().toISOString().slice(0, 7);
const ledger = fs.existsSync(ledgerFile) ? JSON.parse(fs.readFileSync(ledgerFile, 'utf8')) : {};
const budget = Number(process.env.ART_BUDGET_USD || 25);

async function openai(p) {
  const size = p.role === 'hero' ? '1536x1024' : '1024x1024';
  const r = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST', headers: { Authorization: `Bearer ${OPENAI}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2', prompt: p.prompt + NO_TEXT, size, quality: p.role === 'hero' ? 'high' : 'medium', background: p.role === 'fond' ? 'opaque' : 'transparent', n: 1 }),
  });
  if (!r.ok) throw new Error(`OpenAI ${r.status} : ${(await r.text()).slice(0, 300)}`);
  return Buffer.from((await r.json()).data[0].b64_json, 'base64');
}
async function gemini(p) {
  const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-3.1-flash-image-preview';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: p.prompt + NO_TEXT }] }], generationConfig: { responseModalities: ['IMAGE'] } }),
  });
  if (!r.ok) throw new Error(`Gemini ${r.status} : ${(await r.text()).slice(0, 300)}`);
  const part = (await r.json()).candidates?.[0]?.content?.parts?.find((x) => x.inlineData);
  if (!part) throw new Error('Gemini : aucune image renvoyée');
  return Buffer.from(part.inlineData.data, 'base64');
}

let spent = ledger[month] || 0, made = 0;
for (const p of prompts) {
  const out = path.join(dir, p.fichier);
  if (fs.existsSync(out) && flag !== '--force') { console.log(`= ${p.fichier} existe déjà, sauté`); continue; }
  const cost = p.role === 'hero' ? PRICE.hero : PRICE.def;
  if (spent + cost > budget) { console.error(`✗ Plafond mensuel atteint (${spent.toFixed(2)} / ${budget} $). Arrêt.`); break; }
  try {
    const buf = OPENAI ? await openai(p) : await gemini(p);
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, buf);
    spent += cost; made++; console.log(`✓ ${p.fichier} (${p.role}, ~${cost} $)`);
  } catch (e) { console.error(`✗ ${p.fichier} : ${e.message}`); }
}
ledger[month] = Math.round(spent * 1000) / 1000;
fs.writeFileSync(ledgerFile, JSON.stringify(ledger, null, 2) + '\n');
console.log(`${made} image(s) générée(s). Dépense estimée ce mois : ${spent.toFixed(2)} $ sur ${budget} $. Regarder chaque image avant le rendu.`);
