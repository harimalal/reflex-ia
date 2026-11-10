/**
 * Ajoute un slash final aux chemins de pages (URL absolue ou chemin relatif au site).
 * Laisse intacts : les fichiers avec extension (.xml, .json, .png…), les chemins
 * déjà terminés par `/`, et ne touche ni à la query (?x=) ni au hash (#x).
 * Les liens externes ne sont pas concernés : le helper ne s'applique qu'aux URLs
 * que le site construit lui-même (canonical, og:url, JSON-LD, liens internes).
 */
export function withTrailingSlash(url: string | URL): string {
  const raw = url.toString();
  const cut = raw.search(/[?#]/);
  const base = cut === -1 ? raw : raw.slice(0, cut);
  const suffix = cut === -1 ? '' : raw.slice(cut);
  if (base.endsWith('/')) return raw;
  const lastSegment = base.split('/').pop() ?? '';
  if (/\.[a-z0-9]+$/i.test(lastSegment)) return raw; // fichier avec extension
  return `${base}/${suffix}`;
}
