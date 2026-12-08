/* ===== reel n°8 v6 « Content Factory » — style caméra (REELS_COMMUN/STYLE_CAMERA.md), 8/12/2026.
   Vrai : la page de l'article source (« Combien coûte OpenClaw ? », reflex-ia.com), les rendus réels de la chaîne (post LinkedIn LI-1, fil X X-FIL-1,
   fiche de position, sortie de scripts/content-qa.mjs), les vraies slides (OpenClaw 1-7, Pinterest, TikTok, autres carrousels), les vrais noms de fichiers
   du skill et la vraie section « Vocabulaire » de SKILL_VOIX_REFLEXIA.md. Reconstitué : explorateur de fichiers, éditeur, boutons Valider / Publier. ===== */
OUV.pillY = 1330;
const BG8 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['avantages', 'anatomie', 'apports'].forEach(k => ORIG[k] = BG8);
const VIO8 = '#6C5CE7', GRN8 = '#19A974', RED8 = '#E5383B', MONO8 = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
const A8 = p => `assets/${p}`;
const lab8 = (p, txt, x, y, w, col = '#0F1020', fs = 34, h = 50) => ui(p, txt, x, y, w, h, `font:900 ${fs}px/1 var(--font);color:${col};white-space:nowrap`);
/* pastille « réseau » sous une carte : logo + nom */
function net8(p, x, y, w, name, lg) { const e = bx(p, x, y, w, 76, 'border-radius:38px;background:#0F1020;box-shadow:0 10px 24px rgba(0,0,0,.25)');
  if (lg === 'in') { const s = bx(e, 16, 13, 50, 50, 'border-radius:10px;background:#0A66C2'); ui(s, 'in', 0, 0, 50, 50, 'justify-content:center;font:900 30px/1 Arial,sans-serif;color:#fff'); }
  else if (lg === 'x') { const s = bx(e, 16, 13, 50, 50, 'border-radius:10px;background:#000;border:2px solid #444'); ui(s, 'X', 0, 0, 50, 50, 'justify-content:center;font:900 30px/1 Arial,sans-serif;color:#fff'); }
  else if (lg === 'p') { const s = bx(e, 16, 13, 50, 50, 'border-radius:50%;background:#E60023'); ui(s, 'P', 0, 0, 50, 50, 'justify-content:center;font:900 30px/1 Georgia,serif;color:#fff'); }
  else logoAt(e, lg, 16, 13, 50);
  ui(e, name, 80, 0, w - 96, 76, 'font:800 32px/1 var(--font);color:#fff;white-space:nowrap'); return e; }

/* ----- 0 — ouverture : la couverture en calques (h1) ----- */
scene('intro', [], introCover);

/* ----- 1 — les avantages : la source (vraie page), les 5 réseaux (vrais rendus entiers, la caméra passe de l'un à l'autre), 0 € ----- */
scene('avantages', ['Tu donnes une source', 'Tous tes réseaux', '0 € d\'outil en plus'], (root, m) => {
  const a1 = S(m, 'a1'), a2 = S(m, 'a2'), a4 = S(m, 'a4');
  const hd = titres(root, [['Tu donnes ' + kc('une source'), a1.start - .1], [kc('Tous tes réseaux'), a2.start - .1], [kc('0 €') + ' d\'outil en plus', a4.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const art = capture(W, A8('pc/article.jpg'), 50, 0, 980, 1920, 9600);
  const once = sticker(W, 'Une seule fois', 560, 840, 420, 40);
  /* les 5 réseaux : rendus réels, entiers, 900 px de haut */
  const NETS = [['in', 'LinkedIn', 'cards/linkedin.png', 2000, 3246, 'linkedin'], ['x', 'X', 'cards/x.png', 2000, 3188, 'x'], ['instagram', 'Instagram', 'slides/oc1.jpg', 1080, 1350, 'instagram'], ['p', 'Pinterest', 'slides/pin1.jpg', 1080, 1620, 'pinterest'], ['tiktok', 'TikTok', 'slides/tik1.jpg', 1080, 1920, 'tiktok']];
  let nx = 1300; const nets = NETS.map(([lg, name, src, w0, h0, key]) => { const w = Math.round(880 * w0 / h0), c = capture(W, A8(src), nx, 40, w, w0, h0), tag = net8(W, nx + w / 2 - 150, 860, 300, name, lg), cx = nx + w / 2; nx += w + 90; return { c, tag, cx, a: wt(a2, key) - .15 }; });
  const ZX = nx + 300, zc = carte(W, ZX, 40, 820, 900); ui(zc, '0 €', 0, 120, 820, 300, 'justify-content:center;font:900 280px/1 var(--font);color:#0F1020;letter-spacing:-.04em;white-space:nowrap');
  lab8(zc, 'd\'outil en plus', 0, 450, 820, '#6A6B80', 52, 70).style.justifyContent = 'center';
  logoAt(zc, 'claude', 250, 600, 110); lab8(zc, 'Claude', 380, 625, 300, '#0F1020', 60, 70);
  const hors = sticker(W, 'hors abonnement Claude', ZX + 110, 800, 600, 34);
  const tZ = wt(a4, 'claude') - .2;
  const cur = makeCursor(W, [{ t: m.start, x: 820, y: 700 }, { t: a1.start + .6, x: 520, y: 230 }, { t: a2.start - .3, x: 700, y: 520 }]);
  ev('whoosh', a2.start - .2, { dur: .6 }); nets.forEach(({ a }) => { ev('whoosh', a, { dur: .35, amp: .3 }); ev('pop', a + .25, { amp: .3 }); }); ev('whoosh', a4.start - .2, { dur: .6 }); ev('thump', a4.start + .2, { amp: .4 }); ev('ding', tZ + .3, { f: 1568 });
  const keys = [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: a2.start - .35, x: 540, y: 620, z: 1.0 }];
  nets.forEach(({ cx, a }) => keys.push({ t: a, x: cx, y: 500, z: 1.0 }, { t: a + .35, x: cx, y: 500, z: 1.0 }));
  keys.push({ t: a4.start - .1, x: ZX + 410, y: 490, z: 1.0 }, { t: m.end, x: ZX + 410, y: 495, z: 1.02 });
  return t => { hd(t); stickerUpd(once, t, wt(a1, 'seule') - .1); nets.forEach(({ tag, a }) => glisse(tag, t, a + .15, 0, 60)); stickerUpd(hors, t, tZ + .2);
    cur.upd(t, t < a2.start ? 1 : 0); PL.cam(t, keys); };
});

/* ----- 2 — l'anatomie du skill : 5 vrais fichiers, la voix (vraie liste de mots bannis), le style (zoom sur le vrai post LinkedIn),
   une fabrique par réseau, la direction artistique (4 couvertures différentes), le contrôle (vraie sortie de content-qa) ----- */
const FILES8 = [['SKILL_VOIX_REFLEXIA.md', 'ta voix'], ['SKILL_STYLE_ECRITURE.md', 'ton style'], ['SKILL_POST_LINKEDIN · X · CARROUSEL', 'une fabrique par réseau'], ['SKILL_DIRECTION_ARTISTIQUE.md', 'la direction artistique'], ['scripts/content-qa.mjs', 'le contrôle']];
const OK8 = ['j\'ai testé', 'ça marche', 'ça coince', 'ça a coûté'], BANNIS8 = ['« tout faire à votre place »', '« vous ne pourrez plus vous en passer »'];
scene('anatomie', ['Un skill, 5 pièces', 'Ta voix', 'Ton style', 'Une fabrique par réseau', 'La direction artistique', 'Le contrôle'], (root, m) => {
  const n1 = S(m, 'n1'), n2 = S(m, 'n2'), n3 = S(m, 'n3'), n4 = S(m, 'n4'), n5 = S(m, 'n5'), n6 = S(m, 'n6');
  const hd = titres(root, [['Un skill, ' + kc('5 pièces'), n1.start - .1], [kc('Ta voix'), n2.start - .1], [kc('Ton style'), wt(n2, 'style') - .1], [kc('Une fabrique') + ' par réseau', n4.start - .1], [kc('La direction artistique'), n5.start - .1], [kc('Le contrôle'), n6.start - .1]]);
  const PL = plateau(root), W = PL.w;
  /* P1 — les 5 fichiers du skill */
  const P1 = carte(W, 60, 40, 960, 920); recon(P1, 710, 26); logoAt(P1, 'claude', 36, 30, 56); lab8(P1, 'content-factory', 108, 32, 500, '#0F1020', 40, 56);
  const rows = FILES8.map(([f, r], i) => { const e = bx(P1, 30, 130 + i * 156, 900, 140, 'border-radius:22px;background:#F4F3F8;border:2px solid #ECEAF3');
    const nb = bx(e, 20, 30, 80, 80, `border-radius:50%;background:${VIO8}`); ui(nb, String(i + 1), 0, 0, 80, 80, 'justify-content:center;font:900 42px/1 var(--font);color:#fff');
    ui(e, f, 122, 18, 760, 54, `font:700 27px/1 ${MONO8};color:#3D3D52;white-space:nowrap`); ui(e, r, 122, 76, 760, 50, 'font:900 36px/1 var(--font);color:#0F1020;white-space:nowrap'); return e; });
  /* P2 — la voix : la vraie ligne « Bannis : … » */
  const Y2 = 1100, P2 = carte(W, 60, Y2, 960, 920); recon(P2, 710, 26); lab8(P2, 'SKILL_VOIX_REFLEXIA.md', 40, 34, 640, '#6A6B80', 30, 50).style.fontFamily = MONO8;
  lab8(P2, '## Vocabulaire', 40, 100, 880, '#0F1020', 46, 60).style.fontFamily = MONO8; lab8(P2, 'À utiliser :', 40, 185, 400, GRN8, 44, 60);
  const ok2 = OK8.map((w, i) => { const e = bx(P2, 40 + (i % 2) * 450, 260 + Math.floor(i / 2) * 124, 430, 104, 'border-radius:22px;background:#E6F6EF;border:2px solid #9FDCC2'); ui(e, w, 0, 0, 430, 104, `justify-content:center;font:900 40px/1 var(--font);color:${GRN8};white-space:nowrap`); return e; });
  lab8(P2, 'Bannis :', 40, 520, 400, RED8, 44, 60);
  const ban = BANNIS8.map((w, i) => { const e = bx(P2, 40, 595 + i * 124, 880, 104, 'border-radius:22px;background:#FDECEC;border:2px solid #F5B5B5'); ui(e, w, 0, 0, 880, 104, `justify-content:center;font:900 38px/1 var(--font);color:${RED8};white-space:nowrap`);
    const st = bx(e, 40, 48, 800, 8, `background:${RED8};border-radius:4px;transform-origin:0 50%`); return { e, st }; });
  /* P3 — le style, sur le vrai post LinkedIn (entier, 900 px de haut) */
  const Y3 = 2200, liW = Math.round(920 * 2000 / 3246), li = capture(W, A8('cards/linkedin.png'), 540 - liW / 2, Y3 + 20, liW, 2000, 3246), ls = liW / 2000;
  const ZS = [['accroche', 430, 600], ['preuve', 1190, 1440], ['limite', 2900, 3060]].map(([k, y0, y1]) => ({ k, y: Y3 + 20 + y0 * ls, h: (y1 - y0) * ls, hl: halo(W, li.x + 20, Y3 + 20 + y0 * ls, liW - 40, (y1 - y0) * ls, VIO8), a: wt(n3, k) - .15 }));
  /* P4 — une fabrique par réseau : LinkedIn, X, puis le carrousel en 4 formats */
  const Y4 = 3400, fW = Math.round(900 * 2000 / 3246), fLI = capture(W, A8('cards/linkedin.png'), 60, Y4, fW, 2000, 3246), fXw = Math.round(900 * 2000 / 3188), fX = capture(W, A8('cards/x.png'), 60 + fW + 60, Y4, fXw, 2000, 3188);
  const GX = 60 + fW + 60 + fXw + 140, F4 = [['slides/oc1.jpg', 1080, 1350, 'Instagram'], ['slides/pin1.jpg', 1080, 1620, 'Pinterest'], ['slides/tik1.jpg', 1080, 1920, 'TikTok'], ['slides/reveil-li.jpg', 1080, 1350, 'LinkedIn (PDF)']];
  const fmts = F4.map(([src, w0, h0, nm], i) => { const h = 560, w = Math.round(h * w0 / h0), x = GX + (i % 2) * 470 + (440 - w) / 2, y = Y4 - 140 + Math.floor(i / 2) * 640; const c = capture(W, A8(src), x, y, w, w0, h0); const tg = ui(W, nm, GX + (i % 2) * 470, y + h + 6, 440, 50, 'justify-content:center;font:900 30px/1 var(--font);color:#0F1020;white-space:nowrap'); return { c, tg }; });
  /* P5 — direction artistique : 4 couvertures, accroches et fonds différents */
  const Y5 = 5000, DA = ['slides/oc1.jpg', 'slides/rf2.jpg', 'slides/rf4.jpg', 'slides/reveil-li.jpg'], da = DA.map((s, i) => capture(W, A8(s), 70 + (i % 2) * 480, Y5 + Math.floor(i / 2) * 600, 460, 1080, 1350));
  /* P6 — le contrôle : la vraie sortie de content-qa + 3 contrôles */
  const Y6 = 6300, term = capture(W, A8('cards/term.png'), 50, Y6, 980, 2000, 1226), hV = halo(W, 70, Y6 + 545, 700, 44, GRN8);
  const CH6 = ['Mots bannis', 'Longueurs', 'Sources'].map((tx, i) => { const e = carte(W, 50 + i * 335, Y6 + 650, 310, 220); bx(e, 115, 26, 80, 80, `border-radius:50%;background:${GRN8};padding:16px`).innerHTML = ICON.check(); ui(e, tx, 0, 130, 310, 60, 'justify-content:center;font:900 36px/1 var(--font);color:#0F1020;white-space:nowrap'); return e; });
  const t2 = n2.start - .2, t3 = wt(n2, 'style') - .2, t4 = n4.start - .2, t5 = n5.start - .2, t6 = n6.start - .2, tLI = wt(n4, 'linkedin') - .15, tX = wt(n4, 'version') - .6, tCa = wt(n4, 'carrousel') - .15;
  ev('whoosh', m.start + .1, { dur: .4 }); rows.forEach((_, i) => ev('pop', n1.start + .5 + i * .3, { amp: .3 })); [t2, t3, t4, t5, t6].forEach(a => ev('whoosh', a, { dur: .5 })); ok2.forEach((_, i) => ev('pop', wt(n2, 'parler') + i * .15, { amp: .25 })); ban.forEach((_, i) => ev('tick', wt(n2, 'evites') + i * .25, { f: 2600, amp: .3 }));
  ZS.forEach(({ a }) => ev('pop', a, { amp: .35 })); [tX, tCa].forEach(a => ev('whoosh', a, { dur: .4 })); CH6.forEach((_, i) => ev('ding', wt(n6, 'bannis') + i * .45, { f: 1318 + i * 120 })); ev('ding', wt(n6, 'publies') - .1, { f: 1760 });
  const keys = [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: t2 - .05, x: 540, y: 500, z: 1.02 }, { t: t2 + .5, x: 540, y: Y2 + 480, z: 1.0 }, { t: t3 - .05, x: 540, y: Y2 + 480, z: 1.02 }, { t: t3 + .5, x: 540, y: Y3 + 480, z: 1.0 }];
  ZS.forEach(({ y, h, a }) => keys.push({ t: a + .3, x: 540, y: y + h / 2, z: 1.55 }, { t: a + .9, x: 540, y: y + h / 2, z: 1.55 }));
  keys.push({ t: t4 - .05, x: 540, y: Y3 + 480, z: 1.0 }, { t: t4 + .5, x: fLI.x + fW / 2, y: Y4 + 450, z: 1.05 }, { t: tX, x: fLI.x + fW / 2, y: Y4 + 450, z: 1.05 }, { t: tX + .45, x: fX.x + fXw / 2, y: Y4 + 450, z: 1.05 }, { t: tCa, x: fX.x + fXw / 2, y: Y4 + 450, z: 1.05 }, { t: tCa + .5, x: GX + 455, y: Y4 + 470, z: .82 },
    { t: t5 - .05, x: GX + 455, y: Y4 + 470, z: .83 }, { t: t5 + .5, x: 540, y: Y5 + 580, z: .84 }, { t: t6 - .05, x: 540, y: Y5 + 580, z: .85 }, { t: t6 + .5, x: 540, y: Y6 + 440, z: 1.08 }, { t: m.end, x: 540, y: Y6 + 445, z: 1.09 });
  return t => { hd(t);
    rows.forEach((e, i) => glisse(e, t, n1.start + .5 + i * .3, 160, 0, .4));
    ok2.forEach((e, i) => glisse(e, t, wt(n2, 'parler') - .1 + i * .15, 0, 40, .35)); ban.forEach(({ e, st }, i) => { glisse(e, t, wt(n2, 'mots') - .1 + i * .15, 0, 40, .35); st.style.transform = `scaleX(${io(P(t, wt(n2, 'evites') + i * .25, .3)).toFixed(3)})`; });
    ZS.forEach(({ hl, a }, i) => haloUpd(hl, t, a, i < 2 ? ZS[i + 1].a : t4));
    fmts.forEach(({ c, tg }, i) => { glisse(c.b, t, tCa + .2 + i * .18, 0, 80, .4); glisse(tg, t, tCa + .3 + i * .18, 0, 30, .4); });
    da.forEach((c, i) => glisse(c.b, t, n5.start + .1 + i * .3, i % 2 ? 160 : -160, 0, .45));
    CH6.forEach((e, i) => glisse(e, t, wt(n6, 'bannis') + i * .45, 0, 80)); haloUpd(hV, t, wt(n6, 'publies') - .1);
    PL.cam(t, keys); };
});

/* ----- 3 — les apports : le vrai fil X (« comme toi »), puis toi qui relis, valides et publies (fiche de position réelle + boutons) ----- */
scene('apports', ['Ça sonne comme toi', 'Toi, tu valides'], (root, m) => {
  const r1 = S(m, 'r1'), r4 = S(m, 'r4');
  const hd = titres(root, [['Ça sonne ' + kc('comme toi'), r1.start - .1], ['Toi, tu ' + kc('valides'), r4.start - .1]]);
  const PL = plateau(root), W = PL.w, xW = Math.round(960 * 2000 / 3188), fx = capture(W, A8('cards/x.png'), 540 - xW / 2, 20, xW, 2000, 3188);
  const notia = sticker(W, 'Pas un texte d\'IA', 520, 860, 460, 38);
  const Y = 1200, pos = capture(W, A8('cards/position.png'), 50, Y, 980, 2000, 1680), hS = halo(W, 70, Y + 72 * 980 / 2000 * 2.2, 640, 70, VIO8);
  const bar = carte(W, 50, Y + 860, 980, 130), bV = ui(bar, 'Valider', 40, 22, 280, 86, `justify-content:center;border-radius:43px;background:${GRN8};font:900 36px/1 var(--font);color:#fff;white-space:nowrap`);
  ui(bar, 'Renverser', 350, 22, 280, 86, 'justify-content:center;border-radius:43px;background:#F1F0F6;font:800 34px/1 var(--font);color:#3D3D52;white-space:nowrap'); const bP = ui(bar, 'Publier', 660, 22, 280, 86, `justify-content:center;border-radius:43px;background:${VIO8};font:900 36px/1 var(--font);color:#fff;white-space:nowrap`); recon(bar, 380, -40);
  const tRe = wt(r4, 'relis') - .1, tVa = wt(r4, 'valides') - .1, tPu = wt(r4, 'publies') - .1;
  const cur = makeCursor(W, [{ t: r4.start, x: 800, y: Y + 300 }, { t: tRe + .2, x: 420, y: Y + 170 }, { t: tVa - .1, x: 180, y: Y + 925 }, { t: tVa + .3, x: 180, y: Y + 925 }, { t: tPu - .1, x: 800, y: Y + 925 }, { t: m.end, x: 800, y: Y + 925 }]), clk = makeClicks(W, cur, [tVa, tPu]);
  ev('whoosh', r4.start - .2, { dur: .6 }); ev('pop', tVa, { amp: .45 }); ev('ding', tVa + .15, { f: 1318 }); ev('pop', tPu, { amp: .45 }); ev('ding', tPu + .15, { f: 1760 }); ev('thump', wt(r1, 'comme') + .3, { amp: .35 });
  return t => { hd(t); stickerUpd(notia, t, wt(r1, 'pas') - .1); haloUpd(hS, t, tRe, tVa);
    bV.textContent = t >= tVa + .1 ? 'Validée' : 'Valider'; bV.style.transform = `scale(${1 - .08 * Math.sin(Math.PI * P(t, tVa - .05, .25))})`;
    bP.textContent = t >= tPu + .1 ? 'Publié' : 'Publier'; bP.style.transform = `scale(${1 - .08 * Math.sin(Math.PI * P(t, tPu - .05, .25))})`;
    cur.upd(t, t >= r4.start ? 1 : 0); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: r4.start - .3, x: 540, y: 505, z: 1.02 }, { t: r4.start + .3, x: 540, y: Y + 495, z: 1.0 }, { t: m.end, x: 540, y: Y + 500, z: 1.02 }]); };
});

/* ----- 4 — appel : on commente « contenu » sous la publication (la caméra va au champ, puis au commentaire publié) ----- */
scene('cta', ['Commente « contenu »'], (root, m) => {
  const k1 = S(m, 'k1'), tC = wt(k1, 'commente') - .5, tT0 = tC + .3, tT1 = tT0 + .8, tP = tT1 + .3;
  const hd = titres(root, [['Commente ' + kc('« contenu »'), k1.start - .1]]);
  const PL = plateau(root), W = PL.w, post = carte(W, 50, 0, 980, 1300); recon(post, 730, 30);
  bx(post, 30, 24, 60, 60, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(post, 'reflexia', 108, 24, 300, 60, 'font:800 32px/1 var(--font);white-space:nowrap'); logoAt(post, 'instagram', 560, 30, 48);
  capture(post, A8('slides/oc1.jpg'), 110, 110, 760, 1080, 1350);
  const field = bx(post, 30, 1190, 920, 96, 'border-radius:24px;border:2px solid #DBDBDB;background:#FAFAFA'), inp = ui(field, '', 28, 0, 560, 96, 'font:500 36px/1 var(--font);color:#262626;white-space:nowrap');
  const ph = ui(field, 'Ajouter un commentaire…', 28, 0, 560, 96, 'font:500 34px/1 var(--font);color:#8E8E8E;white-space:nowrap'), pub = ui(field, 'Publier', 720, 0, 180, 96, 'justify-content:center;font:800 34px/1 var(--font);color:#0095F6;white-space:nowrap');
  const cm = bx(post, 30, 1084, 920, 90); bx(cm, 0, 15, 60, 60, 'border-radius:50%;background:#C7C7CC'); ui(cm, '<b>toi</b>&nbsp; contenu', 80, 0, 600, 90, 'font:500 36px/1 var(--font);white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 760, y: 700 }, { t: tC - .05, x: 340, y: 1238 }, { t: tT1, x: 340, y: 1238 }, { t: tP - .05, x: 890, y: 1238 }, { t: tP + .4, x: 890, y: 1238 }, { t: m.end, x: 700, y: 1130 }]);
  const clk = makeClicks(W, cur, [tC, tP]);
  ev('whoosh', m.start + .2, { dur: .4 }); ev('pop', tC, { amp: .35 }); ticks(tT0, 8, 2500); ev('pop', tP, { amp: .45 }); ev('ding', tP + .15, { f: 1568 });
  return t => { hd(t); typeIn(inp, 'contenu', t, tT0, tT1); ph.style.opacity = t < tT0 ? 1 : 0; inp.style.opacity = t < tP ? 1 : 0; field.style.borderColor = t >= tC && t < tP ? '#0095F6' : '#DBDBDB';
    pub.style.opacity = t >= tT0 && t < tP ? 1 : .35; glisse(cm, t, tP + .05, 0, 40); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 560, z: 1.0 }, { t: tC - .4, x: 540, y: 600, z: 1.0 }, { t: tC + .2, x: 540, y: 800, z: 1.0 }, { t: tP + .3, x: 540, y: 800, z: 1.0 }, { t: m.end, x: 540, y: 810, z: 1.02 }]); };
});
