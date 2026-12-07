/* ===== reel n°7 v6 « Carousel Factory » — style caméra (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026).
   Vrai : slides Reflex IA (carrousel n°4), « Les Confits » et EndoReconversion (assets du n°7 v1), palettes réelles des trois univers, 4 vrais modèles
   (Liste, Fabrication, Coulisses, Pédagogie), kicker « Secret de fabrication » et phrase « Dans une confiture, chaque ingrédient travaille. » lus sur les slides.
   Reconstitué : terminal Claude Code (commande mise en scène), publication et commentaire Instagram. ===== */
OUV.pillY = 1330;
const BG7 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['univers', 'systeme', 'cta7'].forEach(k => ORIG[k] = BG7);
const S7 = k => `assets/slides/${k}.jpg`, SW7 = 540, SH7 = 675;
const PAL7 = { rx: ['#FFD93B', '#6C5CE7', '#0F1020'], cf: ['#F2A03D', '#B3204D', '#4E2750'], co: ['#1F7A4F', '#BFE8D2', '#FAF4E8'] };
const MONO7 = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
/* détail réel d'une slide (logo, titre…) : rognage d'une vraie slide, coordonnées source 540 × 675 */
function detail7(p, k, sx, sy, sw, sh, x, y, w) { const h = Math.round(w * sh / sw), b = bx(p, x, y, w, h, 'overflow:hidden;border-radius:10px;background:#fff;box-shadow:0 8px 20px rgba(20,15,50,.14)'); const i = img(b, S7(k)); const k2 = w / sw; i.style.cssText += `;position:absolute;left:${(-sx * k2).toFixed(1)}px;top:${(-sy * k2).toFixed(1)}px;width:${(SW7 * k2).toFixed(1)}px;height:${(SH7 * k2).toFixed(1)}px`; return b; }
const lab7 = (p, txt, x, y, w, col = '#0F1020', fs = 34) => ui(p, txt, x, y, w, 50, `font:900 ${fs}px/1 var(--font);color:${col};white-space:nowrap`);

/* ----- 0 — ouverture : la couverture en calques (o1) ----- */
scene('intro', [], introCover);

/* ----- 1 — trois univers : la MÊME place, la slide change de charte sur place (balayage), la caméra va chercher la preuve (logo, couleur du titre) ----- */
scene('univers', ['Pour Reflex IA', 'Pour des confitures', 'Pour du coaching'], (root, m) => {
  const a1 = S(m, 'a1'), b1 = S(m, 'b1'), d1 = S(m, 'd1');
  const hd = titres(root, [['Pour ' + kc('Reflex IA'), a1.start - .1], ['Pour ' + kc('des confitures', '#B3204D'), b1.start - .1], ['Pour ' + kc('du coaching', '#1F7A4F'), d1.start - .1]]);
  const PL = plateau(root), W = PL.w, X = 220, Y = 60, w = 640;
  const U = [['ra01', 'rx', a1, [24, 129, 411, 45]], ['f102', 'cf', b1, [36, 36, 290, 190]], ['e01', 'co', d1, [36, 99, 460, 117]]].map(([k, pk, s, z]) => ({ c: capture(W, S7(k), X, Y, w, SW7, SH7), pk, s, z }));
  const sc = w / SW7, swt = U.map(u => wt(u.s, u.pk === 'rx' ? 'reflex' : u.pk === 'cf' ? 'confitures' : 'charte') - .05);
  const pal = [0, 1, 2].map(i => bx(W, X + 70 + i * 180, Y + 830, 140, 80, 'border-radius:18px;border:3px solid #fff;box-shadow:0 8px 20px rgba(20,15,50,.18)'));
  const hl = U.map(u => halo(W, X + u.z[0] * sc, Y + u.z[1] * sc, u.z[2] * sc, u.z[3] * sc, PAL7[u.pk][1]));
  U.forEach((u, i) => { ev('whoosh', u.s.start - .05, { dur: .45 }); ev('pop', swt[i] + .2, { amp: .35 }); });
  return t => { hd(t);
    U.forEach((u, i) => { const a = u.s.start - .1, p = i === 0 ? 1 : io(P(t, a, .5)); u.c.b.style.clipPath = `inset(0 0 0 ${((1 - p) * 100).toFixed(1)}%)`; u.c.b.style.zIndex = 2 + i; u.c.b.style.visibility = t < a && i > 0 ? 'hidden' : 'visible'; haloUpd(hl[i], t, swt[i] + .15, i < 2 ? U[i + 1].s.start - .15 : 1e9); });
    const cur = t < b1.start - .1 ? 0 : t < d1.start - .1 ? 1 : 2; pal.forEach((e, j) => { e.style.background = PAL7[U[cur].pk][j]; e.style.transform = `translateY(${((1 - eoBack(P(t, U[cur].s.start - .1 + j * .08, .4))) * 30).toFixed(1)}px)`; });
    const keys = [{ t: m.start, x: 540, y: 480, z: .95 }];
    U.forEach((u, i) => { const zx = X + (u.z[0] + u.z[2] / 2) * sc, zy = Y + (u.z[1] + u.z[3] / 2) * sc; keys.push({ t: u.s.start, x: 540, y: 480, z: .95 }, { t: swt[i] + .1, x: 540, y: 480, z: .95 }, { t: swt[i] + .6, x: zx, y: zy + 40, z: 1.55 }, { t: Math.max(swt[i] + .9, (i < 2 ? U[i + 1].s.start : m.end) - .35), x: zx, y: zy + 50, z: 1.58 }); });
    keys.push({ t: m.end, x: 540, y: 500, z: .9 }); PL.cam(t, keys); };
});

/* ----- 2 — le système : trois cartes posées côte à côte (données, charte, modèle), la caméra passe de l'une à l'autre au fil des mots ----- */
scene('systeme', ['Trois choses', 'Les données', 'La charte', 'Le modèle', 'Le système fait le reste'], (root, m) => {
  const n1 = S(m, 'n1'), n2 = S(m, 'n2'), n3 = S(m, 'n3'), n4 = S(m, 'n4'), n5 = S(m, 'n5');
  const hd = titres(root, [[kc('Trois') + ' choses', n1.start - .1], [kc('Les données'), n2.start - .1], [kc('La charte'), n3.start - .1], [kc('Le modèle'), n4.start - .1], ['Le système ' + kc('fait le reste'), n5.start - .1]]);
  const PL = plateau(root), W = PL.w, CX = [90, 1090, 2090], CY = 0, CWd = 900, CH = 980;
  const cards = CX.map(x => carte(W, x, CY, CWd, CH));
  const head = (c, txt, col) => { lab7(c, txt, 40, 30, 600, col, 52); bx(c, 40, 100, 820, 3, 'background:#ECEAF3'); };
  head(cards[0], 'Données', '#3B8BD4'); head(cards[1], 'Charte', VIO); head(cards[2], 'Modèle', '#19A974');
  /* données : le texte, les photos, l'angle (vrais éléments lus sur les slides « Les Confits ») */
  const dT = bx(cards[0], 40, 130, 820, 170, 'border-radius:18px;background:#F4F3F8'); lab7(dT, 'Texte', 24, 14, 300, '#6A6B80', 28); ui(dT, '« Dans une confiture, chaque ingrédient travaille. »', 24, 66, 780, 90, 'font:700 32px/1.25 Georgia,serif;color:#23233A;white-space:normal');
  const dP = bx(cards[0], 40, 320, 820, 430, 'border-radius:18px;background:#F4F3F8'); lab7(dP, 'Photos', 24, 14, 300, '#6A6B80', 28);
  const ph1 = capture(dP, S7('f201'), 30, 70, 270, SW7, SH7), ph2 = capture(dP, S7('f301'), 320, 70, 270, SW7, SH7), ph3 = capture(dP, S7('f401'), 610, 70, 180, SW7, SH7);
  const dA = bx(cards[0], 40, 770, 820, 170, 'border-radius:18px;background:#F4F3F8'); lab7(dA, 'Angle', 24, 14, 300, '#6A6B80', 28); const ang = ui(dA, 'Secret de fabrication', 24, 70, 520, 70, 'justify-content:center;border-radius:35px;background:#B3204D;font:800 32px/1 var(--font);color:#fff;white-space:nowrap');
  /* charte : couleurs (3 vraies palettes), police, logo (3 vrais logos rognés des slides) */
  const cC = bx(cards[1], 40, 130, 820, 330, 'border-radius:18px;background:#F4F3F8'); lab7(cC, 'Couleurs', 24, 14, 300, '#6A6B80', 28);
  [['Reflex IA', 'rx'], ['Confitures', 'cf'], ['Coaching', 'co']].forEach(([n, k], i) => { ui(cC, n, 24, 74 + i * 82, 240, 64, 'font:800 30px/1 var(--font);white-space:nowrap'); PAL7[k].forEach((c, j) => bx(cC, 300 + j * 150, 74 + i * 82, 130, 64, `border-radius:14px;background:${c};border:2px solid #E4E2EE`)); });
  const cF = bx(cards[1], 40, 480, 820, 200, 'border-radius:18px;background:#F4F3F8'); lab7(cF, 'Police', 24, 14, 300, '#6A6B80', 28);
  ui(cF, 'Aa', 40, 70, 180, 110, 'font:900 96px/1 var(--font);color:#0F1020'); ui(cF, 'Aa', 260, 70, 180, 110, 'font:700 96px/1 Georgia,serif;color:#B3204D'); ui(cF, 'Aa', 480, 70, 180, 110, 'font:800 96px/1 var(--font);color:#1F7A4F;letter-spacing:-.04em');
  const cL = bx(cards[1], 40, 700, 820, 250, 'border-radius:18px;background:#F4F3F8'); lab7(cL, 'Logo', 24, 14, 300, '#6A6B80', 28);
  const lg1 = detail7(cL, 'ra01', 30, 18, 130, 34, 30, 80, 230), lg2 = detail7(cL, 'f102', 30, 30, 120, 26, 290, 80, 230), lg3 = detail7(cL, 'e01', 10, 10, 260, 40, 550, 80, 240);
  /* modèle : les 4 vrais modèles */
  const MOD7 = [['f102', 'Liste', 'liste'], ['f201', 'Fabrication', 'fabrication'], ['f401', 'Coulisses', 'coulisses'], ['f501', 'Pédagogie', 'dagogie']];
  const mods = MOD7.map(([k, n, w], i) => { const x = 40 + (i % 2) * 420, y = 130 + Math.floor(i / 2) * 420, c = capture(cards[2], S7(k), x + 50, y, 300, SW7, SH7); ui(cards[2], n, x, y + 380, 400, 40, 'justify-content:center;font:800 30px/1 var(--font);white-space:nowrap'); return { c, x, y, a: wt(n4, w) - .1 }; });
  const mh = mods.map(({ x, y }) => halo(cards[2], x + 50, y, 300, 375, '#19A974'));
  /* le système fait le reste : commande (mise en scène) puis les vraies slides sortent */
  const T7 = bx(W, 1090, 1100, 900, 220, 'border-radius:24px;background:#16161E;box-shadow:0 20px 50px rgba(20,15,50,.25)'); logoAt(T7, 'claude', 24, 20, 40); ui(T7, 'Claude Code', 76, 16, 400, 48, `font:700 28px/1 ${MONO7};color:#F0EEE6;white-space:nowrap`); recon(T7, 650, 22);
  const cmd = ui(T7, '', 24, 100, 850, 90, `font:600 30px/1.3 ${MONO7};color:#9AD1FF;white-space:normal`);
  const OUT7 = ['f102', 'f201', 'f301'].map((k, i) => capture(W, S7(k), 2090 + i * 330, 1100, 300, SW7, SH7));
  const tTx = wt(n2, 'texte') - .1, tPh = wt(n2, 'photos') - .1, tAn = wt(n2, 'angle') - .1, tCo = wt(n3, 'couleurs') - .1, tPo = wt(n3, 'police') - .1, tLo = wt(n3, 'logo') - .1, tCm = n5.start + .1, tOut = Math.max(tCm + 1.4, wt(n5, 'reste') - .3);
  ev('whoosh', n1.start, { dur: .5 }); [n2, n3, n4].forEach(s => ev('whoosh', s.start - .1, { dur: .5 })); [tTx, tPh, tAn, tCo, tPo, tLo].forEach(a => ev('pop', a + .2, { amp: .3 })); mods.forEach(({ a }) => ev('pop', a + .1, { amp: .3 }));
  ev('whoosh', tCm - .1, { dur: .5 }); ticks(tCm + .2, 8, 2500); OUT7.forEach((_, i) => ev('pop', tOut + i * .25, { amp: .4 })); ev('ding', tOut + .9, { f: 1568 });
  const hTx = halo(cards[0], 40, 130, 820, 170, '#3B8BD4'), hPh = halo(cards[0], 40, 320, 820, 430, '#3B8BD4'), hAn = halo(cards[0], 40, 770, 820, 170, '#3B8BD4'), hCo = halo(cards[1], 40, 130, 820, 330, VIO), hPo = halo(cards[1], 40, 480, 820, 200, VIO), hLo = halo(cards[1], 40, 700, 820, 250, VIO);
  return t => { hd(t);
    cards.forEach((c, i) => glisse(c, t, n1.start + [.35, .7, 1.05][i] * Math.min(1, (n1.end - n1.start) / 3), 0, 160, .5));
    haloUpd(hTx, t, tTx, tPh); haloUpd(hPh, t, tPh, tAn); haloUpd(hAn, t, tAn, n3.start - .1); haloUpd(hCo, t, tCo, tPo); haloUpd(hPo, t, tPo, tLo); haloUpd(hLo, t, tLo, n4.start - .1);
    [ph1, ph2, ph3].forEach((p, i) => glisse(p.b, t, tPh + i * .12, 60, 0, .35)); pastilleUpd(ang, t, tAn + .1); [lg1, lg2, lg3].forEach((e, i) => glisse(e, t, tLo + i * .12, 0, 30, .35));
    mods.forEach(({ a }, i) => haloUpd(mh[i], t, a, i < 3 ? mods[i + 1].a : n5.start));
    glisse(T7, t, tCm - .2, 0, 120); typeIn(cmd, '> Fais le carrousel : nouvelles données, charte Confits, modèle Liste', t, tCm + .2, tOut - .2); OUT7.forEach((c, i) => glisse(c.b, t, tOut + i * .25, 140, 0, .4));
    const mid = (k, a) => ({ t: a, x: CX[k] + 450, y: 490, z: .98 });
    PL.cam(t, [{ t: m.start, x: 1540, y: 490, z: .36 }, { t: n2.start - .3, x: 1540, y: 490, z: .37 }, { t: n2.start + .2, x: 540, y: 215, z: 1.15 }, { t: tPh, x: 540, y: 215, z: 1.15 }, { t: tPh + .3, x: 540, y: 535, z: 1.0 }, { t: tAn, x: 540, y: 535, z: 1.0 }, { t: tAn + .3, x: 540, y: 855, z: 1.15 },
      { t: n3.start - .1, x: 540, y: 855, z: 1.15 }, { t: n3.start + .4, x: 1540, y: 295, z: 1.1 }, { t: tPo, x: 1540, y: 295, z: 1.1 }, { t: tPo + .3, x: 1540, y: 580, z: 1.1 }, { t: tLo, x: 1540, y: 580, z: 1.1 }, { t: tLo + .3, x: 1540, y: 825, z: 1.1 },
      { t: n4.start - .1, x: 1540, y: 825, z: 1.1 }, mid(2, n4.start + .4), { t: n5.start - .2, x: 2540, y: 500, z: .98 }, { t: tCm + .3, x: 2040, y: 1210, z: .62 }, { t: tOut + .9, x: 2440, y: 1300, z: .66 }, { t: m.end, x: 2460, y: 1310, z: .67 }]); };
});

/* ----- 3 — appel : on commente « carrousel » sous la publication (la caméra va au champ, puis au commentaire publié) ----- */
scene('cta', ['Commente « carrousel »'], (root, m) => {
  const k1 = S(m, 'k1'), tC = wt(k1, 'commente') - .5, tT0 = tC + .3, tT1 = tT0 + .9, tP = tT1 + .3;
  const hd = titres(root, [['Commente ' + kc('« carrousel »'), k1.start - .1]]);
  const PL = plateau(root), W = PL.w, post = carte(W, 90, 0, 900, 1260); recon(post, 650, 24);
  bx(post, 30, 24, 60, 60, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(post, 'reflexia', 108, 24, 300, 60, 'font:800 32px/1 var(--font);white-space:nowrap'); logoAt(post, 'instagram', 560, 30, 48);
  const sl = capture(post, S7('ra01'), 130, 110, 640, SW7, SH7);
  const field = bx(post, 30, 1050, 840, 96, 'border-radius:24px;border:2px solid #DBDBDB;background:#FAFAFA'), inp = ui(field, '', 28, 0, 560, 96, 'font:500 36px/1 var(--font);color:#262626;white-space:nowrap');
  const ph = ui(field, 'Ajouter un commentaire…', 28, 0, 560, 96, 'font:500 34px/1 var(--font);color:#8E8E8E;white-space:nowrap'), pub = ui(field, 'Publier', 640, 0, 180, 96, 'justify-content:center;font:800 34px/1 var(--font);color:#0095F6;white-space:nowrap');
  const cm = bx(post, 30, 940, 840, 90); bx(cm, 0, 15, 60, 60, 'border-radius:50%;background:#C7C7CC'); ui(cm, '<b>toi</b>&nbsp; carrousel', 80, 0, 600, 90, 'font:500 36px/1 var(--font);white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 700 }, { t: tC - .05, x: 300, y: 1098 }, { t: tT1, x: 300, y: 1098 }, { t: tP - .05, x: 820, y: 1098 }, { t: tP + .4, x: 820, y: 1098 }, { t: m.end, x: 640, y: 980 }]);
  const clk = makeClicks(W, cur, [tC, tP]);
  ev('whoosh', m.start + .2, { dur: .4 }); ev('pop', tC, { amp: .35 }); ticks(tT0, 9, 2500); ev('pop', tP, { amp: .45 }); ev('ding', tP + .15, { f: 1568 });
  return t => { hd(t); typeIn(inp, 'carrousel', t, tT0, tT1); ph.style.opacity = t < tT0 ? 1 : 0; inp.style.opacity = t < tP ? 1 : 0; field.style.borderColor = t >= tC && t < tP ? '#0095F6' : '#DBDBDB';
    pub.style.opacity = t >= tT0 && t < tP ? 1 : .35; glisse(cm, t, tP + .05, 0, 40); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 540, z: .8 }, { t: tC - .4, x: 540, y: 560, z: .8 }, { t: tC + .2, x: 540, y: 1000, z: 1.05 }, { t: tP + .3, x: 540, y: 1000, z: 1.05 }, { t: tP + 1.0, x: 540, y: 980, z: 1.1 }, { t: m.end, x: 540, y: 980, z: 1.12 }]); };
});
