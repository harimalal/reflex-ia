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
const CW7 = 440, GAP7 = 20, CX7 = [40, 40 + CW7 + GAP7];
/* grille de cartes : toutes visibles dès le départ (cases vides), puis chaque case se remplit quand la voix la nomme.
   it = { label, tool, tq (instant du libellé), tt (instant du nom de l'outil) } */
function grille(root, items, o = {}) {
  const red = !!o.red, rows = Math.ceil(items.length / 2), GY = 26, H = Math.floor((1000 - GY * (rows - 1)) / rows), D = red ? 190 : 150;
  return items.map((it, i) => {
    const x = CX7[i % 2], y = 450 + Math.floor(i / 2) * (H + GY);
    const c = bx(root, x, y, CW7, H, 'border-radius:34px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.13)');
    const ly = red ? 26 : 14, lh = red ? 130 : 100;
    const lb = txt(c, 'mlab', it.label, 20, ly, CW7 - 40, lh); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${it.fs || (red ? 46 : 40)}px/1.04 var(--font);color:${red ? RED7 : '#0F1020'};letter-spacing:-.025em`;
    const sy = red ? ly + lh + 14 : ly + lh - 2, sx = (CW7 - D) / 2;
    const slot = bx(c, sx, sy, D, D, `border-radius:${D * .25}px;border:5px dashed #CFCDE0`);
    const land = badge7(c, it.tool, sx, sy, D);
    const nm = txt(c, 'mname', TOOL7[it.tool][0], 16, sy + D + (red ? 18 : 8), CW7 - 32, red ? 56 : 44); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 ${red ? 44 : 34}px/1 var(--font);color:${red ? RED7 : '#0E8F5F'}`;
    let flag = null; if (red) { flag = bx(c, sx + D - 26, sy - 26, 64, 64, `border-radius:50%;background:${RED7};padding:9px;box-shadow:0 8px 20px rgba(0,0,0,.25)`); flag.innerHTML = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>'; }
    const ring = bx(c, -8, -8, CW7 + 16, H + 16, `border:7px solid ${red ? RED7 : '#FFD93B'};border-radius:40px;box-shadow:0 0 28px ${red ? 'rgba(229,56,59,.45)' : 'rgba(255,217,59,.7)'}`);
    return { it, upd(t) {
      const pq = P(t, it.tq, .4), pt = P(t, it.tt, .45), after = t >= it.tt;
      const fl = Math.sin(t * 1.4 + i * 1.3) * 3;
      c.style.opacity = .55 + .45 * cl(pq * 2); c.style.transform = `translateY(${fl}px)`;
      lb.style.opacity = cl(pq * 2.5); lb.style.transform = `translateY(${((1 - eo(pq)) * 30).toFixed(1)}px)`;
      slot.style.opacity = after ? 0 : .9;
      land.style.opacity = cl(pt * 3); land.style.transform = `scale(${(1.45 - .45 * eoBack(pt)).toFixed(3)})`; land.style.visibility = t < it.tt - .02 ? 'hidden' : 'visible';
      nm.style.opacity = cl(P(t, it.tt + .25, .3) * 3);
      if (flag) { const pf = P(t, it.tt + .35, .3); flag.style.opacity = cl(pf * 3); flag.style.transform = `scale(${(.3 + .7 * eoBack(pf)).toFixed(3)})`; flag.style.visibility = t < it.tt + .3 ? 'hidden' : 'visible'; }
      const h = t >= it.tq - .05 && t < (it.tEnd != null ? it.tEnd : it.tt + 1.0) ? 1 : 0; const ph = h ? Math.min(1, P(t, it.tq - .05, .2)) : 0;
      ring.style.opacity = h ? ph * (1 - P(t, (it.tEnd != null ? it.tEnd : it.tt + 1.0) - .3, .3)) : 0;
    } };
  });
}

/* ----- 0 — ouverture : la couverture en calques (logo et nom Reflex IA gardés sur la couverture) ----- */
scene('intro', [], introCover);

/* ----- 1 — si tu veux… prends ça ----- */
const US7 = [['Docs et wiki', 'notion', 's2a', 'docs'], ['Tâches et projets', 'clickup', 's2b', 'tâches'], ['Brainstorm', 'miro', 's2c', 'brainstorm'], ['Présentation', 'gamma', 's2d', 'présentation'], ['Parler à ton équipe', 'slack', 's2e', 'parler'], ['Base de données', 'airtable', 's2f', 'base']];
scene('usages', ['Si tu veux… prends ça', ...US7.map(u => u[0]), ...ORD7.map(k => TOOL7[k][0])], (root, m) => {
  const hd = titres(root, [['Si tu veux… ' + kc('prends ça'), m.start + .1]]);
  const cases = grille(root, US7.map(([label, tool, sid, kw]) => { const s = S(m, sid); return { label, tool, tq: wt(s, kw) - .1, tt: wt(s, TOOL7[tool][0]) - .05 }; }));
  cases.forEach(c => { ev('pop', c.it.tq + .05, { amp: .3 }); ev('ding', c.it.tt + .1, { f: 1318 }); });
  return t => { hd(t); cases.forEach(c => c.upd(t)); };
});

/* ----- 2 — selon ton métier ----- */
const ME7 = [['Startup', 'clickup', 's4a', 'startup'], ['Équipe éditoriale', 'notion', 's4b', 'équipe'], ['Designer', 'miro', 's4c', 'designer'], ['Direction de projets', 'monday', 's4d', 'direction'], ['Fondateur solo', 'gamma', 's4e', 'fondateur'], ['Support client', 'loom', 's4f', 'support']];
scene('metiers', ['Selon ton métier', ...ME7.map(u => u[0]), ...ORD7.map(k => TOOL7[k][0])], (root, m) => {
  const s3 = S(m, 's3');
  const hd = titres(root, [['Selon ton ' + kc('métier'), s3.start + .05]]);
  const cases = grille(root, ME7.map(([label, tool, sid, kw]) => { const s = S(m, sid); return { label, tool, tq: wt(s, kw) - .1, tt: wt(s, TOOL7[tool][0]) - .05 }; }));
  cases.forEach(c => { ev('pop', c.it.tq + .05, { amp: .3 }); ev('ding', c.it.tt + .1, { f: 1318 }); });
  return t => { hd(t); cases.forEach(c => c.upd(t)); };
});

/* ----- 3 — attention aux pièges (red flags de l'article) ----- */
const RF7 = [['Facture qui explose', 'loom', 's6a', 'facture'], ['Invités payants', 'clickup', 's6b', 'invités'], ['3 sièges minimum', 'monday', 's6c', 'sièges'], ['Sièges sans prévenir', 'airtable', 's6d', 'sièges']];
scene('pieges', ['Attention aux pièges', ...RF7.map(u => u[0]), ...ORD7.map(k => TOOL7[k][0])], (root, m) => {
  const s5 = S(m, 's5');
  const hd = titres(root, [['Attention aux ' + kc('pièges', RED7), s5.start + .05]]);
  const cases = grille(root, RF7.map(([label, tool, sid, kw]) => { const s = S(m, sid); return { label, tool, tq: wt(s, kw, sid === 's6d' ? 1 : 0) - .1, tt: wt(s, TOOL7[tool][0]) - .05, tEnd: s.end }; }), { red: true });
  cases.forEach(c => { ev('pop', c.it.tt, { amp: .3 }); ev('thump', c.it.tq + .1, { amp: .6 }); ev('tick', c.it.tq + .3, { f: 900 }); });
  return t => { hd(t); cases.forEach(c => c.upd(t)); };
});

/* ----- 4 — appel : commente « match » (le mot se tape dans le champ de commentaire) ----- */
scene('cta', ['Commente « match »', 'match', 'Tu veux le match pour tes outils ?'], (root, m) => {
  const k1 = S(m, 'k1');
  const hd = titres(root, [['Commente «' + kc('match') + '»', k1.start + .1]]);
  const bs = ORD7.map((k, i) => badge7(root, k, 122 + (i % 4) * 215, 480 + Math.floor(i / 4) * 215, 190));
  const cm = mk(root, 'abs cm', '<div class="av"></div><div class="tx ty" style="font-size:96px"></div><div class="snd">' + ICON.send() + '</div>'); place(cm, 40, 960, 900, 220);
  const ty = cm.querySelector('.ty'), snd = cm.querySelector('.snd');
  const tag = txt(root, 'lbl', 'Tu veux le match pour tes outils ?', 40, 1230, 900, 200); tag.style.fontSize = '70px';
  const WORD = 'match', typeAt = wt(k1, 'commente') + .5, ST = .15;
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
