/* ===== reel n°3 v5 « Créer des carrousels automatiquement » (6/12/2026, retours de Hari : voix Zubenelgenubi, images entières, deux fenêtres,
   seulement des interfaces où l'on clique, écrit, déplace la souris).
   Vrai : les 62 slides des 6 carrousels (CARROUSELS_INSTAGRAM), l'article source du carrousel n°5 (capture de reflex-ia.com), les modèles de Hari (references/),
   l'angle du carrousel n°5 et l'historique des essais du carrousel n°1 (LOG_CARROUSELS_IA.md : argile refusées → HTML refusées → gpt-image-2 → sunburst, 55 % des crédits en essais).
   Reconstitué : éditeur de slides, Canva, terminal Claude Code, Instagram, LinkedIn (étiquetés « Reconstitution »). ===== */
OUV.pillY = 1330;
const C3 = { probleme: '#E5383B', systeme: '#19A974', exemples: '#3B8BD4' };
Object.assign(ORIG, { probleme: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'], systeme: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], exemples: ['#E8F3FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'] });
const MONO = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
const SL = (c, i) => `assets/slides/c${c}-${String(i).padStart(2, '0')}.jpg`;
const labs = (root, list) => swap(root, 'lbl', list.map(([html, a]) => ({ html, a })), 40, LAB_Y, 1000, LAB_H);
const box = (p, x, y, w, h, css = '') => { const e = mk(p, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, h); e.style.cssText += ';' + css; return e; };
const pic = (p, src, x, y, w, h, css = '') => { const b = box(p, x, y, w, h, 'overflow:hidden;border-radius:10px;background:#fff;' + css); const i = img(b, src); i.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain'; return b; };
/* carte « Outils » */
const OUT3 = 'Claude Code : il lit ta source, écrit les slides et crée les images avec ta charte.';
function outils3(root, s, color) {
  const card = box(root, 40, 1404, 1000, 136, 'z-index:22;border-radius:30px;background:rgba(255,255,255,.97);box-shadow:0 18px 44px rgba(20,15,50,.18)');
  const tl = box(card, 18, 10, 150, 116); logoAt(tl, 'claude', 41, 4, 68); ui(tl, 'Claude Code', -10, 80, 170, 30, 'justify-content:center;font:800 19px/1 var(--font);white-space:nowrap');
  ui(card, `<span><b style="color:${color}">Outils :</b> ${OUT3}</span>`, 186, 10, 700, 116, 'display:flex;align-items:center;font:700 27px/1.25 var(--font);white-space:normal');
  const a = s.start + .35; ev('pop', a, { amp: .35 });
  return t => { const q = P(t, a, .45); card.style.opacity = cl(q * 3); card.style.transform = `translateY(${(1 - eoBack(q)) * 60}px)`; card.style.visibility = q <= 0 ? 'hidden' : 'visible'; tl.style.transform = `scale(${.4 + .6 * eoBack(P(t, a + .15, .4))})`; };
}
/* terminal Claude Code (reconstitution) : lignes posées à l'avance, révélées / tapées dans le temps */
function term(p, x, y, w, h) {
  const T = box(p, x, y, w, h, 'background:#16161E;overflow:hidden');
  logoAt(T, 'claude', 20, 14, 36); ui(T, 'Claude Code', 66, 10, 400, 44, `font:700 25px/1 ${MONO};color:#F0EEE6;white-space:nowrap`);
  box(T, 0, 62, w, 2, 'background:#2C2C3A');
  const line = (y, html, col = '#E6E6F0', fs = 30) => ui(T, html, 24, y, w - 48, 48, `font:600 ${fs}px/1.2 ${MONO};color:${col};white-space:pre`);
  return { T, line };
}
const showAt = (e, t, a) => { const p = P(t, a, .25); e.style.opacity = cl(p * 3); e.style.transform = `translateX(${(1 - eo(p)) * 26}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques (t1, t2) ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : à la main (éditeur), les outils IA (Canva), Claude Code sans méthode (terminal, essais) ----- */
scene('probleme', ['À la main', 'Les outils IA, même Canva', 'Claude Code sans méthode'], (root, m) => {
  const p1 = S(m, 'p1'), p2 = S(m, 'p2'), p3 = S(m, 'p3'), tP2 = p2.start - .15, tP3 = p3.start - .15;
  const hd = labs(root, [['À la main', p1.start - .1], ['Les outils IA, même Canva', tP2], ['Claude Code sans méthode', tP3]]);
  const A = app4(root, { tab: 'Éditeur de slides', speed: null, bg: '#F4F3F8' }), st = A.st;
  /* phase 1 : éditeur de slides, tout à la main */
  const E = box(st, 0, 0, CW, A.VH);
  const tools = ['Texte', 'Image', 'Forme', 'Couleur'].map((n, i) => ui(E, n, 16, 30 + i * 74, 130, 60, 'justify-content:center;border-radius:14px;background:#fff;border:2px solid #E4E2EE;font:700 24px/1 var(--font);white-space:nowrap'));
  const cv = box(E, 180, 30, 560, 700, 'background:#fff;border:2px solid #D9D6E5;box-shadow:0 10px 30px rgba(20,15,50,.10)');
  const ttl = ui(cv, '', 40, 60, 480, 140, 'align-items:flex-start;display:block;font:900 54px/1.08 var(--font);color:#0F1020;white-space:normal');
  const ph = box(cv, 40, 260, 480, 300, 'border-radius:18px;background:repeating-linear-gradient(45deg,#ECEAF3 0 18px,#F6F5FA 18px 36px);border:3px dashed #B9B5CC'); ui(ph, 'Image', 0, 0, 480, 300, 'justify-content:center;font:800 30px/1 var(--font);color:#8C8AA0');
  const guide = box(cv, 279, 0, 3, 700, 'background:#FF3E9A'), guide2 = box(cv, 0, 409, 560, 3, 'background:#FF3E9A');
  const pal = box(E, 760, 30, 224, 300, 'border-radius:18px;background:#fff;border:2px solid #E4E2EE'); ui(pal, 'Couleurs', 18, 12, 190, 40, 'font:800 24px/1 var(--font)');
  const SW = ['#0F1020', '#E5383B', '#6C5CE7', '#19A974', '#FFD93B', '#3B8BD4'], sw = SW.map((c, i) => box(pal, 18 + (i % 3) * 66, 70 + Math.floor(i / 3) * 70, 54, 54, `border-radius:12px;background:${c}`));
  const t0 = p1.start + .1;
  /* phase 2 : Canva (galerie de modèles) */
  const K = box(st, 0, 0, CW, A.VH, 'background:#fff');
  logoAt(K, 'canva', 24, 16, 56); ui(K, 'Modèles de carrousel', 96, 14, 400, 60, 'font:800 30px/1 var(--font);white-space:nowrap');
  const sb = box(K, 520, 18, 460, 56, 'border-radius:28px;background:#F1F0F6;border:2px solid #E4E2EE'), sq = ui(sb, '', 24, 0, 420, 56, 'font:600 25px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const TPL = [['#FDE2E4', '#E5383B'], ['#E2ECFD', '#3B8BD4'], ['#E8F7EE', '#19A974'], ['#FFF4D6', '#E5A800'], ['#EFE8FD', '#6C5CE7'], ['#F2F2F2', '#5A5A6E']];
  const tiles = TPL.map(([bg, ac], i) => { const tl = box(K, 40 + (i % 3) * 316, 104 + Math.floor(i / 3) * 382, 290, 362, `border-radius:16px;background:${bg};border:2px solid #E4E2EE;transform-origin:50% 50%`);
    box(tl, 26, 34, 200, 26, `border-radius:13px;background:${ac}`); box(tl, 26, 76, 238, 18, 'border-radius:9px;background:rgba(0,0,0,.18)'); box(tl, 26, 104, 180, 18, 'border-radius:9px;background:rgba(0,0,0,.18)');
    box(tl, 26, 150, 238, 170, 'border-radius:12px;background:rgba(255,255,255,.75)'); return tl; });
  /* phase 3 : Claude Code sans méthode, les essais s'enchaînent (journal du carrousel n°1) */
  const { T, line } = term(st, 0, 0, CW, A.VH);
  const pr = line(90, '', '#F0EEE6', 30);
  const TRY = [['Essai 1 · images style argile', 'refusées', '#FF6B6B'], ['Essai 2 · images HTML', 'refusées', '#FF6B6B'], ['Essai 3 · slides gpt-image-2', 'trop chères', '#FFB547'], ['Essai 4 · slides sunburst', 'retenues', '#5BD68F']];
  const tries = TRY.map(([a, b, c], i) => line(170 + i * 70, `<span style="color:#9AD1FF">●</span> ${a}  <span style="color:${c}">${b}</span>`));
  const gauge = box(T, 30, 470, 940, 170, 'border-radius:22px;background:#23232F;border:2px solid #3A3A4C');
  ui(gauge, 'Crédits partis en essais', 30, 16, 600, 50, `font:800 30px/1 var(--font);color:#F0EEE6;white-space:nowrap`); const gv = ui(gauge, '0 %', 680, 16, 230, 50, 'justify-content:flex-end;font:900 44px/1 var(--font);color:#FF6B6B;white-space:nowrap');
  const gb = box(gauge, 30, 90, 880, 44, 'border-radius:22px;background:#3A3A4C;overflow:hidden'), gf = box(gb, 0, 0, 880, 44, 'background:#FF6B6B;transform-origin:0 50%');
  ui(gauge, 'premier carrousel', 30, 138, 600, 28, `font:600 22px/1 ${MONO};color:#8C8FA8;white-space:nowrap`);
  const PROMPT = '> Fais-moi un carrousel sur les shorts IA', tT = tP3 + .25, tTe = tT + 1.1, tTry = [0, 1, 2, 3].map(i => tTe + .3 + i * .55), tG = Math.max(tTry[3] + .4, wt(p3, 'cinquante') - .2);
  /* curseur : une seule souris pour toute la scène */
  const cur = makeCursor(st, [
    { t: t0, x: 700, y: 600 }, { t: t0 + .3, x: 80, y: 60 }, { t: t0 + .6, x: 380, y: 140 }, { t: t0 + 1.7, x: 600, y: 180 }, { t: t0 + 1.9, x: 80, y: 134 }, { t: t0 + 2.1, x: 80, y: 134 }, { t: t0 + 2.7, x: 460, y: 440 }, { t: t0 + 3.0, x: 820, y: 135 }, { t: tP2 - .1, x: 820, y: 135 },
    { t: tP2 + .1, x: 700, y: 46 }, { t: tP2 + 1.4, x: 700, y: 46 }, { t: tP2 + 2.1, x: 500, y: 300 }, { t: tP2 + 2.6, x: 820, y: 280 }, { t: tP2 + 3.0, x: 500, y: 300 }, { t: tP3 - .2, x: 500, y: 300 }]);
  const CK = [t0 + .3, t0 + .6, t0 + 1.9, t0 + 3.0, tP2 + .2, tP2 + 3.0], clk = makeClicks(st, cur, CK);
  CK.forEach(a => ev('pop', a, { amp: .35 })); ev('whoosh', tP2, { dur: .4 }); ev('whoosh', tP3, { dur: .4 }); ticks(tT, 9, 2500); tTry.forEach((a, i) => ev(i < 3 ? 'thump' : 'ding', a, i < 3 ? { amp: .35 } : { f: 1568 })); ev('whoosh', tG, { dur: .4 }); ev('ding', tG + .9, { f: 1175 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    const ph1 = t < tP2, ph2 = t >= tP2 && t < tP3, ph3 = t >= tP3; E.style.display = ph1 ? 'block' : 'none'; K.style.display = ph2 ? 'block' : 'none'; T.style.display = ph3 ? 'block' : 'none';
    A.tab.textContent = ph1 ? 'Éditeur de slides' : ph2 ? 'canva.com' : 'Terminal';
    /* éditeur */
    typeIn(ttl, 'Ton titre, lettre par lettre…', t, t0 + .7, t0 + 1.7); const dp = io(P(t, t0 + 2.1, .6)); ph.style.transform = `translate(${lerp(-420, 0, dp)}px,${lerp(-120, 0, dp)}px)`; ph.style.opacity = t >= t0 + 2.05 ? 1 : 0;
    guide.style.opacity = guide2.style.opacity = t > t0 + 2.4 && t < t0 + 2.9 ? 1 : 0; ttl.style.color = t >= t0 + 3.0 ? SW[1] : SW[0]; sw[1].style.boxShadow = t >= t0 + 3.0 ? '0 0 0 5px #fff,0 0 0 9px #E5383B' : 'none';
    tools.forEach((e, i) => { const on = (i === 0 && t >= t0 + .3 && t < t0 + 1.8) || (i === 1 && t >= t0 + 1.9 && t < t0 + 2.8); e.style.background = on ? '#EFEBFF' : '#fff'; e.style.borderColor = on ? '#6C5CE7' : '#E4E2EE'; });
    /* Canva */
    typeIn(sq, 'carrousel instagram', t, tP2 + .3, tP2 + 1.3); const pick = io(P(t, tP2 + 3.05, .5));
    tiles.forEach((tl, i) => { const hov = i === 1 && t >= tP2 + 2.0 && t < tP2 + 3.05, sel = i === 1 && t >= tP2 + 3.05; tl.style.transform = sel ? `translate(${lerp(0, 0, pick)}px,${lerp(0, 0, pick)}px) scale(${1 + .1 * pick})` : `scale(${hov ? 1.04 : 1})`; tl.style.zIndex = sel ? 5 : 1; tl.style.borderColor = hov || sel ? '#7D2AE8' : '#E4E2EE'; tl.style.opacity = !sel && t >= tP2 + 3.05 ? lerp(1, .45, pick) : 1; app(tl, t, tP2 + 1.3 + i * .08, 20); });
    /* terminal */
    typeIn(pr, PROMPT, t, tT, tTe); tries.forEach((e, i) => showAt(e, t, tTry[i])); app(gauge, t, tG, 40); const gp = io(P(t, tG + .1, .9)); gf.style.transform = `scaleX(${.55 * gp})`; gv.textContent = Math.round(55 * gp) + ' %';
    cur.upd(t, ph3 ? 0 : 1); clk(t); };
});

/* ----- 2 — le système : A = la source (vrai article), puis les slides qui sortent ; B = Claude Code ----- */
scene('systeme', ['Le système', ...['Outils :', 'Claude Code', OUT3]], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), s3 = S(m, 's3'), hd = labs(root, [['Le système', s1.start - .1]]), od = outils3(root, s1, C3.systeme);
  const D = duo4(root, { tabA: 'reflex-ia.com', tabB: 'Terminal', tagA: 'Capture réelle', bgB: '#16161E' }), A = D.A, B = D.B;
  /* A, phase 1 : l'article source (capture réelle) avec sa barre d'adresse */
  const Art = box(A.st, 0, 0, CW, D.VHA);
  const url = box(Art, 16, 8, 968, 46, 'border-radius:23px;background:#F1F0F6;border:2px solid #E4E2EE;z-index:3'), urlT = ui(url, 'reflex-ia.com/blog/agents-code-ia-autonomes-claude-code…', 22, 0, 920, 46, 'font:600 22px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const pg = box(Art, 0, 62, CW, D.VHA - 62, 'overflow:hidden'), sh = shot(pg, 'assets/shots/article.jpg', 1280, 6436);
  const copied = pill(Art, 'Lien copié', 760, 66, 200, 46, '#0F1020', 22); copied.style.color = '#fff';
  /* A, phase 2 : les 11 slides du carrousel n°5 sortent une à une (images entières) */
  const G = box(A.st, 0, 0, CW, D.VHA, 'background:#F4F3F8'), GS = Array.from({ length: 11 }, (_, i) => pic(G, SL(5, i + 1), 15 + (i % 6) * 162, 14 + Math.floor(i / 6) * 200, 150, 187, 'box-shadow:0 6px 16px rgba(20,15,50,.14)'));
  /* A, phase 3 : mes modèles (les vrais visuels de référence de Hari) */
  const R = box(A.st, 0, 0, CW, D.VHA, 'background:#fff'); ui(R, 'Mes modèles', 24, 10, 400, 50, 'font:800 28px/1 var(--font);white-space:nowrap');
  const R1 = pic(R, 'assets/refs/06-reunions-ia-slide-1-couverture.jpg', 60, 70, 270, 337, 'box-shadow:0 8px 20px rgba(20,15,50,.18)'), R2 = pic(R, 'assets/refs/07-reunions-ia-slide-2-trois-outils.jpg', 360, 70, 270, 337, 'box-shadow:0 8px 20px rgba(20,15,50,.18)');
  /* B : Claude Code */
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const pr = line(78, '', '#F0EEE6', 27);
  const L = [['<span style="color:#9AD1FF">●</span> Lit l\'article', s2.start - .1], ['<span style="color:#5BD68F">Angle</span>  déléguer le code, garder l\'idée', wt(s2, 'angle') - .1], ['<span style="color:#5BD68F">Texte</span>  11 slides écrites', wt(s2, 'texte') - .1], ['<span style="color:#5BD68F">Images</span> <span id="nimg">0</span> / 11 slides', wt(s2, 'images') - .1]].map(([h, a], i) => ({ e: line(134 + i * 56, h), a }));
  const att = box(T, 24, 134, 420, 52, 'border-radius:12px;background:#2C2C3A;border:2px solid #5BD68F'); ui(att, 'modele-couverture.jpg', 16, 0, 390, 52, `font:600 26px/1 ${MONO};color:#F0EEE6;white-space:nowrap`);
  const L3 = [['<span style="color:#5BD68F">Charte</span>  charte.md', wt(s3, 'charte') - .1], ['<span style="color:#5BD68F">Point de vue</span>  voix.md', wt(s3, 'point') - .1], ['<span style="color:#9AD1FF">●</span> 11 slides refaites dans ton style', wt(s3, 'reste') - .2]].map(([h, a], i) => ({ e: line(200 + i * 56, h), a }));
  const PROMPT = '> Carrousel de : reflex-ia.com/blog/agents-code…', tCopy = s1.start + .9, tPaste = wt(s1, 'source') - .1, tPe = Math.min(tPaste + 1.4, s2.start - .3);
  const tImg = s2.start + .1, tImgE = s3.start - .2, tR = s3.start - .1, tDrop = wt(s3, 'aimes') + .1, tFin = wt(s3, 'reste') - .2;
  const ph3pr = '> Fais-le dans ce style';
  /* la souris passe d'une fenêtre à l'autre : coordonnées de la scène */
  const AX = 40, AY = 420 + 70, BX = 40, BY = 950 + 70;
  const cur = makeCursor(root, [{ t: s1.start, x: AX + 700, y: AY + 300 }, { t: tCopy - .1, x: AX + 400, y: AY + 30 }, { t: tCopy + .6, x: AX + 400, y: AY + 30 }, { t: tPaste - .3, x: BX + 300, y: BY + 100 }, { t: tPaste + .1, x: BX + 300, y: BY + 100 },
    { t: tImgE, x: AX + 700, y: AY + 330 }, { t: tR + .5, x: AX + 195, y: AY + 240 }, { t: tDrop - .6, x: AX + 195, y: AY + 240 }, { t: tDrop, x: BX + 200, y: BY + 150 }, { t: tFin + .6, x: BX + 600, y: BY + 260 }]);
  const clk = makeClicks(root, cur, [tCopy, tPaste, tR + .55]);
  const ghost = pic(root, 'assets/refs/06-reunions-ia-slide-1-couverture.jpg', 0, 0, 120, 150, 'z-index:48;opacity:.9;box-shadow:0 10px 26px rgba(0,0,0,.35)');
  [tCopy, tPaste, tR + .55].forEach(a => ev('pop', a, { amp: .4 })); ticks(tPaste + .1, 10, 2500); L.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); for (let i = 0; i < 11; i++) ev('pop', tImg + (tImgE - tImg) * (i / 11), { amp: .22 }); ev('whoosh', tDrop - .5, { dur: .4 }); ev('thump', tDrop, { amp: .4 }); L3.forEach(({ a }) => ev('ding', a, { f: 1318 }));
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const ph = t < s2.start - .1 ? 1 : t < tR ? 2 : t < tFin ? 3 : 4;
    Art.style.display = ph === 1 ? 'block' : 'none'; G.style.display = ph === 2 || ph === 4 ? 'block' : 'none'; R.style.display = ph === 3 ? 'block' : 'none';
    A.tab.textContent = ph === 1 ? 'reflex-ia.com' : ph === 3 ? 'Mes modèles' : 'carrousel';
    sh.upd(t, m.start, [{ t: m.start, x: 0, y: 0, z: .78 }, { t: tCopy, x: 0, y: 0, z: .78 }, { t: s2.start, x: 0, y: 600, z: .78 }]);
    url.style.background = t >= tCopy && t < tCopy + 1.2 ? '#D7E6FF' : '#F1F0F6'; copied.style.opacity = cl(P(t, tCopy + .1, .2) * 3) * (1 - P(t, tCopy + 1.2, .3));
    const nShown = ph === 2 ? Math.floor(11 * cl((t - tImg) / (tImgE - tImg))) : 11; GS.forEach((g, i) => { const a = tImg + (tImgE - tImg) * (i / 11); const p = ph === 4 ? 1 : P(t, a, .25); g.style.opacity = cl(p * 3); g.style.transform = `scale(${.6 + .4 * eoBack(p)})`; g.style.outline = ph === 4 ? '4px solid #19A974' : 'none'; });
    const ni = document.getElementById('nimg'); if (ni) ni.textContent = String(Math.max(0, Math.min(11, nShown)));
    /* terminal : la commande, puis le travail, puis le modèle déposé */
    const p3 = t >= tR; typeIn(pr, p3 ? ph3pr : PROMPT, t, p3 ? tDrop + .1 : tPaste + .1, p3 ? tDrop + .8 : tPe);
    L.forEach(({ e, a }) => { showAt(e, t, a); e.style.display = p3 ? 'none' : 'flex'; }); L3.forEach(({ e, a }) => { showAt(e, t, a); e.style.display = p3 ? 'flex' : 'none'; });
    att.style.display = t >= tDrop ? 'block' : 'none'; app(att, t, tDrop, 16);
    R1.style.outline = t >= tR + .5 && t < tDrop ? '5px solid #6C5CE7' : 'none';
    const dragging = t >= tR + .55 && t < tDrop; ghost.style.display = dragging ? 'block' : 'none'; if (dragging) { const q = cur.pos(t); ghost.style.transform = `translate(${q.x - 40}px,${q.y - 30}px) rotate(-4deg)`; }
    cur.upd(t, 1); clk(t); };
});

/* ----- 3 — les exemples : Instagram (on fait défiler le carrousel), puis LinkedIn en PDF (on tourne les pages) ----- */
scene('exemples', ['Sur Instagram', 'Sur LinkedIn, en PDF'], (root, m) => {
  const e1 = S(m, 'e1'), e2 = S(m, 'e2'), tL = e2.start - .15;
  const hd = labs(root, [['Sur Instagram', e1.start - .1], ['Sur LinkedIn, en PDF', tL]]);
  const A = app4(root, { tab: 'instagram.com', speed: null, bg: '#fff' }), st = A.st;
  /* Instagram (reconstitution) : publication avec le vrai carrousel n°5 */
  const I = box(st, 0, 0, CW, A.VH, 'background:#fff');
  const hdr = box(I, 0, 0, CW, 84); box(hdr, 24, 14, 56, 56, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75);padding:4px');
  ui(hdr, 'reflexia', 96, 0, 300, 84, 'font:800 28px/1 var(--font);white-space:nowrap'); logoAt(hdr, 'instagram', CW - 76, 18, 48);
  const MW = 600, MH = 750, MX = (CW - MW) / 2, MY = 92, media = box(I, MX, MY, MW, MH, 'overflow:hidden;background:#000'), strip = box(media, 0, 0, MW * 11, MH);
  for (let i = 0; i < 11; i++) { const im = img(strip, SL(5, i + 1)); im.style.cssText += `;position:absolute;left:${i * MW}px;top:0;width:${MW}px;height:${MH}px;object-fit:contain`; }
  const nxt = box(I, MX + MW - 64, MY + MH / 2 - 26, 52, 52, 'z-index:4;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 4px 12px rgba(0,0,0,.3)'); ui(nxt, '›', 0, -4, 52, 52, 'justify-content:center;font:900 44px/1 var(--font)');
  const dotsI = Array.from({ length: 11 }, (_, i) => box(I, CW / 2 - 11 * 11 + i * 22, MY + MH + 12, 10, 10, 'border-radius:50%;background:#C7C7CC'));
  const heart = box(I, MX - 110, MY + 20, 70, 70, 'border-radius:50%;background:#fff;border:3px solid #E4E2EE'); const hi = mk(heart, 'abs', '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.5 3 5 6.4 5c2 0 3.6 1.2 4.6 2.6.1.1.9 1.3 1 1.4.1-.1.9-1.3 1-1.4C14 6.2 15.6 5 17.6 5 21 5 23.1 8.5 21.6 11.8 19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>'); hi.dataset.deco = ''; place(hi, 14, 15, 36, 36); hi.style.color = '#C7C7CC';
  /* LinkedIn (reconstitution) : document PDF du vrai carrousel n°2 */
  const Lk = box(st, 0, 0, CW, A.VH, 'background:#F4F2EE');
  const lh = box(Lk, 0, 0, CW, 84, 'background:#fff'); box(lh, 24, 14, 56, 56, 'border-radius:10px;background:#0A66C2'); ui(lh, 'in', 24, 14, 56, 56, 'justify-content:center;font:900 34px/1 Arial,sans-serif;color:#fff');
  ui(lh, 'Reflex IA · Document', 96, 0, 500, 84, 'font:800 28px/1 var(--font);white-space:nowrap');
  const doc = box(Lk, MX, MY, MW, MH, 'overflow:hidden;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.15)'), dstrip = box(doc, 0, 0, MW * 11, MH);
  for (let i = 0; i < 11; i++) { const im = img(dstrip, SL(2, i + 1)); im.style.cssText += `;position:absolute;left:${i * MW}px;top:0;width:${MW}px;height:${MH}px;object-fit:contain`; }
  const bar = box(Lk, MX, MY + MH, MW, 0); const cnt = ui(Lk, '1 / 11', MX + MW + 20, MY + MH - 60, 150, 50, 'font:800 28px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const pdf = pill(Lk, 'PDF', MX - 130, MY + 10, 100, 50, '#E5383B', 26); pdf.style.color = '#fff';
  const nxtL = box(Lk, MX + MW - 64, MY + MH / 2 - 26, 52, 52, 'z-index:4;border-radius:50%;background:rgba(0,0,0,.65)'); ui(nxtL, '›', 0, -4, 52, 52, 'justify-content:center;font:900 44px/1 var(--font);color:#fff');
  /* clics : une page à chaque clic sur la flèche */
  const nIG = 5, igT = Array.from({ length: nIG }, (_, i) => e1.start + .5 + i * ((tL - e1.start - .7) / nIG)), likeT = igT[1] + .25;
  const nLI = 8, liT = Array.from({ length: nLI }, (_, i) => tL + .6 + i * ((m.end - tL - 1.0) / nLI));
  const ax = MX + MW - 38, ay = MY + MH / 2;
  const cur = makeCursor(st, [{ t: m.start, x: 820, y: 700 }, ...igT.flatMap(a => [{ t: a - .15, x: ax, y: ay }, { t: a + .1, x: ax, y: ay }]), { t: tL - .1, x: ax, y: ay }, ...liT.flatMap(a => [{ t: a - .15, x: ax, y: ay }, { t: a + .1, x: ax, y: ay }])]);
  const clk = makeClicks(st, cur, [...igT, ...liT]);
  [...igT, ...liT].forEach(a => { ev('pop', a, { amp: .3 }); ev('whoosh', a + .03, { dur: .25, amp: .25 }); }); ev('ding', likeT, { f: 1568 }); ev('whoosh', tL, { dur: .4 });
  const pageAt = (t, T) => { let k = 0; T.forEach(a => { k += io(P(t, a + .02, .3)); }); return k; };
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    const ig = t < tL; I.style.display = ig ? 'block' : 'none'; Lk.style.display = ig ? 'none' : 'block'; A.tab.textContent = ig ? 'instagram.com' : 'linkedin.com';
    const k = pageAt(t, igT); strip.style.transform = `translateX(${-k * MW}px)`; dotsI.forEach((d, i) => d.style.background = i === Math.round(k) ? '#0095F6' : '#C7C7CC');
    const liked = t >= likeT; hi.style.color = liked ? '#FF3040' : '#C7C7CC'; heart.style.transform = `scale(${1 + .3 * Math.sin(Math.PI * P(t, likeT, .35))})`;
    const kl = pageAt(t, liT); dstrip.style.transform = `translateX(${-kl * MW}px)`; cnt.textContent = (Math.round(kl) + 1) + ' / 11';
    cur.upd(t, 1); clk(t); };
});

/* ----- 4 — appel : abonne-toi (carte du compte Reflex IA) ----- */
scene('cta', ['Abonne-toi', 'Reflex IA', 'S\'abonner', 'Abonné', 'Mieux utiliser l\'IA', 'Te faciliter la vie', 'Gagner de l\'argent'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: '<span class="hl" style="margin:0 .08em;--p:1">Abonne-toi</span>', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 84 + i * 225, 470, 170));
  const card = mk(root, 'abs', null); card.dataset.deco = ''; place(card, 84, 700, 846, 190); card.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(card, 'abs', null); av.dataset.deco = ''; place(av, 34, 45, 100, 100); av.style.cssText += ';border-radius:50%;background:#0F1020;display:flex;align-items:center;justify-content:center';
  const dot = mk(av, null, null); dot.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--red)';
  const nm = txt(card, 'mname', 'Reflex IA', 158, 60, 300, 70); nm.style.cssText += ';display:flex;align-items:center;font:900 52px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const btn = txt(card, 'mname', 'S\'abonner', 476, 45, 336, 100); btn.style.cssText += ';display:flex;align-items:center;justify-content:center;border-radius:999px;font:900 44px/1 var(--font);color:#fff;letter-spacing:-.02em;background:#6C5CE7';
  const B = [['Mieux utiliser l\'IA', .68], ['Te faciliter la vie', 2.15], ['Gagner de l\'argent', 3.28]];
  const rows = B.map(([s, dt], i) => { const r = mk(root, 'abs', null); r.dataset.deco = ''; place(r, 84, 970 + i * 170, 846, 130); r.style.cssText += ';background:#fff;border-radius:34px;box-shadow:0 18px 44px rgba(0,0,0,.3)';
    const ic = mk(r, 'abs', ICON.check()); ic.dataset.deco = ''; place(ic, 28, 25, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--green);padding:14px';
    const tx = txt(r, 'mname', s, 132, 15, 690, 100); tx.style.cssText += ';display:flex;align-items:center;font:900 54px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
    return { r, at: k1.start + dt - .08 }; });
  const clickAt = k1.start + .95;
  ev('whoosh', m.start + .3, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .4 + i * .07)); ev('pop', m.start + .45);
  ev('tick', clickAt, { f: 2400 }); ev('ding', clickAt + .1, { f: 1568 });
  rows.forEach(({ at }) => { ev('whoosh', at, { dur: .3 }); ev('ding', at + .25, { f: 1318 }); });
  return t => {
    lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .4 + i * .07, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 6 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const p = P(t, m.start + .25, .5); put(card, { y: (1 - eoBack(p)) * 260, s: .94 + .06 * eoBack(p), op: cl(p * 3) });
    const done = t >= clickAt, press = Math.sin(P(t, clickAt - .1, .25) * Math.PI);
    btn.textContent = done ? 'Abonné' : 'S\'abonner'; btn.style.background = done ? 'var(--green)' : '#6C5CE7'; btn.style.transform = `scale(${1 - .08 * press})`;
    rows.forEach(({ r, at }) => { const q = P(t, at, .45); put(r, { y: (1 - eoBack(q)) * 140, s: .9 + .1 * eoBack(q), op: cl(q * 3) }); });
  };
});
