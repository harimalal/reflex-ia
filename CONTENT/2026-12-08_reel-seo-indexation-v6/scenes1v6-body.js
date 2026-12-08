/* ===== reel n°1 v6 « 285 pages non indexées » — style caméra (REELS_COMMUN/STYLE_CAMERA.md, 8/12/2026).
   Vrai : pages de reflex-ia.com capturées le 8/12 (article avec le bloc « À lire aussi », page Comparatifs et son filtre #f=, page 404),
   menu de l'accueil avant correctif (menu-avant.jpg, liens ?f=), robots.txt en ligne, code et commits réels (2a245cd, 7fc1a81, bde19d5, 6aa0dc4, 91f392e),
   les 9 articles « explorés, non indexés » (src/data/maillage-indexation.ts), chiffres du PLAYBOOK et de docs/seo-indexation/RECAP.md.
   Reconstitué (étiqueté) : Google, Search Console, terminal Claude Code, barres d'adresse. ===== */
OUV.pillY = 1330;
const BG1 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['probleme', 'hook', 'indexation', 'console', 'slash', 'filtres', 'fichier', 'articles', 'corrections', 'avantapres', 'resultat'].forEach(k => ORIG[k] = BG1);
const R1 = '#E5383B', G1 = '#19A974', V1 = '#6C5CE7', MONO1 = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
/* morceau d'une vraie capture (image W × H) : zone (sx, sy, sw, sh) montrée à la largeur w, ENTIÈRE dans son cadre */
function crop1(p, src, W, H, sx, sy, sw, sh, x, y, w, css = '') {
  const k = w / sw, h = Math.round(sh * k), b = bx(p, x, y, w, h, 'overflow:hidden;border-radius:18px;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.20);' + css);
  const i = img(b, src); i.style.cssText += `;position:absolute;left:${(-sx * k).toFixed(1)}px;top:${(-sy * k).toFixed(1)}px;width:${(W * k).toFixed(1)}px;height:${(H * k).toFixed(1)}px`;
  return { b, x, y, w, h, k, at: (px, py) => [x + (px - sx) * k, y + (py - sy) * k] };
}
/* terminal Claude Code (reconstitution) */
function term1(p, x, y, w, h) {
  const T = carte(p, x, y, w, h, 'background:#16161E;overflow:hidden'); logoAt(T, 'claude', 26, 20, 44); ui(T, 'Claude Code', 84, 16, 500, 52, `font:700 30px/1 ${MONO1};color:#F0EEE6;white-space:nowrap`);
  recon(T, w - 250, 24); bx(T, 0, 84, w, 2, 'background:#2C2C3A');
  return { T, line: (yy, html, col = '#E6E6F0', fs = 28) => ui(T, html, 30, yy, w - 60, 52, `font:600 ${fs}px/1.2 ${MONO1};color:${col};white-space:pre`) };
}
/* carte Search Console (reconstitution) */
function gsc1(p, x, y, w, h, title) {
  const c = carte(p, x, y, w, h); logoAt(c, 'google', 28, 24, 52); ui(c, 'Search Console', 94, 22, 400, 56, 'font:700 32px/1 Arial,sans-serif;color:#202124;white-space:nowrap');
  recon(c, w - 250, 30); bx(c, 0, 96, w, 2, 'background:#E8EAED'); ui(c, title, 30, 116, w - 60, 60, 'font:800 38px/1 Arial,sans-serif;color:#202124;white-space:nowrap'); return c;
}
const pop1 = (e, t, a) => { const p = P(t, a, .35); e.style.opacity = cl(p * 3); e.style.transform = `scale(${(.4 + .6 * eoBack(p)).toFixed(3)})`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };
const ART = ['assets/shots/article.jpg', 1280, 7407], CMP = ['assets/shots/comparatifs.jpg', 1280, 900], CMPF = ['assets/shots/comparatifs-filtre.jpg', 1280, 900], MENU = ['assets/shots/menu-avant.jpg', 1700, 691], P404 = ['assets/shots/page-404.jpg', 1280, 900];

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : ni tes articles (le vrai article), ni ta boutique ; tes pages, pas indexées ----- */
scene('probleme', ['Pas sur Google ?', 'Ni tes articles', 'Tes pages'], (root, m) => {
  const p1 = S(m, 'p1'), p2 = S(m, 'p2'), tAr = wt(p1, 'articles') - .2;
  const hd = titres(root, [['Pas sur ' + kc('Google') + ' ?', p1.start - .1], ['Ni tes ' + barre('articles'), tAr], ['Tes ' + kc('pages', R1), p2.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const a = crop1(W, ...ART, 0, 0, 1280, 1050, 90, 0, 900);
  const g = gsc1(W, 90, 1150, 900, 860, 'Indexation des pages');
  const bars = [['Non indexées', R1, .82], ['Indexées', G1, .45]].map(([n, col, f], i) => { const r = bx(g, 30, 230 + i * 260, 840, 220, 'border-radius:20px;background:#F8F9FA');
    ui(r, n, 30, 20, 600, 60, `font:800 40px/1 Arial,sans-serif;color:${col};white-space:nowrap`); const bb = bx(r, 30, 120, 780, 60, 'border-radius:30px;background:#ECEAF3;overflow:hidden'); const bf = bx(bb, 0, 0, 780, 60, `background:${col};transform-origin:0 50%`); return { r, bf, f }; });
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 700 }, { t: tAr, x: 420, y: 330 }, { t: p2.start - .2, x: 500, y: 600 }, { t: m.end, x: 640, y: 1600 }]);
  ev('whoosh', m.start + .2, { dur: .5 }); ev('thump', tAr + .3, { amp: .35 }); ev('whoosh', p2.start - .2, { dur: .6 }); ev('pop', p2.start + .4, { amp: .4 });
  return t => { hd(t); bars.forEach(({ r, bf, f }, i) => { glisse(r, t, p2.start + .3 + i * .25, 0, 60); bf.style.transform = `scaleX(${(f * io(P(t, p2.start + .5 + i * .25, .8))).toFixed(3)})`; });
    cur.upd(t, 1);
    PL.cam(t, [{ t: m.start, x: 540, y: 480, z: 1.0 }, { t: tAr, x: 540, y: 520, z: 1.0 }, { t: p2.start - .2, x: 540, y: 560, z: 1.0 }, { t: p2.start + .5, x: 540, y: 1580, z: 1.05 }, { t: m.end, x: 540, y: 1585, z: 1.06 }]); };
});

/* ----- 2 — 285 non indexées pour 132 articles (Search Console, compteur) ----- */
scene('hook', ['285 non indexées', 'Pour 132 articles'], (root, m) => {
  const h1 = S(m, 'h1'), t285 = wt(h1, 'cinq') - .3, t132 = wt(h1, 'trente') - .4;
  const hd = titres(root, [[kc('285', R1) + ' non indexées', h1.start - .1], ['Pour ' + kc('132') + ' articles', t132]]);
  const PL = plateau(root), W = PL.w, g = gsc1(W, 90, 0, 900, 880, 'Pages non indexées');
  const n = ui(g, '0', 0, 230, 900, 300, `justify-content:center;font:900 280px/1 Arial,sans-serif;color:${R1};letter-spacing:-.04em;white-space:nowrap`);
  const art = bx(g, 90, 590, 720, 220, 'border-radius:24px;background:#F1F0F6'); ui(art, '132', 40, 20, 260, 180, `font:900 150px/1 var(--font);color:${V1};white-space:nowrap`); ui(art, 'articles sur le blog', 300, 20, 400, 180, 'font:800 40px/1.1 var(--font);color:#3D3D52;white-space:normal');
  ev('whoosh', m.start + .1, { dur: .4 }); ticks(t285, 10, 2600); ev('thump', t285 + 1.0, { amp: .5 }); ev('pop', t132 + .1, { amp: .45 });
  return t => { hd(t); n.textContent = String(Math.round(285 * io(P(t, t285, 1.0)))); glisse(art, t, t132, 0, 120);
    PL.cam(t, [{ t: m.start, x: 540, y: 440, z: 1.08 }, { t: m.end, x: 540, y: 440, z: 1.1 }]); };
});

/* ----- 3 — l'indexation : la vraie page existe, mais Google ne la connaît pas (inspection de l'URL) ----- */
scene('indexation', ['Avant les mots-clés', 'L\'indexation', 'Jamais dans Google'], (root, m) => {
  const i1 = S(m, 'i1'), tIx = wt(i1, 'indexation') - .3, tJa = wt(i1, 'jamais') - .3;
  const hd = titres(root, [['Avant les ' + barre('mots-clés'), i1.start - .1], [kc('L\'indexation'), tIx], ['Jamais dans ' + kc('Google', R1), tJa]]);
  const PL = plateau(root), W = PL.w, g = gsc1(W, 90, 0, 900, 900, 'Inspection de l\'URL');
  const bar = bx(g, 30, 200, 840, 80, 'border-radius:40px;background:#F1F3F4;border:2px solid #DADCE0'), q = ui(bar, '', 30, 0, 790, 80, 'font:500 28px/1 Arial,sans-serif;color:#202124;white-space:nowrap');
  const st = bx(g, 30, 320, 840, 540, 'border-radius:22px;background:#FCE8E6;border:3px solid #E5383B');
  ui(st, 'L\'URL n\'est pas sur Google', 40, 40, 760, 80, `font:800 46px/1.1 Arial,sans-serif;color:${R1};white-space:normal`);
  ui(st, 'Explorée, actuellement non indexée', 40, 150, 760, 60, 'font:700 32px/1.1 Arial,sans-serif;color:#5F6368;white-space:normal');
  const pv = crop1(st, '', 1, 1, 0, 0, 1, 1, 40, 240, 760); pv.b.style.display = 'none';
  const ttl = ui(st, 'Gamma App vs Canva : avis, prix et présentations IA (2026)', 40, 250, 760, 120, 'font:800 34px/1.25 var(--font);color:#202124;white-space:normal');
  ui(st, 'Un des 9 articles concernés', 40, 400, 760, 50, 'font:600 28px/1 Arial,sans-serif;color:#5F6368;white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 600 }, { t: m.start + .5, x: 500, y: 240 }, { t: tJa, x: 500, y: 240 }, { t: m.end, x: 640, y: 520 }]), clk = makeClicks(W, cur, [m.start + .5]);
  ev('pop', m.start + .5, { amp: .4 }); ticks(m.start + .6, 10, 2500); ev('thump', tIx + .2, { amp: .4 });
  return t => { hd(t); typeIn(q, 'reflex-ia.com/blog/gamma-app-avis-outil-presentation-ia-2026/', t, m.start + .6, tIx - .1); glisse(st, t, tIx, 0, 120);
    cur.upd(t, 1); clk(t); PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.1 }, { t: m.end, x: 540, y: 455, z: 1.11 }]); };
});

/* ----- 4 — la Search Console donne le nombre, pas la cause ; à la main : une URL à la fois ; Claude Code lit le code ----- */
scene('console', ['Le nombre, pas la cause', 'Claude Code lit le code', 'Des causes bêtes'], (root, m) => {
  const c1 = S(m, 'c1'), c2 = S(m, 'c2'), tBe = wt(c2, 'betes') - .3;
  const hd = titres(root, [['Le nombre, pas la ' + kc('cause', R1), c1.start - .1], [kc('Claude Code') + ' lit le code', c2.start - .1], ['Des causes ' + kc('bêtes'), tBe]]);
  const PL = plateau(root), W = PL.w, g = gsc1(W, 90, 0, 900, 880, 'Pourquoi ces pages ne sont pas indexées');
  const RS = ['Introuvable (404)', 'Autre page avec balise canonique correcte', 'Explorée, actuellement non indexée', 'Page avec redirection'];
  const rows = RS.map((r, i) => { const e = bx(g, 30, 210 + i * 120, 840, 104, 'border-radius:16px;background:#F8F9FA'); ui(e, r, 26, 0, 640, 104, 'font:700 30px/1.15 Arial,sans-serif;color:#202124;white-space:normal'); ui(e, '?', 700, 0, 110, 104, `justify-content:center;font:900 52px/1 Arial,sans-serif;color:${R1}`); return e; });
  const man = sticker(g, 'À la main : une URL à la fois', 120, 720, 660, 36);
  const { T, line } = term1(W, 90, 1000, 900, 880), pr = line(110, '', '#F0EEE6', 28);
  const FL = ['astro.config.mjs', 'src/pages/[categorie].astro', 'scripts/build-search-index.mjs', 'public/_redirects', 'src/components/Sidebar.astro'].map((f, i) => line(190 + i * 70, `<span style="color:#9AD1FF">●</span> Lit ${f}`));
  const fin = line(560, '<span style="color:#5BD68F">✓</span> 5 causes trouvées dans le code', '#5BD68F', 30);
  const tT = c2.start, tF = tT + 1.0;
  ev('whoosh', m.start + .2, { dur: .4 }); RS.forEach((_, i) => ev('pop', m.start + .4 + i * .25, { amp: .25 })); ev('thump', wt(c1, 'cause'), { amp: .4 }); ev('whoosh', tT - .2, { dur: .6 }); ticks(tT + .2, 8, 2500); FL.forEach((_, i) => ev('tick', tF + i * .3, { f: 2600, amp: .3 })); ev('ding', tBe, { f: 1568 });
  return t => { hd(t); rows.forEach((e, i) => glisse(e, t, m.start + .4 + i * .25, 80, 0)); stickerUpd(man, t, wt(c1, 'cause') + .3);
    typeIn(pr, '> Lis le code : pourquoi Google n\'indexe pas ?', t, tT + .2, tF - .1); FL.forEach((e, i) => glisse(e, t, tF + i * .3, 40, 0, .3)); glisse(fin, t, tBe, 40, 0);
    PL.cam(t, [{ t: m.start, x: 540, y: 440, z: 1.1 }, { t: tT - .3, x: 540, y: 440, z: 1.1 }, { t: tT + .4, x: 540, y: 1440, z: 1.1 }, { t: m.end, x: 540, y: 1445, z: 1.11 }]); };
});
