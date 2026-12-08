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
  const n = ui(g, '0', 0, 190, 900, 260, `justify-content:center;font:900 240px/1 Arial,sans-serif;color:${R1};letter-spacing:-.04em;white-space:nowrap`);
  const art = bx(g, 60, 470, 780, 390, 'border-radius:24px;background:#F1F0F6'); ui(art, '132', 30, 14, 200, 90, `font:900 80px/1 var(--font);color:${V1};white-space:nowrap`); ui(art, 'articles sur le blog', 200, 14, 560, 90, 'font:800 38px/1.1 var(--font);color:#3D3D52;white-space:nowrap');
  crop1(art, CMP[0], CMP[1], CMP[2], 0, 500, 1280, 380, 20, 120, 740, 'box-shadow:none;border-radius:14px');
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
  const fin = line(560, 'Causes trouvées dans le code', '#5BD68F', 32);
  const tT = c2.start, tF = tT + 1.0;
  ev('whoosh', m.start + .2, { dur: .4 }); RS.forEach((_, i) => ev('pop', m.start + .4 + i * .25, { amp: .25 })); ev('thump', wt(c1, 'cause'), { amp: .4 }); ev('whoosh', tT - .2, { dur: .6 }); ticks(tT + .2, 8, 2500); FL.forEach((_, i) => ev('tick', tF + i * .3, { f: 2600, amp: .3 })); ev('ding', tBe, { f: 1568 });
  return t => { hd(t); rows.forEach((e, i) => glisse(e, t, m.start + .4 + i * .25, 80, 0)); stickerUpd(man, t, wt(c1, 'cause') + .3);
    typeIn(pr, '> Lis le code : pourquoi Google n\'indexe pas ?', t, tT + .2, tF - .1); FL.forEach((e, i) => glisse(e, t, tF + i * .3, 40, 0, .3)); glisse(fin, t, tBe, 40, 0);
    PL.cam(t, [{ t: m.start, x: 540, y: 440, z: 1.1 }, { t: tT - .3, x: 540, y: 440, z: 1.1 }, { t: tT + .4, x: 540, y: 1440, z: 1.1 }, { t: m.end, x: 540, y: 1445, z: 1.11 }]); };
});

/* ----- 5 — le slash : la même vraie page sous deux adresses → un doublon ----- */
scene('slash', ['Une page, deux adresses', 'Pour Google : un doublon'], (root, m) => {
  const a1 = S(m, 'a1'), tSl = wt(a1, 'slash') - .2, tSa = wt(a1, 'sans') - .2, tDb = wt(a1, 'doublon') - .3;
  const hd = titres(root, [['Une page, ' + kc('deux adresses'), a1.start - .1], ['Pour Google : un ' + kc('doublon', R1), tDb]]);
  const PL = plateau(root), W = PL.w;
  const card = (y, url) => { const c = carte(W, 90, y, 900, 440); const ub = bx(c, 24, 20, 852, 70, 'border-radius:35px;background:#F1F3F4;border:2px solid #DADCE0'); const u = ui(ub, url, 28, 0, 800, 70, 'font:700 32px/1 Arial,sans-serif;color:#202124;white-space:nowrap');
    const sh = crop1(c, ...CMP, 0, 0, 1280, 450, 24, 110, 852, 'box-shadow:none;border-radius:12px'); return { c, u }; };
  const A = card(0, 'reflex-ia.com/comparatifs/'), B = card(480, 'reflex-ia.com/comparatifs');
  const hA = halo(W, 90 + 24 + 28 + 388, 20 + 14, 22, 42, G1), hB = halo(W, 90 + 24 + 28 + 360, 480 + 20 + 14, 40, 42, R1);
  const eq = sticker(W, 'Doublon', 330, 420, 420, 44);
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 700 }, { t: tSl, x: 520, y: 60 }, { t: tSa, x: 520, y: 540 }, { t: m.end, x: 640, y: 760 }]);
  ev('whoosh', m.start + .2, { dur: .4 }); ev('pop', tSl + .2, { amp: .4 }); ev('pop', tSa + .2, { amp: .4 }); ev('thump', tDb + .2, { amp: .5 });
  return t => { hd(t); glisse(A.c, t, m.start + .1, -160, 0); glisse(B.c, t, tSa - .4, 160, 0); haloUpd(hA, t, tSl + .1); haloUpd(hB, t, tSa + .1); stickerUpd(eq, t, tDb + .1); cur.upd(t, 1);
    PL.cam(t, [{ t: m.start, x: 540, y: 220, z: 1.25 }, { t: tSl - .2, x: 540, y: 220, z: 1.25 }, { t: tSa, x: 540, y: 460, z: 1.08 }, { t: m.end, x: 540, y: 462, z: 1.09 }]); };
});

/* ----- 6 — les filtres du menu : le vrai menu, chaque clic fabriquait une URL ?f= ; 66 rangées en doublon ----- */
scene('filtres', ['Les filtres du menu', '66 doublons'], (root, m) => {
  const f1 = S(m, 'f1'), tFa = wt(f1, 'fausses') - .3, t66 = wt(f1, 'soixante') - .3;
  const hd = titres(root, [['Les ' + kc('filtres') + ' du menu', f1.start - .1], [kc('66', R1) + ' doublons', t66]]);
  const PL = plateau(root), W = PL.w, mn = crop1(W, ...MENU, 230, 60, 900, 440, 90, 0, 900);
  const IT = ['Automatisation & agents', 'Rédaction & SEO', 'Prospection & CRM', 'Productivité & organisation', 'Assistants IA', 'Image & vidéo'];
  const lst = carte(W, 90, 470, 900, 470, 'background:#16161E'); ui(lst, 'Pages fabriquées', 30, 16, 600, 50, `font:800 30px/1 var(--font);color:#F0EEE6;white-space:nowrap`); recon(lst, 640, 22);
  const rows = IT.map((it, i) => ui(lst, '/comparatifs/?f=' + encodeURIComponent(it).replace(/%20/g, '%20'), 30, 80 + i * 62, 840, 56, `font:600 24px/1 ${MONO1};color:#FFB547;white-space:nowrap;overflow:hidden`));
  const g = gsc1(W, 90, 1040, 900, 800, 'Autre page avec balise canonique correcte'); const n = ui(g, '0', 0, 240, 900, 420, `justify-content:center;font:900 360px/1 Arial,sans-serif;color:${R1};white-space:nowrap`);
  const pos = i => mn.at(285 + 60, 157 + i * 42.5);
  const cur = makeCursor(W, [{ t: m.start, x: 800, y: 300 }, ...IT.map((_, i) => { const [x, y] = pos(i); return { t: m.start + .4 + i * .45, x, y }; }), { t: t66, x: 600, y: 900 }]);
  const clk = makeClicks(W, cur, IT.map((_, i) => m.start + .4 + i * .45));
  IT.forEach((_, i) => ev('pop', m.start + .4 + i * .45, { amp: .3 })); ev('whoosh', t66 - .2, { dur: .6 }); ticks(t66 + .2, 10, 2600); ev('thump', t66 + 1.0, { amp: .5 });
  return t => { hd(t); rows.forEach((e, i) => glisse(e, t, m.start + .45 + i * .45, 60, 0, .3)); n.textContent = String(Math.round(66 * io(P(t, t66 + .2, 1.0)))); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 470, z: 1.06 }, { t: t66 - .3, x: 540, y: 470, z: 1.06 }, { t: t66 + .4, x: 540, y: 1440, z: 1.12 }, { t: m.end, x: 540, y: 1442, z: 1.13 }]); };
});

/* ----- 7 — le fichier qui change de nom : search-index.<hash>.json, la vraie page 404 du site ----- */
scene('fichier', ['Un fichier change de nom', 'Erreur 404'], (root, m) => {
  const n1 = S(m, 'n1'), t404 = wt(n1, 'erreur') - .3;
  const hd = titres(root, [['Un fichier ' + kc('change de nom'), n1.start - .1], ['Erreur ' + kc('404', R1), t404]]);
  const PL = plateau(root), W = PL.w, { T, line } = term1(W, 90, 0, 900, 560);
  const L = [['Mise en ligne 1', 'search-index.<span style="color:#FFB547">3f9a…</span>.json'], ['Mise en ligne 2', 'search-index.<span style="color:#FFB547">b71e…</span>.json'], ['Mise en ligne 3', 'search-index.<span style="color:#FFB547">c02d…</span>.json']].map(([a, b], i) => ({ a: line(110 + i * 130, a, '#8C8FA8', 24), b: line(150 + i * 130, b, '#E6E6F0', 30) }));
  ui(T, 'Noms d\'exemple', 640, 500, 230, 40, 'justify-content:flex-end;font:600 20px/1 var(--font);color:#8C8FA8;white-space:nowrap');
  const pg = crop1(W, ...P404, 0, 0, 640, 300, 90, 680, 900);
  const bot = sticker(W, 'Google cherche l\'ancien nom', 170, 572, 740, 36);
  ev('whoosh', m.start + .2, { dur: .4 }); L.forEach((_, i) => ev('pop', m.start + .4 + i * .7, { amp: .35 })); ev('thump', t404 + .2, { amp: .5 });
  return t => { hd(t); L.forEach(({ a, b }, i) => { glisse(a, t, m.start + .4 + i * .7, 40, 0, .3); glisse(b, t, m.start + .5 + i * .7, 40, 0, .3); });
    glisse(pg.b, t, t404 - .4, 0, 200); stickerUpd(bot, t, t404 - .6);
    PL.cam(t, [{ t: m.start, x: 540, y: 290, z: 1.12 }, { t: t404 - .5, x: 540, y: 300, z: 1.12 }, { t: t404 + .2, x: 540, y: 640, z: 1.05 }, { t: m.end, x: 540, y: 642, z: 1.06 }]); };
});

/* ----- 8 — 9 articles vus mais pas indexés → le vrai bloc « À lire aussi » dans la sidebar ----- */
const NEUF = ['Gamma App vs Canva : avis, prix et présentations IA', 'Notion AI, Coda AI ou Craft : quel outil de productivité', 'Créer un ebook avec l\'IA', 'n8n vs Zapier vs Make : le guide complet', 'Writesonic 2026 : mon test complet', 'Automatiser la transcription d\'appels avec Zapier', 'Claude Code : publier un article SEO en 5 minutes', 'Top 21 des LLM (2026)', 'ManyChat vs Chatfuel (2026)'];
scene('articles', ['9 articles oubliés', 'J\'ai ajouté des liens'], (root, m) => {
  const m1 = S(m, 'm1'), tLi = wt(m1, 'liens') - .6;
  const hd = titres(root, [[kc('9') + ' articles oubliés', m1.start - .1], ['J\'ai ajouté des ' + kc('liens', G1), tLi]]);
  const PL = plateau(root), W = PL.w, lst = carte(W, 90, 0, 900, 900); ui(lst, 'Explorées, actuellement non indexées', 30, 20, 840, 60, 'font:800 32px/1 Arial,sans-serif;color:#202124;white-space:nowrap'); recon(lst, 640, 820);
  const rows = NEUF.map((n, i) => { const r = bx(lst, 30, 100 + i * 78, 840, 68, 'border-radius:14px;background:#F8F9FA'); ui(r, n, 22, 0, 800, 68, 'font:700 27px/1 var(--font);color:#202124;white-space:nowrap;overflow:hidden'); return r; });
  const ar = crop1(W, ...ART, 940, 1250, 300, 330, 1180, 0, 900);
  const [hx, hy] = ar.at(963, 1300), hl = halo(W, hx, hy, 255 * ar.k, 150 * ar.k, G1);
  ev('whoosh', m.start + .2, { dur: .4 }); NEUF.forEach((_, i) => ev('tick', m.start + .3 + i * .18, { f: 2600, amp: .25 })); ev('whoosh', tLi - .1, { dur: .6 }); ev('ding', tLi + .6, { f: 1568 });
  return t => { hd(t); rows.forEach((r, i) => glisse(r, t, m.start + .3 + i * .18, 60, 0, .3)); haloUpd(hl, t, tLi + .5);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.08 }, { t: tLi - .2, x: 540, y: 450, z: 1.08 }, { t: tLi + .5, x: 1630, y: 520, z: 1.0 }, { t: m.end, x: 1630, y: 525, z: 1.02 }]); };
});

/* ----- 9 — 5 corrections, 1 commit chacun (les vrais commits) ----- */
const COMMITS = [['2a245cd', 'slash final partout'], ['7fc1a81', 'filtres en hash (#f=)'], ['bde19d5', 'index de recherche à nom stable'], ['6aa0dc4', 'redirections en une seule étape'], ['91f392e', 'maillage des 9 articles']];
scene('corrections', ['5 corrections, 5 commits', '23 minutes'], (root, m) => {
  const r1 = S(m, 'r1'), tMi = wt(r1, 'minutes') - .6;
  const hd = titres(root, [[kc('5') + ' corrections, ' + kc('5') + ' commits', r1.start - .1], [kc('23') + ' minutes', tMi]]);
  const PL = plateau(root), W = PL.w, { T, line } = term1(W, 90, 0, 900, 900), pr = line(110, '', '#F0EEE6', 28);
  const rows = COMMITS.map(([h, msg], i) => line(190 + i * 110, `<span style="color:#FFB547">${h}</span> SEO : ${msg}`, '#E6E6F0', 27));
  const clock = pastille(W, '≈ 23 minutes', 240, 940, 600, V1, 40);
  ev('whoosh', m.start + .1, { dur: .4 }); ticks(m.start + .2, 6, 2500); COMMITS.forEach((_, i) => ev('pop', m.start + .7 + i * .3, { amp: .3 })); ev('ding', tMi + .2, { f: 1568 });
  return t => { hd(t); typeIn(pr, '$ git log --oneline', t, m.start + .2, m.start + .6); rows.forEach((e, i) => glisse(e, t, m.start + .7 + i * .3, 40, 0, .3)); pastilleUpd(clock, t, tMi);
    PL.cam(t, [{ t: m.start, x: 540, y: 470, z: 1.05 }, { t: tMi, x: 540, y: 480, z: 1.05 }, { t: m.end, x: 540, y: 560, z: 1.0 }]); };
});

/* ----- 10 — avant / après : les 4 mesures (comptages du build, RECAP.md) ----- */
const MES = [['r2', 'cent', 140, 0, 'adresses à corriger'], ['r2', 'vingt', 23, 0, 'liens de filtres'], ['r2', 'fichier', 1, 0, 'fichier qui change de nom'], ['r3', 'vingt', 0, 27, 'liens vers les articles oubliés']];
scene('avantapres', ['Avant, après'], (root, m) => {
  const r2 = S(m, 'r2'), r3 = S(m, 'r3');
  const hd = titres(root, [['Avant, ' + kc('après', G1), r2.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const rows = MES.map(([sid, key, a, b, lab], i) => { const s = S(m, sid), at = Math.max(s.start, wt(s, key, sid === 'r2' && key === 'vingt' ? 0 : 0) - .2); const c = carte(W, 90, i * 230, 900, 210);
    const v = ui(c, String(a), 30, 10, 380, 130, `font:900 120px/1 var(--font);color:${b > a ? G1 : R1};white-space:nowrap`); ui(c, '→', 400, 10, 100, 130, 'justify-content:center;font:900 90px/1 var(--font);color:#8C8FA8');
    const w2 = ui(c, String(b), 520, 10, 350, 130, `font:900 120px/1 var(--font);color:${G1};white-space:nowrap`); ui(c, lab, 30, 150, 840, 50, 'font:800 34px/1 var(--font);color:#3D3D52;white-space:nowrap');
    return { c, w2, a, b, at }; });
  rows.forEach(({ at }) => { ev('whoosh', at, { dur: .3 }); ev('ding', at + .8, { f: 1318 }); });
  return t => { hd(t); rows.forEach(({ c, w2, a, b, at }) => { glisse(c, t, at, 0, 100); const q = io(P(t, at + .4, .6)); w2.textContent = String(Math.round(lerp(a, b, q))); });
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.05 }, { t: m.end, x: 540, y: 455, z: 1.06 }]); };
});

/* ----- 11 — côté site : corrigé et vérifié (vrai robots.txt, build vert) ; côté Google : le 8 décembre, objectif 155 à 160 ----- */
scene('resultat', ['Côté site : vérifié', 'Côté Google : le 8 décembre', 'En ligne : reflex-ia.com'], (root, m) => {
  const z1 = S(m, 'z1'), z2 = S(m, 'z2'), tOb = wt(z2, 'objectif') - .3;
  const hd = titres(root, [['Côté site : ' + kc('vérifié', G1), z1.start - .1], ['Côté Google : le ' + kc('8 décembre'), z2.start - .1]]);
  const PL = plateau(root), W = PL.w, { T, line } = term1(W, 90, 0, 900, 600);
  const live = crop1(W, CMPF[0], CMPF[1], CMPF[2], 0, 0, 1280, 300, 90, 700, 900), pl = pastille(W, 'En ligne : reflex-ia.com', 90, 618, 440, G1, 28);
  const RB = ['User-agent: *', 'Allow: /', 'Disallow: /*?f=', 'Disallow: /search-index*.json', '', 'Sitemap: https://reflex-ia.com/sitemap-index.xml'];
  const pr = line(110, '', '#F0EEE6', 28), rb = RB.map((l, i) => line(180 + i * 56, l, '#9AD1FF', 26));
  const bv = line(530, 'npm run build : vert, 164 pages', '#5BD68F', 32);
  const g = gsc1(W, 90, 980, 900, 860, 'Objectif'); const cal = bx(g, 30, 200, 840, 220, 'border-radius:22px;background:#F1F0F6'); ui(cal, 'Réponse de Google', 30, 20, 780, 60, 'font:800 36px/1 var(--font);color:#3D3D52;white-space:nowrap'); ui(cal, 'le 8 décembre', 30, 100, 780, 100, `font:900 80px/1 var(--font);color:${V1};white-space:nowrap`);
  const ob = bx(g, 30, 460, 840, 340, 'border-radius:22px;background:#E6F6EE'); ui(ob, '155 à 160', 0, 40, 840, 180, `justify-content:center;font:900 150px/1 var(--font);color:${G1};white-space:nowrap`); ui(ob, 'pages indexées visées', 0, 240, 840, 60, 'justify-content:center;font:800 38px/1 var(--font);color:#3D3D52;white-space:nowrap');
  ev('whoosh', m.start + .1, { dur: .4 }); ticks(m.start + .1, 6, 2500); RB.forEach((_, i) => ev('tick', m.start + .5 + i * .1, { f: 2600, amp: .25 })); ev('ding', m.start + 1.1, { f: 1318 }); ev('pop', m.start + 1.3, { amp: .35 }); ev('whoosh', z2.start - .2, { dur: .6 }); ev('ding', tOb + .4, { f: 1568 });
  return t => { hd(t); typeIn(pr, '$ cat robots.txt', t, m.start + .1, m.start + .45); rb.forEach((e, i) => glisse(e, t, m.start + .5 + i * .1, 30, 0, .25)); glisse(bv, t, m.start + 1.0, 30, 0); pastilleUpd(pl, t, m.start + 1.2); glisse(live.b, t, m.start + 1.3, 0, 80); glisse(ob, t, tOb, 0, 100);
    PL.cam(t, [{ t: m.start, x: 540, y: 455, z: 1.08 }, { t: z2.start + .2, x: 540, y: 460, z: 1.08 }, { t: z2.start + .9, x: 540, y: 1410, z: 1.1 }, { t: m.end, x: 540, y: 1395, z: 1.11 }]); };
});

/* ----- 12 — la méthode complète : on tape reflex-ia.com, la vraie page s'ouvre ----- */
scene('cta', ['La méthode complète', 'reflex-ia.com'], (root, m) => {
  const k1 = S(m, 'k1'), tUrl = wt(k1, 'reflex') - .3;
  const hd = titres(root, [['La méthode ' + kc('complète'), k1.start - .1], [kc('reflex-ia.com'), tUrl]]);
  const PL = plateau(root), W = PL.w, c = carte(W, 90, 0, 900, 900);
  const ub = bx(c, 24, 20, 852, 76, 'border-radius:38px;background:#F1F3F4;border:2px solid #DADCE0'), u = ui(ub, '', 30, 0, 800, 76, 'font:700 36px/1 Arial,sans-serif;color:#202124;white-space:nowrap');
  const pg = crop1(c, ...CMP, 0, 0, 1280, 900, 24, 120, 852, 'box-shadow:none;border-radius:12px');
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 600 }, { t: m.start + .4, x: 400, y: 60 }, { t: m.end, x: 460, y: 500 }]), clk = makeClicks(W, cur, [m.start + .4]);
  ev('pop', m.start + .4, { amp: .4 }); ticks(tUrl, 8, 2500); ev('whoosh', tUrl + 1.0, { dur: .5 }); ev('ding', tUrl + 1.3, { f: 1568 });
  return t => { hd(t); typeIn(u, 'reflex-ia.com', t, tUrl, tUrl + .8); glisse(pg.b, t, tUrl + 1.0, 0, 120); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.05 }, { t: m.end, x: 540, y: 455, z: 1.07 }]); };
});
