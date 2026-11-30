/* ===== reel n°14 — Le match, à jour novembre 2026 : quelle IA d'images (ChatGPT, Gemini, Canva, Midjourney, Ideogram, Firefly)
   Structure : accroche-problème → contexte (ce qui est sorti) → solution (si tu veux… / pièges du gratuit) → « Abonne-toi ».
   Sources officielles vérifiées le 30/11/2026 (SCRIPT.md) + usages de compare_2026-08-11_generateurs-images-ia-2026.md.
   Instants relevés sur les silences de la voix (ffmpeg silencedetect). ===== */
const PEND = []; window.__wait = () => Promise.all(PEND.splice(0));
const TOOLS = { chatgpt: ['ChatGPT', 'logo'], gemini: ['Gemini', 'logo'], canva: ['Canva', 'logo'], midjourney: ['Midjourney', 'logo'], ideogram: ['Ideogram', 'logo'], firefly: ['Firefly', 'logo'], recraft: ['Recraft', 'logo'] };
const ORDER = ['chatgpt', 'gemini', 'canva', 'midjourney', 'ideogram', 'firefly', 'recraft'];
const TILE = 96, ROW_Y = i => 452 + i * 156, COLX = 84 + (150 - TILE) / 2, LAB_Y = 292, LAB_H = 120;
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
    t.style.cssText += `;display:flex;justify-content:center;align-items:center;font:800 26px/28px var(--font);color:var(--fg);letter-spacing:-.01em;white-space:nowrap`; b.style.zIndex = 6; t.style.zIndex = 6; return { k, b, t, on: used.includes(k) }; });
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
  const red = !!opt.red, isNew = !!opt.isNew, big = true, W = 328, H = big ? 537 : 352, G = 18, X0 = 256, Y0 = 440, D = big ? 200 : 150;
  return items.map((it, i) => { const x = X0 + (i % 2) * (W + G), y = Y0 + Math.floor(i / 2) * (H + G);
    const c = card(root, x, y, W, H, red);
    const lb = txt(c, 'mlab', it.label, 20, big ? 44 : 16, W - 40, big ? 110 : 96); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${it.fs || (big ? 42 : 40)}px/1.04 var(--font);color:${CS.fg};letter-spacing:-.025em`;
    const sy = big ? 186 : 120, sx = (W - D) / 2;
    const slot = mk(c, 'abs', null); slot.dataset.deco = ''; place(slot, sx, sy, D, D); slot.style.cssText += `;border-radius:${D * .25}px;border:5px dashed ${CS.slot}`;
    const land = badge(c, it.tool, sx, sy, D);
    const nm = txt(c, 'mname', TOOLS[it.tool][0], 16, sy + D + (big ? 22 : 14), W - 32, big ? 50 : 44); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 ${big ? 40 : 34}px/${big ? 50 : 44}px var(--font);color:${red && CARTE !== 'rouge' ? 'var(--red)' : CS.nm}`;
    const fly = badge(root, it.tool, 0, 0, D); fly.style.zIndex = 30;
    const x0 = COLX + TILE / 2 - D / 2, y0 = ROW_Y(ORDER.indexOf(it.tool)) + TILE / 2 - D / 2, gx = x + sx, gy = y + sy;
    let flag = null; if (isNew) { flag = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 6l4.6 12.4L41 24l-12.4 4.6L24 41l-4.6-12.4L7 24l12.4-5.6z" fill="#0F1020"/></svg>'); flag.dataset.deco = ''; place(flag, sx + D - 30, sy - 30, 64, 64); flag.style.cssText += ';border-radius:50%;background:var(--yellow);padding:10px;box-shadow:0 6px 14px rgba(0,0,0,.2)'; } else if (red) { flag = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>'); flag.dataset.deco = ''; place(flag, sx + D - 30, sy - 30, 64, 64); flag.style.cssText += `;border-radius:50%;background:${CARTE === 'rouge' ? '#0F1020' : 'var(--red)'};padding:9px;box-shadow:0 6px 14px rgba(0,0,0,.25)`; }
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

/* ----- 1 — ce qui est sorti depuis l'été (sources officielles, novembre 2026) ----- */
const NW = [['Images 2.6, en GIF', 'chatgpt'], ['Nano Banana 2 gratuit', 'gemini', 38], ['V8', 'midjourney'], ['Version 4', 'ideogram']];
const Q1 = [2.13, 5.90, 8.00, 10.51], T1 = [2.20, 5.95, 8.05, 10.75];
scene('nouveau', ['Ce qui est sorti', ...NW.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Ce qui est sorti', a: m.start + .1 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1);
  const ctx = mk(root, 'abs', null); ctx.dataset.deco = ''; place(ctx, 256, 640, 674, 500); ctx.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 16px 40px rgba(20,15,50,.13)';
  const ctxT = txt(ctx, 'mlab', '<div>Cette année,</div><div><span class="hl" style="--p:1">tout a changé</span></div>', 30, 60, 614, 380); ctxT.style.cssText += ';display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:900 76px/1.12 var(--font);color:#0F1020;letter-spacing:-.03em';
  const ctxIn = s2.start - .05, ctxOut = s2.start + Q1[0] - .55;
  ev('pop', ctxIn + .05);
  const cases = matchGrid(root, NW.map(([label, tool, fs], i) => ({ label, tool, fs, tq: s2.start + Q1[i] - .1, tt: s2.start + T1[i] - .05 })), { isNew: true });
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1568 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t));
    const pi = P(t, ctxIn, .4), po = P(t, ctxOut, .3); put(ctx, { y: (1 - eoBack(pi)) * 120 - po * 80, s: .9 + .1 * eoBack(pi), op: t >= ctxOut + .3 ? 0 : cl(pi * 3) * (1 - po) }); ctx.style.visibility = t >= ctxOut + .3 || t < ctxIn ? 'hidden' : 'visible'; };
});

/* ----- 2 — si tu veux… prends ça (usages du comparatif, toujours d'actualité) ----- */
const US = [['Texte lisible sur une affiche', 'ideogram', 38], ['Visuel pour tes réseaux', 'canva'], ['Image artistique', 'midjourney'], ['Pro, sans souci de droits', 'firefly', 38]];
const Q4 = [0, 2.85, 4.97, 7.57], T4 = [1.87, 4.14, 6.59, 9.39];
scene('usages', ['Si tu veux… prends ça', ...US.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'Si tu veux… prends ça', a: s3.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1);
  const cases = matchGrid(root, US.map(([label, tool, fs], i) => ({ label, tool, fs, tq: s4.start + Q4[i] - .1, tt: s4.start + T4[i] - .05 })));
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 2 bis — selon ton métier (profils du comparatif ; retour de Hari : garder usages ET métiers) ----- */
const ME = [['Équipe marketing', 'firefly'], ['Artiste', 'midjourney'], ['Créateur de contenu', 'canva'], ['Designer de marque', 'recraft']];
const Q8 = [0, 2.38, 4.37, 6.59], T8 = [1.24, 3.26, 5.69, 7.78];
scene('metiers', ['Selon ton métier', ...ME.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s7 = S(m, 's7'), s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'Selon ton métier', a: s7.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1);
  const cases = matchGrid(root, ME.map(([label, tool, fs], i) => ({ label, tool, fs, tq: s8.start + Q8[i] - .1, tt: s8.start + T8[i] - .05 })));
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 3 — gratuit : les pièges ----- */
const RF = [['Pas d\'essai gratuit', 'midjourney'], ['Top version payante', 'gemini'], ['Crédits qui expirent', 'firefly'], ['IA limitée chaque mois', 'canva']];
const T6 = [0, 2.38, 4.97, 8.06];
scene('pieges', ['Gratuit : attention', ...RF.map(u => u[0]), ...ORDER.map(k => TOOLS[k][0])], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6');
  const lab = swap(root, 'lbl', [{ html: 'Gratuit : attention', a: s5.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const col = toolCol(root, m.start - 1);
  const cases = matchGrid(root, RF.map(([label, tool, fs], i) => ({ label, tool, fs, tq: s5.start + .3 + i * .12, tt: s6.start + T6[i] + .1 })), { red: true });
  scrim(root, 'mid');
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('thump', c.it.tt + .48, { amp: .7 }); ev('tick', c.it.tt + .6, { f: 900 }); });
  return t => { lab(t); col(t, hotAt(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 4 — appel : abonne-toi (retour de Hari : « abonne-toi pour mieux utiliser l'IA, faciliter la vie, gagner de l'argent ») ----- */
scene('cta', ['Abonne-toi', 'Reflex IA', 'S\'abonner', 'Abonné', 'Mieux utiliser l\'IA', 'Te faciliter la vie', 'Gagner de l\'argent'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: '<span class="hl" style="margin:0 .08em;--p:1">Abonne-toi</span>', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 84 + i * 122, 486, 112));
  /* carte du compte */
  const card = mk(root, 'abs', null); card.dataset.deco = ''; place(card, 84, 700, 846, 190); card.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(card, 'abs', null); av.dataset.deco = ''; place(av, 34, 45, 100, 100); av.style.cssText += ';border-radius:50%;background:#0F1020;display:flex;align-items:center;justify-content:center';
  const dot = mk(av, null, null); dot.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--red)';
  const nm = txt(card, 'mname', 'Reflex IA', 158, 60, 300, 70); nm.style.cssText += ';display:flex;align-items:center;font:900 52px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const btn = txt(card, 'mname', 'S\'abonner', 476, 45, 336, 100); btn.style.cssText += ';display:flex;align-items:center;justify-content:center;border-radius:999px;font:900 44px/1 var(--font);color:#fff;letter-spacing:-.02em;background:#6C5CE7';
  /* les trois bénéfices, au mot près */
  const B = [['Mieux utiliser l\'IA', .62], ['Te faciliter la vie', 2.02], ['Gagner de l\'argent', 3.13]];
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
