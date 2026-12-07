/* ===== reel n°6 v6 « Mon site tourne à 0 € » — style caméra validé sur le n°2 v6b (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026).
   Un plateau par scène, la caméra va chercher ce que dit la voix, glissements ; titre court par idée ; sous-titres gardés.
   Vrai : pages du site Reflex IA (build local du 27/11/2026, 1 280 px ramenés à 1 000 px ; positions dans pages.json / pages-f.json),
   chartes « océan » et « forêt » (builds de démonstration, non publiés), noms de fichiers du dépôt, 132 articles dans src/content/blog.
   Reconstitué : GitHub, Cloudflare Pages, terminal Claude Code, Instagram, cartes « autres moyens » (étiquetés). ===== */
OUV.pillY = 1330;
const Q6BG = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['site', 'stack', 'code', 'pages', 'charte', 'masse'].forEach(k => ORIG[k] = Q6BG);
const Q6K = 0.78125, Q6M = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace", Q6V = '#6C5CE7', Q6G = '#19A974', Q6R = '#E5383B';
const q6pc = k => `assets/pc/${k}.jpg`;
const q6tag = (p, text, x, y, w = 300) => ui(p, text, x, y, w, 36, 'justify-content:center;border-radius:18px;background:rgba(15,16,32,.08);font:700 20px/1 var(--font);color:#6A6B80;white-space:nowrap');
/* terminal Claude Code (reconstitution) posé dans le monde */
function q6term(W, x, y, w, h) {
  const T = carte(W, x, y, w, h, 'background:#16161E;overflow:hidden');
  logoAt(T, 'claude', 24, 18, 44); ui(T, 'Claude Code', 82, 14, 400, 52, `font:700 30px/1 ${Q6M};color:#F0EEE6;white-space:nowrap`); recon(T, w - 250, 22);
  bx(T, 0, 76, w, 2, 'background:#2C2C3A');
  const line = (yy, html, col = '#E6E6F0', fs = 30) => ui(T, html, 30, yy, w - 60, 52, `font:600 ${fs}px/1.2 ${Q6M};color:${col};white-space:pre`);
  return { T, line };
}
const q6ok = s => `<span style="color:#5BD68F">${s}</span>`, q6bl = s => `<span style="color:#9AD1FF">${s}</span>`;
const q6show = (e, t, a) => { const p = P(t, a, .25); e.style.opacity = cl(p * 3); e.style.transform = `translateX(${((1 - eo(p)) * 30).toFixed(1)}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques (t1, t2) ----- */
scene('intro', [], introCover);

/* ----- 1 — le site : la vraie accueil (zoom sur le titre), un vrai article (zoom sur l'encadré), puis les autres moyens qui s'effacent ----- */
scene('site', ['Les meilleurs outils IA', 'Avec leurs vraies limites', 'D\'autres moyens ?', 'Celui-ci va plus vite'], (root, m) => {
  const a1 = S(m, 'a1'), v1 = S(m, 'v1'), tOu = wt(a1, 'outils') - .2, tLi = wt(a1, 'limites') - .4, tMo = v1.start, tCe = wt(v1, 'celui') - .15;
  const hd = titres(root, [['Les meilleurs ' + kc('outils IA'), a1.start - .1], ['Avec leurs ' + kc('vraies limites'), tLi], [kc('D\'autres moyens') + ' ?', tMo - .1], ['Celui-ci va ' + kc('plus vite'), tCe]]);
  const PL = plateau(root), W = PL.w;
  const home = capture(W, q6pc('home'), 40, 0, 1000, 1000, 2481), art = capture(W, q6pc('article'), 1240, 0, 1000, 1000, 5000);
  const hX = 40 + 72 * Q6K, hY = 162 * Q6K, hW = 584 * Q6K, hH = 155 * Q6K, hH1 = halo(W, hX, hY, hW, hH, Q6V);
  const cX = 1240 + 120, cY = 878, hCa = halo(W, cX, cY, 500, 150, Q6V);
  /* autres moyens (noms seulement, contenu gris, aucune affirmation) */
  const OTH = ['Page à la main', 'Wix', 'WordPress'], oc = OTH.map((n, i) => { const c = carte(W, 2485 + i * 350, 200, 330, 800); ui(c, n, 24, 24, 290, 100, 'font:900 40px/1.1 var(--font);color:#3D3D52;white-space:normal');
    [[24, 150, 280, 26], [24, 196, 230, 26], [24, 260, 280, 220], [24, 510, 280, 26], [24, 556, 200, 26], [24, 620, 280, 140]].forEach(([x, y, w, h]) => bx(c, x, y, w, h, 'border-radius:10px;background:#ECEAF3')); return c; });
  const mine = capture(W, q6pc('home'), 2500, 1100, 1000, 1000, 2481);
  const stk = sticker(W, 'Plus vite', 2850, 1960, 360, 46);
  ev('whoosh', tOu, { dur: .4 }); ev('ding', tOu + .5, { f: 1318 }); ev('whoosh', tLi, { dur: .6 }); ev('ding', tLi + .7, { f: 1318 }); ev('whoosh', tMo, { dur: .6 }); [0, 1, 2].forEach(i => ev('pop', tMo + .3 + i * .2, { amp: .3 })); ev('whoosh', tCe, { dur: .5 }); ev('ding', tCe + .6, { f: 1568 });
  return t => { hd(t); haloUpd(hH1, t, tOu + .3, tLi); haloUpd(hCa, t, tLi + .6, tMo);
    oc.forEach((c, i) => { glisse(c, t, tMo + .3 + i * .2, 0, 120); if (t >= tCe) { const q = io(P(t, tCe + i * .08, .5)); c.style.transform = `translate(0px,${(q * 700).toFixed(1)}px) rotate(${(q * (i - 1) * 8).toFixed(1)}deg)`; c.style.opacity = 1 - q; } });
    glisse(mine.b, t, tCe + .3, 0, 200); stickerUpd(stk, t, tCe + .6);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: tOu - .2, x: 540, y: 480, z: 1.0 }, { t: tOu + .4, x: hX + hW / 2, y: hY + hH / 2 + 40, z: 2.1 }, { t: tLi, x: hX + hW / 2, y: hY + hH / 2 + 40, z: 2.1 },
      { t: tLi + .7, x: cX + 250, y: cY + 75, z: 1.95 }, { t: tMo - .1, x: cX + 250, y: cY + 75, z: 1.95 }, { t: tMo + .6, x: 3000, y: 600, z: .95 }, { t: tCe + .2, x: 3000, y: 600, z: .95 }, { t: tCe + .9, x: 3000, y: 1550, z: 1.0 }, { t: m.end, x: 3000, y: 1560, z: 1.0 }]); };
});

/* ----- 2 — le stack minimum : les 3 outils, puis on descend : dépôt GitHub (fichiers réels), Cloudflare (mise en ligne, clic), Astro (les vraies pages) ----- */
const Q6F = ['AGENT', 'AUTOMATION', 'CONTENT', 'functions', 'public', 'scripts', 'src / content / blog', 'astro.config.mjs', 'package.json'];
scene('stack', ['Le stack minimum', 'GitHub héberge le code', 'Cloudflare : en ligne, tout seul', 'Astro crée les pages'], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), s3 = S(m, 's3'), s4 = S(m, 's4');
  const hd = titres(root, [['Le stack ' + kc('minimum'), s1.start - .1], [kc('GitHub') + ' héberge le code', s2.start - .1], ['Cloudflare : ' + kc('en ligne, tout seul'), s3.start - .1], [kc('Astro') + ' crée les pages', s4.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const TL = [['github', 'GitHub'], ['cloudflare', 'Cloudflare'], ['astro', 'Astro']].map(([lg, n], i) => { const c = carte(W, 40 + i * 345, -400, 310, 800); logoAt(c, lg, 45, 200, 220); ui(c, n, 0, 470, 310, 70, 'justify-content:center;font:900 42px/1 var(--font);white-space:nowrap'); return c; });
  /* GitHub (reconstitution, noms de fichiers réels) */
  const G = carte(W, 40, 460, 1000, 820); logoAt(G, 'github', 26, 22, 56); ui(G, 'harimalal / reflex-ia', 100, 18, 560, 64, 'font:800 34px/1 var(--font);white-space:nowrap'); recon(G, 740, 34);
  const gr = Q6F.map((f, i) => { const r = bx(G, 20, 110 + i * 76, 960, 68, `border-radius:10px;background:${i % 2 ? '#fff' : '#F6F8FA'}`); if (i !== 6) ui(r, f, 22, 0, 800, 68, `font:600 34px/1 ${Q6M};color:#24292F;white-space:nowrap`); return r; });
  const blog = bx(G, 14, 110 + 6 * 76 - 4, 972, 76, 'border-radius:12px;background:#DDF4FF;border:3px solid #54AEFF'); ui(blog, 'src / content / blog · 132 articles', 22, 0, 930, 76, `font:800 34px/1 ${Q6M};color:#0969DA;white-space:nowrap`);
  /* Cloudflare Pages (reconstitution, sans chiffre) */
  const CF = carte(W, 40, 1400, 1000, 800); logoAt(CF, 'cloudflare', 26, 20, 64); ui(CF, 'Pages · reflex-ia', 110, 20, 520, 64, 'font:800 34px/1 var(--font);white-space:nowrap'); recon(CF, 740, 34);
  const dep = bx(CF, 26, 130, 948, 130, 'border-radius:16px;border:2px solid #E4E2EE;background:#FAFAFC'); ui(dep, 'Production · branche main', 28, 0, 600, 130, 'font:800 36px/1 var(--font);white-space:nowrap');
  const stt = ui(dep, 'En cours…', 600, 0, 320, 130, 'justify-content:flex-end;font:900 40px/1 var(--font);color:#E5A800;white-space:nowrap');
  const prv = capture(CF, q6pc('home'), 26, 290, 600, 1000, 2481); prv.b.style.height = '480px'; prv.b.querySelector('img').style.objectFit = 'cover'; prv.b.querySelector('img').style.objectPosition = 'top';
  const btn = ui(CF, 'Voir le site', 650, 470, 324, 96, 'justify-content:center;border-radius:16px;background:#F38020;font:800 36px/1 var(--font);color:#fff;white-space:nowrap');
  const live = capture(W, q6pc('home'), 40, 2320, 1000, 1000, 2481);
  /* Astro : les vraies pages, entières */
  const PGS = [['home', 2481], ['article', 5000], ['comparatifs', 3281], ['guides', 2928]]; let xx = 2140; const AH = 1000;
  const th = PGS.map(([k, h]) => { const w = Math.round(1000 / h * AH), c = capture(W, q6pc(k), xx, 2320, w, 1000, h); xx += w + 20; return c; });
  const md = carte(W, 1100, 2320, 1000, 800); ui(md, 'src / content / blog', 36, 30, 900, 70, `font:800 40px/1 ${Q6M};white-space:nowrap`); ['blog_2026-09-23_runway-vs-kling….md', 'blog_2026-08-07_make-vs-n8n….md', 'compare_2026-10-01_app-builders….md', 'blog_2026-09-17_make-ai-agents….md', '… 132 articles'].forEach((f, i) => ui(md, f, 36, 140 + i * 120, 930, 80, `font:600 34px/1 ${Q6M};color:#3D3D52;white-space:nowrap`));
  const arr = bx(W, 2100, 2690, 40, 60, ''); arr.innerHTML = '<svg viewBox="0 0 100 60" width="100%" height="100%"><path d="M5 30h80M65 10l22 20-22 20" fill="none" stroke="#6C5CE7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const tSrc = wt(s2, 'code') - .2, tOn = wt(s3, 'ligne') - .3, tBtn = tOn + .5;
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 300 }, { t: tSrc - .3, x: 420, y: 1062 }, { t: tSrc + .1, x: 420, y: 1062 }, { t: tBtn - .3, x: 852, y: 1918 }, { t: tBtn + .1, x: 852, y: 1918 }, { t: m.end, x: 600, y: 2800 }]);
  const clk = makeClicks(W, cur, [tSrc, tBtn]);
  TL.forEach((_, i) => ev('pop', s1.start + .2 + i * .25, { amp: .35 })); ev('whoosh', s2.start, { dur: .6 }); ev('pop', tSrc, { amp: .4 }); ev('whoosh', s3.start, { dur: .6 }); ev('ding', tOn, { f: 1568 }); ev('pop', tBtn, { amp: .4 }); ev('whoosh', tBtn + .2, { dur: .6 }); ev('whoosh', s4.start, { dur: .7 }); th.forEach((_, i) => ev('pop', s4.start + 1.5 + i * .2, { amp: .3 }));
  return t => { hd(t); TL.forEach((c, i) => glisse(c, t, s1.start + .2 + i * .25, 0, 140)); gr.forEach((r, i) => glisse(r, t, s2.start + .1 + i * .05, 40, 0, .3)); glisse(blog, t, s2.start + .4, 40, 0, .3); blog.style.boxShadow = t >= tSrc && t < tSrc + .8 ? '0 0 0 8px rgba(84,174,255,.35)' : 'none';
    const ok = t >= tOn; stt.textContent = ok ? 'Succès' : 'En cours…'; stt.style.color = ok ? Q6G : '#E5A800'; btn.style.transform = `scale(${(1 - .06 * Math.sin(Math.PI * P(t, tBtn - .05, .2))).toFixed(3)})`;
    glisse(live.b, t, tBtn + .2, 0, 160); glisse(md, t, s4.start + .2, 200, 0); arr.style.opacity = cl(P(t, s4.start + 1.2, .3) * 3); th.forEach((c, i) => glisse(c.b, t, s4.start + 1.5 + i * .2, 160, 0));
    PL.cam(t, [{ t: m.start, x: 540, y: 0, z: 1 }, { t: s2.start - .1, x: 540, y: 0, z: 1 }, { t: s2.start + .5, x: 540, y: 870, z: 1 }, { t: tSrc + .1, x: 540, y: 870, z: 1 }, { t: tSrc + .5, x: 540, y: 1060, z: 1.1 }, { t: s3.start, x: 540, y: 1060, z: 1.1 },
      { t: s3.start + .6, x: 540, y: 1800, z: 1 }, { t: tBtn + .1, x: 540, y: 1800, z: 1 }, { t: tBtn + .9, x: 540, y: 2820, z: 1 }, { t: s4.start, x: 540, y: 2820, z: 1 }, { t: s4.start + .6, x: 1600, y: 2720, z: 1 }, { t: s4.start + 1.4, x: 1600, y: 2720, z: 1 }, { t: s4.start + 2.2, x: 2795, y: 2820, z: .75 }, { t: m.end, x: 2795, y: 2820, z: .76 }]);
    cur.upd(t, t > s2.start - .2 && t < s4.start ? 1 : 0); clk(t); };
});

/* ----- 3 — Claude Code pilote : la demande se tape en français, la vraie page change de charte (build de démonstration) ----- */
scene('code', ['Claude Code pilote tout', 'Je lui parle', '0 ligne de code'], (root, m) => {
  const n1 = S(m, 'n1'), tPa = wt(n1, 'parle') - .3, tZe = wt(n1, 'ligne') - .45;
  const hd = titres(root, [[kc('Claude Code') + ' pilote tout', n1.start - .1], ['Je lui ' + kc('parle'), tPa], [kc('0 ligne') + ' de code', tZe]]);
  const PL = plateau(root), W = PL.w;
  const { T, line } = q6term(W, 40, 0, 1000, 800);
  const inp = bx(T, 26, 110, 948, 230, 'border-radius:20px;border:2px solid #3A3A4C;background:#1F1F2A'), txt = ui(inp, '', 28, 0, 890, 230, `align-items:center;display:flex;font:600 40px/1.3 ${Q6M};color:#F0EEE6;white-space:normal`);
  const MSG = 'Passe la charte du site en bleu océan, et mets-le en ligne';
  const L = [q6ok('✓') + ' Couleurs changées partout', q6ok('✓') + ' Site vérifié', q6ok('✓') + ' En ligne'].map((h, i) => line(400 + i * 110, h, '#E6E6F0', 40));
  const H0 = capture(W, q6pc('base-home'), 40, 920, 1000, 1000, 1875), H1 = capture(W, q6pc('ocean-home'), 40, 920, 1000, 1000, 1875); q6tag(W, 'Build de démonstration', 640, 940, 360);
  const tT = n1.start + .3, tTe = Math.min(tPa + 1.2, n1.end - 1.4), tSend = tTe + .15, tL = [0, 1, 2].map(i => tSend + .35 + i * .35), tW = tL[0] + .1;
  const stk = sticker(W, '0 ligne de code', 260, 1180, 560, 48);
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 500 }, { t: tT - .1, x: 500, y: 225 }, { t: tTe, x: 520, y: 225 }, { t: tSend, x: 950, y: 225 }, { t: m.end, x: 850, y: 1300 }]); const clk = makeClicks(W, cur, [tT - .05, tSend]);
  ticks(tT, 14, 2500); ev('pop', tSend, { amp: .45 }); tL.forEach(a => ev('tick', a, { f: 2600, amp: .35 })); ev('whoosh', tW, { dur: .7 }); ev('thump', tZe + .2, { amp: .45 });
  return t => { hd(t); typeIn(txt, MSG, t, tT, tTe); L.forEach((e, i) => q6show(e, t, tL[i])); const sw = io(P(t, tW, .9)); H1.b.style.clipPath = `inset(0 ${(100 - 100 * sw).toFixed(1)}% 0 0)`; stickerUpd(stk, t, tZe + .1);
    PL.cam(t, [{ t: m.start, x: 540, y: 400, z: 1 }, { t: tSend + .2, x: 540, y: 400, z: 1 }, { t: tW, x: 540, y: 1380, z: 1 }, { t: m.end, x: 540, y: 1400, z: 1 }]); cur.upd(t, 1); clk(t); };
});

/* ----- 4 — les pages : on glisse d'une vraie page à l'autre, à la chaîne ----- */
const Q6P = [['home', 2481, 'Accueil', 'accueil'], ['article', 5000, 'Article', 'articles'], ['comparatifs', 3281, 'Comparatifs', 'comparatifs'], ['guides', 2928, 'Rubriques', 'rubriques'], ['systemes', 777, 'Page de vente', 'vente'], ['base-news', 1039, 'Newsletter', 'newsletter']];
scene('pages', ['Résultat : 6 pages'], (root, m) => {
  const g1 = S(m, 'g1'), hd = titres(root, [['Résultat : ' + kc('6 pages'), g1.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const pg = Q6P.map(([k, h, n], i) => { const c = capture(W, q6pc(k), i * 1150, 120, 1000, 1000, h); const lb = pastille(W, n, i * 1150 + 250, 40, 500, Q6V, 40); return { c, lb }; });
  const tk = Q6P.map(([, , , key]) => wt(g1, key) - .2);
  tk.forEach(a => ev('whoosh', a, { dur: .35, amp: .3 })); ev('whoosh', m.end - 1.2, { dur: .7 });
  const keys = [{ t: m.start, x: 500, y: 520, z: 1 }]; tk.forEach((a, i) => { keys.push({ t: a, x: i * 1150 + 500, y: 520, z: 1 }, { t: a + .35, x: i * 1150 + 500, y: 520, z: 1 }); });
  keys.push({ t: m.end, x: 5 * 1150 + 500, y: 700, z: 1 });
  return t => { hd(t); pg.forEach(({ lb }, i) => pastilleUpd(lb, t, tk[i] - .1)); PL.cam(t, keys); };
});

/* ----- 5 — la charte : une seule fois, toutes les vraies pages passent d'une charte à l'autre sur place (builds de démonstration) ----- */
scene('charte', ['Je change la charte', 'Toutes les pages suivent', 'Une seule fois'], (root, m) => {
  const c1 = S(m, 'c1'), tCh = wt(c1, 'charte') - .2, tSe = wt(c1, 'seule') - .2, tTo = wt(c1, 'toutes') - .2;
  const hd = titres(root, [['Je change ' + kc('la charte'), c1.start - .1], [kc('Toutes les pages') + ' suivent', tTo]]);
  const PL = plateau(root), W = PL.w;
  const LAY = [['home', 1875, 40, 0], ['article', 1875, 560, 0], ['news', 1039, 40, 960], ['systemes', 777, 560, 960]], PW = 480;
  const G = LAY.map(([k, h, x, y]) => { const B = capture(W, q6pc('base-' + k), x, y, PW, 1000, h), O = capture(W, q6pc('ocean-' + k), x, y, PW, 1000, h), F = capture(W, q6pc('foret-' + k), x, y, PW, 1000, h); return { B, O, F }; });
  q6tag(W, 'Builds de démonstration', 600, 920, 400);
  const stk = sticker(W, 'Une seule fois', 70, 330, 420, 34);
  const tO = [tCh + .5, tTo + .3, tTo + .55, tTo + .8], tF = Math.max(tTo + 1.6, m.end - 1.4);
  ev('whoosh', tO[0], { dur: .7 }); ev('thump', tSe + .2, { amp: .4 }); [1, 2, 3].forEach(i => ev('whoosh', tO[i], { dur: .4, amp: .3 })); ev('whoosh', tF, { dur: .7 }); ev('ding', tF + .6, { f: 1568 });
  return t => { hd(t); G.forEach(({ O, F }, i) => { const so = io(P(t, tO[i], .7)), sf = io(P(t, tF + i * .12, .6)); O.b.style.clipPath = `inset(0 ${(100 - 100 * so).toFixed(1)}% 0 0)`; F.b.style.clipPath = `inset(0 ${(100 - 100 * sf).toFixed(1)}% 0 0)`; });
    stickerUpd(stk, t, tSe); stk.style.opacity = t < tTo ? stk.style.opacity : String(1 - P(t, tTo, .3));
    PL.cam(t, [{ t: m.start, x: 280, y: 250, z: 2.05 }, { t: tTo - .1, x: 280, y: 270, z: 2.05 }, { t: tTo + .5, x: 540, y: 600, z: 1.0 }, { t: m.end, x: 540, y: 760, z: 1.0 }]); };
});

/* ----- 6 — tous les articles en une demande (illustration : noms de fichiers réels), rien ne casse (le build vérifie avant la mise en ligne) ----- */
const Q6B = ['article_alternatives_claude_2026', 'blog_2026-05-15_automatiser-avec-make-et-ia', 'blog_2026-07-26_clay-n8n-pipeline-automatique', 'blog_2026-08-03_notion-ai-vs-coda-ai-vs-craft-comparatif-2026', 'blog_2026-08-08_jasper-brand-voice-configuration-equipe',
  'blog_2026-08-12_taskade-freelances-organiser-clients', 'blog_2026-08-16_writesonic-ecommerce-fiches-produits-masse', 'blog_2026-09-14_notion-ai-proposition-commerciale-pandadoc-2026', 'blog_2026-09-19_generer-fiches-produits-shopify-make-2026', 'blog_2026-09-23_runway-vs-kling-vs-veo3-generation-video-ia'];
scene('masse', ['Tous les articles ?', 'Une seule demande', 'Rien ne casse'], (root, m) => {
  const m1 = S(m, 'm1'), m3 = S(m, 'm3'), tDe = wt(m1, 'demande') - .3;
  const hd = titres(root, [[kc('Tous les articles') + ' ?', m1.start - .1], ['Une ' + kc('seule demande'), tDe], ['Rien ne ' + kc('casse'), m3.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const LS = carte(W, 40, 0, 1000, 820); ui(LS, 'src / content / blog', 26, 18, 560, 56, `font:800 30px/1 ${Q6M};white-space:nowrap`); pastille(LS, '132 articles', 720, 16, 250, '#0F1020', 26).style.transform = 'none'; q6tag(LS, 'Illustration', 380, 26, 200);
  const rows = Q6B.map((f, i) => { const r = bx(LS, 20, 96 + i * 71, 960, 64, 'border-radius:10px;background:#fff;border:1px solid #ECEAF3'); ui(r, f.length > 44 ? f.slice(0, 43) + '…' : f, 16, 0, 860, 64, `font:600 26px/1 ${Q6M};color:#24292F;white-space:nowrap`); const ck = tickBadge(r, 904, 10, 44); return { r, ck }; });
  const { T, line } = q6term(W, 40, 960, 1000, 800), pr = line(110, '', '#F0EEE6', 38);
  const L = [[q6bl('●') + ' npm run build', m3.start + .1], [q6ok('✓') + ' Liens vérifiés', wt(m3, 'casse')], [q6ok('✓') + ' Champs vérifiés', wt(m3, 'verifie') - .1], [q6ok('✓') + ' Build vert, mise en ligne', wt(m3, 'ligne') - .3]].map(([h, a], i) => ({ e: line(220 + i * 110, h, '#E6E6F0', 38), a }));
  const tT = tDe - .2, tW0 = tDe + .5, tW1 = m3.start - .1;
  ticks(tT, 8, 2500); for (let k = 0; k < 10; k++) ev('tick', tW0 + k * (tW1 - tW0) / 10, { f: 2900, amp: .22 }); ev('whoosh', m3.start, { dur: .6 }); L.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); ev('ding', L[3].a + .2, { f: 1760 });
  return t => { hd(t); rows.forEach(({ r, ck }, i) => { glisse(r, t, m1.start + .1 + i * .06, 40, 0, .3); const a = tW0 + (i / rows.length) * (tW1 - tW0); const on = t >= a; r.style.background = on ? '#E6F7EE' : '#fff'; ck.style.opacity = on ? 1 : 0; ck.style.transform = `scale(${on ? (.5 + .5 * eoBack(P(t, a, .25))).toFixed(3) : .5})`; });
    typeIn(pr, '> Optimise tous les articles', t, tT, tT + 1.0); L.forEach(({ e, a }) => q6show(e, t, a));
    PL.cam(t, [{ t: m.start, x: 540, y: 410, z: 1 }, { t: m3.start - .1, x: 540, y: 420, z: 1 }, { t: m3.start + .6, x: 540, y: 1360, z: 1 }, { t: m.end, x: 540, y: 1370, z: 1 }]); };
});

/* ----- 7 — appel : on tape « site » dans les commentaires (Instagram, reconstitution) ----- */
scene('cta', ['Tu veux le même système ?', 'Commente « site »', 'Publier'], (root, m) => {
  const k1 = S(m, 'k1'), tF = wt(k1, 'commente') - .2, tTy = tF + .3, tPub = tTy + .9;
  const hd = titres(root, [['Tu veux ' + kc('le même système') + ' ?', k1.start - .1], ['Commente ' + kc('« site »'), tF]]);
  const PL = plateau(root), W = PL.w;
  const post = carte(W, 40, 0, 1000, 900); bx(post, 24, 18, 60, 60, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(post, 'reflexia', 100, 14, 300, 68, 'font:800 32px/1 var(--font);white-space:nowrap'); logoAt(post, 'instagram', 920, 22, 56); recon(post, 640, 30);
  const cov = bx(post, 24, 100, 420, 747, 'border-radius:12px;overflow:hidden'); const ci = img(cov, 'out/couverture.png'); ci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ui(post, 'Commentaires', 470, 100, 500, 56, 'font:800 32px/1 var(--font);white-space:nowrap');
  const mine = bx(post, 470, 660, 506, 84, 'border-radius:18px;background:#F4F3F8'); bx(mine, 14, 14, 56, 56, 'border-radius:50%;background:#6C5CE7'); ui(mine, '<b>toi</b>&nbsp; site', 84, 0, 400, 84, 'font:600 32px/1 var(--font);white-space:nowrap');
  const field = bx(post, 470, 770, 506, 76, 'border-radius:38px;border:2px solid #DBDBDB'), ftx = ui(field, '', 26, 0, 300, 76, 'font:600 32px/1 var(--font);white-space:nowrap'), pub = ui(field, 'Publier', 350, 0, 140, 76, 'justify-content:center;font:800 30px/1 var(--font);color:#0095F6;white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 600 }, { t: tF, x: 640, y: 808 }, { t: tTy + .5, x: 640, y: 808 }, { t: tPub, x: 930, y: 808 }, { t: m.end, x: 880, y: 640 }]);
  const clk = makeClicks(W, cur, [tF, tPub]); ev('whoosh', m.start + .1, { dur: .5 }); ev('pop', tF, { amp: .4 }); ticks(tTy, 4, 2500); ev('pop', tPub, { amp: .5 }); ev('ding', tPub + .15, { f: 1568 });
  return t => { hd(t); typeIn(ftx, 'site', t, tTy, tTy + .5); if (t >= tPub + .1) ftx.textContent = ''; field.style.borderColor = t >= tF && t < tPub + .1 ? '#0095F6' : '#DBDBDB'; glisse(mine, t, tPub + .1, 0, 40);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.0 }, { t: tF - .2, x: 545, y: 450, z: 1.0 }, { t: tF + .4, x: 590, y: 500, z: 1.1 }, { t: m.end, x: 592, y: 498, z: 1.11 }]); cur.upd(t, 1); clk(t); };
});
