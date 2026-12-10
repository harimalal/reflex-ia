/* ===== reel n°11 v7 « Outils IA de vidéo : le match » — ligne « plan large » (REELS_COMMUN/STYLE_CAMERA.md, chapitre v7, 10/12/2026).
   Vrai : captures réelles du comparatif « HeyGen, CapCut ou Descript : quel outil vidéo IA choisir ? » (reflex-ia.com) : cartes « cas d'usage », cartes « profils », bloc « Red flags ».
   Pas de reconstitution. Caméra : plan large fixe, une seule glissade lente (le défilement des cas d'usage). On met en avant ce que la voix nomme : halo sur le bon outil, curseur qui pointe et clique. ===== */
OUV.pillY = 1330;
const BG11 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['usages', 'metiers'].forEach(k => ORIG[k] = BG11);
ORIG.pieges = ['#FBF1ED', 'rgba(229,56,100,.10)', 'rgba(255,193,7,.12)'];
const V11 = '#6C5CE7', R11 = '#E5383B', CP = 'assets/captures/';
/* halo posé sur un rectangle de la capture (px de l'image d'origine) */
const zc = (c, [px, py, pw, ph], col = V11) => { const [x, y] = c.at(px, py); return { e: halo(c.b.parentNode, x, y, pw * c.s, ph * c.s, col), cx: x + pw * c.s / 2, cy: y + ph * c.s / 2, x, y, w: pw * c.s, h: ph * c.s }; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — « si tu veux… » : les 6 vraies cartes d'usage ; la voix nomme le besoin puis l'outil, le bon outil s'entoure ----- */
scene('usages', ['Une formation', 'Une pub', 'Des vidéos courtes', 'Un podcast', 'Traduire tes vidéos', 'Un article en vidéo'], (root, m) => {
  const s2 = S(m, 's2');
  const K = [['formation', 'synthesia'], ['pub', 'runway'], ['courtes', 'capcut'], ['podcast', 'descript'], ['traduire', 'heygen'], ['article', 'pictory']].map(([u, t]) => ({ u: wt(s2, u) - .15, t: wt(s2, t) - .1 }));
  const hd = titres(root, [['Une ' + kc('formation'), s2.start - .1], ['Une ' + kc('pub'), K[1].u], ['Vidéos ' + kc('courtes'), K[2].u], ['Un ' + kc('podcast'), K[3].u], ['Traduire ' + kc('tes vidéos'), K[4].u], ['Un ' + kc('article') + ' en vidéo', K[5].u]]);
  const PL = plateau(root), W = PL.w, us = capture(W, CP + 'usages.png', 40, 0, 1000, 1346, 1808);
  const CH = [[40, 136, 174, 52], [40, 442, 194, 52], [40, 748, 142, 52], [40, 1054, 154, 52], [40, 1360, 148, 52], [40, 1666, 138, 52]].map(r => zc(us, r));
  const pts = [{ t: m.start, x: 760, y: 330 }]; CH.forEach((h, i) => pts.push({ t: K[i].t - .2, x: h.cx + 20, y: h.cy + 6 }, { t: K[i].t + .25, x: h.cx + 20, y: h.cy + 6 }));
  pts.push({ t: m.end, x: 700, y: 900 });
  const cur = makeCursor(W, pts), clk = makeClicks(W, cur, K.map(k => k.t + .05));
  ev('whoosh', s2.start, { dur: .6 }); K.forEach(k => { ev('pop', k.t + .05, { amp: .45 }); ev('tick', k.u + .1, { f: 2500, amp: .2 }); });
  return t => { hd(t); CH.forEach((h, i) => haloUpd(h.e, t, K[i].t, K[i + 1] ? K[i + 1].u : 1e9)); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: K[1].t, x: 540, y: 500, z: 1.0 }, { t: K[4].u, x: 540, y: 843, z: 1.0 }, { t: m.end, x: 540, y: 843, z: 1.0 }]); };
});

/* ----- 2 — « selon ton métier » : la vraie grille des 6 profils entière ; la voix nomme le profil, sa carte s'entoure ----- */
scene('metiers', ['Selon ton métier', 'Créateur solo', 'Équipe formation', 'Marque multilingue', 'Motion designer', 'Podcaster', 'Marketeur pressé'], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const K = ['createur', 'equipe', 'multilingue', 'motion', 'podcast', 'marketeur'].map(w => wt(s4, w) - .15);
  const hd = titres(root, [['Selon ton ' + kc('métier'), s3.start - .1], [kc('Créateur solo'), K[0]], [kc('Équipe formation'), K[1]], [kc('Marque multilingue'), K[2]], [kc('Motion designer'), K[3]], [kc('Podcaster'), K[4]], [kc('Marketeur pressé'), K[5]]]);
  const PL = plateau(root), W = PL.w, pf = capture(W, CP + 'profils.png', 40, 69, 1000, 1346, 1162);
  const CARD = [[0, 0, 660, 372], [686, 0, 660, 372], [0, 384, 660, 372], [686, 384, 660, 372], [0, 768, 660, 394], [686, 768, 660, 394]].map(r => zc(pf, r));
  const CHIP = [[40, 100], [726, 100], [40, 482], [726, 482], [40, 866], [726, 866]].map(([x, y]) => pf.at(x + 70, y + 26));
  const pts = [{ t: m.start, x: 540, y: 420 }]; CARD.forEach((c, i) => pts.push({ t: K[i] - .05, x: CHIP[i][0], y: CHIP[i][1] }, { t: K[i] + .3, x: CHIP[i][0], y: CHIP[i][1] })); pts.push({ t: m.end, x: 540, y: 900 });
  const cur = makeCursor(W, pts), clk = makeClicks(W, cur, K.map(k => k + .12));
  ev('whoosh', s3.start, { dur: .5 }); K.forEach(k => { ev('whoosh', k, { dur: .3 }); ev('pop', k + .12, { amp: .4 }); });
  return t => { hd(t); CARD.forEach((c, i) => haloUpd(c.e, t, K[i] + .05, K[i + 1] || 1e9)); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: m.end, x: 540, y: 500, z: 1.0 }]); };
});

/* ----- 3 — les pièges : le vrai bloc « Red flags à éviter » entier ; chaque outil nommé s'entoure en rouge ----- */
scene('pieges', ['Attention aux pièges', 'InVideo : crédits mangés', 'Synthesia : cher', 'Lumen5 : techno datée', 'Runway : vidéos ratées'], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6');
  const K = ['invideo', 'synthesia', 'lumen', 'runway'].map(w => wt(s6, w) - .15);
  const hd = titres(root, [['Attention aux ' + kc('pièges', R11), s5.start - .1], ['InVideo : ' + kc('crédits mangés', R11), K[0]], ['Synthesia : ' + kc('cher', R11), K[1]], ['Lumen5 : ' + kc('techno datée', R11), K[2]], ['Runway : ' + kc('vidéos ratées', R11), K[3]]]);
  const PL = plateau(root), W = PL.w, rf = capture(W, CP + 'redflags.png', 40, 4, 1000, 1346, 1334);
  const IT = [[40, 232, 1266, 236], [40, 508, 1266, 236], [40, 780, 1266, 236], [40, 1040, 1266, 256]].map(r => zc(rf, r, R11));
  const pts = [{ t: m.start, x: 900, y: 300 }]; IT.forEach((h, i) => pts.push({ t: K[i] - .05, x: h.x + 120, y: h.y + 40 }, { t: K[i] + .35, x: h.x + 120, y: h.y + 40 })); pts.push({ t: m.end, x: 900, y: 900 });
  const cur = makeCursor(W, pts), clk = makeClicks(W, cur, K.map(k => k + .1));
  ev('whoosh', s5.start, { dur: .5 }); K.forEach(k => { ev('thump', k + .1, { amp: .35 }); });
  return t => { hd(t); IT.forEach((h, i) => haloUpd(h.e, t, K[i] + .05, K[i + 1] || 1e9)); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1.0 }, { t: m.end, x: 540, y: 500, z: 1.0 }]); };
});

/* ----- 4 — appel : « match » tapé dans un commentaire, le comparatif arrive ----- */
scene('cta', ['Commente « match »', 'match', 'Je t’envoie le comparatif'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">match</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'Je t’envoie le comparatif', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'match', typeAt = wt(k1, 'commente') + .1, ST = .12, tSend = typeAt + WORD.length * ST + .15, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
