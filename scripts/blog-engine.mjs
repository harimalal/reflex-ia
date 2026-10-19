#!/usr/bin/env node
// Moteur de blog Reflex IA.
//   plan   : à partir d'un sujet (outil, catégorie ou tâche), déduit toutes les variantes de contenu,
//            repère ce qui existe déjà et les risques de doublon SEO, propose titres, permalinks,
//            liens internes, ordre de publication, et écrit un brief JSON par variante.
//   check  : contrôle automatique d'un brouillon (frontmatter, titre, doublons, composants, style).
//   doc    : génère BLOG_ENGINE/VARIANTES.md depuis le catalogue.
// Aucun appel réseau, aucune génération : le moteur planifie et contrôle, l'écriture reste dans BLOG_FACTORY.
// Mode d'emploi : BLOG_ENGINE/MOTEUR.md
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, basename } from 'path';

const ROOT = process.cwd();
const BLOG_DIR = join(ROOT, 'src/content/blog');
const CATALOGUE = JSON.parse(readFileSync(join(ROOT, 'BLOG_ENGINE/variantes.json'), 'utf8'));
const R = CATALOGUE.regles;

const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const unique = (a) => [...new Set(a)];

// ---------- lecture du blog ----------
function frontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  if (!m) return fm;
  for (const line of m[1].split('\n')) {
    const k = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (!k) continue;
    let v = k[2].trim();
    if (v.startsWith('[')) {
      try { v = JSON.parse(v); } catch { v = [...v.matchAll(/"([^"]+)"/g)].map((x) => x[1]); }
    } else v = v.replace(/^"(.*)"$/, '$1');
    fm[k[1]] = v;
  }
  return fm;
}

function articles() {
  if (!existsSync(BLOG_DIR)) return [];
  return readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md')).map((file) => {
    const content = readFileSync(join(BLOG_DIR, file), 'utf8');
    const fm = frontmatter(content);
    const outils = Array.isArray(fm.outils) ? fm.outils : [];
    return { file, content, fm, outils, outilsN: new Set(outils.map(norm)) };
  });
}

const jaccard = (a, b) => {
  const inter = [...a].filter((x) => b.has(x)).length;
  const union = new Set([...a, ...b]).size;
  return union ? inter / union : 0;
};

// Estime la variante d'un article existant d'après son titre (heuristique, signalée comme estimée).
function varianteEstimee(a) {
  const t = norm(a.fm.title);
  const n = a.outils.length;
  if (/alternatives?\b/.test(t)) return 'alternatives';
  if (/\bvs\b/.test(t)) return n >= 3 ? 'trio' : 'duel';
  if (/^top \d+|meilleurs?\b/.test(t)) return /gratuit/.test(t) ? 'gratuit' : / pour /.test(t) ? 'pour_profil' : 'top';
  if (/\bavis\b|^test de/.test(t)) return 'avis';
  if (/\bprix\b|tarif|\bcout\b/.test(t)) return 'prix';
  if (/^comment|tutoriel|pas a pas|etapes/.test(t)) return 'tuto';
  return 'autre';
}

function categorieParDefaut(arts, usage) {
  const compte = {};
  for (const a of arts) {
    if (a.fm.usage === usage && a.fm.format !== 'guide' && a.fm.categorie) compte[a.fm.categorie] = (compte[a.fm.categorie] ?? 0) + 1;
  }
  const best = Object.entries(compte).sort((x, y) => y[1] - x[1])[0];
  return best ? best[0] : 'Outils IA';
}

// ---------- arguments ----------
function parseArgs(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const nxt = argv[i + 1];
      if (nxt === undefined || nxt.startsWith('--')) o[k] = true; else { o[k] = nxt; i++; }
    } else o._.push(argv[i]);
  }
  return o;
}
const liste = (v) => (typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);

// ---------- plan ----------
function remplir(modele, ctx) {
  const manque = [];
  const texte = modele.replace(/\{([A-Za-z_-]+\d*)\}/g, (m, k) => {
    if (ctx[k] !== undefined && ctx[k] !== '') return ctx[k];
    manque.push(k);
    return `[${k}]`;
  });
  return { texte, manque: unique(manque) };
}

function statutTitre(len) {
  if (len > R.titre.max) return 'trop_long';
  if (len > R.titre.cible_max || len < R.titre.cible_min) return 'avertissement';
  return 'ok';
}

function plan(args) {
  const sujet = args.sujet;
  const type = args.type;
  if (!sujet || !CATALOGUE.types[type]) {
    console.error('Usage : node scripts/blog-engine.mjs plan --sujet "ElevenLabs" --type outil|categorie|tache [(tache: sujet = verbe à l\x27infinitif)] [--usage "Voix & audio"] [--rivals "A,B"] [--peers "A,B,C,D,E"] [--leaders "A,B,C"] [--profil "freelance"] [--tache "..."] [--outil "..."] [--usage-court "..."] [--n 8] [--complement "voix IA"] [--date AAAA-MM-JJ] [--write]');
    process.exit(2);
  }
  const arts = articles();
  const date = typeof args.date === 'string' ? args.date : new Date().toISOString().slice(0, 10);
  const annee = date.slice(0, 4);
  const sN = norm(sujet);

  const lies = type === 'outil'
    ? arts.filter((a) => a.outilsN.has(sN))
    : arts.filter((a) => norm([a.fm.title, a.fm.sujet, ...(Array.isArray(a.fm.tags) ? a.fm.tags : [])].join(' ')).includes(sN));

  // usage
  let usage = typeof args.usage === 'string' ? args.usage : null;
  let usageSource = 'argument --usage';
  if (!usage) {
    const compte = {};
    for (const a of lies) if (a.fm.usage) compte[a.fm.usage] = (compte[a.fm.usage] ?? 0) + 1;
    usage = Object.entries(compte).sort((x, y) => y[1] - x[1])[0]?.[0] ?? null;
    usageSource = usage ? `déduit de ${lies.length} article(s) existant(s)` : 'à choisir';
  }
  if (usage && !R.usages.includes(usage)) { console.error(`Usage inconnu "${usage}". Valeurs : ${R.usages.join(' · ')}`); process.exit(2); }

  // outils compagnons
  const rivals = liste(args.rivals);
  let rivauxInfere = false;
  if (type === 'outil' && !rivals.length) {
    const co = {};
    for (const a of lies) for (const o of a.outils) if (norm(o) !== sN) co[o] = (co[o] ?? 0) + 1;
    rivals.push(...Object.entries(co).sort((x, y) => y[1] - x[1]).slice(0, 4).map((e) => e[0]));
    rivauxInfere = rivals.length > 0;
  }
  const peers = liste(args.peers);
  const leaders = liste(args.leaders).length ? liste(args.leaders) : peers.slice(0, 3);
  const profil = typeof args.profil === 'string' ? args.profil : '';
  const nOutils = Number(args.n) || (type === 'categorie' ? peers.length : 0) || (type === 'outil' ? 1 + rivals.length : 0);

  const ctx = {
    X: type === 'outil' ? sujet : '', x: type === 'outil' ? slug(sujet) : '',
    C: type === 'categorie' ? sujet : '', c: type === 'categorie' ? slug(sujet) : '',
    // {CS} : complément après « un outil de » ; --complement, sinon déduit de « outils de voix IA » → « voix IA »
    CS: type === 'categorie' ? (typeof args.complement === 'string' ? args.complement : (sujet.match(/^(?:outils?|générateurs?|logiciels?|plateformes?|assistants?|apps?|solutions?)\s+(?:de |d'|du |des |pour )(.+)$/i)?.[1] ?? '')) : '',
    Cm: type === 'categorie' ? sujet.charAt(0).toUpperCase() + sujet.slice(1) : '',
    T: type === 'tache' ? sujet.charAt(0).toLowerCase() + sujet.slice(1) : '', Tm: type === 'tache' ? sujet.charAt(0).toUpperCase() + sujet.slice(1) : '', t: type === 'tache' ? slug(sujet) : '',
    Y: rivals[0] ?? '', y: rivals[0] ? slug(rivals[0]) : '',
    A: leaders[0] ?? '', a: leaders[0] ? slug(leaders[0]) : '',
    B: leaders[1] ?? '', b: leaders[1] ? slug(leaders[1]) : '',
    D: leaders[2] ?? '', d: leaders[2] ? slug(leaders[2]) : '',
    annee, N: nOutils || '', 'N-1': nOutils ? nOutils - 1 : '', n: typeof args.etapes === 'string' ? args.etapes : '',
    profil, tache: typeof args.tache === 'string' ? args.tache : '', outil: typeof args.outil === 'string' ? args.outil : '',
    usage_court: typeof args['usage-court'] === 'string' ? args['usage-court'] : '',
  };

  const permalinksExistants = new Set(arts.map((a) => a.fm.permalink).filter(Boolean));
  const variantes = CATALOGUE.variantes.filter((v) => v.types.includes(type));
  const items = [];

  for (const v of variantes) {
    const manques = [];
    let modeles = v.titres;
    if (v.id === 'top' && nOutils && nOutils % 2 === 1 && v.titres_impairs) modeles = v.titres_impairs;
    const candidats = modeles.map((m) => {
      const r = remplir(m, ctx);
      manques.push(...r.manque);
      const t = r.texte;
      return { texte: t, longueur: t.length, statut: r.manque.length ? 'a_completer' : statutTitre(t.length) };
    });

    // outils prévus
    let outilsPrevus; let outilsNote = v.outils.regle;
    if (v.id === 'avis') outilsPrevus = [sujet];
    else if (v.id === 'prix' || v.id === 'limites' || v.id === 'tuto' || v.id === 'usecase') outilsPrevus = [sujet];
    else if (v.id === 'alternatives') outilsPrevus = [sujet, ...rivals];
    else if (v.id === 'duel') outilsPrevus = [sujet, rivals[0]].filter(Boolean);
    else if (v.id === 'trio') outilsPrevus = leaders;
    else if (['top', 'gratuit', 'pour_profil', 'fr'].includes(v.id)) outilsPrevus = peers;
    else if (v.id === 'guide_achat') outilsPrevus = [];
    else outilsPrevus = [ctx.outil].filter(Boolean);
    if (!outilsPrevus.length && v.outils.min > 0) outilsNote += ' — liste à établir par la recherche marché (Phase 1)';

    const slugModele = remplir(v.slug, { ...ctx, tache: slug(ctx.tache), profil: slug(profil) });
    let permalink = slug(slugModele.texte.replace(/\[[^\]]*\]/g, ''));
    for (let k = 2; permalinksExistants.has(permalink); k++) permalink = `${slug(slugModele.texte)}-${k}`;

    // catégorie
    const categorie = v.categorie === '(selon l\'usage)' ? (usage ? categorieParDefaut(arts, usage) : 'Outils IA') : v.categorie;

    // existant et conflits
    const alertes = [];
    let statut = 'à créer';
    const memeVariante = lies.find((a) => varianteEstimee(a) === v.id);
    if (memeVariante) statut = `existant (estimé) : ${memeVariante.fm.permalink ?? memeVariante.file}`;
    const prevus = new Set(outilsPrevus.map(norm));
    if (prevus.size >= R.jaccard_min_outils) {
      for (const a of arts) {
        if (a.outilsN.size >= R.jaccard_min_outils) {
          const j = jaccard(prevus, a.outilsN);
          if (j >= R.jaccard_doublon) { alertes.push(`DOUBLON : ${a.fm.permalink ?? a.file} évalue presque le même jeu d'outils (Jaccard ${j.toFixed(2)} ≥ ${R.jaccard_doublon}) — le build échouerait`); statut = 'conflit'; }
        }
      }
    }
    if (v.requiert) for (const r of v.requiert) {
      const ok = { rival: ctx.Y, tache: ctx.tache, profil: ctx.profil, leaders: ctx.A && ctx.B && ctx.D, outil: ctx.outil }[r];
      if (!ok) alertes.push(`À renseigner : ${r} (option --${r === 'leaders' ? 'leaders' : r === 'rival' ? 'rivals' : r})`);
    }
    if (rivauxInfere && ['alternatives', 'duel'].includes(v.id)) alertes.push('Rivaux déduits des articles existants : à confirmer par la recherche marché, pas par la liste d\'affiliation.');
    if (v.id === 'top') {
      const mots = slug(sujet).split('-').filter((w) => w.length > 3);
      const dir = join(ROOT, 'Comparatif Outils');
      if (existsSync(dir) && mots.length) {
        const html = readdirSync(dir).filter((f) => f.endsWith('.html') && mots.filter((w) => norm(f).includes(w)).length >= Math.ceil(mots.length / 2));
        if (html.length) alertes.push(`Comparatif HTML probable : ${html.join(', ')} — publier via SKILL_COMPARATIF_FACTORY (format guide), pas en doublon.`);
      }
    }
    if (!v.standalone) alertes.push(`Section de l'article « avis » par défaut. ${v.promouvoir_si ?? ''}`.trim());
    if (v.conditionnelle) alertes.push('Variante conditionnelle : à produire seulement si elle se justifie (voir garde-fous).');
    if (candidats.every((c) => c.statut === 'trop_long')) alertes.push('Tous les titres dépassent 70 caractères : reformuler.');

    const rang = { ok: 0, avertissement: 1, a_completer: 2, trop_long: 3 };
    candidats.sort((a, b) => rang[a.statut] - rang[b.statut]); // tri stable : le meilleur titre d'abord
    items.push({ v, candidats, manques: unique(manques), outilsPrevus, outilsNote, permalink, categorie, statut, alertes });
  }

  // ordre de publication : priorité, sans deux contenus de même famille d'affilée
  const aProduire = items.filter((i) => i.v.standalone && i.statut !== 'conflit').sort((a, b) => a.v.priorite - b.v.priorite);
  const ordre = []; const reste = [...aProduire];
  while (reste.length) {
    const derniere = ordre.at(-1)?.v.famille;
    const idx = reste.findIndex((i) => i.v.famille !== derniere);
    ordre.push(...reste.splice(idx === -1 ? 0 : idx, 1));
  }

  // liens internes
  const lienExistants = lies.slice(0, 6).map((a) => ({ permalink: a.fm.permalink, titre: a.fm.title, raison: type === 'outil' ? 'évalue le même outil' : 'même sujet' }));
  const memeUsage = usage ? arts.filter((a) => a.fm.usage === usage && !lies.includes(a)).slice(0, 3).map((a) => ({ permalink: a.fm.permalink, titre: a.fm.title, raison: `même usage (${usage})` })) : [];
  const parId = Object.fromEntries(items.map((i) => [i.v.id, i]));

  const briefs = items.map((i) => ({
    version: 1,
    id: `${slug(sujet)}--${i.v.id}`,
    sujet, type, variante: i.v.id, label: i.v.label, intent: i.v.intent, standalone: i.v.standalone,
    statut: i.statut,
    titre: { candidats: i.candidats, a_verifier: 'Intention de recherche réelle (autocomplete Google, PAA) AVANT de figer le titre ; cible 40-60 caractères, plafond 70.' },
    frontmatter: {
      title: i.candidats[0].texte, sujet: type === 'outil' ? `Avis ${sujet}`.replace(/^Avis /, '') : sujet,
      permalink: i.permalink, date, format: i.v.format, usage: usage ?? '(à choisir parmi les 8 valeurs)', outils: i.outilsPrevus, categorie: i.categorie,
    },
    fichier: `src/content/blog/blog_${date}_${i.permalink}.md`,
    contraintes: {
      outils: i.v.outils, mots_min: i.v.mots, h2_achat: i.v.h2_achat.map((h) => remplir(h, ctx).texte),
      composants_obligatoires: CATALOGUE.composants_obligatoires, liens_internes_min: R.liens_internes_min,
    },
    liens_internes: [
      ...i.v.liens.filter((id) => parId[id]).map((id) => ({ variante: id, permalink: parId[id].permalink, raison: 'variante soeur du cluster' })),
      ...lienExistants, ...memeUsage,
    ],
    alertes: i.alertes,
    voie: i.v.voie ?? 'SKILL_BLOG_FACTORY.md (phases 0 à 4)',
    pipeline: CATALOGUE.pipeline,
    derivees: i.v.derivees.map((d) => ({ type: d, ...CATALOGUE.derivees[d] })),
    garde_fous: i.v.garde_fous,
  }));
  // le champ sujet du frontmatter est le bandeau (2-4 mots concrets) : on met le sujet brut, à affiner par l'humain
  briefs.forEach((b) => { b.frontmatter.sujet = sujet; });

  // ---- sortie ----
  const lignes = [];
  lignes.push(`# Plan du moteur — ${sujet} (${type})`);
  lignes.push('');
  lignes.push(`- Date : ${date} · Usage : ${usage ?? 'à choisir'} (${usageSource}) · Articles existants liés : ${lies.length}`);
  if (type === 'outil' && rivals.length) lignes.push(`- Rivaux retenus : ${rivals.join(', ')}${rivauxInfere ? ' (déduits du blog, à confirmer)' : ''}`);
  if (peers.length) lignes.push(`- Outils de la catégorie : ${peers.join(', ')}`);
  lignes.push('');
  lignes.push('| Ordre | Variante | Intent | Statut | Titre proposé (long.) | Catégorie | Outils |');
  lignes.push('|---|---|---|---|---|---|---|');
  items.forEach((i) => {
    const o = ordre.indexOf(i);
    const c = i.candidats[0];
    lignes.push(`| ${o >= 0 ? o + 1 : '—'} | ${i.v.id}${i.v.standalone ? '' : ' (section)'} | ${i.v.intent} | ${i.statut} | ${c.texte} (${c.longueur}${c.statut === 'trop_long' ? ' ✗' : c.statut === 'avertissement' ? ' ⚠' : ''}) | ${i.categorie} | ${i.outilsPrevus.length ? i.outilsPrevus.join(', ') : i.v.outils.min === 0 ? 'aucun' : 'à établir'} |`);
  });
  const toutesAlertes = items.flatMap((i) => i.alertes.map((a) => `- **${i.v.id}** : ${a}`));
  if (toutesAlertes.length) { lignes.push(''); lignes.push('## Alertes'); lignes.push(...toutesAlertes); }
  lignes.push('');
  lignes.push('## Détail');
  items.forEach((i) => {
    lignes.push('');
    lignes.push(`### ${i.v.id} — ${i.v.label}`);
    lignes.push(`- Fichier : \`src/content/blog/blog_${date}_${i.permalink}.md\` · permalink \`${i.permalink}\``);
    lignes.push(`- Frontmatter : format \`${i.v.format}\` · usage \`${usage ?? '?'}\` · categorie \`${i.categorie}\` · outils ${JSON.stringify(i.outilsPrevus)}`);
    lignes.push(`- Titres : ${i.candidats.map((c) => `« ${c.texte} » (${c.longueur})`).join(' / ')}`);
    lignes.push(`- Outils (règle) : ${i.outilsNote}`);
    lignes.push(`- H2 à intention d'achat : ${i.v.h2_achat.map((h) => remplir(h, ctx).texte).join(' · ')}`);
    lignes.push(`- Dérivés : ${i.v.derivees.join(', ')} · Garde-fous : ${i.v.garde_fous.join(' ')}`);
  });
  lignes.push('');
  lignes.push('## Liens internes déjà existants à utiliser');
  [...lienExistants, ...memeUsage].forEach((l) => lignes.push(`- /blog/${l.permalink}/ — ${l.titre} (${l.raison})`));
  if (![...lienExistants, ...memeUsage].length) lignes.push('- aucun article lié pour l\'instant : le maillage viendra des variantes du cluster.');
  const sortie = lignes.join('\n');

  if (args.write) {
    const dir = join(ROOT, 'BLOG_ENGINE/briefs', slug(sujet));
    mkdirSync(dir, { recursive: true });
    briefs.forEach((b) => writeFileSync(join(dir, `${b.variante}.json`), JSON.stringify(b, null, 2) + '\n'));
    writeFileSync(join(dir, '_plan.md'), sortie + '\n');
    console.error(`Briefs écrits dans BLOG_ENGINE/briefs/${slug(sujet)}/ (${briefs.length} fichiers + _plan.md)`);
  }
  console.log(args.json ? JSON.stringify(briefs, null, 2) : sortie);
}

// ---------- check ----------
function check(fichiers, args) {
  const arts = articles();
  let echecs = 0;
  for (const f of fichiers) {
    const content = readFileSync(f, 'utf8');
    const fm = frontmatter(content);
    const corps = content.replace(/^---\n[\s\S]*?\n---/, '');
    const E = []; const W = [];
    const texte = corps.replace(/<[^>]+>/g, ' ');
    const mots = (texte.match(/\S+/g) ?? []).length;

    // frontmatter (règles bloquantes du build et du CLAUDE.md)
    for (const k of ['title', 'description', 'date']) if (!fm[k]) E.push(`champ "${k}" manquant`);
    if (!R.usages.includes(fm.usage)) E.push(`usage "${fm.usage ?? ''}" invalide (8 valeurs : ${R.usages.join(' · ')})`);
    if (!Array.isArray(fm.outils)) E.push('champ "outils" manquant ou pas un tableau');
    if (!fm.categorie) E.push('champ "categorie" manquant'); else if (!R.categories.includes(fm.categorie)) E.push(`categorie "${fm.categorie}" hors des ${R.categories.length} valeurs exactes`);
    if (fm.categorie === 'Guides' && fm.format !== 'guide') E.push('categorie "Guides" réservée au format "guide"');
    if (fm.format === 'guide' && fm.categorie !== 'Guides') W.push('format "guide" : la categorie attendue est "Guides"');
    if (!fm.sujet) E.push('champ "sujet" obligatoire (bandeau de l\'article)');
    else if (norm(fm.sujet).split(/\s+/).some((w) => R.mots_interdits_sujet.includes(w))) E.push(`sujet "${fm.sujet}" contient un mot de classement (top/meilleur) : interdit`);
    if (fm.permalink && !/^[a-z0-9-]+$/.test(fm.permalink)) E.push(`permalink "${fm.permalink}" : kebab-case minuscules attendu`);
    if (!fm.permalink) W.push('permalink absent');

    // titre et description
    const L = (fm.title ?? '').length;
    if (L > R.titre.max) E.push(`titre de ${L} caractères (max ${R.titre.max})`);
    else if (L > R.titre.cible_max) W.push(`titre de ${L} caractères (cible ${R.titre.cible_min}-${R.titre.cible_max}) : vérifier que le dépassement sert une requête réelle`);
    else if (L && L < R.titre.cible_min) W.push(`titre court (${L} caractères, cible ${R.titre.cible_min}-${R.titre.cible_max})`);
    const D = (fm.description ?? '').length;
    if (D && (D < R.description.min || D > R.description.max)) W.push(`description de ${D} caractères (cible ${R.description.min}-${R.description.max})`);
    if (/\+/.test(fm.title ?? '') && !/pépite/i.test(fm.title ?? '')) W.push('titre avec « + » : éviter le « Outil A + Outil B » inventé (sauf « + 1 pépite »)');

    // doublon SEO (règle du build : Jaccard >= 0,8 à partir de 4 outils)
    const mien = new Set((Array.isArray(fm.outils) ? fm.outils : []).map(norm));
    if (mien.size >= R.jaccard_min_outils) {
      for (const a of arts) {
        if (a.fm.permalink && a.fm.permalink === fm.permalink) continue;
        if (a.outilsN.size >= R.jaccard_min_outils && jaccard(mien, a.outilsN) >= R.jaccard_doublon) E.push(`doublon SEO avec ${a.fm.permalink ?? a.file} (Jaccard ${jaccard(mien, a.outilsN).toFixed(2)})`);
      }
    }

    // structure et style (règles du processus ; averti pour ne pas bloquer le legacy)
    if (/<header/i.test(corps)) E.push('<header> dans le corps : Astro le génère');
    if (/<h1[\s>]/i.test(corps) || /^#\s/m.test(corps)) E.push('H1 dans le corps : le titre est généré par Astro');
    if (/<style/i.test(corps)) W.push('bloc <style> interdit (zéro CSS dans le corps)');
    const inline = (corps.match(/\sstyle="/g) ?? []).length;
    if (inline) W.push(`${inline} attribut(s) style="" : le processus demande zéro CSS inline`);
    const scripts = [...corps.matchAll(/<script([^>]*)>/gi)].filter((m) => !/ld\+json/.test(m[1])).length;
    if (scripts) W.push(`${scripts} balise(s) <script> autre(s) que le JSON-LD`);
    const a = (s) => (corps.match(new RegExp(s, 'g')) ?? []).length;
    for (const c of ['reading-bar', 'highlight-box', 'toc-box', 'needs-framework', 'gem-box', 'redflag-box', 'article-footer']) if (!a(`class="[^"]*${c}`)) W.push(`composant « ${c} » absent`);
    if (a('class="[^"]*pullquote') < 2) W.push('moins de 2 pullquotes');
    if (a('reddit-quote') < 2 && !/Reddit|r\//.test(corps)) W.push('moins de 2 citations Reddit authentiques');
    if ((fm.outils?.length ?? 0) >= 2 && !a('class="[^"]*verdict-table')) W.push('verdict-table absent');
    if (!/application\/ld\+json/.test(corps)) W.push('FAQ JSON-LD absent');
    if (!/faq/i.test(corps)) W.push('section FAQ absente');
    const liens = (corps.match(/href="\/[^"]*"/g) ?? []).length;
    if (liens < R.liens_internes_min) W.push(`${liens} lien(s) interne(s) (minimum ${R.liens_internes_min})`);
    const h2 = [...corps.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '')).concat([...corps.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1]));
    if (h2.length < 3) W.push(`${h2.length} H2 (minimum 3)`);
    if (!h2.some((t) => /prix|co[uû]t|tarif|vaut|verdict|choisir|budget|cher/i.test(t))) W.push('aucun H2 à intention d\'achat (prix, coût, vaut-il, verdict, choisir)');
    if (mots < R.mots_min) W.push(`${mots} mots (minimum ${R.mots_min}, cible ${R.mots_cible})`); else if (mots < R.mots_cible) W.push(`${mots} mots (cible ${R.mots_cible})`);
    for (const t of R.transitions_interdites) if (new RegExp(`(^|[.!?]\\s+|>)${t}\\b`).test(texte)) W.push(`transition IA « ${t} »`);
    for (const t of R.ouvertures_interdites) if (texte.includes(t)) W.push(`ouverture interdite « ${t} »`);

    echecs += E.length;
    console.log(`\n${basename(f)} — ${E.length ? 'ÉCHEC' : 'OK'} (${E.length} erreur(s), ${W.length} avertissement(s), ${mots} mots)`);
    E.forEach((m) => console.log(`  ✗ ${m}`));
    if (!args.quiet) W.forEach((m) => console.log(`  ⚠ ${m}`));
  }
  if (echecs) process.exit(1);
}

// ---------- doc ----------
function doc() {
  const L = [];
  L.push('# Variantes du moteur de blog');
  L.push('');
  L.push('> Généré par `node scripts/blog-engine.mjs doc` depuis `BLOG_ENGINE/variantes.json` (source unique). Ne pas éditer à la main.');
  L.push('');
  for (const [t, d] of Object.entries(CATALOGUE.types)) {
    L.push(`## Sujet de type « ${t} » — ${d}`);
    L.push('');
    L.push('| Variante | Rôle | Intent | Article ? | Format · catégorie | Outils évalués | Titres types |');
    L.push('|---|---|---|---|---|---|---|');
    for (const v of CATALOGUE.variantes.filter((x) => x.types.includes(t))) {
      L.push(`| \`${v.id}\` | ${v.label} | ${v.intent} | ${v.standalone ? 'oui' : 'section'} | ${v.format} · ${v.categorie} | ${v.outils.regle} | ${v.titres.map((x) => `« ${x} »`).join('<br>')} |`);
    }
    L.push('');
    for (const v of CATALOGUE.variantes.filter((x) => x.types.includes(t))) {
      L.push(`**${v.id}** — H2 d'achat : ${v.h2_achat.join(' · ')} · ≥ ${v.mots} mots · Dérivés : ${v.derivees.join(', ')}${v.requiert ? ` · Exige : ${v.requiert.join(', ')}` : ''}`);
      if (v.voie) L.push(`  - Voie : ${v.voie}`);
      v.garde_fous.forEach((g) => L.push(`  - Garde-fou : ${g}`));
    }
    L.push('');
  }
  console.log(L.join('\n'));
}

// ---------- entrée ----------
const [, , cmd, ...reste] = process.argv;
const args = parseArgs(reste);
if (cmd === 'plan') plan(args);
else if (cmd === 'check') {
  if (!args._.length) { console.error('Usage : node scripts/blog-engine.mjs check <fichier.md> [...] [--quiet]'); process.exit(2); }
  check(args._, args);
} else if (cmd === 'doc') doc();
else { console.error('Commandes : plan · check · doc (voir BLOG_ENGINE/MOTEUR.md)'); process.exit(2); }
