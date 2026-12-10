/* ===== reel n°12 v7 « Le match productivité » — ligne « plan large » (REELS_COMMUN/STYLE_CAMERA.md, chapitre v7, 10/12/2026).
   Plus de logo « Reflex IA » dans les scènes ; fond pleine page à ronds flous ; plan large fixe (aucun mouvement de caméra) ;
   tout l'espace en hauteur (cartes de y 450 à y 1450) ; la mise en avant suit la voix : la carte du sujet se remplit (question, puis logo du vrai outil), halo jaune pendant qu'il est nommé.
   Source unique : src/content/blog/compare_2026-08-06_productivite-collaboration-ia-2026.md (« Par usage », « Recommandations par profil », « Red flags »).
   Logos : vrais (@iconify-json/logos) sauf Gamma (initiale violette, pas de logo hors ligne). Aucune note ni prix à l'écran. ===== */
OUV.pillY = 1440;
const BGU = ['#F6F5FB', 'rgba(108,92,231,.12)', 'rgba(59,139,212,.08)'];
['usages', 'metiers', 'cta'].forEach(k => ORIG[k] = BGU);
ORIG.pieges = ['#FDF1F0', 'rgba(229,56,59,.11)', 'rgba(255,150,120,.08)'];
const TOOL7 = { notion: ['Notion', 'logo'], clickup: ['ClickUp', 'logo'], miro: ['Miro', 'logo'], gamma: ['Gamma', '#6C5CE7'], slack: ['Slack', 'logo'], airtable: ['Airtable', 'logo'], monday: ['Monday', 'logo'], loom: ['Loom', 'logo'] };
const ORD7 = ['notion', 'clickup', 'miro', 'gamma', 'slack', 'airtable', 'monday', 'loom'];
const RED7 = '#E5383B', GRN7 = '#19A974';
/* carré blanc du logo */
function badge7(parent, k, x, y, d) {
  const [n, c] = TOOL7[k]; const e = bx(parent, x, y, d, d, `border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .08}px ${d * .22}px rgba(20,15,50,.16)`);
  if (c === 'logo') { const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .64}px;height:${d * .64}px;object-fit:contain`; }
  else { const s = mk(e, null, n[0]); s.dataset.deco = ''; s.style.cssText = `font:900 ${d * .56}px/1 var(--font);color:${c};letter-spacing:-.04em`; }
  return e;
}
/* colonne des outils (format du n°12 v5) : gros carrés blancs, nom dessous ; le logo vole dans sa case quand la voix le nomme */
const TILE7 = 100, PITCH7 = 125, ROW7 = i => 450 + i * PITCH7, COLX7 = 90;
function toolCol(root, tIn, used) {
  const rows = ORD7.map((k, i) => { const b = badge7(root, k, COLX7, ROW7(i), TILE7); const t = txt(root, 'mtool', TOOL7[k][0], 60, ROW7(i) + TILE7 + 1, 170, 24);
    t.style.cssText += ';display:flex;justify-content:center;align-items:center;font:800 25px/24px var(--font);color:var(--fg);letter-spacing:-.01em;white-space:nowrap'; b.style.zIndex = 6; t.style.zIndex = 6; return { k, b, t, on: used.includes(k) }; });
  return (t, hot) => rows.forEach(({ k, b, t: tx, on }, i) => { const p = P(t, tIn + i * .05, .4), h = hot === k ? 1 : 0;
    b.style.opacity = cl(p * 3) * (on ? 1 : .3); tx.style.opacity = cl(p * 3) * (on ? 1 : .3); b.style.transform = `scale(${1 + .08 * h})`;
    b.style.outline = h ? '5px solid #FFD93B' : 'none'; b.style.outlineOffset = '-5px'; });
}
const CX0 = 256, CW7 = 328, GAP7 = 18;
function grille(root, items, o = {}) {
  const red = !!o.red, rows = Math.ceil(items.length / 2), H = Math.floor((1000 - GAP7 * (rows - 1)) / rows), D = red ? 200 : 140;
  return items.map((it, i) => {
    const x = CX0 + (i % 2) * (CW7 + GAP7), y = 450 + Math.floor(i / 2) * (H + GAP7);
    const c = bx(root, x, y, CW7, H, 'border-radius:30px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.13)');
    const ly = red ? 40 : 10, lh = red ? 120 : 96;
    const lb = txt(c, 'mlab', it.label, 16, ly, CW7 - 32, lh); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${it.fs || (red ? 44 : 38)}px/1.04 var(--font);color:${red ? RED7 : '#0F1020'};letter-spacing:-.025em`;
    const sy = red ? 176 : ly + lh + 2, sx = (CW7 - D) / 2;
    const slot = bx(c, sx, sy, D, D, `border-radius:${D * .25}px;border:5px dashed #CFCDE0`);
    const land = badge7(c, it.tool, sx, sy, D);
    const nm = txt(c, 'mname', TOOL7[it.tool][0], 16, sy + D + (red ? 20 : 6), CW7 - 32, red ? 56 : 44); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 ${red ? 42 : 34}px/1 var(--font);color:${red ? RED7 : '#0E8F5F'}`;
    let flag = null; if (red) { flag = bx(c, sx + D - 26, sy - 26, 64, 64, `border-radius:50%;background:${RED7};padding:9px;box-shadow:0 8px 20px rgba(0,0,0,.25)`); flag.innerHTML = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>'; }
    const fly = badge7(root, it.tool, 0, 0, D); fly.style.zIndex = 30;
    const x0 = COLX7 + TILE7 / 2 - D / 2, y0 = ROW7(ORD7.indexOf(it.tool)) + TILE7 / 2 - D / 2, gx = x + sx, gy = y + sy;
    return { it, upd(t) {
      const pq = P(t, it.tq, .4), pf = P(t, it.tt, .5), landed = pf >= 1, fl = Math.sin(t * 1.4 + i * 1.3) * 3;
      c.style.opacity = .55 + .45 * cl(pq * 2); c.style.transform = `translateY(${fl}px)`;
      lb.style.opacity = cl(pq * 2.5); lb.style.transform = `translateY(${((1 - eo(pq)) * 30).toFixed(1)}px)`;
      const k = io(pf), fx = lerp(x0, gx, k), fy = lerp(y0, gy + fl, eo(cl(pf * 1.7)));
      fly.style.transform = `translate(${fx}px,${fy}px) scale(${1 + .12 * Math.sin(Math.PI * pf)})`; fly.style.opacity = pf > 0 && !landed ? 1 : 0;
      land.style.opacity = landed ? 1 : 0; slot.style.opacity = landed ? 0 : .9;
      nm.style.opacity = cl(P(t, it.tt + .45, .3) * 3);
      if (flag) { const q = P(t, it.tt + .55, .3); flag.style.opacity = cl(q * 3); flag.style.transform = `scale(${(.3 + .7 * eoBack(q)).toFixed(3)})`; flag.style.visibility = t < it.tt + .5 ? 'hidden' : 'visible'; }
    } };
  });
}
const hotAt = (cases, t) => { let h = null; cases.forEach(c => { if (t >= c.it.tt - .1 && t < c.it.tt + .8) h = c.it.tool; }); return h; };

/* ----- 0 — ouverture : la couverture en calques (logo et nom Reflex IA gardés sur la couverture) ----- */
scene('intro', [], introCover);

/* ----- 1 — si tu veux… prends ça : colonne d'outils à gauche, cases à droite, le logo vole dans sa case ----- */
const US7 = [['Docs et wiki', 'notion', 's2a', 'docs'], ['Tâches et projets', 'clickup', 's2b', 'tâches'], ['Brainstorm', 'miro', 's2b', 'brainstorm'], ['Présentation', 'gamma', 's2d', 'présentation'], ['Parler à ton équipe', 'slack', 's2e', 'parler'], ['Base de données', 'airtable', 's2f', 'base']];
scene('usages', ['Si tu veux… prends ça', ...US7.map(u => u[0]), ...ORD7.map(k => TOOL7[k][0])], (root, m) => {
  const hd = titres(root, [['Si tu veux… ' + kc('prends ça'), m.start + .1]]);
  const col = toolCol(root, m.start - .6, US7.map(u => u[1]));
  const cases = grille(root, US7.map(([label, tool, sid, kw]) => { const s = S(m, sid); return { label, tool, tq: wt(s, kw) - .1, tt: wt(s, TOOL7[tool][0]) - .15 }; }));
  cases.forEach(c => { ev('pop', c.it.tq + .05, { amp: .3 }); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { hd(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 2 — selon ton métier : autre forme, une carte de profil à la fois qui défile avec le logo de l'outil recommandé ----- */
const ME7 = [['Startup', 'clickup', 's4a', 'startup'], ['Équipe éditoriale', 'notion', 's4b', 'équipe'], ['Designer', 'miro', 's4c', 'designer'], ['Direction de projets', 'monday', 's4d', 'direction'], ['Fondateur solo', 'gamma', 's4e', 'fondateur'], ['Support client', 'loom', 's4e', 'support']];
scene('metiers', ['Selon ton métier', ...ME7.map(u => u[0]), ...ORD7.map(k => TOOL7[k][0])], (root, m) => {
  const s3 = S(m, 's3');
  const hd = titres(root, [['Selon ton ' + kc('métier'), s3.start + .05]]);
  const N = ME7.length, TQ = ME7.map(([, , sid, kw], i) => i === 0 ? s3.start + .5 : wt(S(m, sid), kw) - .35), TT = ME7.map(([, tool, sid]) => wt(S(m, sid), TOOL7[tool][0]) - .1);
  const cards = ME7.map(([label, tool], i) => {
    const c = bx(root, 40, 450, 900, 930, 'border-radius:40px;background:#fff;box-shadow:0 22px 56px rgba(20,15,50,.16)');
    const fs = Math.min(100, Math.floor(820 / (label.length * .56)));
    const lb = txt(c, 'mlab', label, 40, 50, 820, 130); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${fs}px/1 var(--font);color:#0F1020;letter-spacing:-.03em`;
    const sl = bx(c, 260, 230, 380, 380, 'border-radius:95px;border:6px dashed #CFCDE0'); const lg = badge7(c, tool, 260, 230, 380);
    const nm = txt(c, 'mname', TOOL7[tool][0], 40, 650, 820, 110); nm.style.cssText += ';display:flex;justify-content:center;align-items:center;font:900 84px/1 var(--font);color:#0E8F5F;letter-spacing:-.03em';
    const ar = bx(c, 0, 790, 900, 6, 'background:transparent');
    return { c, lg, sl, nm };
  });
  const dots = ME7.map((_, i) => bx(root, 540 - (N * 44) / 2 + 220 + i * 44 - 220 + 0, 1410, 26, 26, 'border-radius:50%;background:#B9B6CC'));
  ME7.forEach((_, i) => { ev('whoosh', TQ[i] + .05, { dur: .4 }); ev('ding', TT[i] + .05, { f: 1318 }); });
  return t => { hd(t);
    cards.forEach(({ c, lg, sl, nm }, i) => {
      const pin = io(P(t, TQ[i], .5)), exitA = i < N - 1 ? TQ[i + 1] - .45 : 1e9, pout = io(P(t, exitA, .4));
      c.style.visibility = (t < TQ[i] - .02 || pout >= 1) ? 'hidden' : 'visible';
      c.style.opacity = cl(pin * 2.2) * (1 - cl(pout * 1.6)); c.style.transform = `translateX(${((1 - pin) * 150 - pout * 150).toFixed(1)}px) translateY(${(Math.sin(t * 1.3 + i) * 4).toFixed(1)}px)`;
      const pl = P(t, TT[i], .45); lg.style.opacity = cl(pl * 3); lg.style.transform = `scale(${(1.5 - .5 * eoBack(pl)).toFixed(3)})`; sl.style.opacity = t >= TT[i] ? 0 : .9; nm.style.opacity = cl(P(t, TT[i] + .25, .3) * 3); });
    const cur = TQ.reduce((k, a, i) => (t >= a - .02 ? i : k), 0);
    dots.forEach((d, i) => { d.style.background = i === cur ? '#6C5CE7' : '#B9B6CC'; d.style.transform = `scale(${i === cur ? 1.35 : 1})`; });
  };
});

/* ----- 3 — attention aux pièges (red flags de l'article) : même forme que les usages, cases rouges ----- */
const RF7 = [['Facture qui explose', 'loom', 's6a', 'facture'], ['Invités payants', 'clickup', 's6b', 'invités'], ['3 sièges minimum', 'monday', 's6c', 'sièges'], ['Sièges sans prévenir', 'airtable', 's6d', 'sièges']];
scene('pieges', ['Attention aux pièges', ...RF7.map(u => u[0]), ...ORD7.map(k => TOOL7[k][0])], (root, m) => {
  const s5 = S(m, 's5');
  const hd = titres(root, [['Attention aux ' + kc('pièges', RED7), s5.start + .05]]);
  const col = toolCol(root, m.start - .6, RF7.map(u => u[1]));
  const cases = grille(root, RF7.map(([label, tool, sid, kw]) => { const s = S(m, sid); return { label, tool, tq: wt(s, TOOL7[tool][0]) - .3, tt: wt(s, TOOL7[tool][0]) - .15 }; }), { red: true });
  cases.forEach(c => { ev('whoosh', c.it.tt, { dur: .35 }); ev('thump', c.it.tt + .5, { amp: .6 }); ev('tick', c.it.tq + .1, { f: 900 }); });
  return t => { hd(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 4 — appel : commente « match » (le mot se tape dans le champ de commentaire) ----- */
scene('cta', ['Commente « match »', 'match', 'Retrouve le détail de tout ça'], (root, m) => {
  const k1 = S(m, 'k1');
  const hd = titres(root, [['Commente «' + kc('match') + '»', k1.start + .1]]);
  const bs = ORD7.map((k, i) => badge7(root, k, 122 + (i % 4) * 215, 480 + Math.floor(i / 4) * 215, 190));
  const cm = mk(root, 'abs cm', '<div class="av"></div><div class="tx ty" style="font-size:96px"></div><div class="snd">' + ICON.send() + '</div>'); place(cm, 40, 960, 900, 220);
  const ty = cm.querySelector('.ty'), snd = cm.querySelector('.snd');
  const tag = txt(root, 'lbl', 'Retrouve le détail de tout ça', 40, 1230, 900, 200); tag.style.fontSize = '70px';
  const WORD = 'match', typeAt = wt(k1, 'commentant') + .3, ST = .15;
  bs.forEach((_, i) => ev('pop', m.start + .2 + i * .07, { amp: .3 })); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', typeAt + WORD.length * ST + .3); ev('ding', typeAt + WORD.length * ST + .4, { f: 1174 });
  return t => {
    hd(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .2 + i * .07, .45); put(e, { y: (1 - eoBack(p)) * 80 + Math.sin(t * 1.6 + i) * 4 * p, s: .8 + .2 * eoBack(p), op: cl(p * 3) }); });
    const p = P(t, m.start + .5, .5); put(cm, { y: (1 - eoBack(p)) * 120, op: cl(p * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, typeAt + WORD.length * ST + .3, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : 'var(--violet)';
    const q = P(t, k1.start + .2, .5); put(tag, { y: (1 - eoBack(q)) * 60, op: cl(q * 2.4) });
  };
});
