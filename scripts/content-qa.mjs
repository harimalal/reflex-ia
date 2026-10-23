#!/usr/bin/env node
// Contrôle qualité Content Factory : node scripts/content-qa.mjs CONTENT/AAAA-MM-JJ_slug
// Rouge (exit 1) = au moins une erreur. Règles : CONTENT_FACTORY/SKILL_POST_*.md et SKILL_VOIX_REFLEXIA.md
import fs from 'node:fs';
import path from 'node:path';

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
if (!files.length) { console.error('Aucun fichier linkedin.md ou x.md dans ' + dir); process.exit(2); }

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

console.log(out.join('\n'));
console.log(`\n${errors ? '✗ ROUGE' : '✓ VERT'} — ${errors} erreur(s), ${warnings} avertissement(s)`);
process.exit(errors ? 1 : 0);
