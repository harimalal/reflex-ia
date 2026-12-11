OUV.pillY = 1492;   /* v7 : la pastille de la couverture se range avant la zone des sous-titres */
ORIG.resultat = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(229,56,100,.08)']; ORIG.probleme = ['#FBF1ED', 'rgba(232,67,147,.11)', 'rgba(255,193,7,.14)'];
ORIG.vinted = ['#E8F3FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.08)']; ORIG.vintedform = ['#E8F3FB', 'rgba(0,119,130,.12)', 'rgba(59,139,212,.10)'];
ORIG.lbc = ['#FBF1ED', 'rgba(236,90,19,.12)', 'rgba(255,193,7,.12)']; ORIG.lbcform = ['#FBF1ED', 'rgba(236,90,19,.12)', 'rgba(232,67,147,.08)'];
ORIG.chaine = ['#EAF7F1', 'rgba(25,169,116,.13)', 'rgba(59,139,212,.09)']; ORIG.notion = ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(59,139,212,.09)'];
ORIG.chrome = ['#EAF7F1', 'rgba(217,119,87,.13)', 'rgba(25,169,116,.10)']; ORIG.systeme = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(217,119,87,.10)'];
const V18 = '#6C5CE7', CL18 = '#D97757';
/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], (root, m) => {   /* couverture en calques + compteur « 320 € » sur « trois cent vingt euros » */
  const f = introCover(root, m), s1 = S(m, 's1');
  const cnt = mk(root, 'abs', null); cnt.dataset.deco = ''; cnt.dataset.bleed = ''; place(cnt, 215, 880, 650, 250); cnt.style.cssText += ';z-index:20;border-radius:48px;background:#FFD93B;box-shadow:0 30px 70px rgba(0,0,0,.55)';
  const v = ui(cnt, '0 €', 0, 14, 650, 160, 'justify-content:center;font:900 128px/1 var(--font);letter-spacing:-.05em');
  ui(cnt, 'par foyer, en moyenne', 0, 192, 650, 46, 'justify-content:center;font:800 36px/1 var(--font)');
  const tC = wt(s1, 'trois') - .2, tO = m.end - .5;
  ev('pop', tC, { amp: .7 }); for (let k = 0; k < 9; k++) ev('tick', tC + .12 + k * .09, { f: 1600 + k * 120, amp: .4 }); ev('ding', tC + 1.0, { f: 1760 });
  return t => { f(t); const p = P(t, tC, .45), q = P(t, tO, .3);
    put(cnt, { s: (.4 + .6 * eoBack(p)) * (1 + .05 * Math.sin(Math.PI * P(t, tC + 1, .4))), r: 0, op: cl(p * 3) * (1 - q) }); cnt.style.visibility = t < tC || q >= 1 ? 'hidden' : 'visible';
    v.textContent = Math.round(320 * eo(P(t, tC + .1, .9))) + ' €'; };
});


/* ----- 1 — le résultat d'abord : les deux annonces finies (vraies photos, annonces d'exemple) ----- */
function listingCard(root, x, y, photo, pos, head, lines, price) {
  const c = card(root, x, y, 413, 860);
  const hd = mk(c, 'abs', null); hd.dataset.deco = ''; place(hd, 0, 0, 413, 86); hd.style.background = '#fff';
  head(hd); exTag(c, 413 - 24 - 150, 20);
  const ph = picture(c, photo, 24, 96, 365, 520, 22); ph.querySelector('img').style.objectPosition = pos;
  if (price) ui(c, price, 24, 636, 365, 76, 'font:900 60px/1 var(--font)');
  lines.forEach((l, i) => ui(c, l, 24, (price ? 724 : 640) + i * 66, 365, 60, `font:${i ? 700 : 800} ${i ? 30 : 33}px/1.1 var(--font);color:${i ? MUTED : INK}`));
  return c;
}
scene('resultat', ['Le résultat', 'Rempli par Claude'], (root, m) => {
  const s2 = S(m, 's2');
  const lab = titres(root, [['Le ' + kc('résultat'), s2.start - .1]]);
  const A = listingCard(root, 84, 470, 'assets/photos/polo.jpg', '50% 32%', hd => vtLogo(hd, 24, 16), ['Polo Ralph Lauren', 'M · Très bon état'], '25,00 €');
  const B = listingCard(root, 517, 470, 'assets/photos/p208.jpg', '70% 55%', hd => lbcLogo(hd, 24, 20, 38), ['Peugeot 208 diesel', '2021 · 68 000 km', 'Entretien à jour'], null);
  const by = mk(root, 'abs', null); by.dataset.deco = ''; place(by, 290, 1380, 500, 110); by.style.cssText += ';border-radius:999px;background:#fff;box-shadow:0 18px 40px rgba(20,15,50,.2)';
  logoAt(by, 'claude', 26, 23, 64); ui(by, 'Rempli par Claude', 104, 0, 380, 110, 'font:900 42px/1 var(--font)');
  const tA = s2.start + .05, tB = tA + .3, tY = wt(s2, 'remplit') - .1, tF = wt(s2, 'photo') - .05;
  ev('whoosh', tA, { dur: .45 }); ev('pop', tA + .1); ev('pop', tB + .1); ev('ding', tY, { f: 1568 }); ev('thump', tF, { amp: .5 });
  return t => { lab(t);
    [[A, tA, -1], [B, tB, 1]].forEach(([c, a, sg]) => { const p = P(t, a, .5), z = .04 * Math.sin(Math.PI * P(t, tF, .5)); put(c, { y: (1 - eoBack(p)) * 300 + Math.sin(t * 1.5 + sg) * 6 * p, r: sg * 2.5 * eo(p), s: (.8 + .2 * eoBack(p)) * (1 + .03 * io(P(t, tA, 3.4)) + z), op: cl(p * 3) }); });
    pop(by, t, tY, 60); };
});

/* ----- 2 — le problème : le temps (vraie photo d'une pile de vêtements) ; 17 % seulement revendent ----- */
const CH = [['Photos', 'photos'], ['Titre', 'titre'], ['Description', 'description'], ['Prix', 'prix']];
scene('probleme', ['Le problème', 'Photos', 'Titre', 'Description', 'Prix'], (root, m) => {
  const s3 = S(m, 's3');
  const lab = titres(root, [['Le ' + kc('problème'), s3.start - .1]]);
  const ph = picture(root, 'assets/photos/pile.jpg', 84, 460, 846, 600, 34);
  const chips = CH.map(([n], i) => { const c = card(root, 84 + (i % 2) * 433, 1090 + Math.floor(i / 2) * 220, 413, 196);
    const ic = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><circle cx="24" cy="24" r="17" fill="none" stroke="#E5383B" stroke-width="4"/><path d="M24 14v11l7 4" stroke="#E5383B" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'); ic.dataset.deco = ''; place(ic, 28, 48, 100, 100);
    ui(c, n, 140, 0, 260, 196, 'font:900 46px/1 var(--font)'); return c; });
  const st = card(root, 84, 1090, 846, 420);
  ui(st, '17 %', 0, 24, 846, 180, 'justify-content:center;font:900 168px/1 var(--font);letter-spacing:-.05em;color:#E5383B');
  ui(st, 'revendent régulièrement', 0, 250, 846, 70, 'justify-content:center;font:900 50px/1 var(--font)');
  ui(st, 'Sondage OpinionWay pour Leboncoin, 2025', 0, 330, 846, 50, `justify-content:center;font:700 28px/1 var(--font);color:${MUTED}`);
  const tC = CH.map(c => wt(s3, c[1]) - .1), tR = wt(s3, 'seuls') - .1;
  ev('whoosh', s3.start, { dur: .4 }); tC.forEach((a, i) => { ev('pop', a); ev('tick', a + .05, { f: 2200 + i * 200, amp: .4 }); }); ev('whoosh', tR, { dur: .5 }); ev('thump', tR + .3, { amp: .7 });
  return t => { lab(t); const pp = P(t, s3.start, .5); put(ph, { y: (1 - eoBack(pp)) * 120, s: (.9 + .1 * eoBack(pp)) * (1 + .05 * io(P(t, s3.start, 8))), op: cl(pp * 3) });
    const out = P(t, tR - .1, .3);
    chips.forEach((c, i) => { const p = P(t, tC[i], .4); put(c, { y: (1 - eoBack(p)) * 100 + (t > tC[i] + .4 && t < tR ? Math.sin(t * 22 + i) * 3 : 0), s: (.85 + .15 * eoBack(p)) * (1 - .2 * out), op: cl(p * 3) * (1 - out) }); c.style.visibility = out >= 1 ? 'hidden' : 'visible'; });
    const ps = P(t, tR + .3, .5); put(st, { s: .6 + .4 * eoBack(ps), op: cl(ps * 3) }); st.style.visibility = t < tR + .3 ? 'hidden' : 'visible'; };
});

/* ----- 3 — Vinted : la vraie photo du polo envoyée à Claude, avec la marque et la taille ----- */
const ASK_V = 'Polo Ralph Lauren, taille M, porté quelques fois. Rédige mon annonce Vinted.';
scene('vinted', ['Sur Vinted'], (root, m) => {
  const s4 = S(m, 's4');
  const lab = titres(root, [['Sur ' + kc('Vinted'), s4.start - .1]]);
  const W = claudeWin(root);
  const ph = picture(W.view, 'assets/photos/polo.jpg', 446, 110, 340, 440, 22); ph.querySelector('img').style.objectPosition = '50% 30%';
  const qb = ui(W.view, '', 126, 580, 690, 220, `align-items:flex-start;padding:24px 30px;border-radius:30px 30px 8px 30px;background:${SOFT};font:800 38px/1.25 var(--font)`);
  const th = dots(W.view, 40, 840);
  const big = picture(root, 'assets/photos/polo.jpg', 230, 620, 620, 800, 30); big.querySelector('img').style.objectPosition = '50% 30%';
  const tPolo = wt(s4, 'polo') - .1, tE = wt(s4, 'envoies') - .1, tQ = wt(s4, 'avec') - .1;
  ev('whoosh', s4.start, { dur: .4 }); ev('pop', tPolo); ev('whoosh', tE, { dur: .5 }); ev('pop', tE + .45); ticks(tQ, 16);
  return t => { lab(t); winIn(W.wd, t, s4.start + .1);
    /* la photo arrive en grand, puis « s'envoie » dans la conversation */
    const pb = P(t, tPolo, .45), go = io(P(t, tE, .5));
    put(big, { x: go * 200, y: (1 - eoBack(pb)) * 200 - go * 560, s: (.8 + .2 * eoBack(pb)) * (1 - .45 * go), r: -3 * (1 - go), op: cl(pb * 3) * (1 - P(t, tE + .4, .15)) }); big.style.visibility = t < tPolo || t > tE + .6 ? 'hidden' : 'visible';
    const pa = P(t, tE + .4, .3); put(ph, { s: .7 + .3 * eoBack(pa), op: cl(pa * 3) }); ph.style.visibility = t < tE + .4 ? 'hidden' : 'visible';
    typeBubble(qb, ASK_V, t, tQ, 1.5); dotsUpd(th, t, tQ + 1.6, m.end + 1); };
});

/* ----- 4 — la vraie réponse de Claude, collée dans le formulaire Vinted (reconstitution), puis la vraie page Vinted : 0 frais ----- */
const REP = [['Titre', 'Polo Ralph Lauren bleu marine – Taille M', 'titre'], ['Description', 'Polo Ralph Lauren bleu marine, manches courtes, col trois boutons. Porté quelques fois, très bon état : ni tache, ni trou.', 'description'],
  ['État', 'Très bon état', 'etat'], ['Prix conseillé', '25 € · à comparer aux annonces similaires', 'prix']];
const VFORM = [['Titre', 'Polo Ralph Lauren bleu marine'], ['Description', 'Manches courtes, col trois boutons…'], ['Catégorie', 'Hommes › Polos'], ['Marque', 'Ralph Lauren'], ['Taille', 'M'], ['État', 'Très bon état'], ['Prix', '25,00 €']];
scene('vintedform', ['Sur Vinted', '0 € de frais vendeur'], (root, m) => {
  const s5 = S(m, 's5');
  const lab = titres(root, [['Sur ' + kc('Vinted'), s5.start - .2]]);
  /* A — la réponse de Claude */
  const W = claudeWin(root);
  const rows = REP.map(([k, v], i) => { const y = 100 + [0, 150, 420, 560][i]; ui(W.view, k, 30, y, 786, 44, `font:900 30px/1 var(--font);color:var(--violet)`);
    const e = ui(W.view, '', 30, y + 48, 786, i === 1 ? 230 : 90, 'align-items:flex-start;font:800 38px/1.25 var(--font)'); return { e, v }; });
  exTag(W.view, 846 - 30 - 150, 660);
  const tR = REP.map(r => wt(s5, r[2]) - .1);
  /* B — le formulaire Vinted (reconstitution) */
  const V = win(root, 84, 460, 846, 1080, ['vinted.fr'], 'Reconstitution');
  vtLogo(V.view, 30, 14, 46); ui(V.view, 'Vends ton article', 230, 14, 400, 64, 'font:900 36px/1 var(--font)');
  const vp = picture(V.view, 'assets/photos/polo.jpg', 30, 100, 180, 220, 16); vp.querySelector('img').style.objectPosition = '50% 30%';
  const addp = mk(V.view, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 12v24M12 24h24" stroke="#007782" stroke-width="5" stroke-linecap="round"/></svg>'); addp.dataset.deco = ''; place(addp, 230, 100, 180, 220); addp.style.cssText += `;border:4px dashed ${VT2};border-radius:16px;padding:60px`;
  const F = VFORM.map(([k], i) => fieldRow(V.view, 340 + i * 84, k, 786, 84));
  const btn = pill(V.view, 'Ajouter', 30, 940, 786, 50, VT, 32); btn.style.color = '#fff';
  logoAt(V.bar, 'chrome', 846 - 26 - 250 - 64, 15, 40); const vb = fillBadge(V.view, 440, 110, 376);
  const tPaste = wt(s5, 'puis') - .25, tF = VFORM.map((_, i) => tPaste + .55 + i * .2), tBtn = tF[6] + .45;
  const cc = claudeCursor(root, [{ t: tF[0] - .2, x: 820, y: 900 }, ...VFORM.map((_, i) => ({ t: tF[i], x: 620, y: 912 + i * 84 }))]); const cur = cc.cur;
  const clk = makeClicks(root, cur, tF);
  /* C — la vraie page Vinted : pas de frais pour le vendeur */
  const tC = wt(s5, 'pour') - .15, tM = wt(s5, 'sans') - .1;
  const C = win(root, 84, 460, 846, 940, ['vinted.fr']); const sh = shot(C.view, 'assets/shots/vinted-frais.jpg', 1280, 2400);
  const MK = mark(sh.inner, 428, 326, 770, 66), TK = tick(sh.inner, 1150, 270, 56);
  const zero = pill(root, '0 € de frais vendeur', 168, 1420, 680, 110, VT, 52); zero.style.color = '#fff';
  ev('whoosh', s5.start, { dur: .3 }); tR.forEach((a, i) => { ev('pop', a, { amp: .5 }); ticks(a + .05, 5, 2800); }); ev('whoosh', tPaste, { dur: .45 }); tF.forEach(a => ev('tick', a, { f: 2600, amp: .35 })); ev('ding', tF[6] + .35, { f: 1318 });
  ev('whoosh', tC, { dur: .45 }); ev('ding', tM + .1, { f: 1568 }); ev('pop', tM + .35);
  return t => { lab(t);
    winIn(W.wd, t, s5.start - .05, tPaste); rows.forEach(({ e, v }, i) => { e.textContent = v.slice(0, Math.round(v.length * cl((t - tR[i]) / .5))); });
    winZ(V.wd, t, tPaste + .36, tC); F.forEach((f, i) => fillAt(f, VFORM[i][1], t, tF[i], .3)); put(addp, { op: cl(1 - P(t, tF[0], .3)) });
    
    cc.upd(t, t >= tF[0] - .2 && t < tC - .1 ? 1 : 0); clk(t); vb(t, tPaste + .4, tF[6] + .35);
    winIn(C.wd, t, tC + .36); sh.upd(t, tC + .4, [{ t: tC + .1, x: 400, y: 200, z: 1.0 }, { t: tM, x: 420, y: 250, z: 1.08 }]); markUpd(MK, t, tM); { const p = P(t, tM + .2, .3); TK.style.opacity = p > 0 ? 1 : 0; TK.style.transform = `scale(${.3 + .7 * eoBack(p)})`; }
    pop(zero, t, tM + .35, 60); zero.style.visibility = t < tM + .3 ? 'hidden' : 'visible'; };
});

/* ----- 5 — Leboncoin : la vraie photo de la 208 ; Claude dit quelles photos faire ----- */
const SHOTS = ['3/4 avant', '3/4 arrière', 'Intérieur', 'Compteur', 'Coffre', 'Carnet'];
scene('lbc', ['Sur Leboncoin', 'Peugeot 208 diesel'], (root, m) => {
  const s6 = S(m, 's6');
  const lab = titres(root, [['Sur ' + kc('Leboncoin'), s6.start - .1]]);
  const ph = picture(root, 'assets/photos/p208.jpg', 84, 460, 846, 560, 34); ph.querySelector('img').style.objectPosition = '68% 55%';
  const tag = pill(root, 'Peugeot 208 diesel', 120, 920, 520, 76, '#fff', 40);
  const lg = card(root, 690, 490, 210, 90); lbcLogo(lg, 12, 18, 36);
  const C = card(root, 84, 1050, 846, 490);
  logoAt(C, 'claude', 30, 24, 52); ui(C, 'Fais ces 6 photos :', 96, 18, 700, 64, 'font:900 40px/1 var(--font)');
  const SL = SHOTS.map((n, i) => { const s = mk(C, 'abs', null); s.dataset.deco = ''; place(s, 30 + (i % 3) * 266, 110 + Math.floor(i / 3) * 186, 252, 170); s.style.cssText += `;border-radius:24px;background:${SOFT}`;
    const ic = mk(s, 'abs', camIcon); ic.dataset.deco = ''; place(ic, 20, 22, 70, 70);
    const ok = mk(s, 'abs', ICON.check()); ok.dataset.deco = ''; place(ok, 170, 18, 62, 62); ok.style.cssText += ';border-radius:50%;background:var(--green);padding:12px';
    ui(s, n, 18, 104, 220, 52, 'font:900 32px/1 var(--font);white-space:nowrap'); return { s, ok }; });
  const tV = wt(s6, 'peugeot') - .1, tL = wt(s6, 'leboncoin') - .1, tCl = wt(s6, 'claude') - .1, tS = SHOTS.map((_, i) => tCl + .35 + i * .24);
  ev('whoosh', s6.start, { dur: .4 }); ev('pop', tV); ev('pop', tL); ev('whoosh', tCl, { dur: .4 }); tS.forEach((a, i) => ev('tick', a, { f: 1800 + i * 160, amp: .5 }));
  return t => { lab(t); const pp = P(t, s6.start, .5); put(ph, { y: (1 - eoBack(pp)) * 140, s: (.9 + .1 * eoBack(pp)) * (1 + .06 * io(P(t, s6.start, 5))), op: cl(pp * 3) });
    pop(tag, t, tV, 40); pop(lg, t, tL, 40); pop(C, t, tCl, 0);
    SL.forEach(({ s, ok }, i) => { const p = P(t, tS[i], .3); s.style.background = p > 0 ? 'rgba(25,169,116,.12)' : SOFT; ok.style.opacity = p > 0 ? 1 : 0; ok.style.transform = `scale(${.3 + .7 * eoBack(p)})`; }); };
});

/* ----- 6 — l'annonce Leboncoin se remplit (reconstitution), carte grise ----- */
const LFORM = [['Catégorie', 'Voitures', 'toi'], ['Marque', 'Peugeot', 'directement'], ['Modèle', '208', 'modele'], ['Carburant', 'Diesel', 'modele'], ['Année', '2021', 'annee'], ['Kilométrage', '68 000 km', 'kilometrage']];
const LDESC = 'Peugeot 208 1.5 BlueHDi 100, 2021, 68 000 km. Entretien à jour, carnet suivi. Vendue avec la carte grise.';
scene('lbcform', ['Sur Leboncoin', 'Carte grise obligatoire'], (root, m) => {
  const s7 = S(m, 's7');
  const lab = titres(root, [['Sur ' + kc('Leboncoin'), s7.start - .1]]);
  const L = win(root, 84, 460, 846, 1080, ['leboncoin.fr'], 'Reconstitution');
  lbcLogo(L.view, 30, 16, 42); ui(L.view, 'Déposer une annonce', 290, 14, 520, 64, 'font:900 36px/1 var(--font)');
  const F = LFORM.map(([k], i) => fieldRow(L.view, 100 + i * 84, k, 786, 84));
  exTag(L.view, 846 - 30 - 150, 120 + 4 * 84);
  ui(L.view, 'Description', 30, 620, 400, 50, `font:700 30px/1 var(--font);color:${MUTED}`);
  const D = ui(L.view, '', 30, 672, 786, 210, `align-items:flex-start;padding:18px 22px;border-radius:18px;border:2px solid #E2E0EA;font:700 33px/1.3 var(--font)`);
  const cg = pill(root, 'Carte grise obligatoire', 134, 1400, 746, 104, LBC, 48); cg.style.color = '#fff';
  logoAt(L.bar, 'chrome', 846 - 26 - 250 - 64, 15, 40); const lb = fillBadge(L.view, 440, 600, 376);
  const tF = LFORM.map((r, i) => Math.max(s7.start + .15 + i * .18, wt(s7, r[2]) - .1 + (i === 3 ? .3 : 0))), tD = wt(s7, 'entretien') - .6, tCG = wt(s7, 'carte') - .15;
  const cc = claudeCursor(root, [{ t: tF[0] - .25, x: 820, y: 700 }, ...LFORM.map((_, i) => ({ t: tF[i], x: 560, y: 672 + i * 84 })), { t: tD, x: 560, y: 1250 }]); const clk = makeClicks(root, cc.cur, [...tF, tD]);
  ev('whoosh', s7.start, { dur: .4 }); tF.forEach(a => ev('tick', a, { f: 2600, amp: .35 })); ticks(tD, 14, 2900); ev('pop', tCG); ev('ding', tCG + .1, { f: 1318 });
  return t => { lab(t); winIn(L.wd, t, s7.start - .05); F.forEach((f, i) => fillAt(f, LFORM[i][1], t, tF[i], .3));
    D.textContent = LDESC.slice(0, Math.round(LDESC.length * cl((t - tD) / 1.4)));
    cc.upd(t, t >= tF[0] - .25 && t < tCG ? 1 : 0); clk(t); lb(t, tF[0] - .3, tD + 1.4);
    pop(cg, t, tCG, 60); cg.style.visibility = t < tCG ? 'hidden' : 'visible'; };
});

/* ----- 7 — à la chaîne : toi, tu fais seulement les photos (la pellicule se remplit de vraies photos) ----- */
const ITEMS = [['Polo Ralph Lauren', 'assets/photos/polo.jpg', '50% 30%', 'Taille M, très bon état', '25 €'], ['Peugeot 208 diesel', 'assets/photos/p208.jpg', '70% 55%', '2021, 68 000 km, entretien à jour', 'selon la cote'],
  ['Pulls en laine', 'assets/photos/etagere.jpg', '30% 25%', 'Lot, bon état', '20 €'], ['Jean et chemises', 'assets/photos/pile.jpg', '50% 50%', 'Lot homme, taille M', '15 €']];
scene('chaine', ['À la chaîne', 'Pellicule'], (root, m) => {
  const s8 = S(m, 's8');
  const lab = titres(root, [['À la ' + kc('chaîne'), s8.start - .1]]);
  const c = card(root, 84, 460, 846, 1080);
  const cam = mk(c, 'abs', camIcon); cam.dataset.deco = ''; place(cam, 30, 26, 64, 64);
  ui(c, 'Pellicule', 108, 20, 400, 76, 'font:900 46px/1 var(--font)'); const n = ui(c, '', 520, 26, 296, 64, `justify-content:flex-end;font:800 34px/1 var(--font);color:${MUTED}`);
  const P4 = ITEMS.map(([, src, pos], i) => { const d = picture(c, src, 30 + (i % 2) * 400, 120 + Math.floor(i / 2) * 470, 386, 450, 22); d.querySelector('img').style.objectPosition = pos; return d; });
  const fl = mk(c, 'abs', null); fl.dataset.deco = ''; place(fl, 0, 0, 846, 1080); fl.style.background = '#fff';
  const tP = ITEMS.map((_, i) => wt(s8, 'chaine') - .1 + i * .45);
  ev('whoosh', s8.start, { dur: .4 }); tP.forEach((a, i) => { ev('thump', a, { amp: .45 }); ev('pop', a + .05, { amp: .5 }); });
  return t => { lab(t); pop(c, t, s8.start, 160);
    let k = 0; P4.forEach((d, i) => { const p = P(t, tP[i], .35); if (p > 0) k = i + 1; put(d, { s: .5 + .5 * eoBack(p), r: (1 - eo(p)) * (i % 2 ? 6 : -6), op: cl(p * 3) }); d.style.visibility = p > 0 ? 'visible' : 'hidden'; });
    n.textContent = k ? k + (k > 1 ? ' photos' : ' photo') : '';
    const fla = Math.max(...tP.map(a => (t >= a && t < a + .18) ? 1 - (t - a) / .18 : 0)); fl.style.opacity = .7 * fla; };
});

/* ----- 8 — Claude construit la base Notion (reconstitution) : titre, description, prix de chaque objet ----- */
scene('notion', ['Ta base dans Notion'], (root, m) => {
  const s9 = S(m, 's9');
  const lab = titres(root, [['Ta base dans ' + kc('Notion'), s9.start - .1]]);
  const N = win(root, 84, 460, 846, 1080, ['notion.so'], 'Reconstitution');
  logoAt(N.view, 'notion', 30, 26, 64); const ttl = ui(N.view, '', 112, 20, 520, 76, 'font:900 48px/1 var(--font);white-space:nowrap'); exTag(N.view, 846 - 30 - 150, 34);
  ['Photo', 'Objet', 'Prix'].forEach((h, i) => ui(N.view, h, [30, 210, 650][i], 120, 200, 50, `font:700 28px/1 var(--font);color:${MUTED}`));
  const rows = ITEMS.map(([n, src, pos, desc, prix], i) => { const y = 180 + i * 200; const r = mk(N.view, 'abs', null); r.dataset.deco = ''; place(r, 20, y, 806, 186); r.style.cssText += ';border-top:2px solid #ECEBF2';
    const im = picture(r, src, 10, 18, 150, 150, 16); im.querySelector('img').style.objectPosition = pos;
    const ti = ui(r, '', 190, 30, 420, 56, 'font:900 36px/1.05 var(--font);white-space:nowrap');
    const de = ui(r, '', 190, 96, 420, 50, `font:700 27px/1.1 var(--font);color:${MUTED};white-space:nowrap`);
    const pr = ui(r, '', 630, 50, 170, 80, 'font:900 34px/1 var(--font);white-space:nowrap');
    return { r, im, ti, de, pr, n, desc, prix }; });
  const cc = claudeCursor(root, [{ t: wt(s9, 'titre') - .4, x: 800, y: 760 }, ...ITEMS.map((_, i) => ({ t: wt(s9, 'titre') - .1 + i * .12, x: 520, y: 760 + i * 200 })), { t: wt(s9, 'prix') + .6, x: 880, y: 1350 }]);
  const tT = wt(s9, 'construit') - .1, tB = wt(s9, 'base') - .1, tTi = wt(s9, 'titre') - .1, tDe = wt(s9, 'description') - .1, tPr = wt(s9, 'prix') - .1;
  ev('whoosh', s9.start, { dur: .4 }); ticks(tT, 8); ITEMS.forEach((_, i) => ev('pop', tB + i * .12, { amp: .5 })); [tTi, tDe, tPr].forEach((a, k) => ticks(a, 6, 2600 + k * 200));
  return t => { lab(t); winIn(N.wd, t, s9.start - .05); typeIn(ttl, 'Affaires à vendre', t, tT, tT + .7); cc.upd(t, t >= tTi - .4 && t < tPr + .7 ? 1 : 0);
    rows.forEach(({ r, im, ti, de, pr, n, desc, prix }, i) => { const p = P(t, tB + i * .12, .35); put(r, { x: (1 - eoBack(p)) * 120, op: cl(p * 3) });
      const f = (e, v, a) => { e.textContent = v.slice(0, Math.round(v.length * cl((t - a - i * .1) / .35))); };
      f(ti, n, tTi); f(de, desc, tDe); f(pr, prix, tPr); }); };
});

/* ----- 9 — Claude dans Chrome prépare toutes les annonces sur les sites de revente (reconstitution) ; toi, tu valides ----- */
scene('chrome', ['Prêt à publier', 'Publier', 'Brouillon prêt', 'En attente', 'Remplissage…', 'Titre', 'Prix', 'Claude', 'Reconstitution'], (root, m) => {
  const s9 = S(m, 's9b');
  const lab = titres(root, [['Prêt à ' + kc('publier'), s9.start - .1]]);
  const C = win(root, 84, 460, 846, 1080, ['Vinted', 'leboncoin'], 'Reconstitution');
  const pg = mk(C.view, 'abs', null); pg.dataset.deco = ''; place(pg, 0, 0, 500, 1010); pg.style.background = '#fff';
  const hv = vtLogo(pg, 24, 14, 38), hl = lbcLogo(pg, 24, 18, 34);
  const pims = ITEMS.map(([, src, pos]) => { const d = picture(pg, src, 24, 90, 452, 360, 18); d.querySelector('img').style.objectPosition = pos; return d; });
  const pf = ['Titre', 'Prix'].map((k, i) => { const r = mk(pg, 'abs', null); r.dataset.deco = ''; place(r, 24, 470 + i * 96, 452, 84); r.style.cssText += ';border-bottom:2px solid #ECEBF2';
    ui(r, k, 0, 0, 110, 84, `font:700 28px/1 var(--font);color:${MUTED}`); const v = ui(r, '', 110, 0, 342, 84, 'font:800 29px/1.1 var(--font);white-space:nowrap;overflow:hidden'); return v; });
  const pub = pill(pg, 'Publier', 24, 700, 452, 96, VT, 40); pub.style.color = '#fff';
  const sp = mk(C.view, 'abs', null); sp.dataset.deco = ''; place(sp, 500, 0, 346, 1010); sp.style.cssText += ';background:#F7F5FB;border-left:2px solid #E4E2EE';
  logoAt(sp, 'claude', 20, 20, 48); ui(sp, 'Claude', 80, 16, 180, 56, 'font:900 34px/1 var(--font)'); logoAt(sp, 'chrome', 280, 24, 42);
  const L = ITEMS.map(([n, , , , , ], i) => { const r = mk(sp, 'abs', null); r.dataset.deco = ''; place(r, 16, 100 + i * 150, 314, 134); r.style.cssText += ';border-radius:20px;background:#fff';
    ui(r, n, 18, 14, 290, 56, 'font:900 27px/1.05 var(--font)'); const s = ui(r, 'En attente', 18, 74, 230, 44, `font:700 25px/1 var(--font);color:${MUTED};white-space:nowrap`);
    const spn = mk(r, 'abs', SPIN); spn.dataset.deco = ''; place(spn, 262, 80, 36, 36); const ok = mk(r, 'abs', ICON.check()); ok.dataset.deco = ''; place(ok, 262, 80, 36, 36); ok.style.cssText += ';border-radius:50%;background:var(--green);padding:5px';
    return { r, s, spn, ok }; });
  const tC = wt(s9, 'prepare') - .2, dT = Math.max(.45, (s9.end - tC - 1.3) / ITEMS.length), tI = ITEMS.map((_, i) => tC + .1 + i * dT);
  ev('whoosh', s9.start, { dur: .4 }); tI.forEach(a => { ev('tick', a, { f: 2400, amp: .35 }); ev('pop', a + .35, { amp: .5 }); }); ev('ding', tI[3] + .5, { f: 1568 });
  return t => { lab(t); winIn(C.wd, t, s9.start - .05);
    let k = 0; tI.forEach((a, i) => { if (t >= a) k = i; });
    pims.forEach((d, i) => d.style.visibility = i === k ? 'visible' : 'hidden'); const lbc = k === 1; hv.style.visibility = lbc ? 'hidden' : 'visible'; hl.style.visibility = lbc ? 'visible' : 'hidden';
    C.tabEls[0].style.background = lbc ? '#DCD9E6' : '#fff'; C.tabEls[1].style.background = lbc ? '#fff' : '#DCD9E6';
    const it = ITEMS[k]; [it[0], it[4]].forEach((v, j) => { pf[j].textContent = v.slice(0, Math.round(v.length * cl((t - tI[k] - j * .1) / .25))); });
    L.forEach(({ r, s, spn, ok }, i) => { const a = tI[i], run = t >= a && t < a + dT * .8, done = t >= a + dT * .8; s.textContent = done ? 'Brouillon prêt' : (run ? 'Remplissage…' : 'En attente'); s.style.color = done ? '#0E7A50' : MUTED;
      spn.style.opacity = run ? 1 : 0; spn.style.transform = `rotate(${t * 420}deg)`; ok.style.opacity = done ? 1 : 0; r.style.boxShadow = run ? '0 0 0 4px rgba(217,119,87,.6)' : 'none'; });
  };
});

/* ----- 11 — le système en résumé : 4 étapes, qui fait quoi (toi / Claude / Claude dans Chrome / toi) ----- */
const STEPS = [['Toi', 'Les photos', 'Tu prends tes objets en photo', V18], ['Claude', 'Titre, description, prix', 'Base dans Notion (connecteur)', CL18], ['Claude dans Chrome', 'Remplit les champs', 'Vinted, Leboncoin', CL18], ['Toi', 'Tu valides', 'Tu relis et tu publies', V18]];
scene('systeme', ['Le système', 'Toi', 'Claude', 'Claude dans Chrome', 'Les photos', 'Tu prends tes objets en photo', 'Titre, description, prix', 'Base dans Notion (connecteur)', 'Remplit les champs', 'Vinted, Leboncoin', 'Tu valides', 'Tu relis et tu publies', '1', '2', '3', '4'], (root, m) => {
  const s10 = S(m, 's10');
  const lab = titres(root, [['Le ' + kc('système'), s10.start - .1]]);
  const tS = [wt(s10, 'photos') - .5, wt(s10, 'claude') - .1, wt(s10, 'remplit') - .1, wt(s10, 'valides') - .35];
  const CH = 225, GAP = 33;
  const cards = STEPS.map(([who, what, sub, col], i) => { const c = card(root, 75, 450 + i * (CH + GAP), 930, CH);
    const n = ui(c, String(i + 1), 30, 62, 100, 100, `justify-content:center;border-radius:50%;background:${col};color:#fff;font:900 56px/1 var(--font)`);
    if (who === 'Toi') { const ic = mk(c, 'abs', i ? ICON.check() : camIcon); ic.dataset.deco = ''; place(ic, 800, 62, 100, 100); if (i) ic.style.cssText += ';border-radius:50%;background:var(--green);padding:22px'; }
    else { logoAt(c, 'claude', 800, 62, 100); }
    ui(c, who, 160, 26, 620, 52, `font:900 36px/1 var(--font);color:${col};white-space:nowrap`);
    ui(c, what, 160, 78, 640, 76, 'font:900 56px/1 var(--font);letter-spacing:-.03em;white-space:nowrap');
    ui(c, sub, 160, 156, 640, 48, `font:700 34px/1 var(--font);color:${MUTED};white-space:nowrap`);
    return { c, col }; });
  ev('whoosh', s10.start, { dur: .4 }); tS.forEach((a, i) => { ev('pop', a + .05); ev('ding', a + .15, { f: 1046 + i * 150 }); });
  return t => { lab(t);
    cards.forEach(({ c, col }, i) => { const p = P(t, tS[i], .45), act = t >= tS[i] && (i === 3 || t < tS[i + 1]);
      put(c, { x: (1 - eoBack(p)) * 700 + Math.sin(t * 1.4 + i) * 4 * p, op: cl(p * 3), s: act ? 1.015 : 1 }); c.style.boxShadow = act ? `0 0 0 6px ${col}, 0 18px 48px rgba(20,15,50,.14)` : '0 18px 48px rgba(20,15,50,.14)'; c.style.visibility = p <= 0 ? 'hidden' : 'visible'; }); };
});

/* ----- 10 — appel : commente « vendre » ----- */
scene('cta', ['Commente « vendre »', 'vendre', 'Je t\'envoie tous les prompts'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">vendre</span> »', a: k1.start - .1 }], 40, LAB_Y, 1000, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 520, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 92px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>'); di.dataset.deco = ''; place(di, 40, 50, 160, 160);
  const dt = txt(doc, 'mname', 'Je t\'envoie tous les prompts', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 56px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'vendre', typeAt = wt(k1, 'commentant') + .25, ST = .14, tSend = typeAt + WORD.length * ST + .2, tDoc = Math.max(wt(k1, 'envoie') - .1, typeAt + WORD.length * ST + .5);
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('whoosh', tDoc, { dur: .4 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .5, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
