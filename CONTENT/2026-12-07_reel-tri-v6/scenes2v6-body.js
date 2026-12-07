/* ===== reel n°2 v6 « 463 vidéos supprimées » — prototype du style « l'image illustre la voix » (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026).
   Un plateau par scène, une caméra qui va chercher ce que dit la voix, des éléments qui glissent ; titre court qui change à chaque idée ; sous-titres gardés.
   Vrai : les 16 captures de la liste « À regarder plus tard » (en-tête « 585 vidéos », menus « Supprimer de À regarder plus tard », bandeaux « Supprimée… »,
   lignes de vidéos avec titre, chaîne, durée), la page claude.com/chrome. Reconstitué : panneau Claude in Chrome, cartes Claude Code / Cowork, champ mot de passe. ===== */
OUV.pillY = 1330;
const BGV = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['probleme', 'hook', 'criteres', 'extension', 'methode', 'suppression', 'resultat'].forEach(k => ORIG[k] = BGV);
const CW2 = 432, CH2 = 276, CAPW = 900;   /* captures 432 × 276 montrées à 900 px de large (entières) */
const CP = i => `assets/captures/cap${String(i).padStart(2, '0')}.jpg`;
const RED2 = '#E5383B', GRN2 = '#19A974', VIO = '#6C5CE7';
const mark2 = (p, ok, x, y, d = 96) => { const e = bx(p, x, y, d, d, `border-radius:50%;background:${ok ? GRN2 : RED2};box-shadow:0 10px 24px rgba(0,0,0,.25);padding:${d * .2}px`); e.innerHTML = ok ? ICON.check() : CROSS; return e; };
const popIn = (e, t, a) => { const p = P(t, a, .35); e.style.opacity = cl(p * 3); e.style.transform = `scale(${(.3 + .7 * eoBack(p)).toFixed(3)})`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : la liste déborde (on descend, on recule), puis elle se trie en deux colonnes ----- */
scene('probleme', ['Ta liste déborde ?', 'Pas un problème de temps', 'Un problème de tri'], (root, m) => {
  const p1 = S(m, 'p1'), p2 = S(m, 'p2'), p3 = S(m, 'p3');
  const hd = titres(root, [['Ta liste ' + kc('déborde') + ' ?', p1.start - .1], ['Pas un problème de' + barre('temps'), p2.start - .1], ['Un problème de ' + kc('tri'), p3.start - .1]]);
  const PL = plateau(root), W = PL.w, N = 8, caps = Array.from({ length: N }, (_, i) => capture(W, CP(i + 1), 90, i * 610, CAPW, CW2, CH2));
  const marks = caps.map((c, i) => mark2(c.b, i % 2 === 1, CAPW - 130, 24, 104));
  const tT = p3.start + .2;
  ev('whoosh', p1.start + .8, { dur: .8 }); ev('whoosh', p2.start, { dur: .5 }); ev('whoosh', tT, { dur: .5 }); caps.forEach((_, i) => ev('pop', tT + .4 + i * .08, { amp: .25 }));
  return t => { hd(t);
    caps.forEach((c, i) => { const q = io(P(t, tT, .7)), dx = (i % 2 ? 560 : -560) * q; c.b.style.transform = `translate(${dx.toFixed(1)}px,${(-(i - (i % 2)) * 305 * q).toFixed(1)}px)`; popIn(marks[i], t, tT + .4 + i * .08); });
    PL.cam(t, [{ t: m.start, x: 540, y: 287, z: 1 }, { t: p1.start + .7, x: 540, y: 287, z: 1 }, { t: p2.start - .2, x: 540, y: 3600, z: .55 }, { t: p2.start + .9, x: 540, y: 2300, z: .26 }, { t: tT, x: 540, y: 2300, z: .26 }, { t: tT + .8, x: 540, y: 1100, z: .42 }, { t: m.end, x: 540, y: 1150, z: .44 }]); };
});

/* ----- 2 — 585 annoncées (zoom sur le vrai en-tête), 511 chargées (on descend dans la vraie liste, le compteur monte) ----- */
scene('hook', ['585 vidéos annoncées', '511 chargées dans la page'], (root, m) => {
  const h1 = S(m, 'h1'), h2 = S(m, 'h2');
  const hd = titres(root, [[kc('585') + ' vidéos annoncées', h1.start - .1], [kc('511') + ' chargées dans la page', h2.start - .1]]);
  const PL = plateau(root), W = PL.w, caps = Array.from({ length: 16 }, (_, i) => capture(W, CP(i + 1), 90, i * 610, CAPW, CW2, CH2));
  const [hx, hy] = caps[0].at(232, 98), h585 = halo(W, hx, hy, 80, 26, VIO);
  const cnt = bx(root, 300, VP.y + VP.h - 130, 480, 100, 'z-index:30;border-radius:50px;background:#0F1020;box-shadow:0 14px 34px rgba(0,0,0,.3)'), cv = ui(cnt, '0 chargées', 0, 0, 480, 100, 'justify-content:center;font:900 46px/1 var(--font);color:#fff;white-space:nowrap');
  const t585 = wt(h1, 'cinq') - .1, tDown = h2.start - .1;
  ev('whoosh', t585 - .3, { dur: .5 }); ev('ding', t585 + .4, { f: 1318 }); ev('whoosh', tDown, { dur: 1.2 }); ticks(tDown + .2, 12, 2600);
  return t => { hd(t); haloUpd(h585, t, t585 + .2, tDown);
    glisse(cnt, t, tDown + .1, 0, 140); cv.textContent = Math.round(511 * io(P(t, tDown + .2, Math.max(1, m.end - tDown - .6)))) + ' chargées';
    PL.cam(t, [{ t: m.start, x: 540, y: 287, z: 1 }, { t: t585 - .3, x: 540, y: 287, z: 1 }, { t: t585 + .3, x: hx + 40, y: hy + 13, z: 2.0 }, { t: tDown, x: hx + 30, y: hy + 13, z: 2.05 }, { t: tDown + .8, x: 540, y: 900, z: .7 }, { t: m.end, x: 540, y: 15 * 610 - 300, z: .62 }]); };
});

/* ----- 3 — mes critères : ils s'écrivent dans le panneau Claude in Chrome, la caméra suit chaque ligne ----- */
const SUPP = [['Mangas', 'c2', 'mangas'], ['Moins de 10 minutes', 'c2', 'minutes'], ['Hors IA et business', 'c2', 'business'], ['Titres putaclic', 'c3', 'putaclic'], ['Revues de personnalités', 'c3', 'personnalit'], ['Tutos d\'outils', 'c3', 'tutos']];
const GARD = [['Formations', 'c4', 'formations'], ['Startups', 'c4', 'startups'], ['SaaS', 'c4', 'saas'], ['Plus de 40 min sur Claude Code', 'c4', 'claude']];
scene('criteres', ['Mes critères', 'À supprimer :', 'À garder :'], (root, m) => {
  const c1 = S(m, 'c1'), c2 = S(m, 'c2'), c4 = S(m, 'c4');
  const hd = titres(root, [['Mes ' + kc('critères'), c1.start - .1], [kc('À supprimer', RED2) + ' :', c2.start - .1], [kc('À garder', GRN2) + ' :', c4.start - .1]]);
  const PL = plateau(root), W = PL.w;
  capture(W, CP(3), -880, 40, CAPW, CW2, CH2);   /* la vraie liste, à gauche du panneau */
  const pan = bx(W, 90, 0, 900, 1520, `border-radius:30px;background:${CA.bg};border:2px solid ${CA.line};box-shadow:0 24px 60px rgba(20,15,50,.18);overflow:hidden`);
  logoAt(pan, 'claude', 30, 24, 56); ui(pan, 'Claude', 100, 22, 300, 60, `font:800 38px/1 var(--font);color:${CA.ink}`); ui(pan, 'youtube.com', 560, 22, 310, 60, `justify-content:flex-end;font:600 28px/1 var(--font);color:${CA.mut};white-space:nowrap`);
  recon(pan, 650, 90); bx(pan, 0, 96, 900, 2, `background:${CA.line}`);
  const ub = ui(pan, '', 140, 140, 730, 96, `justify-content:flex-start;padding:0 26px;border-radius:24px;background:${CA.user};font:500 32px/1.2 var(--font);color:${CA.ink};white-space:normal`);
  const sec = (y, txt, col) => ui(pan, txt, 40, y, 820, 60, `font:900 40px/1 var(--font);color:${col};white-space:nowrap`);
  const hS = sec(290, 'À supprimer', RED2), hG = sec(1010, 'À garder', GRN2);
  const row = (y, txt, ok) => { const r = bx(pan, 40, y, 820, 82, 'border-radius:20px;background:#fff;border:2px solid #ECEAF3;box-shadow:0 6px 14px rgba(20,15,50,.06)'); mark2(r, ok, 16, 13, 56); ui(r, txt, 92, 0, 700, 82, 'font:700 34px/1 var(--font);color:#1E1E2A;white-space:nowrap'); return r; };
  const RS = SUPP.map(([tx, sid, key], i) => ({ e: row(370 + i * 96, tx, false), a: Math.max(c2.start + .3, wt(S(m, sid), key) - .15), y: 370 + i * 96 }));
  const RG = GARD.map(([tx, sid, key], i) => ({ e: row(1090 + i * 96, tx, true), a: Math.max(c4.start + .4, wt(S(m, sid), key) - .15), y: 1090 + i * 96 }));
  const ALL = [...RS, ...RG], tTy = c1.start + .1, tEnd = c4.end + .2;
  ticks(tTy, 9, 2500); ALL.forEach(({ a }, i) => { ev('pop', a, { amp: .3 }); ev('whoosh', a, { dur: .25, amp: .18 }); });
  const keys = [{ t: m.start, x: 540, y: 200, z: 1.05 }, { t: c2.start - .2, x: 540, y: 200, z: 1.05 }, { t: c2.start + .2, x: 540, y: 420, z: 1.05 }];
  ALL.forEach(({ a, y }) => keys.push({ t: a + .15, x: 540, y: Math.max(420, y - 220), z: 1.05 }));
  keys.push({ t: tEnd, x: 540, y: 1180, z: 1.05 }, { t: Math.min(m.end - .2, tEnd + 1.2), x: 200, y: 760, z: .58 }, { t: m.end, x: 210, y: 760, z: .59 });
  return t => { hd(t); typeIn(ub, 'Trie ma liste « À regarder plus tard » avec mes critères', t, tTy, c1.end + .3); ub.style.visibility = t < tTy - .02 ? 'hidden' : 'visible';
    glisse(hS, t, c2.start, -80, 0); glisse(hG, t, c4.start, -80, 0); ALL.forEach(({ e, a }) => glisse(e, t, a, 160, 0, .45));
    PL.cam(t, keys); };
});

/* ----- 4 — pourquoi l'extension : on passe d'un outil à l'autre, puis on descend dans la vraie page YouTube, zoom sur le compte connecté ----- */
scene('extension', ['Pourquoi l\'extension Chrome ?', 'Dans la page YouTube', 'Déjà connecté'], (root, m) => {
  const x1 = S(m, 'x1'), x2 = S(m, 'x2'), x3 = S(m, 'x3');
  const hd = titres(root, [['Pourquoi ' + kc('l\'extension Chrome') + ' ?', x1.start - .1], ['Dans la page ' + kc('YouTube'), x2.start - .1], ['Déjà ' + kc('connecté'), x3.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const tool = (x, name, lg, dark) => { const c = carte(W, x, 0, 440, 560, dark ? 'background:#16161E' : ''); logoAt(c, lg, 30, 28, 60); ui(c, name, 104, 26, 320, 64, `font:900 34px/1.05 var(--font);color:${dark ? '#F0EEE6' : '#0F1020'};white-space:normal`); return c; };
  const kCh = tool(320, 'Claude in Chrome', 'chrome', false), kCo = tool(1000, 'Claude Code', 'claude', true), kCw = tool(1680, 'Claude Cowork', 'claude', false);
  const shot0 = bx(kCh, 24, 120, 392, 410, 'border-radius:14px;overflow:hidden'); const si = img(shot0, 'assets/shots/chrome.jpg'); si.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:auto';
  const term = ['$ claude', '> trie ma liste…', '  ouvre un terminal,', '  pas ton navigateur'].map((l, i) => ui(kCo, l, 30, 140 + i * 56, 380, 48, `font:600 27px/1 'JetBrains Mono',monospace;color:${i ? '#9AD1FF' : '#5BD68F'};white-space:nowrap`));
  recon(kCo, 200, 500); bx(kCw, 30, 130, 380, 60, 'border-radius:14px;background:#F1F0F6'); bx(kCw, 30, 210, 300, 40, 'border-radius:12px;background:#F1F0F6'); bx(kCw, 30, 270, 340, 40, 'border-radius:12px;background:#F1F0F6'); recon(kCw, 200, 500);
  const yt = capture(W, CP(3), 90, 900, CAPW, CW2, CH2), [ax, ay] = yt.at(402, 2), hAv = halo(W, ax, ay, 26 * yt.s, 24 * yt.s, VIO);
  const side = carte(W, 1010, 900, 320, 575, `background:${CA.bg}`); logoAt(side, 'claude', 22, 20, 44); ui(side, 'Claude', 76, 18, 200, 50, `font:800 30px/1 var(--font);color:${CA.ink}`); recon(side, 50, 520);
  const pw = carte(W, 190, 1600, 700, 170), pwt = ui(pw, 'Mot de passe', 36, 20, 400, 50, 'font:700 30px/1 var(--font);color:#6A6B80;white-space:nowrap'); bx(pw, 36, 80, 628, 64, 'border-radius:14px;background:#F1F0F6'); ui(pw, '••••••••••', 60, 80, 400, 64, 'font:900 40px/1 var(--font);color:#9B99B0;white-space:nowrap');
  const bar = bx(pw, 20, 82, 0, 8, `background:${RED2};border-radius:4px;transform-origin:0 50%`); place(bar, 20, 105, 660, 8);
  const pas = pastille(W, 'Aucun mot de passe', 290, 1810, 500, GRN2);
  const tCh = wt(x1, 'chrome') - .2, tCo = wt(x1, 'code') - .2, tCw = wt(x1, 'cowork') - .2, tDn = x2.start, tAv = wt(x3, 'onglet') - .1, tPw = wt(x3, 'mot') - .3;
  [tCh, tCo, tCw].forEach(a => ev('whoosh', a, { dur: .45 })); ev('whoosh', tDn, { dur: .8 }); ev('ding', tAv + .4, { f: 1318 }); ev('whoosh', tPw, { dur: .4 }); ev('thump', tPw + .5, { amp: .4 }); ev('ding', tPw + .9, { f: 1568 });
  return t => { hd(t);
    [kCo, kCw].forEach(k => { const q = io(P(t, tDn - .1, .5)); k.style.opacity = 1 - .65 * q; k.style.filter = q > .05 ? `grayscale(${q.toFixed(2)})` : 'none'; });
    term.forEach((e, i) => glisse(e, t, tCo + .2 + i * .18, 40, 0, .3)); haloUpd(hAv, t, tAv + .3, tPw); glisse(side, t, tDn + .3, 200, 0);
    glisse(pw, t, tPw, 0, 120); bar.style.transform = `scaleX(${io(P(t, tPw + .45, .4)).toFixed(3)})`; pastilleUpd(pas, t, tPw + .9);
    PL.cam(t, [{ t: m.start, x: 540, y: 280, z: .95 }, { t: tCh, x: 540, y: 280, z: 1.05 }, { t: tCo, x: 1220, y: 280, z: 1.05 }, { t: tCw, x: 1900, y: 280, z: 1.05 }, { t: tDn - .3, x: 1900, y: 280, z: 1.0 }, { t: tDn + .6, x: 700, y: 1190, z: .78 }, { t: tAv, x: 700, y: 1190, z: .8 }, { t: tAv + .5, x: ax + 20, y: ay + 60, z: 1.6 }, { t: tPw - .2, x: ax - 40, y: ay + 80, z: 1.6 }, { t: tPw + .4, x: 540, y: 1720, z: .95 }, { t: m.end, x: 540, y: 1740, z: .97 }]); };
});

/* ----- 5 — la méthode : il fait défiler, relève titre / chaîne / durée sur une vraie ligne, remplit un tableau, classe, je relis ----- */
const DATA = [['Comment valider une idée de SaaS à l\'ère de l\'IA ?', 'Yannis Haismann', '1:42:26', true, 'Garder'], ['1K à 10K€/jour, Trybe, Claude, Meta Ads…', 'MASTER', '1:00:05', true, 'Garder'], ['L\'histoire complète de One Piece', 'Mont Corvo', '4:13:30', false, 'Manga'], ['Le tissu surpuissant que personne n\'entraîne', 'Métrique Musculaire', '12:41', false, 'Hors sujet']];
scene('methode', ['Il fait défiler', 'Il relève titre, chaîne, durée', 'Il classe', 'Je relis'], (root, m) => {
  const m2 = S(m, 'm2'), m3 = S(m, 'm3'), tRl = wt(m2, 'releve') - .2, tCl = wt(m3, 'classe') - .2, tRe = wt(m3, 'relis') - .2;
  const hd = titres(root, [['Il fait ' + kc('défiler'), m2.start - .1], ['Il relève ' + kc('titre, chaîne, durée'), tRl], ['Il ' + kc('classe'), tCl], ['Je ' + kc('relis'), tRe]]);
  const PL = plateau(root), W = PL.w, ORD = [5, 6, 7, 8, 2], caps = ORD.map((n, i) => capture(W, CP(n), 90, i * 610, CAPW, CW2, CH2)), row = caps[4];
  const [tx0, ty0] = row.at(156, 170), [cx0, cy0] = row.at(156, 188), [dx0, dy0] = row.at(128, 218);
  const hT = halo(W, tx0, ty0, 330 * row.s, 16 * row.s), hC = halo(W, cx0, cy0, 110 * row.s, 12 * row.s), hD = halo(W, dx0, dy0, 26 * row.s, 12 * row.s);
  const TY = 4 * 610 + 700, tab = carte(W, 40, TY, 1000, 560); recon(tab, 760, 20);
  ui(tab, 'Titre', 30, 60, 500, 50, 'font:900 30px/1 var(--font);color:#6A6B80'); ui(tab, 'Chaîne', 460, 60, 200, 50, 'font:900 30px/1 var(--font);color:#6A6B80'); ui(tab, 'Durée', 670, 60, 140, 50, 'font:900 30px/1 var(--font);color:#6A6B80');
  const rows = DATA.map(([ti, ch, du, ok, why], i) => { const r = bx(tab, 20, 124 + i * 104, 960, 92, 'border-radius:16px;background:#FAFAFD;border:2px solid #ECEAF3');
    ui(r, ti, 14, 0, 420, 92, 'font:700 24px/1.15 var(--font);color:#1E1E2A;white-space:normal'); ui(r, ch, 444, 0, 196, 92, 'font:600 23px/1.1 var(--font);color:#3D3D52;white-space:normal'); ui(r, du, 650, 0, 130, 92, `font:800 24px/1 'JetBrains Mono',monospace;color:#3D3D52;white-space:nowrap`);
    const tg = bx(tab, 806, 124 + i * 104 + 20, 168, 52, `border-radius:26px;background:${ok ? GRN2 : RED2}`); ui(tg, ok ? 'Garder' : 'Supprimer', 0, 0, 168, 52, 'justify-content:center;font:800 25px/1 var(--font);color:#fff;white-space:nowrap'); return { r, tg, ok }; });
  const pas = pastille(W, 'Je relis ce qu\'il garde', 220, TY + 600, 640, VIO);
  const tFill = Math.max(tRl + 2.2, wt(m2, 'chaque') - .1), tR = rows.map((_, i) => tFill + i * .35);
  ev('whoosh', m2.start + .2, { dur: 1.0 }); ['titre', 'chaine', 'duree'].forEach(k => ev('pop', wt(m2, k), { amp: .35 })); ev('whoosh', tFill - .2, { dur: .5 }); tR.forEach(a => ev('pop', a, { amp: .3 })); rows.forEach((_, i) => ev(i < 2 ? 'ding' : 'thump', tCl + .5 + i * .35, i < 2 ? { f: 1318 } : { amp: .3 })); ev('ding', tRe + .4, { f: 1760 });
  return t => { hd(t); haloUpd(hT, t, wt(m2, 'titre') - .05, tFill); haloUpd(hC, t, wt(m2, 'chaine') - .05, tFill); haloUpd(hD, t, wt(m2, 'duree') - .05, tFill);
    glisse(tab, t, tFill - .4, 0, 200); rows.forEach(({ r, tg, ok }, i) => { glisse(r, t, tR[i], 0, 40, .35); const a = tCl + .5 + i * .35; const p = P(t, a, .35); tg.style.opacity = cl(p * 3); tg.style.transform = `translateX(${((1 - eo(p)) * 120).toFixed(1)}px)`; tg.style.visibility = t < a - .02 ? 'hidden' : 'visible';
      r.style.opacity = t >= tRe + .2 && !ok ? .45 : 1; r.style.borderColor = t >= tRe + .2 && ok ? GRN2 : '#ECEAF3'; });
    pastilleUpd(pas, t, tRe + .3);
    PL.cam(t, [{ t: m.start, x: 540, y: 287, z: .9 }, { t: m2.start + .2, x: 540, y: 287, z: .9 }, { t: tRl - .3, x: 540, y: 4 * 610 + 287, z: .9 }, { t: tRl + .3, x: tx0 + 240, y: ty0 + 40, z: 1.55 }, { t: tFill - .5, x: tx0 + 200, y: ty0 + 50, z: 1.55 }, { t: tFill + .4, x: 540, y: TY + 300, z: .95 }, { t: tRe, x: 540, y: TY + 300, z: .95 }, { t: tRe + .6, x: 540, y: TY + 380, z: .9 }, { t: m.end, x: 540, y: TY + 390, z: .9 }]); };
});

/* ----- 6 — la suppression en boucle : zoom sur le vrai menu, le vrai bandeau « Supprimée… », puis la liste file en accéléré ----- */
scene('suppression', ['Il supprime en boucle', 'Ici, accéléré'], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), tMe = wt(s1, 'menu') - .25, tSu = wt(s1, 'supprimer') - .1, tTo = Math.max(tSu + 1.2, s1.end - .6), tAc = wt(s2, 'acceler') - .2;
  const hd = titres(root, [['Il supprime ' + kc('en boucle'), s1.start - .1], ['Ici, ' + kc('accéléré'), s2.start - .1]]);
  const PL = plateau(root), W = PL.w, cM = capture(W, CP(4), 90, 0, CAPW, CW2, CH2), cT = capture(W, CP(2), 90, 700, CAPW, CW2, CH2);
  const [mx, my] = cM.at(140, 66), [ix, iy] = cM.at(146, 108), hIt = halo(W, ix, iy, 140 * cM.s, 16 * cM.s, RED2), [tx, ty] = cT.at(4, 236), hTo = halo(W, tx, ty, 128 * cT.s, 24 * cT.s, GRN2);
  const LIST = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 9, 10, 11, 12], col = LIST.map((n, i) => capture(W, CP(n), 90, 1400 + i * 610, CAPW, CW2, CH2));
  const cnt = bx(root, 300, VP.y + VP.h - 130, 480, 100, 'z-index:30;border-radius:50px;background:#0F1020;box-shadow:0 14px 34px rgba(0,0,0,.3)'), cv = ui(cnt, '511 vidéos', 0, 0, 480, 100, 'justify-content:center;font:900 46px/1 var(--font);color:#fff;white-space:nowrap');
  const stk = sticker(root, 'Accéléré ×8', 640, VP.y + 40, 360); stk.style.zIndex = 31;
  const st0 = s2.start + .1, steps = Math.floor((tAc - st0) / .4);
  ev('whoosh', tMe, { dur: .5 }); ev('pop', tSu + .2, { amp: .45 }); ev('whoosh', tTo - .3, { dur: .5 }); ev('ding', tTo + .3, { f: 1318 }); for (let k = 0; k < steps; k++) ev('tick', st0 + k * .4, { f: 2600, amp: .3 }); ev('whoosh', tAc, { dur: 1.2 }); for (let k = 0; k < 16; k++) ev('tick', tAc + .2 + k * .2, { f: 2800, amp: .25 }); ev('ding', m.end - .4, { f: 1760 });
  const keys = [{ t: m.start, x: 540, y: 287, z: 1 }, { t: tMe, x: 540, y: 287, z: 1 }, { t: tMe + .5, x: mx + 140, y: my + 140, z: 1.7 }, { t: tTo - .4, x: mx + 140, y: my + 150, z: 1.7 }, { t: tTo + .3, x: tx + 180, y: ty + 20, z: 1.6 }, { t: st0, x: tx + 200, y: ty + 10, z: 1.6 }];
  for (let k = 0; k <= steps; k++) keys.push({ t: st0 + .3 + k * .4, x: 540, y: 1400 + k * 610 + 287, z: .9 }, { t: st0 + .4 + k * .4 - .001, x: 540, y: 1400 + k * 610 + 287, z: .9 });
  keys.push({ t: m.end, x: 540, y: 1400 + 15 * 610 + 287, z: .7 });
  return t => { hd(t); haloUpd(hIt, t, tSu + .1, tTo - .3); haloUpd(hTo, t, tTo + .3, st0 + .2);
    let n = 511; if (t >= st0) n = 511 - Math.min(steps, Math.floor((t - st0) / .4) + 1); const n0 = n; if (t >= tAc) n = Math.round(lerp(n0, 48, io(P(t, tAc, m.end - tAc - .4))));
    glisse(cnt, t, s2.start, 0, 140); cv.textContent = n + ' vidéos'; stickerUpd(stk, t, tAc + .1);
    PL.cam(t, keys); };
});

/* ----- 7 — le résultat : le compteur tombe de 511 à 48, la barre se remplit à 90 %, on glisse vers les 15 minutes ----- */
scene('resultat', ['511 → 48', '≈ 90 % en 15 min'], (root, m) => {
  const r1 = S(m, 'r1'), r2 = S(m, 'r2'), tB = r2.start, tQ = wt(r2, 'quinzaine') - .2;
  const hd = titres(root, [[kc('511 → 48'), r1.start - .1], ['≈ 90 % en ' + kc('15 min'), tB - .1]]);
  const PL = plateau(root), W = PL.w;
  const big = carte(W, 140, 0, 800, 520), bn = ui(big, '511', 0, 50, 800, 300, 'justify-content:center;font:900 250px/1 var(--font);color:#0F1020;letter-spacing:-.04em;white-space:nowrap'); ui(big, 'vidéos dans la liste', 0, 380, 800, 70, 'justify-content:center;font:800 40px/1 var(--font);color:#6A6B80;white-space:nowrap');
  const bc = carte(W, 140, 700, 800, 360); ui(bc, '≈ 90 %', 0, 40, 800, 130, 'justify-content:center;font:900 120px/1 var(--font);color:' + GRN2 + ';white-space:nowrap'); ui(bc, 'supprimées automatiquement', 0, 180, 800, 60, 'justify-content:center;font:800 36px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const bb = bx(bc, 60, 270, 680, 46, 'border-radius:23px;background:#ECEAF3;overflow:hidden'), bf = bx(bb, 0, 0, 680, 46, `background:${GRN2};transform-origin:0 50%`);
  const ck = carte(W, 1180, 700, 560, 360), ring = mk(ck, 'abs', `<svg viewBox="0 0 120 120" width="100%" height="100%"><circle cx="60" cy="60" r="50" fill="none" stroke="#ECEAF3" stroke-width="12"/><circle id="arc6" cx="60" cy="60" r="50" fill="none" stroke="${VIO}" stroke-width="12" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="314" transform="rotate(-90 60 60)"/></svg>`); ring.dataset.deco = ''; place(ring, 40, 60, 240, 240);
  ui(ck, '≈ 15 min', 290, 120, 260, 120, `font:900 64px/1 var(--font);color:${VIO};white-space:nowrap`);
  const t1 = r1.start + .3;
  ev('whoosh', m.start + .1, { dur: .4 }); ticks(t1, 10, 2600); ev('thump', t1 + 1.3, { amp: .5 }); ev('whoosh', tB, { dur: .6 }); ev('ding', tB + 1.0, { f: 1318 }); ev('whoosh', tQ, { dur: .6 }); ev('ding', tQ + 1.0, { f: 1760 });
  return t => { hd(t); bn.textContent = String(Math.round(lerp(511, 48, io(P(t, t1, 1.3))))); bf.style.transform = `scaleX(${(.9 * io(P(t, tB + .4, .9))).toFixed(3)})`;
    const arc = document.getElementById('arc6'); if (arc) arc.setAttribute('stroke-dashoffset', String(314 - 314 * io(P(t, tQ + .4, 1.0))));
    PL.cam(t, [{ t: m.start, x: 540, y: 260, z: 1.05 }, { t: tB - .2, x: 540, y: 260, z: 1.08 }, { t: tB + .4, x: 540, y: 880, z: 1.05 }, { t: tQ - .1, x: 540, y: 880, z: 1.05 }, { t: tQ + .4, x: 1460, y: 880, z: 1.05 }, { t: Math.min(m.end - .6, tQ + 1.8), x: 940, y: 560, z: .56 }, { t: m.end, x: 940, y: 560, z: .57 }]); };
});

/* ----- 8 — appel : abonne-toi (carte du compte Reflex IA) ----- */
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
