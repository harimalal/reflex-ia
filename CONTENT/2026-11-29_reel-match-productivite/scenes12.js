/* ===== reel n°12 — Le match : quel outil IA de productivité selon ce que tu veux faire, ton métier, et les pièges
   Source unique : src/content/blog/compare_2026-08-06_productivite-collaboration-ia-2026.md (« Par usage », « Recommandations par profil », « Red flags »).
   Même format que le n°11, mise en page agrandie : étiquette plus haute, cases plus grandes (352 px, pièges 537 px), logos 150 px, noms 34 px.
   Instants des questions (Q) et des noms d'outils (T) relevés sur les silences de la voix (ffmpeg silencedetect). ===== */
const PEND = []; window.__wait = () => Promise.all(PEND.splice(0));
const TOOLS = { notion: ['Notion', 'logo'], clickup: ['ClickUp', 'logo'], miro: ['Miro', 'logo'], gamma: ['Gamma', '#6C5CE7'], slack: ['Slack', 'logo'], airtable: ['Airtable', 'logo'], monday: ['Monday', 'logo'], loom: ['Loom', 'logo'] };
const ORDER = ['notion', 'clickup', 'miro', 'gamma', 'slack', 'airtable', 'monday', 'loom'];
const TILE = 92, ROW_Y = i => 440 + i * 137, COLX = 84 + (150 - TILE) / 2, LAB_Y = 292, LAB_H = 120;
const CARTE = new URLSearchParams(location.search).get('carte') || window.REEL_CARTE || 'blanc';
const DARKBG = document.body.classList.contains('fdark');
/* carré blanc du logo, en relief (touche de clavier) */
function badge(parent, k, x, y, d = TILE) {
  const [n, c] = TOOLS[k]; const e = mk(parent, 'abs', null); e.dataset.deco = ''; place(e, x, y, d, d);
  e.style.cssText += `;border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .1}px ${d * .26}px rgba(20,15,50,.16)`;
  if (c === 'logo') { const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .64}px;height:${d * .64}px;object-fit:contain`; }
  else { const s = mk(e, null, n[0]); s.style.cssText = `font:900 ${d * .56}px/1 var(--font);color:${c};letter-spacing:-.04em`; }
  return e;
}
/* colonne des outils : carré en relief + nom dessous */
function toolCol(root, tIn, used = ORDER) {
  const rows = ORDER.map((k, i) => { const b = badge(root, k, COLX, ROW_Y(i)); const t = txt(root, 'mtool', TOOLS[k][0], 84, ROW_Y(i) + TILE + 6, 150, 28);
    t.style.cssText += `;display:flex;justify-content:center;align-items:center;font:800 27px/28px var(--font);color:var(--fg);letter-spacing:-.01em;white-space:nowrap`; b.style.zIndex = 6; t.style.zIndex = 6; return { k, b, t, on: used.includes(k) }; });
  return (t, hot) => rows.forEach(({ k, b, t: tx, on }, i) => { const p = P(t, tIn + i * .06, .4), h = hot === k ? 1 : 0;
    put(b, { y: (1 - eoBack(p)) * 90, s: 1 + .08 * h, op: cl(p * 3) * (on ? 1 : .3) }); put(tx, { y: (1 - eoBack(p)) * 90, op: cl(p * 3) * (on ? 1 : .3) });
    b.style.outline = h ? '5px solid var(--yellow)' : 'none'; b.style.outlineOffset = '-5px'; });
}
/* style de case : blanc / verre / rouge, toujours en relief */
const CS = {
  blanc: { bg: '#fff', fg: '#0F1020', edge: '#D3CFE4', bd: '#fff', slot: '#CFCDE0', nm: '#0E8F5F', ok: '#19A974', okEdge: '#0E7A50' },
  verre: { bg: 'rgba(255,255,255,.20)', fg: 'var(--fg)', edge: 'rgba(255,255,255,.28)', bd: 'rgba(255,255,255,.85)', slot: 'rgba(255,255,255,.6)', nm: 'var(--fg)', ok: '#3DDC97', okEdge: 'rgba(61,220,151,.55)', glass: 1 },
  rouge: { bg: '#E5383B', fg: '#fff', edge: '#A3222A', bd: '#E5383B', slot: 'rgba(255,255,255,.65)', nm: '#fff', ok: '#fff', okEdge: '#7E1A20' } }[CARTE];
function card(root, x, y, W, H, red) {
  const c = mk(root, 'abs', null); c.dataset.deco = ''; c.dataset.box = ''; place(c, x, y, W, H);
  c.style.cssText += `;border-radius:30px;background:${CS.bg};box-shadow:0 16px 40px rgba(20,15,50,.13)`;   /* v5 : sans contour, sans relief (retour de Hari) */
  return c;
}
const tilt = () => {};   /* v5 : plus d'effet 3D (retour de Hari) */
/* grille de cases en relief : intitulé, emplacement du logo, nom de l'outil — tout à l'intérieur de la case */
function matchGrid(root, items, opt = {}) {
  const red = !!opt.red, W = 328, H = red ? 537 : 352, G = 18, X0 = 256, Y0 = 440, D = red ? 200 : 150;
  return items.map((it, i) => { const x = X0 + (i % 2) * (W + G), y = Y0 + Math.floor(i / 2) * (H + G);
    const c = card(root, x, y, W, H, red);
    const lb = txt(c, 'mlab', it.label, 20, red ? 44 : 16, W - 40, red ? 110 : 96); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${it.fs || (red ? 44 : 40)}px/1.04 var(--font);color:${CS.fg};letter-spacing:-.025em`;
    const sy = red ? 186 : 120, sx = (W - D) / 2;
    const slot = mk(c, 'abs', null); slot.dataset.deco = ''; place(slot, sx, sy, D, D); slot.style.cssText += `;border-radius:${D * .25}px;border:5px dashed ${CS.slot}`;
    const land = badge(c, it.tool, sx, sy, D);
    const nm = txt(c, 'mname', TOOLS[it.tool][0], 16, sy + D + (red ? 22 : 14), W - 32, red ? 50 : 44); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 ${red ? 40 : 34}px/${red ? 50 : 44}px var(--font);color:${red && CARTE !== 'rouge' ? 'var(--red)' : CS.nm}`;
    const fly = badge(root, it.tool, 0, 0, D); fly.style.zIndex = 30;
    const x0 = COLX + TILE / 2 - D / 2, y0 = ROW_Y(ORDER.indexOf(it.tool)) + TILE / 2 - D / 2, gx = x + sx, gy = y + sy;
    let flag = null; if (red) { flag = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>'); flag.dataset.deco = ''; place(flag, sx + D - 30, sy - 30, 64, 64); flag.style.cssText += `;border-radius:50%;background:${CARTE === 'rouge' ? '#0F1020' : 'var(--red)'};padding:9px;box-shadow:0 6px 14px rgba(0,0,0,.25)`; }
    return { it, upd(t, out = 0) { const pin = P(t, it.tq, .4), pf = P(t, it.tt, .5), landed = pf >= 1, bump = landed ? Math.sin(P(t, it.tt + .5, .35) * Math.PI) : 0;
        const shake = red && landed ? Math.sin(t * 60) * 8 * (1 - P(t, it.tt + .5, .5)) : 0;
        put(c, { x: shake, y: (1 - eoBack(pin)) * 160 - 10 * bump + Math.sin(t * 1.5 + i * 1.3) * 5 * pin, s: (.85 + .15 * eoBack(pin)) * (1 + .03 * bump), op: cl(pin * 3) * (1 - out) }); tilt(c, t, i);
        
        const k = io(pf), fx = lerp(x0, gx, k), fy = lerp(y0, gy, eo(cl(pf * 1.7)));
        fly.style.transform = `translate(${fx}px,${fy}px) scale(${1 + .1 * Math.sin(Math.PI * pf)})`; fly.style.opacity = pf > 0 && !landed && fx > 236 ? 1 - out : 0; fly.style.zIndex = fx > x - 24 ? 30 : 5;
        land.style.opacity = landed ? 1 : 0; slot.style.opacity = landed ? 0 : 1;
        put(nm, { y: (1 - eoBack(P(t, it.tt + .4, .35))) * 24, op: cl(P(t, it.tt + .4, .35) * 3) });
        if (flag) put(flag, { s: .3 + .7 * eoBack(P(t, it.tt + .55, .35)), op: cl(P(t, it.tt + .55, .3) * 3) });
      } };
  });
}
const hotAt = (cases, t) => { let h = null; cases.forEach(c => { if (t >= c.it.tt - .1 && t < c.it.tt + .7) h = c.it.tool; }); return h; };

/* ----- 0 — ouverture : la couverture du reel, plein écran, léger zoom, puis on passe au hook ----- */
scene('intro', [], (root, m) => {   /* la voix du hook commence sur la couverture (retour de Hari) */
  const im = img(root, 'assets/intro.png'); im.style.cssText += ';position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:50% 40%';
  ev('thump', m.start + .15, { amp: .6 }); { const s1 = S(m, 's1'); ev('ding', s1.start + dv(s1) * .78, { f: 1568 }); }
  return t => { const p = P(t, m.start, m.end - m.start); im.style.transform = `scale(${1.06 - .06 * eo(p)})`; };
});

/* ----- 2 — si tu veux… prends ça (cas d'usage) ----- */
const US = [['Docs et wiki', 'notion'], ['Tâches et projets', 'clickup'], ['Brainstorm', 'miro'], ['Présentation', 'gamma'], ['Parler à ton équipe', 'slack'], ['Base de données', 'airtable']];
const Q2 = [0, 2.52, 4.75, 6.65, 8.69, 10.69], T2 = [1.49, 3.86, 5.80, 7.76, 9.81, 11.85];
scene('usages', ['Si tu veux… prends ça', ...US.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Si tu veux… prends ça', a: m.start + .1 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1, ['notion', 'clickup', 'miro', 'gamma', 'slack', 'airtable']);
  const cases = matchGrid(root, US.map(([label, tool, fs], i) => ({ label, tool, fs, tq: s2.start + Q2[i] - .1, tt: s2.start + T2[i] - .05 })));
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 3 — selon ton métier ----- */
const ME = [['Startup', 'clickup'], ['Équipe éditoriale', 'notion'], ['Designer', 'miro'], ['Direction de projets', 'monday'], ['Fondateur solo', 'gamma'], ['Support client', 'loom']];
const Q4 = [0, 1.94, 4.14, 5.95, 8.04, 10.00], T4 = [1.00, 3.19, 5.11, 7.14, 9.10, 10.98];
scene('metiers', ['Selon ton métier', ...ME.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'Selon ton métier', a: s3.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1, ['clickup', 'notion', 'miro', 'monday', 'gamma', 'loom']);
  const cases = matchGrid(root, ME.map(([label, tool, fs], i) => ({ label, tool, fs, tq: s4.start + Q4[i] - .1, tt: s4.start + T4[i] - .05 })));
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 4 — attention aux pièges (red flags) ----- */
const RF = [['Facture qui explose', 'loom'], ['Invités payants', 'clickup'], ['3 sièges minimum', 'monday'], ['Sièges sans prévenir', 'airtable']];
const T6 = [0, 2.49, 4.58, 6.93];
scene('pieges', ['Attention aux pièges', ...RF.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6');
  const lab = swap(root, 'lbl', [{ html: 'Attention aux pièges', a: s5.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1, ['loom', 'clickup', 'monday', 'airtable']);
  const cases = matchGrid(root, RF.map(([label, tool], i) => ({ label, tool, tq: s5.start + .3 + i * .12, tt: s6.start + T6[i] + .1 })), { red: true });
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('thump', c.it.tt + .48, { amp: .7 }); ev('tick', c.it.tt + .6, { f: 900 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 5 — appel : commente « match » ----- */
scene('cta', ['Commente « match »', 'match', 'Tu veux le match pour tes outils ?'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .12em">match</span> »', a: k1.start, upd: (e, t) => hlSet(e, P(t, k1.start + .5, .45)) }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 84 + (i % 4) * 225, 470 + Math.floor(i / 4) * 210, 170));
  const cm = mk(root, 'abs cm', '<div class="av"></div><div class="tx ty" style="font-size:96px"></div><div class="snd">' + ICON.send() + '</div>'); place(cm, 84, 940, 846, 220);
  const ty = cm.querySelector('.ty'), snd = cm.querySelector('.snd');
  const tag = txt(root, 'lbl w', 'Tu veux le match pour tes outils ?', 84, 1230, 846, 240); tag.style.fontSize = '64px';
  const WORD = 'match', typeAt = k1.start + 1.0, ST = .15;
  ev('whoosh', m.start + .3, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .4 + i * .07));
  WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', typeAt + WORD.length * ST + .3); ev('ding', typeAt + WORD.length * ST + .4, { f: 1174 }); ev('ding', k1.start + 3.6, { f: 1568 });
  return t => {
    lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .4 + i * .07, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 6 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const p = P(t, m.start + .9, .5); put(cm, { y: (1 - eoBack(p)) * 300, s: .94 + .06 * eoBack(p), op: cl(p * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, typeAt + WORD.length * ST + .3, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : 'var(--violet)';
    const q = P(t, typeAt + WORD.length * ST + .8, .5); put(tag, { y: (1 - eoBack(q)) * 90, op: cl(q * 2.4) });
  };
});
