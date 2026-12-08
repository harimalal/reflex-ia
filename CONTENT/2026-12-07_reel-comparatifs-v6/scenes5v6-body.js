/* ===== reel n°5 v6 « 28 comparatifs d'outils IA » — style « l'image illustre la voix » (REELS_COMMUN/STYLE_CAMERA.md, référence n°2 v6b, 7/12/2026).
   Vrai : tableaux réels de reflex-ia.com (voix IA, code, CRM — en-têtes, notes /20, prix, avis), grilles « cas d'usage » et « profils » du comparatif voix IA,
   page Guides (« 28 articles »), titres réels de SKILL_COMPARATIF_FACTORY.md. Reconstitué : éditeur du skill, discussion avec une IA (réponse d'exemple).
   Surlignages violets (jamais jaunes : ancien retour de Hari sur le n°5). ===== */
OUV.pillY = 1330;
const BG5 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['systeme', 'notes', 'criteres', 'tableau', 'usages', 'profils', 'chiffres'].forEach(k => ORIG[k] = BG5);
const V5 = '#6C5CE7', G5 = '#19A974', R5 = '#E5383B';
/* les trois vrais tableaux (captures 1,5×, en-tête en haut de l'image) */
const T5 = { voix: ['assets/shots/voix-tab2.jpg', 1557, 1307], code: ['assets/shots/code-tab2.jpg', 1776, 1244], crm: ['assets/shots/crm-tab2.jpg', 1683, 1236] };
const tab5 = (W, k, x, y, w) => { const [src, iw, ih] = T5[k]; return capture(W, src, x, y, w, iw, ih); };
const z5 = (c, px0, py0, px1, py1, col = V5) => { const [x0, y0] = c.at(px0, py0), [x1, y1] = c.at(px1, py1); return { e: halo(c.b.parentNode, x0, y0, x1 - x0, y1 - y0, col), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
const SKL5 = ['# SKILL : COMPARATIF_FACTORY REFLEX IA', '## QUAND INVOQUER CETTE SKILL', '## SOURCES ET RÉFÉRENCES', '## OBJECTIFS À ATTEINDRE', '## PHASE 0 : LECTURE DE LA SOURCE', '## PHASE 1 : REFORMATAGE', '### 3. Encart critères', '### 6. Tableau comparatif principal', '### 7. Ce que créent les utilisateurs', '### 8. Recommandations par profil', '## PHASE 2 : QA', '## PHASE 3 : PUBLICATION'];

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — un skill et un système (le vrai plan du skill qui défile), face à une simple question (réponse courte) puis le vrai tableau ----- */
scene('systeme', ['Un skill et un système', 'Une simple question', 'Superficielle'], (root, m) => {
  const s0 = S(m, 's0'), sb = S(m, 's0b'), tSup = wt(sb, 'superfici') - .15, tPar = wt(sb, 'parametre') - .2;
  const hd = titres(root, [['Un ' + kc('skill') + ' et un ' + kc('système'), s0.start - .1], ['Une simple ' + kc('question'), sb.start - .1], [kc('Superficielle', R5), tSup]]);
  const PL = plateau(root), W = PL.w;
  const ed = carte(W, 40, 0, 1000, 900, 'background:#1E1E2A'); ui(ed, 'SKILL_COMPARATIF_FACTORY.md', 30, 18, 700, 50, "font:700 26px/1 'JetBrains Mono',monospace;color:#9AD1FF;white-space:nowrap"); recon(ed, 760, 22);
  const lines = SKL5.map((h, i) => ui(ed, h, 40, 100 + i * 64, 930, 56, `font:${h.startsWith('###') ? 600 : 800} ${h.startsWith('# ') ? 32 : 28}px/1 'JetBrains Mono',monospace;color:${h.startsWith('###') ? '#C9C6E8' : '#F0EEE6'};white-space:nowrap`));
  const ch = carte(W, 40, 1100, 1000, 800); recon(ch, 760, 20);
  const um = ui(ch, '', 300, 70, 670, 100, 'justify-content:flex-start;padding:0 30px;border-radius:28px;background:#EFEEF4;font:500 38px/1 var(--font);white-space:nowrap');
  const an = ui(ch, '', 40, 220, 920, 420, `align-items:flex-start;display:block;font:400 40px/1.45 ${SERIF};color:#1E1E2A;white-space:normal`);
  const ex = pill(ch, 'Exemple', 40, 700, 150, 46, '#0F1020', 22); ex.style.color = '#fff';
  const tb = tab5(W, 'voix', 1200, 1100, 1000);
  const tTy = sb.start + .1, tAn = Math.min(tSup - .2, tTy + 1.1);
  const cur = makeCursor(W, [{ t: s0.start, x: 800, y: 700 }, { t: s0.start + .8, x: 520, y: 100 + 6 * 64 + 28 }, { t: s0.end, x: 560, y: 100 + 9 * 64 + 28 }, { t: tTy, x: 900, y: 1220 }, { t: tPar, x: 900, y: 1300 }, { t: m.end, x: 1700, y: 1400 }]);
  ev('whoosh', s0.start + .1, { dur: .5 }); SKL5.forEach((_, i) => ev('tick', s0.start + .2 + i * .12, { f: 2600, amp: .2 })); ev('whoosh', sb.start - .1, { dur: .6 }); ticks(tTy, 8, 2500); ev('thump', tSup, { amp: .4 }); ev('whoosh', tPar, { dur: .7 });
  return t => { hd(t); lines.forEach((e, i) => { glisse(e, t, s0.start + .2 + i * .12, 60, 0, .35); e.style.background = t > s0.start + .8 && i >= 6 && i <= 9 ? 'rgba(108,92,231,.35)' : 'transparent'; });
    typeIn(um, 'Quel outil de voix IA choisir ?', t, tTy, tTy + .9); um.style.visibility = t < tTy - .02 ? 'hidden' : 'visible';
    typeIn(an, 'ElevenLabs est souvent cité pour sa qualité. Le choix dépend de vos besoins et de votre budget.', t, tAn, tSup + .2);
    ex.style.opacity = t >= tAn ? 1 : 0; cur.upd(t, 1);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.05 }, { t: s0.end - .2, x: 540, y: 470, z: 1.08 }, { t: sb.start + .2, x: 540, y: 1500, z: 1.05 }, { t: tPar, x: 540, y: 1500, z: 1.05 }, { t: tPar + .7, x: 1700, y: 1520, z: 1.0 }, { t: m.end, x: 1700, y: 1530, z: 1.02 }]); };
});

/* ----- 2 — d'abord les critères indispensables (zoom sur les colonnes du vrai tableau), puis la note (colonne /20) et les avis ----- */
scene('notes', ['Les critères indispensables', 'Une note par outil', 'À la main : un onglet par outil', 'Rien d\'inventé'], (root, m) => {
  const s2 = S(m, 's2'), s3 = S(m, 's3'), tNo = wt(s3, 'note') - .2, tRe = wt(s3, 'recherche') - .2, tIn = wt(s3, 'inventer') - .3;
  const hd = titres(root, [['Les critères ' + kc('indispensables'), s2.start - .1], ['Une ' + kc('note') + ' par outil', tNo], ['À la main : ' + kc('un onglet par outil'), tRe], [kc('Rien') + ' d\'inventé', tIn]]);
  const PL = plateau(root), W = PL.w, tb = tab5(W, 'voix', 40, 0, 1000);
  const hC = z5(tb, 300, 4, 682, 70), hS = z5(tb, 808, 75, 894, 1300), hA = z5(tb, 1062, 75, 1226, 520);
  const pas = pastille(W, 'Sans rien inventer', 230, 760, 620, V5);
  /* la méthode manuelle : un onglet par outil du vrai tableau (les 8 outils voix), ouverts un à un */
  const TL5 = ['ElevenLabs', 'Play.ht', 'Murf AI', 'Speechify', 'Resemble AI', 'LOVO AI', 'Descript', 'WellSaid Labs'], br = carte(W, 40, -330, 1000, 290); recon(br, 760, 16);
  const tabs5 = TL5.map((n, i) => ui(br, n, 20 + (i % 4) * 242, 70 + Math.floor(i / 4) * 100, 230, 82, 'justify-content:center;border-radius:16px;background:#F1F0F6;font:700 27px/1 var(--font);white-space:nowrap'));
  const tCr = wt(s2, 'criteres') - .2;
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 500 }, { t: tCr, x: hC.cx, y: 40 }, { t: tNo, x: hS.cx, y: 120 }, ...TL5.map((_, i) => ({ t: tRe + .25 + i * Math.max(.12, (tIn - tRe - .4) / 8), x: 40 + 20 + (i % 4) * 242 + 115, y: -330 + 70 + Math.floor(i / 4) * 100 + 50 })), { t: m.end, x: 600, y: 500 }]);
  ev('whoosh', tCr, { dur: .5 }); ev('pop', tCr + .3, { amp: .4 }); ev('whoosh', tNo, { dur: .5 }); ev('pop', tNo + .4, { amp: .4 }); ev('whoosh', tRe, { dur: .5 }); ev('pop', tRe + .4, { amp: .4 }); ev('ding', tIn + .5, { f: 1568 });
  const stepT = Math.max(.12, (tIn - tRe - .4) / 8);
  return t => { hd(t); haloUpd(hC.e, t, tCr + .2, tNo); haloUpd(hS.e, t, tNo + .3, tRe); pastilleUpd(pas, t, tIn + .2); cur.upd(t, 1);
    const on = Math.floor((t - tRe - .25) / stepT); tabs5.forEach((e, i) => { e.style.background = i === on ? V5 : i < on ? '#E4E0FB' : '#F1F0F6'; e.style.color = i === on ? '#fff' : '#1E1E2A'; });
    PL.cam(t, [{ t: m.start, x: 540, y: 430, z: 1.05 }, { t: tCr - .1, x: 540, y: 430, z: 1.07 }, { t: tCr + .5, x: hC.cx, y: 150, z: 2.0 }, { t: tNo - .1, x: hC.cx + 30, y: 160, z: 2.0 }, { t: tNo + .5, x: hS.cx - 60, y: 260, z: 1.8 }, { t: tRe - .1, x: hS.cx - 40, y: 280, z: 1.8 }, { t: tRe + .4, x: 540, y: 130, z: 1.0 }, { t: tIn - .1, x: 540, y: 140, z: 1.0 }, { t: tIn + .6, x: 540, y: 470, z: 1.05 }, { t: m.end, x: 540, y: 480, z: 1.07 }]); };
});

/* ----- 3 — le piège : les mêmes critères pour tous ; la caméra descend d'un vrai tableau à l'autre (voix, code, CRM) et cadre leurs critères ----- */
scene('criteres', ['Le piège : les mêmes critères', 'Critères voix IA', 'Critères code', 'Critères CRM'], (root, m) => {
  const c1 = S(m, 'c1'), c2 = S(m, 'c2'), c3 = S(m, 'c3'), c4 = S(m, 'c4');
  const hd = titres(root, [['Le piège : les ' + barre('mêmes critères'), c1.start - .1], ['Critères ' + kc('voix IA'), c2.start - .1], ['Critères ' + kc('code'), c3.start - .1], ['Critères ' + kc('CRM'), c4.start - .1]]);
  const PL = plateau(root), W = PL.w, tv = tab5(W, 'voix', 40, 0, 1000), tc = tab5(W, 'code', 40, 1000, 1000), tm = tab5(W, 'crm', 40, 1850, 1000);
  const hv = z5(tv, 300, 4, 682, 70), hc = z5(tc, 390, 4, 795, 70), hm = z5(tm, 352, 4, 735, 70);
  const ZZ = 2.4, at = (h, dy) => ({ x: h.cx + 20, y: h.cy + dy * .7 });
  ev('whoosh', c1.start, { dur: .5 }); [c2, c3, c4].forEach(s => { ev('whoosh', s.start - .1, { dur: .45 }); ev('pop', s.start + .25, { amp: .4 }); });
  return t => { hd(t); haloUpd(hv.e, t, c2.start + .1, c3.start - .1); haloUpd(hc.e, t, c3.start + .1, c4.start - .1); haloUpd(hm.e, t, c4.start + .1);
    PL.cam(t, [{ t: m.start, x: 540, y: 430, z: 1.05 }, { t: c1.end, x: 540, y: 440, z: 1.08 }, { t: c2.start + .3, ...at(hv, 220), z: ZZ }, { t: c3.start - .15, ...at(hv, 230), z: ZZ }, { t: c3.start + .3, ...at(hc, 200), z: ZZ }, { t: c4.start - .15, ...at(hc, 210), z: ZZ }, { t: c4.start + .3, ...at(hm, 200), z: ZZ }, { t: m.end, ...at(hm, 210), z: ZZ }]); };
});

/* ----- 4 — un tableau : note /20, prix, avis (vrai tableau des agents de code, zoom colonne par colonne) ----- */
scene('tableau', ['Un tableau', 'Notes sur 20', 'Prix', 'Avis'], (root, m) => {
  const tb1 = S(m, 'tb1'), tN = wt(tb1, 'notes') - .2, tP = wt(tb1, 'prix') - .2, tA = wt(tb1, 'avis') - .2;
  const hd = titres(root, [['Un ' + kc('tableau'), tb1.start - .1], ['Notes sur ' + kc('20'), tN], [kc('Prix'), tP], [kc('Avis'), tA]]);
  const PL = plateau(root), W = PL.w, tc = tab5(W, 'code', 40, 0, 1000), pt = pastille(W, 'Un tableau par comparatif', 220, 740, 640, V5);
  const hN = z5(tc, 918, 75, 1028, 760), hP = z5(tc, 1028, 75, 1233, 760), hA = z5(tc, 1233, 75, 1413, 760);
  const cur = makeCursor(W, [{ t: m.start, x: 300, y: 600 }, { t: tN, x: hN.cx, y: 40 }, { t: tP, x: hP.cx, y: 40 }, { t: tA, x: hA.cx, y: 40 }, { t: m.end, x: hA.cx + 30, y: 200 }]); const clk = makeClicks(W, cur, [tN + .05, tP + .05, tA + .05]);
  [tN, tP, tA].forEach(a => { ev('whoosh', a, { dur: .35 }); ev('pop', a + .1, { amp: .4 }); });
  return t => { hd(t); pastilleUpd(pt, t, m.start + .3); haloUpd(hN.e, t, tN + .2, tP); haloUpd(hP.e, t, tP + .2, tA); haloUpd(hA.e, t, tA + .2); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 400, z: 1.08 }, { t: tN - .1, x: 540, y: 405, z: 1.1 }, { t: tN + .4, x: hN.cx + 60, y: 200, z: 2.4 }, { t: tP + .4, x: hP.cx, y: 200, z: 2.4 }, { t: tA + .4, x: hA.cx - 10, y: 200, z: 2.4 }, { t: m.end, x: hA.cx - 10, y: 215, z: 2.4 }]); };
});

/* ----- 5 — les cas d'usage : la vraie grille défile, le bon outil de chaque carte s'allume ----- */
scene('usages', ['Les cas d\'usage', 'Le bon outil pour chacun'], (root, m) => {
  const u1 = S(m, 'u1'), tO = wt(u1, 'outil') - .2;
  const hd = titres(root, [['Les ' + kc('cas d\'usage'), u1.start - .1], ['Le bon ' + kc('outil') + ' pour chacun', tO]]);
  const PL = plateau(root), W = PL.w, us = capture(W, 'assets/shots/voix-usages.jpg', 40, 0, 1000, 673, 739);
  const CH = [[20, 70, 150, 92], [20, 192, 205, 214], [20, 310, 215, 334], [20, 430, 185, 454], [20, 552, 200, 576], [20, 676, 205, 700]].map(([a, b, c, d]) => z5(us, a, b, c, d));
  ev('whoosh', u1.start, { dur: .6 }); CH.forEach((_, i) => ev('pop', tO + i * .3, { amp: .3 }));
  return t => { hd(t); CH.forEach((h, i) => haloUpd(h.e, t, tO + i * .3));
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: tO, x: 540, y: 520, z: 1.02 }, { t: m.end, x: 540, y: 620, z: 1.04 }]); };
});

/* ----- 6 — un outil par profil : la caméra passe d'une vraie carte de profil à l'autre, au mot dit ----- */
scene('profils', ['L\'outil adapté à chaque profil', 'Créateur', 'Équipe', 'Développeur', 'Agence'], (root, m) => {
  const pf = S(m, 'pf1'), K = ['createur', 'equipe', 'developpeur', 'agence'].map(k => wt(pf, k) - .2);
  const hd = titres(root, [['L\'outil adapté à ' + kc('chaque profil'), pf.start - .1], [kc('Créateur'), K[0]], [kc('Équipe'), K[1]], [kc('Développeur'), K[2]], [kc('Agence'), K[3]]]);
  const PL = plateau(root), W = PL.w, pr = capture(W, 'assets/shots/voix-profils.jpg', 40, 0, 1000, 673, 717);
  const CARD = [[2, 2, 330, 222], [343, 2, 671, 222], [2, 236, 330, 478], [343, 236, 671, 478]].map(([a, b, c, d]) => z5(pr, a, b, c, d));
  K.forEach(a => { ev('whoosh', a, { dur: .4 }); ev('pop', a + .3, { amp: .35 }); });
  const keys = [{ t: m.start, x: 540, y: 532, z: 1.0 }, { t: K[0] - .1, x: 540, y: 532, z: 1.02 }];
  CARD.forEach((c, i) => keys.push({ t: K[i] + .35, x: c.cx, y: c.cy, z: 2.05 }, { t: (K[i + 1] || m.end - .6) - .1, x: c.cx, y: c.cy + 6, z: 2.05 }));
  keys.push({ t: m.end, x: 540, y: 532, z: 1.0 });
  return t => { hd(t); CARD.forEach((c, i) => haloUpd(c.e, t, K[i] + .3, K[i + 1] || 1e9)); PL.cam(t, keys); };
});

/* ----- 7 — les chiffres : la vraie page Guides (28 articles), 6 cas d'usage, 6 à 8 profils ; puis la limite des notes ----- */
scene('chiffres', ['28 comparatifs', '6 cas d\'usage', '6 à 8 profils', 'Mes sources, pas un test'], (root, m) => {
  const n2 = S(m, 'n2'), n3 = S(m, 'n3'), tU = wt(n2, 'usage') - .4, tP = wt(n2, 'profil') - .6;
  const hd = titres(root, [[kc('28') + ' comparatifs', m.start - .1], [kc('6') + ' cas d\'usage', tU], [kc('6 à 8') + ' profils', tP], ['Mes ' + kc('sources,') + ' pas un test', n3.start - .1]]);
  const PL = plateau(root), W = PL.w, gd = capture(W, 'assets/shots/guides.jpg', 40, 0, 1000, 1280, 3747);
  const h28 = z5(gd, 590, 462, 690, 490);
  const UU = capture(W, 'assets/shots/code-usages.jpg', 1240, 0, 1000, 673, 910), PP = capture(W, 'assets/shots/crm-profils.jpg', 1240, 1500, 1000, 673, 721);
  const tv = tab5(W, 'voix', 40, 3200, 1000), hS = z5(tv, 808, 75, 894, 1300, R5);
  const stk = sticker(W, 'Pas un test indépendant', 160, 3820, 760, 40);
  ev('pop', m.start + .4, { amp: .4 }); ev('whoosh', tU - .2, { dur: .6 }); ev('whoosh', tP - .2, { dur: .5 }); ev('whoosh', n3.start - .1, { dur: .7 }); ev('thump', n3.start + .6, { amp: .4 });
  return t => { hd(t); haloUpd(h28.e, t, m.start + .3, tU); haloUpd(hS.e, t, n3.start + .4); stickerUpd(stk, t, wt(n3, 'test') - .2);
    PL.cam(t, [{ t: m.start, x: h28.cx, y: h28.cy + 120, z: 1.5 }, { t: tU - .3, x: h28.cx, y: h28.cy + 140, z: 1.45 }, { t: tU + .4, x: 1740, y: 560, z: .98 }, { t: tP - .2, x: 1740, y: 640, z: 1.0 }, { t: tP + .4, x: 1740, y: 2035, z: 1.0 }, { t: n3.start - .1, x: 1740, y: 2045, z: 1.02 }, { t: n3.start + .6, x: 540, y: 3600, z: 1.05 }, { t: m.end, x: 540, y: 3610, z: 1.07 }]); };
});

scene('cta', ['Commente « comparatif »', 'comparatif', 'Je t’envoie le système IA'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">comparatif</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'Je t’envoie le système IA', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'comparatif', typeAt = wt(k1, 'commente') + .1, ST = .09, tSend = typeAt + WORD.length * ST + .15, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
