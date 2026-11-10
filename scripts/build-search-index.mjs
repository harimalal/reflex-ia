/**
 * Construit l'index de recherche plein texte des articles.
 *
 * Index inversé `mot -> [permalinks]` : les cartes étant déjà rendues côté serveur,
 * la recherche n'a besoin que de répondre "cet article contient-il ce mot ?".
 * Stocker le texte serait inutile (1,7 Mo) — l'index inversé tient dans ~270 Ko.
 *
 * Le fichier a un nom STABLE (search-index.json) : un nom avec hash change à chaque
 * build, Google explore l'ancienne URL puis reçoit un 404 après le déploiement suivant.
 * Le hash du contenu sert de version dans l'URL de fetch (`?v=<hash>`) : un nouvel
 * index invalide le cache des navigateurs et de Cloudflare sans changer de fichier.
 * robots.txt interdit /search-index*.json à l'exploration.
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync, mkdirSync } from 'fs';
import { createHash } from 'crypto';
import { join } from 'path';

const BLOG_DIR = 'src/content/blog';
const PUBLIC_DIR = 'public';
const MANIFEST = 'src/lib/search-index.json';

// Mots vides français + bruit technique : présents partout, ils ne discriminent rien
const STOP = new Set([
  'le','la','les','un','une','des','du','de','au','aux','et','ou','a','en','dans','sur','pour','par','avec','sans',
  'ce','cet','cette','ces','son','sa','ses','leur','leurs','qui','que','quoi','dont','ou','si','ne','pas','plus',
  'est','sont','etre','ete','avoir','fait','faire','peut','peut-etre','tout','tous','toute','toutes','meme','aussi',
  'mais','donc','car','quand','comme','vous','votre','vos','nous','notre','nos','je','tu','il','elle','ils','elles',
  'on','y','d','l','s','n','c','j','m','t','qu','div','span','class','style','href','http','https','www','com',
]);

const normalize = (s) =>
  s.toLowerCase()
   .normalize('NFD').replace(/[̀-ͯ]/g, '')
   .replace(/['’`]/g, ' ');

function extractText(raw) {
  return raw
    .replace(/^---\n[\s\S]*?\n---\n/, ' ')   // frontmatter
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')                // balises (et leurs attributs)
    .replace(/&[a-z]+;|&#\d+;/gi, ' ');      // entités
}

const files = readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'));
const slugs = [];          // index -> permalink
const terms = new Map();   // mot -> Set(index)

for (const file of files) {
  const raw = readFileSync(join(BLOG_DIR, file), 'utf8');
  const permalink = raw.match(/^permalink:\s*"?([a-z0-9-]+)"?\s*$/m)?.[1];
  if (!permalink) continue;

  // Les slugs sont référencés par leur position : répéter la chaîne dans chaque
  // liste de mots ferait passer l'index de 300 Ko à 2,6 Mo à parser côté client.
  const id = slugs.push(permalink) - 1;

  const title = raw.match(/^title:\s*"(.+)"\s*$/m)?.[1] ?? '';
  const words = normalize(title + ' ' + extractText(raw)).split(/[^a-z0-9.+#]+/);

  for (const w of words) {
    if (w.length < 3 || w.length > 30 || STOP.has(w)) continue;
    if (/^\d+$/.test(w)) continue;                    // nombres nus
    if (!terms.has(w)) terms.set(w, new Set());
    terms.get(w).add(id);
  }
}

// Un mot présent dans plus de 60 % des articles ne distingue rien et pèse lourd.
// On garde la LISTE de ces mots : sans elle, taper "sous-titres" échouerait
// entièrement parce que "sous" (écarté) serait pris pour un mot introuvable.
const maxDocs = Math.ceil(files.length * 0.6);
const out = {};
const common = [];
for (const [word, ids] of terms) {
  if (ids.size > maxDocs) { common.push(word); continue; }
  out[word] = [...ids];
}
common.sort();

const payload = JSON.stringify({ slugs, terms: out, common });
const hash = createHash('sha256').update(payload).digest('hex').slice(0, 8);
const filename = 'search-index.json';

// Nettoie les anciens index versionnés dans le nom (ancien format search-index.<hash>.json)
for (const f of readdirSync(PUBLIC_DIR)) {
  if (/^search-index\.[a-f0-9]{8}\.json$/.test(f)) unlinkSync(join(PUBLIC_DIR, f));
}

writeFileSync(join(PUBLIC_DIR, filename), payload);
mkdirSync('src/lib', { recursive: true });
writeFileSync(MANIFEST, JSON.stringify({ url: `/${filename}?v=${hash}` }, null, 2) + '\n');

const kb = (payload.length / 1024).toFixed(0);
console.log(`search-index : ${Object.keys(out).length} termes · ${files.length} articles · ${kb} Ko → /${filename}?v=${hash} (${common.length} mots trop fréquents neutralisés)`);
