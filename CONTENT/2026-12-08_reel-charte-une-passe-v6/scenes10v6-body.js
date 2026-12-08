/* ===== reel n°10 v6 « Nouvelle charte, tout le site d'un coup » — style caméra (REELS_COMMUN/STYLE_CAMERA.md, 8/12/2026).
   Un plateau par scène, la caméra va chercher ce que dit la voix ; titre court par idée ; sous-titres gardés.
   Vrai : pages du site avant (commit df3b980, crème / terracotta) et après (commit cffda46, blanc / violet), captures 1 080 px de large ;
   maquette retenue (maquette-1.jpg) ; 4 couleurs et leurs codes (SCRIPT.md v1).
   Reconstitué / illustré : carte « à la main » (illustration générique, étiquetée), discussion Claude (pièce jointe seulement), Instagram. ===== */
OUV.pillY = 1330;
const Q10BG = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['avant', 'dur', 'maquettes', 'pages', 'palette', 'rien', 'ba', 'cta'].forEach(k => ORIG[k] = Q10BG);
const Q10M = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace", Q10V = '#6C5CE7', Q10G = '#19A974', Q10R = '#E5383B', Q10O = '#C8522A', Q10C = '#D97757';
const Q10H = { 'avant-accueil': 1034, 'apres-accueil': 2246, 'avant-blog': 1034, 'apres-blog': 1369, 'avant-article': 2278, 'apres-article': 2278,
  'avant-rubrique': 1019, 'apres-rubrique': 701, 'avant-manifeste': 1445, 'apres-manifeste': 1450 };
const q10pg = (p, k, x, y, w = 1000) => capture(p, `assets/pg/${k}.jpg`, x, y, w, 1080, Q10H[k]);
const q10tag = (p, text, x, y, w = 220) => ui(p, text, x, y, w, 34, 'justify-content:center;border-radius:17px;background:rgba(15,16,32,.08);font:700 19px/1 var(--font);color:#6A6B80;white-space:nowrap');
/* gros badge (lisible même quand la caméra est reculée) */
const q10badge = (p, text, x, y, w, h, bg = '#0F1020', fs = 80) => { const e = bx(p, x, y, w, h, `border-radius:${h / 2}px;background:${bg};box-shadow:0 20px 50px rgba(20,15,50,.25);transform-origin:50% 50%`); ui(e, text, 0, 0, w, h, `justify-content:center;font:900 ${fs}px/1 var(--font);color:#fff;white-space:nowrap;letter-spacing:-.03em`); return e; };
const q10halo = (p, x, y, w, h, col, b = 14) => bx(p, x - b * 1.5, y - b * 1.5, w + b * 3, h + b * 3, `border:${b}px solid ${col};border-radius:${b * 2}px;box-shadow:0 0 ${b * 3}px ${col}`);
/* rideau : révèle un élément de haut en bas (p 0 → 1) */
const q10wipe = (e, p) => { e.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)`; e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques (t1, t2) ----- */
scene('intro', [], introCover);

/* ----- 1 — avant : la vraie accueil crème et orange (zoom sur le fond crème, puis sur le bouton orange), puis Claude à côté ----- */
scene('avant', ['Avant : crème et orange', 'Trop Claude', 'Claude'], (root, m) => {
  const a1 = S(m, 'a1'), tCr = wt(a1, 'crème') - .35, tOr = wt(a1, 'orange') - .3, tCl = wt(a1, 'ressemblait') - .3;
  const hd = titres(root, [['Avant : ' + kc('crème et orange', Q10O), a1.start - .1], ['Trop ' + kc('Claude', Q10C), tCl]]);
  const PL = plateau(root), W = PL.w;
  const A = q10pg(W, 'avant-accueil', 40, 20);
  const [bxX, bxY] = A.at(828, 237), hB = halo(W, bxX, bxY, 182 * A.s, 30 * A.s, Q10O);
  const [crX, crY] = A.at(40, 60), hCr = halo(W, crX, crY, 740 * A.s, 60 * A.s, Q10O);
  const C = carte(W, 1200, 20, 1000, 957); logoAt(C, 'claude', 310, 120, 380); ui(C, 'Claude', 0, 540, 1000, 120, 'justify-content:center;font:900 100px/1 var(--font);white-space:nowrap;letter-spacing:-.03em');
  const sw = [['#F2EAD8', 'crème'], [Q10O, 'orange']].map(([c, n], i) => { const d = bx(C, 230 + i * 300, 720, 240, 150, `border-radius:24px;background:${c};border:2px solid rgba(0,0,0,.08)`); ui(d, n, 0, 0, 240, 150, `justify-content:center;font:800 40px/1 var(--font);color:${i ? '#fff' : '#3D3D52'};white-space:nowrap`); return d; });
  ev('whoosh', tCr, { dur: .5 }); ev('pop', tOr + .2, { amp: .4 }); ev('whoosh', tCl, { dur: .6 }); sw.forEach((_, i) => ev('pop', tCl + .6 + i * .2, { amp: .3 }));
  return t => { hd(t); haloUpd(hCr, t, tCr + .3, tOr); haloUpd(hB, t, tOr + .3, tCl); sw.forEach((d, i) => glisse(d, t, tCl + .6 + i * .2, 0, 60));
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: tCr, x: 540, y: 495, z: 1.04 }, { t: tCr + .45, x: crX + 340, y: crY + 160, z: 1.7 }, { t: tOr, x: crX + 360, y: crY + 170, z: 1.72 },
      { t: tOr + .45, x: bxX + 84, y: bxY + 60, z: 2.4 }, { t: tCl, x: bxX + 80, y: bxY + 62, z: 2.42 }, { t: tCl + .6, x: 1700, y: 498, z: 1.0 }, { t: m.end, x: 1700, y: 500, z: 1.03 }]); };
});

/* ----- 2 — d'habitude, à la main : on retouche la couleur page par page, c'est long, et une page casse (illustration générique) ----- */
const Q10PAGES = ['Accueil', 'Blog', 'Articles', 'Comparatifs', 'Rubriques', 'Manifeste'];
scene('dur', ['Refaire à la main', "C'est long", 'Et ça casse', 'À la main', 'Illustration', 'cassée', ...Q10PAGES], (root, m) => {
  const d1 = S(m, 'd1'), tLg = wt(d1, 'long') - .2, tCa = wt(d1, 'casse') - .25;
  const hd = titres(root, [['Refaire ' + kc('à la main'), d1.start - .1], ["C'est " + kc('long'), tLg], ['Et ça ' + kc('casse', Q10R), tCa]]);
  const PL = plateau(root), W = PL.w;
  const K = carte(W, 40, 10, 1000, 980); ui(K, 'À la main', 40, 30, 600, 80, 'font:900 64px/1 var(--font);white-space:nowrap;letter-spacing:-.03em'); q10tag(K, 'Illustration', 740, 52);
  const code = bx(K, 40, 140, 920, 110, 'border-radius:18px;background:#16161E'); ui(code, '--accent:', 30, 0, 300, 110, `font:700 42px/1 ${Q10M};color:#9AD1FF;white-space:nowrap`);
  const old = ui(code, '#c8522a', 300, 0, 300, 110, `font:700 42px/1 ${Q10M};color:#F0A27F;white-space:nowrap`), nw = ui(code, '', 300, 0, 400, 110, `font:700 42px/1 ${Q10M};color:#B9B0FF;white-space:nowrap`);
  const RS = Q10PAGES.map((n, i) => { const r = bx(K, 40, 290 + i * 112, 920, 96, `border-radius:16px;background:${i % 2 ? '#fff' : '#F6F5FB'}`); ui(r, n, 26, 0, 340, 96, 'font:800 40px/1 var(--font);white-space:nowrap');
    const bg = bx(r, 380, 36, 500, 24, 'border-radius:12px;background:#E4E2EE'), f = bx(bg, 0, 0, 0, 24, `border-radius:12px;background:${Q10V}`); return { r, f }; });
  const T0 = RS.map((_, i) => d1.start + .55 + i * .42), BR = 3, [rX, rY] = [40, 10 + 290 + BR * 112];
  const brk = bx(K, 420, 290 + BR * 112 + 14, 240, 68, `border-radius:34px;background:${Q10R};box-shadow:0 10px 26px rgba(229,56,59,.35)`); ui(brk, 'cassée', 0, 0, 240, 68, 'justify-content:center;font:900 38px/1 var(--font);color:#fff;white-space:nowrap');
  const hR = halo(W, rX, rY, 1000, 96, Q10R);
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 200 }, { t: d1.start + .2, x: 520, y: 205 }, ...T0.map((a, i) => ({ t: a, x: 300, y: 10 + 290 + i * 112 + 52 })), { t: m.end, x: 320, y: 900 }]);
  const clk = makeClicks(W, cur, [d1.start + .2, ...T0]);
  ev('pop', d1.start + .2, { amp: .35 }); ticks(d1.start + .3, 7, 2500); T0.forEach(a => ev('pop', a, { amp: .25 })); ev('thump', tCa + .2, { amp: .55 });
  return t => { hd(t); const p = P(t, d1.start + .3, .9), n = Math.round(p * 7); nw.textContent = p > 0 ? '#6C5CE7;'.slice(0, n) : ''; old.style.opacity = p > 0 ? 0 : 1;
    RS.forEach(({ r, f }, i) => { const q = P(t, T0[i], 1.3), bad = i === BR && t >= tCa + .2; f.style.width = (q * 500).toFixed(1) + 'px'; f.style.background = bad ? Q10R : Q10V; r.style.background = bad ? '#FDECEC' : (i % 2 ? '#fff' : '#F6F5FB'); });
    glisse(brk, t, tCa + .2, 40, 0, .3); haloUpd(hR, t, tCa + .2);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: tLg - .3, x: 540, y: 520, z: 1.06 }, { t: tLg + .3, x: 560, y: 560, z: 1.16 }, { t: tCa, x: 560, y: 566, z: 1.17 }, { t: tCa + .5, x: 480, y: rY + 48, z: 1.4 }, { t: m.end, x: 480, y: rY + 48, z: 1.42 }]);
    cur.upd(t, 1); clk(t); };
});

/* ----- 3 — les maquettes : 5 ou 6 demandées à GPT Image, une seule gardée (la vraie), puis donnée à Claude (pièce jointe) ----- */
scene('maquettes', ['5 ou 6 maquettes', 'Avec GPT Image', 'GPT Image', 'Une seule gardée', 'Donnée à Claude', 'Claude', 'maquette.jpg', 'Reconstitution'], (root, m) => {
  const m1 = S(m, 'm1'), m2 = S(m, 'm2'), tG = wt(m1, 'gpt') - .25, tKe = wt(m2, 'gardée') - .2, tDo = wt(m2, 'donnée') - .3;
  const hd = titres(root, [['5 ou 6 ' + kc('maquettes'), m1.start - .1], ['Avec ' + kc('GPT Image'), tG], ['Une seule ' + kc('gardée'), m2.start - .1], ['Donnée à ' + kc('Claude', Q10C), tDo]]);
  const PL = plateau(root), W = PL.w;
  const FAN = [[-360, -12], [-180, -6], [180, 6], [360, 12], [0, -3]].map(([dx, r], i) => { const e = bx(W, 40 + dx, 0, 1000, 2109, `border-radius:18px;background:#ECEAF3;border:3px solid #DCD9E8;box-shadow:0 24px 60px rgba(20,15,50,.18)`);
    logoAt(e, 'chatgpt', 400, 900, 200); e.firstChild && (e.lastChild.style.opacity = .25); return { e, r }; });
  const MQ = capture(W, 'assets/maquette-1.jpg', 40, 0, 1000, 1467, 3094);
  const hK = q10halo(W, 40, 0, 1000, 2109, Q10V, 18);
  const G = bx(W, 140, 1720, 800, 250, 'border-radius:125px;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.28)'); logoAt(G, 'chatgpt', 50, 40, 170); ui(G, 'GPT Image', 240, 0, 540, 250, 'font:900 100px/1 var(--font);white-space:nowrap;letter-spacing:-.03em');
  /* discussion Claude (reconstitution) : la maquette arrive en pièce jointe */
  const CX = 2400, CY = 565, CL = carte(W, CX, CY, 1000, 980); logoAt(CL, 'claude', 30, 26, 70); ui(CL, 'Claude', 120, 22, 400, 80, 'font:900 50px/1 var(--font);white-space:nowrap'); recon(CL, 750, 44);
  bx(CL, 0, 120, 1000, 2, 'background:#ECEAF3');
  const att = bx(CL, 300, 150, 400, 700, 'border-radius:16px;overflow:hidden;box-shadow:0 14px 34px rgba(20,15,50,.2)'); const ai = img(att, 'assets/maquette-1.jpg'); ai.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;background:#fff';
  const fld = bx(CL, 30, 880, 940, 76, 'border-radius:38px;border:2px solid #DBDBDB'); ui(fld, 'maquette.jpg', 30, 0, 600, 76, `font:700 32px/1 ${Q10M};color:#6A6B80;white-space:nowrap`);
  const snd = bx(fld, 860, 6, 64, 64, `border-radius:50%;background:${Q10C}`); snd.innerHTML = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 34V14M15 23l9-9 9 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const tSe = tDo + .75, cur = makeCursor(W, [{ t: tDo, x: CX + 700, y: CY + 700 }, { t: tSe, x: CX + 30 + 860 + 32, y: CY + 880 + 38 }, { t: m.end, x: CX + 920, y: CY + 930 }]), clk = makeClicks(W, cur, [tSe]);
  FAN.forEach((_, i) => ev('pop', m1.start + .15 + i * .18, { amp: .3 })); ev('whoosh', tG, { dur: .4 }); ev('ding', tG + .3, { f: 1318 }); ev('whoosh', m2.start, { dur: .6 }); ev('ding', tKe + .2, { f: 1568 }); ev('whoosh', tDo, { dur: .6 }); ev('pop', tSe, { amp: .45 });
  return t => { hd(t);
    FAN.forEach(({ e, r }, i) => { const p = eo(P(t, m1.start + .15 + i * .18, .45)), q = io(P(t, m2.start + i * .06, .5)); e.style.transform = `translate(${(q * (i % 2 ? 1 : -1) * 1600).toFixed(1)}px,${((1 - p) * 300 - q * 400).toFixed(1)}px) rotate(${(r * p).toFixed(2)}deg)`; e.style.opacity = cl(p * 2) * (1 - q); e.style.visibility = p <= 0 || q >= 1 ? 'hidden' : 'visible'; });
    glisse(MQ.b, t, m1.start + .05, 0, 200); glisseSort(G, t, tG, m2.start - .1, 0, 200, 0, 600); haloUpd(hK, t, tKe + .2, tDo);
    const pA = P(t, tDo + .15, .5); att.style.opacity = cl(pA * 3); att.style.transform = `translate(${((1 - eo(pA)) * -500).toFixed(1)}px,0) scale(${(1.15 - .15 * eo(pA)).toFixed(3)})`; att.style.visibility = pA <= 0 ? 'hidden' : 'visible';
    snd.style.transform = `scale(${(1 - .15 * Math.sin(Math.PI * P(t, tSe - .05, .2))).toFixed(3)})`;
    PL.cam(t, [{ t: m.start, x: 540, y: 1050, z: .46 }, { t: tG - .1, x: 540, y: 1060, z: .465 }, { t: tG + .4, x: 540, y: 1380, z: .62 }, { t: m2.start - .1, x: 540, y: 1390, z: .625 }, { t: m2.start + .4, x: 540, y: 1055, z: .465 }, { t: tDo, x: 540, y: 1055, z: .47 }, { t: tDo + .6, x: CX + 500, y: CY + 490, z: 1.0 }, { t: m.end, x: CX + 500, y: CY + 492, z: 1.03 }]);
    cur.upd(t, t >= tDo ? 1 : 0); clk(t); };
});

/* ----- 4 — Claude fait le reste : chaque vraie page passe de l'avant à l'après au moment où la voix la nomme ----- */
scene('pages', ['Claude fait le reste', "L'accueil", 'Le blog', 'Les articles', 'Les rubriques', 'Accueil', 'Blog', 'Articles', 'Rubriques'], (root, m) => {
  const p1 = S(m, 'p1'), tA = p1.start + .25, tB = wt(p1, 'blog') - .13, tR = wt(p1, 'articles') - .1, tU = wt(p1, 'rubriques') - .02;
  const hd = titres(root, [['Claude fait ' + kc('le reste', Q10C), p1.start - .1], [kc("L'accueil"), wt(p1, 'accueil') - .2], ['Le ' + kc('blog'), tB - .1], ['Les ' + kc('articles'), tR - .1], ['Les ' + kc('rubriques'), tU - .1]]);
  const PL = plateau(root), W = PL.w;
  const SL = [['accueil', 0, tA], ['blog', 1100, tB], ['article', 2200, tR], ['rubrique', 3300, tU]].map(([k, x, a]) => {
    const av = q10pg(W, 'avant-' + k, x, 0), ap = q10pg(W, 'apres-' + k, x, 0);
    const sc = bx(W, x - 30, 0, 1060, 16, `border-radius:8px;background:${Q10V};box-shadow:0 0 30px ${Q10V};z-index:5`); const lg = bx(sc, -60, -52, 120, 120, 'border-radius:50%;background:#fff;box-shadow:0 10px 30px rgba(20,15,50,.3)'); logoAt(lg, 'claude', 20, 20, 80);
    return { av, ap, sc, a, x }; });
  const CK = carte(W, 3300, 680, 1000, 300); const ck = ['Accueil', 'Blog', 'Articles', 'Rubriques'].map((n, i) => { const c = bx(CK, 20 + i * 245, 40, 225, 220, 'border-radius:22px;background:#EEFBF4');
    const o = bx(c, 72, 24, 80, 80, `border-radius:50%;background:${Q10G};padding:16px`); o.innerHTML = ICON.check(); ui(c, n, 0, 130, 225, 70, 'justify-content:center;font:800 36px/1 var(--font);white-space:nowrap'); return c; });
  const D = [.6, .45, .55, .4];
  SL.forEach(s => { ev('whoosh', s.a - .35, { dur: .5 }); ev('ding', s.a + .5, { f: 1318, amp: .35 }); }); ck.forEach((_, i) => ev('pop', tU + .65 + i * .12, { amp: .3 }));
  return t => { hd(t);
    SL.forEach((s, i) => { const p = io(P(t, s.a, D[i])); q10wipe(s.ap.b, p); s.av.b.style.opacity = 1 - cl((p - .85) * 7); const h = Math.max(s.av.h, s.ap.h) * p;
      s.sc.style.transform = `translateY(${(Math.min(s.ap.h, h)).toFixed(1)}px)`; s.sc.style.opacity = p > 0 && p < 1 ? 1 : 0; });
    ck.forEach((c, i) => glisse(c, t, tU + .65 + i * .12, 0, 60, .35)); glisse(CK, t, tU + .55, 0, 80, .4);
    PL.cam(t, [{ t: m.start, x: 500, y: 1040, z: .47 }, { t: tA, x: 500, y: 1040, z: .47 }, { t: tB - .4, x: 500, y: 1040, z: .48 },
      { t: tB, x: 1600, y: 680, z: .74 }, { t: tR - .4, x: 1605, y: 680, z: .745 }, { t: tR, x: 2700, y: 1055, z: .465 }, { t: tU - .3, x: 2700, y: 1060, z: .468 },
      { t: tU, x: 3800, y: 490, z: 1.0 }, { t: m.end, x: 3800, y: 492, z: 1.03 }]); };
});

/* ----- 5 — la charte : 4 couleurs (codes réels), la nouvelle police (vrai titre de l'accueil), la même charte partout (vrai manifeste) ----- */
const Q10SW = [['#E84393', 'rose'], ['#6C5CE7', 'violet'], ['#00B388', 'vert'], ['#FF6B35', 'orange']];
scene('palette', ['4 couleurs', 'Une nouvelle police', 'La même charte partout', ...Q10SW.map(s => s[1])], (root, m) => {
  const c1 = S(m, 'c1'), tPo = wt(c1, 'nouvelle') - .3, tPa = wt(c1, 'partout') - .25;
  const hd = titres(root, [[kc('4') + ' couleurs', c1.start - .1], ['Une ' + kc('nouvelle police'), tPo], ['La ' + kc('même charte') + ' partout', tPa]]);
  const PL = plateau(root), W = PL.w;
  const SW = Q10SW.map(([c, n], i) => { const e = bx(W, 40 + i * 255, 10, 235, 980, `border-radius:28px;background:${c};box-shadow:0 20px 50px rgba(20,15,50,.18)`);
    ui(e, n, 0, 760, 235, 80, 'justify-content:center;font:900 46px/1 var(--font);color:#fff;white-space:nowrap'); ui(e, c, 0, 850, 235, 60, `justify-content:center;font:700 30px/1 ${Q10M};color:rgba(255,255,255,.9);white-space:nowrap`); return e; });
  const AC = q10pg(W, 'apres-accueil', 1200, 0), [tX, tY] = AC.at(55, 135), tW = 330 * AC.s, tH = 175 * AC.s;
  const MA = q10pg(W, 'apres-manifeste', 2400, 0), [hX, hY] = MA.at(205, 515), hM = q10halo(W, hX, hY, 700 * MA.s, 80 * MA.s, Q10V, 8);
  const [sX, sY] = MA.at(300, 285), hS = q10halo(W, sX, sY, 500 * MA.s, 48 * MA.s, Q10V, 8);
  SW.forEach((_, i) => ev('pop', c1.start + .05 + i * .14, { amp: .35 })); ev('whoosh', tPo, { dur: .5 }); ev('whoosh', tPa, { dur: .6 }); ev('ding', tPa + .6, { f: 1568 });
  return t => { hd(t); SW.forEach((e, i) => glisse(e, t, c1.start + .05 + i * .14, 0, 260, .45)); haloUpd(hM, t, tPa + .55); haloUpd(hS, t, tPa + .8);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: tPo, x: 540, y: 500, z: 1.04 }, { t: tPo + .5, x: tX + tW / 2, y: tY + tH / 2, z: 2.6 }, { t: tPa, x: tX + tW / 2 + 6, y: tY + tH / 2, z: 2.65 },
      { t: tPa + .5, x: 2900, y: 671, z: .73 }, { t: m.end, x: 2900, y: 672, z: .76 }]); };
});

/* ----- 6 — rien de cassé : le même vrai article avant / après, mêmes titres, même texte ----- */
scene('rien', ['Rien de cassé', 'Mêmes pages', 'Même contenu', 'Juste un nouveau look', '0 page cassée', 'Nouveau look', 'Avant', 'Après'], (root, m) => {
  const r1 = S(m, 'r1'), tC = wt(r1, 'cassé') - .1, tP = wt(r1, 'mêmes') - .2, tCo = wt(r1, 'contenu') - .45, tL = wt(r1, 'juste') - .2;
  const hd = titres(root, [['Rien de ' + kc('cassé', Q10G), r1.start - .1], [kc('Mêmes pages'), tP], [kc('Même contenu'), tCo], ['Juste un ' + kc('nouveau look'), tL]]);
  const PL = plateau(root), W = PL.w;
  const AV = q10pg(W, 'avant-article', 0, 0), AP = q10pg(W, 'apres-article', 1060, 0);
  const lab = [[AV, 'Avant', Q10O], [AP, 'Après', Q10V]].map(([c, n, col]) => q10badge(W, n, c.x + 300, c.y + c.h + 30, 400, 150, col, 80));
  const [aX, aY] = AV.at(70, 160), [bX, bY] = AP.at(130, 150), hA = q10halo(W, aX, aY, 520 * AV.s, 120 * AV.s, Q10V, 12), hB2 = q10halo(W, bX, bY, 640 * AP.s, 125 * AP.s, Q10V, 12);
  const OK = q10badge(W, '0 page cassée', 430, 1720, 1200, 200, Q10G, 100);
  const NL = q10badge(W, 'Nouveau look', 480, 860, 1100, 200, '#0F1020', 110);
  ev('pop', tC + .1, { amp: .5 }); ev('ding', tC + .25, { f: 1568 }); ev('pop', tP + .3, { amp: .35 }); ev('whoosh', tCo, { dur: .5 }); ev('whoosh', tCo + .7, { dur: .5 }); ev('whoosh', tL, { dur: .5 }); ev('pop', tL + .6, { amp: .5 });
  return t => { hd(t); lab.forEach(e => e.style.visibility = 'visible'); pastilleUpd(OK, t, tC + .1); if (t >= tP) OK.style.opacity = 1 - cl(P(t, tP, .3)); haloUpd(hA, t, tP + .3, tCo); haloUpd(hB2, t, tP + .3, tCo); stickerUpd(NL, t, tL + .6);
    PL.cam(t, [{ t: m.start, x: 1030, y: 1145, z: .43 }, { t: tP, x: 1030, y: 1145, z: .432 }, { t: tCo, x: 1030, y: 1145, z: .435 }, { t: tCo + .45, x: 470, y: 260, z: 1.0 }, { t: tCo + .7, x: 480, y: 262, z: 1.0 },
      { t: tCo + 1.15, x: 1560, y: 255, z: 1.0 }, { t: tL, x: 1570, y: 256, z: 1.0 }, { t: tL + .5, x: 1030, y: 1145, z: .43 }, { t: m.end, x: 1030, y: 1145, z: .44 }]); };
});

/* ----- 7 — avant / après : le vrai manifeste, curseur qui tire le volet (le titre orange devient violet) ----- */
scene('ba', ['Avant / après', 'Regarde : avant', 'Après', 'Avant', 'Après'], (root, m) => {
  const b1 = S(m, 'b1'), tAv = wt(b1, 'avant') - .3, tAp = wt(b1, 'après') - .3, tBk = tAp + 1.2;
  const hd = titres(root, [[kc('Avant', Q10O) + ' / ' + kc('après'), b1.start - .1], ['Regarde : ' + kc('avant', Q10O), tAv], [kc('Après'), tAp]]);
  const PL = plateau(root), W = PL.w;
  const B0 = q10pg(W, 'avant-manifeste', 40, 0), B1 = q10pg(W, 'apres-manifeste', 40, 0);
  const la = q10badge(W, 'Avant', 80, 1370, 360, 130, Q10O, 70), lp = q10badge(W, 'Après', 640, 1370, 360, 130, Q10V, 70);
  const hdl = bx(W, 0, -20, 10, 1390, 'background:#fff;box-shadow:0 0 0 3px #0F1020;z-index:6'); const knob = bx(hdl, -55, 640, 120, 120, 'border-radius:50%;background:#0F1020;box-shadow:0 10px 30px rgba(0,0,0,.35)');
  knob.innerHTML = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M19 15l-9 9 9 9M29 15l9 9-9 9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const H = [{ t: m.start, h: .5 }, { t: tAv - .1, h: .5 }, { t: tAv + .45, h: 1 }, { t: tAp - .1, h: 1 }, { t: tAp + .55, h: 0 }, { t: tBk, h: 0 }, { t: tBk + .8, h: .5 }, { t: m.end, h: .55 }];
  const hAt = t => { for (let i = 0; i < H.length - 1; i++) if (t < H[i + 1].t) return lerp(H[i].h, H[i + 1].h, io(P(t, H[i].t, H[i + 1].t - H[i].t))); return H[H.length - 1].h; };
  const ky = 640 + 60 - 20, cur = makeCursor(W, H.map(k => ({ t: k.t, x: 40 + k.h * 1000 + 6, y: ky + 4 })));
  const clk = makeClicks(W, cur, [tAv - .1, tAp - .1]);
  ev('whoosh', b1.start, { dur: .4 }); ev('pop', tAv - .1, { amp: .4 }); ev('whoosh', tAv, { dur: .5 }); ev('pop', tAp - .1, { amp: .4 }); ev('whoosh', tAp, { dur: .6 }); ev('ding', tAp + .6, { f: 1568 }); ev('whoosh', tBk, { dur: .5 });
  return t => { hd(t); const h = hAt(t); B1.b.style.clipPath = `inset(0 0 0 ${(h * 100).toFixed(2)}%)`; hdl.style.transform = `translateX(${(40 + h * 1000 - 5).toFixed(1)}px)`;
    la.style.opacity = .35 + .65 * cl(h * 1.5); lp.style.opacity = .35 + .65 * cl((1 - h) * 1.5);
    PL.cam(t, [{ t: m.start, x: 540, y: 740, z: .66 }, { t: tAv, x: 540, y: 735, z: .67 }, { t: tAv + .5, x: 470, y: 560, z: 1.25 }, { t: tBk, x: 480, y: 565, z: 1.27 }, { t: tBk + .6, x: 540, y: 740, z: .66 }, { t: m.end, x: 540, y: 740, z: .68 }]);
    cur.upd(t, 1); clk(t); };
});

/* ----- 8 — appel : commente « charte » (Instagram reconstitué) ----- */
scene('cta', ['Tu veux faire pareil ?', 'Commente « charte »', 'Publier', 'Commentaires', 'reflexia', 'toi', 'charte', 'Reconstitution'], (root, m) => {
  root.style.setProperty('--fg', '#0F1020');   /* fond clair : le gabarit met --fg en blanc pour « cta » */
  const k1 = S(m, 'k1'), tF = wt(k1, 'commente') - .2, tTy = tF + .3, tPub = tTy + .9;
  const hd = titres(root, [['Tu veux ' + kc('faire pareil') + ' ?', k1.start - .1], ['Commente ' + kc('« charte »'), tF]]);
  const PL = plateau(root), W = PL.w;
  const post = carte(W, 40, 0, 1000, 980); bx(post, 24, 18, 60, 60, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(post, 'reflexia', 100, 14, 300, 68, 'font:800 32px/1 var(--font);white-space:nowrap'); logoAt(post, 'instagram', 920, 22, 56); recon(post, 640, 30);
  const cov = bx(post, 24, 100, 460, 818, 'border-radius:12px;overflow:hidden'); const ci = img(cov, 'out/couverture.png'); ci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ui(post, 'Commentaires', 510, 100, 470, 56, 'font:800 32px/1 var(--font);white-space:nowrap');
  const mine = bx(post, 510, 730, 466, 84, 'border-radius:18px;background:#F4F3F8'); bx(mine, 14, 14, 56, 56, 'border-radius:50%;background:#6C5CE7'); ui(mine, '<b>toi</b>&nbsp; charte', 84, 0, 370, 84, 'font:600 32px/1 var(--font);white-space:nowrap');
  const field = bx(post, 510, 840, 466, 76, 'border-radius:38px;border:2px solid #DBDBDB'), ftx = ui(field, '', 26, 0, 280, 76, 'font:600 32px/1 var(--font);white-space:nowrap'), pub = ui(field, 'Publier', 310, 0, 140, 76, 'justify-content:center;font:800 30px/1 var(--font);color:#0095F6;white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 760, y: 600 }, { t: tF, x: 660, y: 878 }, { t: tTy + .5, x: 660, y: 878 }, { t: tPub, x: 930, y: 878 }, { t: m.end, x: 880, y: 700 }]);
  const clk = makeClicks(W, cur, [tF, tPub]); ev('whoosh', m.start + .1, { dur: .5 }); ev('pop', tF, { amp: .4 }); ticks(tTy, 6, 2500); ev('pop', tPub, { amp: .5 }); ev('ding', tPub + .15, { f: 1568 });
  return t => { hd(t); typeIn(ftx, 'charte', t, tTy, tTy + .6); if (t >= tPub + .1) ftx.textContent = ''; field.style.borderColor = t >= tF && t < tPub + .1 ? '#0095F6' : '#DBDBDB'; glisse(mine, t, tPub + .1, 0, 40);
    PL.cam(t, [{ t: m.start, x: 540, y: 490, z: 1.0 }, { t: tF - .2, x: 545, y: 490, z: 1.0 }, { t: tF + .4, x: 580, y: 560, z: 1.08 }, { t: m.end, x: 582, y: 558, z: 1.09 }]); cur.upd(t, 1); clk(t); };
});
