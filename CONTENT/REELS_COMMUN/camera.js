/* ===== Module « caméra » — style « l'image illustre la voix » (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026)
   Un plateau (grand monde) par scène, une caméra qui va chercher ce que la voix dit, des éléments qui glissent (jamais de pop-up).
   Mise en page fixe : titre court en haut (y 292 → 412, change à chaque idée), image entre y 450 et 1450, sous-titres en bas (gabarit).
   Dépend du gabarit (mk, place, ui, img, swap, P, io, eo, eoBack, lerp, cl, ev, LAB_Y, LAB_H) et de REELS_COMMUN/enregistrement.js (camV4). ===== */
const VP = { y: 450, h: 1000 };
/* plateau : monde (4000 × 8000) vu à travers la fenêtre VP ; cam(t, [{t, x, y, z}]) centre la fenêtre sur (x, y) au zoom z.
   Respiration très légère (± 0,8 %) pour qu'aucune image ne fige ; flou de mouvement pendant les déplacements rapides. */
function plateau(root) {
  const v = mk(root, 'abs', null); v.dataset.deco = ''; v.dataset.bleed = ''; place(v, 0, VP.y, 1080, VP.h); v.style.overflow = 'hidden';
  const w = mk(v, 'abs', null); w.dataset.deco = ''; place(w, 0, 0, 4000, 8000); w.style.transformOrigin = '0 0';
  let last = null;
  return { v, w, cam: (t, k) => {
    const c = camV4(k, t), z = c.z * (1 + .008 * Math.sin(t * 1.3)), p = camV4(k, t - 1 / 30);
    const sp = Math.hypot((c.x - p.x) * c.z, (c.y - p.y) * c.z) * 30 + Math.abs(c.z - p.z) * 900;
    w.style.transform = `translate(${(540 - c.x * z).toFixed(1)}px,${(VP.h / 2 - c.y * z).toFixed(1)}px) scale(${z.toFixed(4)})`;
    const bl = Math.min(3, Math.max(0, (sp - 900) / 700)); w.style.filter = bl > .25 ? `blur(${bl.toFixed(1)}px)` : 'none'; last = c; return c; } };
}
/* titre de l'idée (en haut) : liste [[html, t]] ; un mot-clé coloré avec kc('mot') ; rayé avec <s> */
const kc = (s, col = 'var(--violet,#6C5CE7)') => `<span style="color:${col};margin:0 .22em">${s}</span>`;
const barre = s => `<span style="margin:0 .22em;text-decoration:line-through;text-decoration-color:#E5383B;text-decoration-thickness:.12em">${s}</span>`;
/* titres en gros (retour de Hari 7/12) : taille selon la longueur, jusqu'à 84 px, toujours sur une ligne */
const titreFs = html => { const n = html.replace(/<[^>]+>/g, '').length; return Math.max(52, Math.min(84, Math.floor(1820 / Math.max(1, n)))); };
const titres = (root, list) => swap(root, 'lbl', list.map(([html, a]) => ({ html, a, fs: titreFs(html) })), 40, LAB_Y, 1000, LAB_H);
/* boîte décorative */
const bx = (p, x, y, w, h, css = '') => { const e = mk(p, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, h); e.style.cssText += ';' + css; return e; };
/* vraie capture, ENTIÈRE (largeur w, hauteur au ratio de l'image W × H) */
function capture(p, src, x, y, w, W, H, css = '') { const h = Math.round(w * H / W), b = bx(p, x, y, w, h, 'border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.22);' + css);
  const i = img(b, src); i.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain'; return { b, x, y, w, h, s: w / W, at: (px, py) => [x + px * w / W, y + py * w / W] }; }
/* carte blanche */
const carte = (p, x, y, w, h, css = '') => bx(p, x, y, w, h, 'border-radius:28px;background:#fff;box-shadow:0 20px 50px rgba(20,15,50,.14);' + css);
/* entrée par glissement (dx, dy en px) et sortie */
const glisse = (e, t, a, dx = 0, dy = 60, d = .5) => { const p = P(t, a, d); e.style.opacity = cl(p * 2.5); e.style.transform = `translate(${((1 - eo(p)) * dx).toFixed(1)}px,${((1 - eo(p)) * dy).toFixed(1)}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };
const glisseSort = (e, t, a, b, dx = 0, dy = 60, ox = -1100, oy = 0) => { glisse(e, t, a, dx, dy); if (t >= b) { const q = io(P(t, b, .45)); e.style.transform = `translate(${(q * ox).toFixed(1)}px,${(q * oy).toFixed(1)}px)`; e.style.opacity = 1 - q; } };
/* halo de mise en valeur (coordonnées du monde) */
const halo = (p, x, y, w, h, col = '#6C5CE7') => bx(p, x - 10, y - 10, w + 20, h + 20, `border:6px solid ${col};border-radius:16px;box-shadow:0 0 0 9999px rgba(15,16,32,.0),0 0 26px ${col}`);
const haloUpd = (e, t, a, b = 1e9) => { const p = P(t, a, .3), q = P(t, b, .3); e.style.opacity = cl(p * 2) * (1 - q); e.style.transform = `scale(${(1.12 - .12 * eoBack(p)).toFixed(3)})`; e.style.visibility = p <= 0 || q >= 1 ? 'hidden' : 'visible'; };
/* pastille de gain (résumé de l'idée) */
function pastille(p, text, x, y, w, col = '#6C5CE7', fs = 30) { const e = bx(p, x, y, w, 64, `border-radius:32px;background:${col};box-shadow:0 10px 26px rgba(20,15,50,.18);transform-origin:50% 50%`); ui(e, text, 0, 0, w, 64, `justify-content:center;font:800 ${fs}px/1 var(--font);color:#fff;white-space:nowrap`); return e; }
const pastilleUpd = (e, t, a) => { const p = P(t, a, .45); e.style.opacity = cl(p * 3); e.style.transform = `scaleX(${(.3 + .7 * eoBack(p)).toFixed(3)})`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };
/* étiquette « sticker » penchée (noir, italique) */
function sticker(p, text, x, y, w, fs = 40) { const e = bx(p, x, y, w, 76, 'background:#0F1020;transform-origin:50% 50%'); ui(e, text, 0, 0, w, 76, `justify-content:center;font:italic 900 ${fs}px/1 var(--font);color:#fff;white-space:nowrap;letter-spacing:-.02em`); return e; }
const stickerUpd = (e, t, a) => { const p = P(t, a, .35); e.style.opacity = cl(p * 3); e.style.transform = `rotate(-4deg) scale(${(1.6 - .6 * eoBack(p)).toFixed(3)})`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };
/* étiquette discrète « Reconstitution » posée dans le coin d'une interface recréée */
const recon = (p, x, y) => ui(p, 'Reconstitution', x, y, 220, 34, 'justify-content:center;border-radius:17px;background:rgba(15,16,32,.08);font:700 19px/1 var(--font);color:#6A6B80;white-space:nowrap');

/* ===== v7 (10/12/2026, retour de Hari sur les réf. n°2/9/19) : plan large, sans « Reflex IA » dans les scènes =====
   Le « REFLEX·IA » persistant (chrome) disparaît des scènes ; la couverture et l'intro animée (calques .brand) restent.
   La pastille jaune N°X reste. Fond pleine page : ronds du fond « origine » plus flous (blur 64 px dans le gabarit). */
if (typeof brand !== 'undefined') brand.style.display = 'none';
