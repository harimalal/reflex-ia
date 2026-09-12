import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const BLOG_DIR = 'src/content/blog';

// Routes générées par src/pages/[categorie].astro : pages de listing plates,
// PAS de nesting (ex: /comparatifs/xxx/ n'existe pas, seul /comparatifs/ existe).
const CATEGORY_SLUGS = new Set([
  'outils-ia', 'comparatifs', 'redaction', 'creation-de-sites',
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
  console.error(`\n❌ ${errors.length} lien(s) interne(s) invalide(s) détecté(s) :\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error('\nCorrige ces liens avant de pusher (voir AUTOMATION/production_log.md pour les permalinks valides).\n');
  process.exit(1);
}

console.log(`✅ Liens internes OK (${files.length} fichiers, ${validPermalinks.size} permalinks vérifiés)`);
