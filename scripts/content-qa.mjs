#!/usr/bin/env node
// Contrôle qualité Content Factory : node scripts/content-qa.mjs CONTENT/AAAA-MM-JJ_slug
// Rouge (exit 1) = au moins une erreur. Règles : CONTENT_FACTORY/SKILL_POST_*.md et SKILL_VOIX_REFLEXIA.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = process.argv[2];
const SOURCES = ['fiche-test.md', 'atomes.md'];
if (!dir || !SOURCES.some((f) => fs.existsSync(path.join(dir, f)))) {
  console.error('Usage : node scripts/content-qa.mjs CONTENT/[dossier] (le dossier doit contenir fiche-test.md ou atomes.md)');
  process.exit(2);
}

const BANNED = [/révolutionnaire/i, /game[ -]?changer/i, /incroyable/i, /magique/i, /ultime/i, /\b10x\b/i, /\bsecret/i, /fait tout à votre place/i];
const STATUS = /(compilé|compilés|compilées|testé|testés|mesuré|mesurés|supposé|hypothèse|j'ai (testé|lancé|essayé)|un seul (essai|test)|sur mon cas|mon test)/i;
const URL = /https?:\/\/|www\./i;
const EMOJI_START = /^\s*\p{Extended_Pictographic}/mu;
const NUM = /\d+(?:[\s  ]\d{3})*(?:[.,]\d+)?/g;

const norm = (s) => s.replace(/[\s  ]/g, '').replace(',', '.');
const len = (s) => [...s].length;
const numbersIn = (text) => {
  const clean = text.replace(/https?:\/\/\S+/g, '').replace(/^\s*\d+\/\s/gm, '');
  return (clean.match(NUM) || []).map(norm);
};

const sourceText = SOURCES.filter((f) => fs.existsSync(path.join(dir, f))).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const known = new Set(numbersIn(sourceText));

// Sections "### ID · type" contenant des blocs ```post et ```comment
function parse(file) {
  const text = fs.readFileSync(file, 'utf8');
  const sections = [];
  let cur = null;
  const re = /^### (.+)$|^```(post|comment)\n([\s\S]*?)^```$/gm;
  let m;
  while ((m = re.exec(text))) {
    if (m[1]) { cur = { id: m[1].trim(), posts: [], comments: [] }; sections.push(cur); }
    else if (cur) (m[2] === 'post' ? cur.posts : cur.comments).push(m[3].replace(/\n$/, ''));
  }
  return sections;
}

let errors = 0, warnings = 0;
const out = [];
const err = (id, msg) => { errors++; out.push(`  ✗ ${id} : ${msg}`); };
const warn = (id, msg) => { warnings++; out.push(`  ! ${id} : ${msg}`); };

function common(id, body) {
  for (const b of BANNED) if (b.test(body)) err(id, `mot banni (${b.source})`);
  if (EMOJI_START.test(body)) err(id, 'emoji en tête de ligne');
  for (const n of numbersIn(body.replace(/\[À VALIDER[^\]]*\]/gi, ''))) if (!known.has(n)) err(id, `nombre absent de fiche-test.md / atomes.md : ${n}`);
  const todo = body.match(/\[À VALIDER[^\]]*\]/gi);
  if (todo) for (const t of todo) err(id, `à compléter par Hari : ${t}`);
}

const files = fs.readdirSync(dir).filter((f) => /^(linkedin|x)\.md$/.test(f));
const carFile = path.join(dir, 'carrousel.json');
if (files.length && !fs.existsSync(path.join(dir, 'positions.md')) && !fs.existsSync(path.join(dir, 'fiche-test.md'))) { warnings++; out.push('  ! positions.md absent : écrire la position avant les posts (SKILL_STYLE_ECRITURE.md §0)'); }
if (!files.length && !fs.existsSync(carFile)) { console.error('Aucun fichier linkedin.md, x.md ou carrousel.json dans ' + dir); process.exit(2); }

for (const f of files) {
  out.push(`${f}`);
  for (const s of parse(path.join(dir, f))) {
    const all = s.posts.join('\n');
    if (!s.posts.length) { err(s.id, 'aucun bloc ```post'); continue; }
    common(s.id, all);
    if (!STATUS.test(all)) err(s.id, 'statut absent (testé / compilé / supposé, ou portée du test : « un seul essai », « sur mon cas »)');
    const tags = (all.match(/#[\p{L}\d_]+/gu) || []).filter((t) => !/^#\d+$/.test(t));

    if (f === 'linkedin.md') {
      const p = s.posts[0];
      const hook = p.split('\n').find((l) => l.trim()) || '';
      if (len(hook) > 140) err(s.id, `accroche de ${len(hook)} caractères (max 140)`);
      if (len(p) > 3000) err(s.id, `post de ${len(p)} caractères (limite LinkedIn 3000)`);
      else if (len(p) < 900 || len(p) > 1800) warn(s.id, `post de ${len(p)} caractères (cible 900-1800)`);
      if (URL.test(p)) err(s.id, 'URL dans le corps du post (la mettre en commentaire)');
      if (tags.length > 3) err(s.id, `${tags.length} hashtags (max 3)`);
      if (!s.comments.some((c) => URL.test(c))) warn(s.id, 'pas de commentaire avec le lien');
      out.push(`  · ${s.id} : ${len(p)} car., accroche ${len(hook)}`);
    } else {
      const isThread = /^X-FIL/i.test(s.id);
      s.posts.forEach((p, i) => { if (len(p) > 280) err(s.id, `post ${i + 1} : ${len(p)} caractères (max 280)`); });
      if (isThread) {
        if (s.posts.length < 4 || s.posts.length > 7) warn(s.id, `${s.posts.length} posts (cible 4-7)`);
        if (URL.test(s.posts[0])) err(s.id, 'URL dans le premier post du fil');
        if (!URL.test(s.posts[s.posts.length - 1])) warn(s.id, 'pas de lien dans le dernier post du fil');
        if (tags.length) err(s.id, 'hashtag dans un fil');
      } else {
        if (s.posts.length !== 1) err(s.id, 'un post seul doit avoir un seul bloc');
        if (URL.test(all)) err(s.id, 'URL dans un post seul');
        if (tags.length > 1) err(s.id, `${tags.length} hashtags (max 1)`);
      }
      out.push(`  · ${s.id} : ${s.posts.map((p) => len(p)).join(' / ')} car.`);
    }
  }
}

// Brief créatif du carrousel (SKILL_DIRECTION_ARTISTIQUE.md) : champs, cohérence avec les slides, écart avec le registre
if (fs.existsSync(carFile)) {
  out.push('carrousel.json');
  const car = JSON.parse(fs.readFileSync(carFile, 'utf8'));
  const b = car.brief;
  const ARCH = ['panorama', 'classement', 'duel', 'cout-reel', 'demo-critiquee', 'pepite', 'pieges', 'tutoriel'];
  const PAL = ['#FFD93B', '#5FB0FF', '#FF9552', '#FF6FB1', '#2FD4A0'];
  if (!b) warn('brief', 'carrousel sans brief créatif (ancien gabarit) : à compléter avant toute nouvelle production');
  else {
    for (const k of ['angle', 'archetype', 'concept', 'dominante', 'fond', 'sequence']) if (!b[k] || (Array.isArray(b[k]) && !b[k].length)) err('brief', `champ « ${k} » manquant`);
    if (b.archetype && !ARCH.includes(b.archetype)) err('brief', `archétype inconnu : ${b.archetype} (${ARCH.join(', ')})`);
    if (b.dominante && !PAL.includes(b.dominante.toUpperCase())) err('brief', `dominante hors charte : ${b.dominante}`);
    if (b.dominante && car.hl && b.dominante.toUpperCase() !== car.hl.toUpperCase()) err('brief', `dominante ${b.dominante} différente de hl ${car.hl}`);
    const types = (car.slides || []).map((x) => x.type);
    if (b.sequence && JSON.stringify(b.sequence) !== JSON.stringify(types)) err('brief', `sequence ≠ types des slides (${types.join(', ')})`);
    if (types.filter((t) => t === 'final').length !== 1 || types[types.length - 1] !== 'final') err('brief', 'une seule slide final, à la fin');
    if (types.length > 8) err('brief', `${types.length} slides (max 8)`);
    if ((b.prompts || []).length > 5) err('brief', `${b.prompts.length} images (max 5)`);
    for (const p of b.prompts || []) if (/\b(text|logo|watermark)\b/i.test(p.prompt || '') && !/\bno (text|letters|numbers|logos?|watermark)/i.test(p.prompt)) err('brief', `prompt « ${p.role} » : ne pas demander de texte ou de logo dans l'image`);
    const regFile = path.join(path.dirname(fileURLToPath(import.meta.url)), '../CONTENT_FACTORY/carrousel/registre.json');
    const reg = fs.existsSync(regFile) ? JSON.parse(fs.readFileSync(regFile, 'utf8')).carrousels : [];
    const me = path.basename(path.resolve(dir));
    const idx = reg.findIndex((r) => r.dossier === me);
    if (idx < 0) warn('brief', 'carrousel absent de CONTENT_FACTORY/carrousel/registre.json (à ajouter après le rendu)');
    const before = (idx < 0 ? reg : reg.slice(0, idx));
    const words = (t) => new Set((t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);
    const sim = (a, c) => { const A = words(a), C = words(c); if (!A.size || !C.size) return 0; let n = 0; for (const w of A) if (C.has(w)) n++; return n / Math.min(A.size, C.size); };
    for (const r of before.slice(-5)) if (b.concept && sim(b.concept, r.concept) >= 0.6) err('brief', `concept trop proche de « ${r.dossier} » : ${r.concept}`);
    // style « originaux » : surligneur jaune fixe par design (DESIGN_SYSTEM_ORIGINAUX.md), la règle de dominante ne s'applique pas
    if (car.style !== 'originaux') for (const r of before.slice(-3)) if (b.dominante && r.dominante && b.dominante.toUpperCase() === r.dominante.toUpperCase()) err('brief', `dominante ${b.dominante} déjà utilisée par « ${r.dossier} »`);
    // Structure : refuser une suite de types trop proche des 3 derniers (mêmes types aux mêmes positions)
    for (const r of before.slice(-3)) {
      const q = r.sequence || [];
      if (!q.length || !b.sequence) continue;
      const same = b.sequence.filter((t, i) => q[i] === t && t !== 'final').length;
      const base = Math.max(b.sequence.length, q.length) - 1;
      if (base > 0 && same / base >= 0.6) err('brief', `structure trop proche de « ${r.dossier} » (${same}/${base} slides du même type à la même place) : changer l'archétype ou les types`);
    }
    if (car.style === 'originaux' && (car.slides || []).filter((x) => x.type !== 'final' && x.type !== 'cover' && x.type !== 'duel').length >= 4) {
      const kinds = new Set((car.slides || []).map((x) => x.type));
      if (kinds.size < 5) warn('brief', `${kinds.size} types de slide différents seulement : viser 5 ou plus`);
    }
    for (const r of before.slice(-2)) {
      if (b.fond && r.fond && sim(b.fond, r.fond) >= 0.8) warn('brief', `fond proche de « ${r.dossier} »`);
      if (r.archetype === b.archetype && JSON.stringify(r.sequence) === JSON.stringify(b.sequence)) warn('brief', `même archétype et même enchaînement que « ${r.dossier} »`);
    }
    out.push(`  · brief : ${b.archetype}, dominante ${b.dominante}, ${types.length} slides`);
  }
}

console.log(out.join('\n'));
console.log(`\n${errors ? '✗ ROUGE' : '✓ VERT'} — ${errors} erreur(s), ${warnings} avertissement(s)`);
process.exit(errors ? 1 : 0);
