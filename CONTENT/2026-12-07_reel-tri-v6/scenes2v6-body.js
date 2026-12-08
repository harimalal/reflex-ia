/* ===== reel n°2 v6 « 463 vidéos supprimées » — prototype du style « l'image illustre la voix » (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026).
   Un plateau par scène, une caméra qui va chercher ce que dit la voix, des éléments qui glissent ; titre court qui change à chaque idée ; sous-titres gardés.
   Vrai : les 16 captures de la liste « À regarder plus tard » (en-tête « 585 vidéos », menus « Supprimer de À regarder plus tard », bandeaux « Supprimée… »,
   lignes de vidéos avec titre, chaîne, durée), la page claude.com/chrome. Reconstitué : panneau Claude in Chrome, cartes Claude Code / Cowork, champ mot de passe. ===== */
OUV.pillY = 1330;
const BGV = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['liste', 'criteres', 'extension', 'methode', 'suppression', 'resultat'].forEach(k => ORIG[k] = BGV);
const CW2 = 432, CH2 = 276, CAPW = 900;   /* captures 432 × 276 montrées à 900 px de large (entières) */
const CP = i => `assets/captures/cap${String(i).padStart(2, '0')}.jpg`;
const RED2 = '#E5383B', GRN2 = '#19A974', VIO = '#6C5CE7';
const mark2 = (p, ok, x, y, d = 96) => { const e = bx(p, x, y, d, d, `border-radius:50%;background:${ok ? GRN2 : RED2};box-shadow:0 10px 24px rgba(0,0,0,.25);padding:${d * .2}px`); e.innerHTML = ok ? ICON.check() : CROSS; return e; };
const popIn = (e, t, a) => { const p = P(t, a, .35); e.style.opacity = cl(p * 3); e.style.transform = `scale(${(.3 + .7 * eoBack(p)).toFixed(3)})`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — ma liste : le vrai en-tête « 585 vidéos » (zoom), puis on descend dans la vraie liste, le compteur des chargées monte ----- */
scene('liste', ['Ma liste « À regarder plus tard »', '585 annoncées', '511 chargées'], (root, m) => {
  const l1 = S(m, 'l1'), t585 = wt(l1, 'cinq') - .15, tDown = wt(l1, 'onze') - .5;
  const hd = titres(root, [['Ma liste ' + kc('« À regarder plus tard »'), l1.start - .1], [kc('585') + ' annoncées', t585], [kc('511') + ' chargées', tDown]]);
  const PL = plateau(root), W = PL.w, caps = Array.from({ length: 16 }, (_, i) => capture(W, CP(i + 1), 90, i * 610, CAPW, CW2, CH2));
  const [hx, hy] = caps[0].at(232, 98), h585 = halo(W, hx, hy, 80, 26, VIO);
  const cnt = bx(root, 300, VP.y + VP.h - 130, 480, 100, 'z-index:30;border-radius:50px;background:#0F1020;box-shadow:0 14px 34px rgba(0,0,0,.3)'), cv = ui(cnt, '0 chargées', 0, 0, 480, 100, 'justify-content:center;font:900 46px/1 var(--font);color:#fff;white-space:nowrap');
  /* la méthode manuelle, sans IA : 2 clics par vidéo (⋮ puis « Supprimer de À regarder plus tard ») */
  const man = sticker(root, 'À la main : 511 × 2 clics', 180, VP.y + 60, 720, 40); man.style.zIndex = 31;
  ev('whoosh', t585 - .3, { dur: .5 }); ev('ding', t585 + .4, { f: 1318 }); ev('whoosh', tDown, { dur: 1.0 }); ticks(tDown + .2, 10, 2600); ev('thump', tDown + 1.0, { amp: .4 });
  return t => { hd(t); haloUpd(h585, t, t585 + .2, tDown); stickerUpd(man, t, tDown + 1.0);
    glisse(cnt, t, tDown + .1, 0, 140); cv.textContent = Math.round(511 * io(P(t, tDown + .2, Math.max(.8, m.end - tDown - .5)))) + ' chargées';
    PL.cam(t, [{ t: m.start, x: 540, y: 287, z: 1.17 }, { t: t585 - .3, x: 540, y: 287, z: 1.17 }, { t: t585 + .3, x: hx + 40, y: hy + 13, z: 2.2 }, { t: tDown, x: hx + 30, y: hy + 13, z: 2.25 }, { t: tDown + .7, x: 540, y: 900, z: 1.17 }, { t: m.end, x: 540, y: 14 * 610 + 287, z: 1.17 }]); };
});

/* ----- 3 — mes critères : ils s'écrivent dans le panneau Claude in Chrome, la caméra suit chaque ligne ----- */
const SUPP = [['Mangas', 'c2', 'mangas'], ['Moins de 10 minutes', 'c2', 'minutes'], ['Hors IA et business', 'c2', 'business'], ['Putaclic', 'c2', 'putaclic'], ['Revues de personnalités', 'c2', 'personnalit'], ['Tutos d\'outils', 'c2', 'tutos']];
const GARD = [['Formations', 'c3', 'formations'], ['Startups', 'c3', 'startups'], ['SaaS', 'c3', 'saas'], ['Plus de 40 min sur Claude Code', 'c3', 'claude']];
scene('criteres', ['Mes critères', 'À supprimer :', 'À garder :'], (root, m) => {
  const c1 = S(m, 'c1'), c2 = S(m, 'c2'), c4 = S(m, 'c3'), tGa = wt(c2, 'garder') - .1;
  const hd = titres(root, [['Mes ' + kc('critères'), c1.start - .1], [kc('À supprimer', RED2) + ' :', c2.start - .1], [kc('À garder', GRN2) + ' :', tGa]]);
  const PL = plateau(root), W = PL.w;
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
  const keys = [{ t: m.start, x: 540, y: 330, z: 1.17 }, { t: c2.start - .2, x: 540, y: 330, z: 1.17 }, { t: c2.start + .2, x: 540, y: 520, z: 1.17 }];
  ALL.forEach(({ a, y }) => keys.push({ t: a + .15, x: 540, y: Math.max(520, y - 120), z: 1.17 }));
  keys.push({ t: tEnd, x: 540, y: 1180, z: 1.17 }, { t: m.end, x: 540, y: 1200, z: 1.18 });
  return t => { hd(t); typeIn(ub, 'Trie ma liste « À regarder plus tard » avec mes critères', t, tTy, c1.end + .3); ub.style.visibility = t < tTy - .02 ? 'hidden' : 'visible';
    glisse(hS, t, c2.start, -80, 0); glisse(hG, t, tGa, -80, 0); ALL.forEach(({ e, a }) => glisse(e, t, a, 160, 0, .45));
    PL.cam(t, keys); };
});

/* ----- 3 — dans mon onglet YouTube, déjà connecté (zoom sur le vrai compte), aucun mot de passe ----- */
scene('extension', ['Dans mon onglet YouTube', 'Déjà connecté', 'Aucun mot de passe'], (root, m) => {
  const x1 = S(m, 'x1'), tOn = x1.start, tAv = wt(x1, 'connect') - .2, tPw = wt(x1, 'mot') - .3;
  const hd = titres(root, [['Dans ' + kc('mon onglet YouTube'), tOn - .1], ['Déjà ' + kc('connecté'), tAv], [kc('Aucun') + ' mot de passe', tPw]]);
  const PL = plateau(root), W = PL.w;
  const yt = capture(W, CP(3), 90, 0, CAPW, CW2, CH2), [ax, ay] = yt.at(402, 2), hAv = halo(W, ax, ay, 26 * yt.s, 24 * yt.s, VIO);
  const side = carte(W, 1010, 0, 320, 575, `background:${CA.bg}`); logoAt(side, 'claude', 22, 20, 44); ui(side, 'Claude', 76, 18, 200, 50, `font:800 30px/1 var(--font);color:${CA.ink}`); recon(side, 50, 520); side.style.display = 'none';
  const sb = ui(side, '', 20, 90, 280, 120, `align-items:flex-start;display:block;padding:14px;border-radius:16px;background:${CA.user};font:500 24px/1.25 var(--font);color:${CA.ink};white-space:normal`);
  const strip = carte(W, 90, 600, 900, 250, `background:${CA.bg}`); logoAt(strip, 'claude', 28, 26, 56); ui(strip, 'Claude in Chrome', 100, 24, 500, 60, `font:800 36px/1 var(--font);color:${CA.ink};white-space:nowrap`); ui(strip, 'youtube.com · déjà connecté', 520, 24, 350, 60, `justify-content:flex-end;font:700 26px/1 var(--font);color:${GRN2};white-space:nowrap`); recon(strip, 650, 200);
  const sb2 = ui(strip, '', 28, 100, 844, 86, `justify-content:flex-start;padding:0 24px;border-radius:22px;background:${CA.user};font:600 32px/1 var(--font);color:${CA.ink};white-space:nowrap`);
  const pw = carte(W, 90, 1000, 900, 170); ui(pw, 'Mot de passe', 36, 20, 400, 50, 'font:800 36px/1 var(--font);color:#6A6B80;white-space:nowrap'); bx(pw, 36, 80, 628, 64, 'border-radius:14px;background:#F1F0F6'); ui(pw, '••••••••••', 60, 80, 400, 64, 'font:900 40px/1 var(--font);color:#9B99B0;white-space:nowrap');
  const bar = bx(pw, 20, 105, 660, 8, `background:${RED2};border-radius:4px;transform-origin:0 50%`);
  const pas = pastille(W, 'Aucun mot de passe', 240, 1210, 600, GRN2, 34);
  ev('whoosh', tOn + .1, { dur: .5 }); ev('ding', tAv + .4, { f: 1318 }); ev('whoosh', tPw, { dur: .4 }); ev('thump', tPw + .5, { amp: .4 }); ev('ding', tPw + .9, { f: 1568 });
  return t => { hd(t); glisse(side, t, tOn + .2, 220, 0); typeIn(sb, 'Trie ma liste « À regarder plus tard »', t, tOn + .5, tAv - .1); glisse(strip, t, tOn + .1, 0, 160); typeIn(sb2, 'Trie ma liste « À regarder plus tard »', t, tOn + .5, tAv - .1); haloUpd(hAv, t, tAv + .3, tPw);
    glisse(pw, t, tPw, 0, 120); bar.style.transform = `scaleX(${io(P(t, tPw + .45, .4)).toFixed(3)})`; pastilleUpd(pas, t, tPw + .9);
    PL.cam(t, [{ t: m.start, x: 540, y: 425, z: 1.12 }, { t: tOn + .3, x: 540, y: 425, z: 1.12 }, { t: tAv, x: 540, y: 425, z: 1.13 }, { t: tAv + .5, x: ax + 20, y: ay + 60, z: 1.6 }, { t: tPw - .2, x: ax - 40, y: ay + 80, z: 1.6 }, { t: tPw + .4, x: 540, y: 960, z: 1.15 }, { t: m.end, x: 540, y: 970, z: 1.16 }]); };
});

/* ----- 5 — la méthode : il fait défiler, relève titre / chaîne / durée sur une vraie ligne, remplit un tableau, classe, je relis ----- */
const DATA = [['Comment valider une idée de SaaS à l\'ère de l\'IA ?', 'Yannis Haismann', '1:42:26', true, 'Garder'], ['1K à 10K€/jour, Trybe, Claude, Meta Ads…', 'MASTER', '1:00:05', true, 'Garder'], ['L\'histoire complète de One Piece', 'Mont Corvo', '4:13:30', false, 'Manga'], ['Le tissu surpuissant que personne n\'entraîne', 'Métrique Musculaire', '12:41', false, 'Hors sujet']];
scene('methode', ['Il lit toute la liste', 'Titre, chaîne, durée', 'Il classe'], (root, m) => {
  const m2 = S(m, 'm1'), tRl = wt(m2, 'titre') - .5, tCl = wt(m2, 'classe') - .2, tRe = 1e9;
  const hd = titres(root, [['Il lit ' + kc('toute la liste'), m2.start - .1], [kc('Titre, chaîne, durée'), tRl], ['Il ' + kc('classe'), tCl]]);
  const PL = plateau(root), W = PL.w, ORD = [5, 6, 7, 8, 2], caps = ORD.map((n, i) => capture(W, CP(n), 90, i * 610, CAPW, CW2, CH2)), row = caps[4];
  const [tx0, ty0] = row.at(156, 170), [cx0, cy0] = row.at(156, 188), [dx0, dy0] = row.at(128, 218);
  const hT = halo(W, tx0, ty0, 330 * row.s, 16 * row.s), hC = halo(W, cx0, cy0, 110 * row.s, 12 * row.s), hD = halo(W, dx0, dy0, 26 * row.s, 12 * row.s);
  const TY = 4 * 610 + 700, tab = carte(W, 40, TY, 1000, 780); recon(tab, 760, 20);
  ui(tab, 'Titre', 30, 60, 400, 50, 'font:900 36px/1 var(--font);color:#6A6B80'); ui(tab, 'Chaîne', 460, 60, 200, 50, 'font:900 36px/1 var(--font);color:#6A6B80'); ui(tab, 'Durée', 670, 60, 140, 50, 'font:900 36px/1 var(--font);color:#6A6B80');
  const rows = DATA.map(([ti, ch, du, ok, why], i) => { const r = bx(tab, 20, 124 + i * 160, 960, 146, 'border-radius:16px;background:#FAFAFD;border:2px solid #ECEAF3');
    ui(r, ti, 14, 0, 420, 146, 'font:800 31px/1.12 var(--font);color:#1E1E2A;white-space:normal'); ui(r, ch, 444, 0, 196, 146, 'font:700 29px/1.1 var(--font);color:#3D3D52;white-space:normal'); ui(r, du, 650, 0, 150, 146, `font:800 29px/1 'JetBrains Mono',monospace;color:#3D3D52;white-space:nowrap`);
    const tg = bx(tab, 806, 124 + i * 160 + 44, 168, 60, `border-radius:26px;background:${ok ? GRN2 : RED2}`); ui(tg, ok ? 'Garder' : 'Supprimer', 0, 0, 168, 60, 'justify-content:center;font:800 27px/1 var(--font);color:#fff;white-space:nowrap'); return { r, tg, ok }; });
  const tFill = wt(m2, 'duree') + .5, tR = rows.map((_, i) => tFill + i * .35);
  ev('whoosh', m2.start + .2, { dur: 1.0 }); ['titre', 'chaine', 'duree'].forEach(k => ev('pop', wt(m2, k), { amp: .35 })); ev('whoosh', tFill - .2, { dur: .5 }); tR.forEach(a => ev('pop', a, { amp: .3 })); rows.forEach((_, i) => ev(i < 2 ? 'ding' : 'thump', tCl + .5 + i * .35, i < 2 ? { f: 1318 } : { amp: .3 })); 
  return t => { hd(t); haloUpd(hT, t, wt(m2, 'titre') - .05, tFill); haloUpd(hC, t, wt(m2, 'chaine') - .05, tFill); haloUpd(hD, t, wt(m2, 'duree') - .05, tFill);
    glisse(tab, t, tFill - .4, 0, 200); rows.forEach(({ r, tg, ok }, i) => { glisse(r, t, tR[i], 0, 40, .35); const a = tCl + .5 + i * .35; const p = P(t, a, .35); tg.style.opacity = cl(p * 3); tg.style.transform = `translateX(${((1 - eo(p)) * 120).toFixed(1)}px)`; tg.style.visibility = t < a - .02 ? 'hidden' : 'visible';
      r.style.opacity = t >= tRe + .2 && !ok ? .45 : 1; r.style.borderColor = t >= tRe + .2 && ok ? GRN2 : '#ECEAF3'; });
    PL.cam(t, [{ t: m.start, x: 540, y: 287, z: 1.17 }, { t: m2.start + .2, x: 540, y: 287, z: 1.17 }, { t: tRl - .2, x: 540, y: 4 * 610 + 287, z: 1.17 }, { t: tRl + .3, x: tx0 + 240, y: ty0 + 40, z: 1.55 }, { t: tFill - .5, x: tx0 + 200, y: ty0 + 50, z: 1.55 }, { t: tFill + .4, x: 540, y: TY + 390, z: 1.04 }, { t: m.end, x: 540, y: TY + 395, z: 1.05 }]); };
});

/* ----- 5 — la suppression, tout seul : les VRAIES images de la liste se succèdent sur place (menu ouvert, « Supprimer de À regarder plus tard »,
   bandeau « Supprimée… », numéros de vidéo qui avancent), le curseur de Claude clique ; puis en accéléré ----- */
const FRM = [[4, 167, 115], [5, 168, 115], [6, 275, 176], [7, 275, 176], [8, 275, 176], [9, 275, 176], [11, 275, 176], [12, 275, 176], [13, 275, 176], [14, 275, 176], [10, 0, 0], [15, 0, 0], [16, 0, 0]];
scene('suppression', ['Il supprime tout seul', 'Un geste toutes les 400 ms', 'Ici, en accéléré'], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), tMe = wt(s1, 'menu') - .2, tSu = wt(s1, 'supprimer') - .1, tNx = wt(s1, 'suivante') - .2, tAc = wt(s2, 'acceler') - .2;
  const hd = titres(root, [['Il supprime ' + kc('tout seul'), s1.start - .1], ['Un geste toutes les ' + kc('400 ms'), s2.start - .1], ['Ici, en ' + kc('accéléré'), tAc]]);
  const PL = plateau(root), W = PL.w, fr = FRM.map(([n]) => capture(W, CP(n), 90, 0, CAPW, CW2, CH2)), sc = fr[0].s;
  const cur = bx(W, 0, 0, 200, 90, 'z-index:20'); cur.innerHTML = '<svg viewBox="0 0 32 40" width="44" height="55"><path d="M4 2l22 20-10 1.5 6 12-5 2.5-6-12L4 34z" fill="#D97757" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  ui(cur, 'Claude', 40, 40, 120, 40, 'justify-content:center;border-radius:20px;background:#D97757;font:800 22px/1 var(--font);color:#fff;white-space:nowrap');
  const cnt = carte(W, 190, 600, 700, 150, 'background:#0F1020'), cv = ui(cnt, '511 vidéos', 0, 0, 700, 150, 'justify-content:center;font:900 72px/1 var(--font);color:#fff;white-space:nowrap');
  const st1 = sticker(W, 'Aucun clic de ma part', 330, -100, 520, 36), st2 = sticker(W, 'Accéléré ×8', 560, -100, 340, 38);
  const [ix, iy] = fr[0].at(150, 108), hIt = halo(W, ix, iy, 140 * sc, 16 * sc, RED2);
  const t0 = tNx, step0 = .4, nSlow = Math.max(1, Math.floor((tAc - t0) / step0)), tEnd = m.end - .4;
  /* image courante : avant « suivante » = 0 ; puis une image toutes les 0,4 s ; puis en accéléré une image toutes les 0,12 s (en boucle) */
  const frameAt = t => t < t0 ? 0 : t < tAc ? Math.min(FRM.length - 1, 1 + Math.floor((t - t0) / step0)) : 1 + Math.floor((t - tAc) / .12) % (FRM.length - 1);
  const gone = t => t < tSu + .4 ? 0 : t < t0 ? 1 : t < tAc ? 1 + Math.floor((t - t0) / step0) : 0;
  ev('whoosh', tMe, { dur: .4 }); ev('pop', tSu + .2, { amp: .5 }); ev('thump', tSu + .3, { amp: .35 }); for (let k = 0; k <= nSlow; k++) { ev('pop', t0 + k * step0, { amp: .3 }); }
  ev('whoosh', tAc, { dur: 1.0 }); for (let k = 0; k < 18; k++) ev('tick', tAc + .1 + k * .15, { f: 2800, amp: .25 }); ev('ding', tEnd, { f: 1760 });
  return t => { hd(t); const k = frameAt(t); fr.forEach((f, i) => f.b.style.visibility = i === k ? 'visible' : 'hidden');
    const [, px, py] = FRM[k], has = px > 0; cur.style.visibility = has ? 'visible' : 'hidden';
    if (has) { const [cx, cy] = fr[k].at(px + 40, py + 6), jig = t < t0 ? (1 - io(P(t, tMe, .5))) * 120 : 0; cur.style.transform = `translate(${(cx + jig).toFixed(1)}px,${(cy + jig * .6).toFixed(1)}px)`; }
    haloUpd(hIt, t, tSu + .1, t0);
    let n = 511 - gone(t); if (t >= tAc) n = Math.round(lerp(511 - nSlow - 1, 48, io(P(t, tAc, tEnd - tAc)))); cv.textContent = n + ' vidéos';
    stickerUpd(st1, t, wt(s1, 'seul') - .1); st1.style.opacity = t < tAc ? st1.style.opacity : 0; stickerUpd(st2, t, tAc + .1);
    PL.cam(t, [{ t: m.start, x: 540, y: 345, z: 1.12 }, { t: tMe, x: 540, y: 345, z: 1.12 }, { t: tMe + .45, x: ix + 120, y: iy + 30, z: 1.75 }, { t: t0 - .1, x: ix + 120, y: iy + 30, z: 1.75 }, { t: t0 + .35, x: 540, y: 345, z: 1.12 }, { t: m.end, x: 540, y: 348, z: 1.13 }]); };
});

/* ----- 6 — le résultat : 511 → 48, 90 % automatiquement, je relis les 48 ----- */
scene('resultat', ['511 → 48', '90 % supprimées', 'Je relis les 48'], (root, m) => {
  const r1 = S(m, 'r1'), r2 = S(m, 'r2'), tB = r2.start, tRe = wt(r2, 'relire') - .3;
  const hd = titres(root, [[kc('511 → 48'), r1.start - .1], [kc('90 %') + ' supprimées', tB - .1], ['Je relis les ' + kc('48'), tRe]]);
  const PL = plateau(root), W = PL.w;
  const big = carte(W, 40, 0, 1000, 700), bn = ui(big, '511', 0, 90, 1000, 360, 'justify-content:center;font:900 320px/1 var(--font);color:#0F1020;letter-spacing:-.04em;white-space:nowrap'); ui(big, 'vidéos dans la liste', 0, 520, 1000, 80, 'justify-content:center;font:800 52px/1 var(--font);color:#6A6B80;white-space:nowrap');
  const bc = carte(W, 40, 860, 1000, 640); ui(bc, '90 %', 0, 80, 1000, 220, 'justify-content:center;font:900 200px/1 var(--font);color:' + GRN2 + ';white-space:nowrap'); ui(bc, 'supprimées automatiquement', 0, 330, 1000, 70, 'justify-content:center;font:800 50px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const bb = bx(bc, 80, 460, 840, 60, 'border-radius:23px;background:#ECEAF3;overflow:hidden'), bf = bx(bb, 0, 0, 840, 60, `background:${GRN2};transform-origin:0 50%`);
  const rv = capture(W, CP(16), 1180, 860, 1000, CW2, CH2), ok = mark2(rv.b, true, 1000 - 140, 24, 116);
  const t1 = r1.start + .3;
  ev('whoosh', m.start + .1, { dur: .4 }); ticks(t1, 10, 2600); ev('thump', t1 + 1.3, { amp: .5 }); ev('whoosh', tB, { dur: .6 }); ev('ding', tB + 1.0, { f: 1318 }); ev('whoosh', tRe, { dur: .6 }); ev('ding', tRe + .9, { f: 1760 });
  return t => { hd(t); bn.textContent = String(Math.round(lerp(511, 48, io(P(t, t1, 1.3))))); bf.style.transform = `scaleX(${(.9 * io(P(t, tB + .4, .9))).toFixed(3)})`; popIn(ok, t, tRe + .7);
    PL.cam(t, [{ t: m.start, x: 540, y: 350, z: 1.04 }, { t: tB - .2, x: 540, y: 350, z: 1.06 }, { t: tB + .4, x: 540, y: 1180, z: 1.04 }, { t: tRe - .1, x: 540, y: 1180, z: 1.05 }, { t: tRe + .5, x: 1680, y: 1180, z: 1.04 }, { t: m.end, x: 1680, y: 1185, z: 1.06 }]); };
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
