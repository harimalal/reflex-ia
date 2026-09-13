import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const BLOG_DIR = 'src/content/blog';

// Routes générées par src/pages/[categorie].astro : pages de listing plates,
// PAS de nesting (ex: /comparatifs/xxx/ n'existe pas, seul /comparatifs/ existe).
const CATEGORY_SLUGS = new Set([
  'guides', 'outils-ia', 'comparatifs', 'redaction', 'creation-de-sites',
  'creation-de-contenu', 'automatisation', 'claude-code-dev',
  'agents-ia', 'systemes-ia', 'productivite', 'vendre',
]);

// Autres routes statiques connues (src/pages/*.astro)
const STATIC_SLUGS = new Set([
  '', 'manifeste', 'contact', 'cgu', 'confidentialite',
  'mentions-legales', 'politique-affiliation', 'auteur',
  'tous-les-articles', 'landing',
]);

function extractPermalink(content) {
  const m = content.match(/^permalink:\s*"?([a-z0-9-]+)"?\s*$/m);
  return m ? m[1] : null;
}

// Chemins couverts par une redirection 301 (public/_redirects) : liens fonctionnels,
// pas des liens morts, même s'ils ne pointent pas directement sur la route finale.
const redirectedPaths = new Set();
try {
  const redirects = readFileSync('public/_redirects', 'utf8');
  for (const line of redirects.split('\n')) {
    const from = line.trim().split(/\s+/)[0];
    if (from && from.startsWith('/')) redirectedPaths.add(from.replace(/\/+$/, ''));
  }
} catch {
  // pas de fichier _redirects — ignore
}

const files = readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'));
const validPermalinks = new Set();

for (const file of files) {
  const content = readFileSync(join(BLOG_DIR, file), 'utf8');
  const permalink = extractPermalink(content);
  if (permalink) validPermalinks.add(permalink);
}

const errors = [];

// Les crons publient 3 articles/jour sans relecture humaine : un frontmatter
// incomplet ferait disparaître l'article des rubriques sans que personne ne le voie.
const USAGES_VALIDES = [
  'Rédaction & SEO', 'Automatisation & agents', 'Prospection & CRM',
  'Productivité & organisation', 'Assistants IA', 'Image & vidéo',
  'Code & sites web', 'Voix & audio',
];

for (const file of files) {
  const content = readFileSync(join(BLOG_DIR, file), 'utf8');
  const usage = content.match(/^usage:\s*"?([^"\n]+)"?\s*$/m)?.[1]?.trim();

  if (!usage) {
    errors.push(`${file}: champ "usage" manquant — l'article n'apparaîtrait dans aucun filtre de rubrique`);
  } else if (!USAGES_VALIDES.includes(usage)) {
    errors.push(`${file}: usage "${usage}" inconnu — valeurs acceptées : ${USAGES_VALIDES.join(' · ')}`);
  }

  if (!/^outils:\s*\[/m.test(content)) {
    errors.push(`${file}: champ "outils" manquant — impossible de savoir si l'article va dans la rubrique Outils IA`);
  }

  // 40-60 caractères : fourchette mesurée par Backlinko (+33% de CTR), et déjà la
  // limite écrite dans les deux skills — 42% des titres la violaient avant contrôle.
  const titre = content.match(/^title:\s*"(.+)"\s*$/m)?.[1];
  if (titre && titre.length > 60) {
    errors.push(`${file}: titre de ${titre.length} caractères (max 60) — sera tronqué dans Google : "${titre}"`);
  }
}

// Deux articles qui évaluent le MÊME jeu d'outils se cannibalisent en SEO.
// Arrivé deux fois en août 2026 : un comparatif publié sous le préfixe blog_,
// puis le même fichier source republié en compare_ 8 jours plus tard.
// Mesure de Jaccard (intersection / union) et non "recouvrement du plus petit" :
// un panorama de 9 outils qui contient les 3 d'un duel n'est PAS un doublon,
// ce sont deux angles différents (duel de leaders vs panorama de catégorie).
const outilsPar = new Map();
for (const file of files) {
  const content = readFileSync(join(BLOG_DIR, file), 'utf8');
  const liste = content.match(/^outils:\s*\[(.*)\]\s*$/m)?.[1] ?? '';
  const noms = [...liste.matchAll(/"([^"]+)"/g)]
    .map((m) => m[1].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim());
  if (noms.length >= 4) outilsPar.set(file, new Set(noms));
}

const fichiersAvecOutils = [...outilsPar.keys()];
for (let i = 0; i < fichiersAvecOutils.length; i++) {
  for (let j = i + 1; j < fichiersAvecOutils.length; j++) {
    const [a, b] = [fichiersAvecOutils[i], fichiersAvecOutils[j]];
    const sa = outilsPar.get(a), sb = outilsPar.get(b);
    const inter = [...sa].filter((o) => sb.has(o)).length;
    const union = new Set([...sa, ...sb]).size;
    if (inter / union >= 0.8) {
      errors.push(
        `${a} et ${b} évaluent le même jeu d'outils (${inter}/${union} en commun) — ` +
        `doublon SEO : fusionner, ou différencier réellement l'angle et les outils couverts`
      );
    }
  }
}

for (const file of files) {
  const content = readFileSync(join(BLOG_DIR, file), 'utf8');
  const hrefMatches = content.matchAll(/href="(\/[^"]*)"/g);

  for (const match of hrefMatches) {
    const href = match[1];
    if (href.startsWith('//') || href.startsWith('/#')) continue; // protocol-relative / same-page anchor

    const path = href.split('#')[0].replace(/\/+$/, ''); // strip anchor + trailing slash
    if (redirectedPaths.has(path)) continue; // couvert par une 301

    const segments = path.split('/').filter(Boolean);

    if (segments.length === 0) continue; // "/"

    if (segments.length === 1 && segments[0] === 'blog') {
      continue; // /blog seul redirige vers /tous-les-articles (ou est couvert ci-dessus)
    }

    if (segments[0] === 'blog') {
      const slug = segments[1];
      if (!slug || !validPermalinks.has(slug)) {
        errors.push(`${file}: lien mort ${href} (permalink "${slug}" introuvable dans ${BLOG_DIR})`);
      }
    } else if (segments.length === 1 && (CATEGORY_SLUGS.has(segments[0]) || STATIC_SLUGS.has(segments[0]))) {
      // route valide (page de listing plate ou page statique)
    } else {
      errors.push(`${file}: lien suspect ${href} (route inconnue — vérifier qu'elle existe dans src/pages/)`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\n❌ ${errors.length} problème(s) détecté(s) avant publication :\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error('\nCorrige avant de pusher (permalinks valides : AUTOMATION/production_log.md · champs frontmatter : .claude/CLAUDE.md).\n');
  process.exit(1);
}

console.log(`✅ Liens internes + frontmatter OK (${files.length} fichiers, ${validPermalinks.size} permalinks vérifiés)`);
