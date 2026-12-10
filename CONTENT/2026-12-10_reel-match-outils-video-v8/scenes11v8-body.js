/* ===== reel n°11 v8 « Outils IA de vidéo : le match » — format v5 (colonne de logos + grille « si tu veux ça → prends ça »)
   + règles v7 (REELS_COMMUN/STYLE_CAMERA.md) : pas de « Reflex IA » dans les scènes, fond pleine page à ronds flous, caméra fixe, sujet pleine hauteur.
   Retour de Hari sur la v7 : « les logos et derrière le classement comme avant ; les métiers sous une autre forme ; finir par : retrouve le détail en commentant match ».
   Source : compare_2026-08-07_video-ia-generation-montage-2026.md (« 6 usages », « Recommandations par profil », « Red flags »). Logos : vrais (5) ; InVideo, Pictory, Lumen5 en initiale. ===== */
OUV.pillY = 1330;
ORIG.usages = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(59,139,212,.12)'];
ORIG.metiers = ['#E8F3FB', 'rgba(59,139,212,.16)', 'rgba(108,92,231,.10)'];
ORIG.pieges = ['#FBF1ED', 'rgba(229,56,100,.12)', 'rgba(255,193,7,.14)'];
const V11 = '#6C5CE7', R11 = '#E5383B', GR11 = '#0E8F5F';
const MT = { synthesia: ['Synthesia', 'logo'], runway: ['Runway', 'logo'], capcut: ['CapCut', 'logo'], descript: ['Descript', 'logo'], heygen: ['HeyGen', 'logo'], pictory: ['Pictory', '#F2994A'], invideo: ['InVideo', '#E84393'], lumen5: ['Lumen5', '#19A974'] };
const MORD = ['synthesia', 'runway', 'capcut', 'descript', 'heygen', 'pictory', 'invideo', 'lumen5'];
const MTILE = 96, MY0 = 470, MROW = 122, MCOLX = 40 + (190 - MTILE) / 2;
const MROWY = i => MY0 + i * MROW;
/* carré blanc du logo (vrai logo ou initiale colorée) */
function mbadge(parent, k, x, y, d = MTILE) {
  const [n, c] = MT[k]; const e = mk(parent, 'abs', null); e.dataset.deco = ''; place(e, x, y, d, d);
  e.style.cssText += `;border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .08}px ${d * .24}px rgba(20,15,50,.16)`;
  if (c === 'logo') { const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .64}px;height:${d * .64}px;object-fit:contain`; }
  else { const s = mk(e, null, n[0]); s.style.cssText = `font:900 ${d * .56}px/1 var(--font);color:${c};letter-spacing:-.04em`; }
  return e;
}
/* colonne des 8 outils à gauche : logo + nom dessous ; celui de la partie en cours est à pleine opacité, l'outil nommé s'allume en jaune */
function mcol(root, tIn, used) {
  const rows = MORD.map((k, i) => { const b = mbadge(root, k, MCOLX, MROWY(i)); const t = txt(root, 'mtool', MT[k][0], 40, MROWY(i) + MTILE + 4, 190, 26);
    t.style.cssText += ';display:flex;justify-content:center;align-items:center;font:800 26px/26px var(--font);color:var(--fg);letter-spacing:-.01em;white-space:nowrap'; b.style.zIndex = 6; t.style.zIndex = 6; return { k, b, t, on: used.includes(k) }; });
  return (t, hot) => rows.forEach(({ k, b, t: tx, on }, i) => { const p = P(t, tIn + i * .06, .4), h = hot === k ? 1 : 0;
    put(b, { y: (1 - eoBack(p)) * 90, s: 1 + .08 * h, op: cl(p * 3) * (on ? 1 : .3) }); put(tx, { y: (1 - eoBack(p)) * 90, op: cl(p * 3) * (on ? 1 : .3) });
    b.style.outline = h ? '5px solid var(--yellow)' : 'none'; b.style.outlineOffset = '-5px'; });
}
/* grille de cases blanches : intitulé, emplacement du logo, nom ; le logo vole de la colonne à sa case quand la voix dit son nom */
function mgrid(root, items, opt = {}) {
  const red = !!opt.red, G = 16, X0 = 250, W = (1000 - X0 - G) / 2, H = red ? 482 : 316, D = red ? 200 : 140;
  return items.map((it, i) => { const x = X0 + (i % 2) * (W + G), y = MY0 + Math.floor(i / 2) * (H + G);
    const c = mk(root, 'abs', null); c.dataset.deco = ''; c.dataset.box = ''; place(c, x, y, W, H); c.style.cssText += ';border-radius:30px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.13)';
    const lb = txt(c, 'mlab', it.label, 16, 18, W - 32, 90); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${it.fs || 40}px/1.04 var(--font);color:#0F1020;letter-spacing:-.025em`;
    const sy = red ? 150 : 108, sx = (W - D) / 2;
    const slot = mk(c, 'abs', null); slot.dataset.deco = ''; place(slot, sx, sy, D, D); slot.style.cssText += ';border-radius:34px;border:5px dashed #CFCDE0';
    const land = mbadge(c, it.tool, sx, sy, D);
    const nm = txt(c, 'mname', MT[it.tool][0], 12, sy + D + 16, W - 24, 44); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 34px/44px var(--font);color:${red ? R11 : GR11}`;
    const fly = mbadge(root, it.tool, 0, 0, D); fly.style.zIndex = 30;
    const x0 = MCOLX + MTILE / 2 - D / 2, y0 = MROWY(MORD.indexOf(it.tool)) + MTILE / 2 - D / 2, gx = x + sx, gy = y + sy;
    let flag = null; if (red) { flag = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>'); flag.dataset.deco = ''; place(flag, sx + D - 28, sy - 28, 60, 60); flag.style.cssText += `;border-radius:50%;background:${R11};padding:10px;box-shadow:0 6px 14px rgba(0,0,0,.25)`; }
    return { it, upd(t) { const pin = P(t, it.tq, .4), pf = P(t, it.tt, .5), landed = pf >= 1, bump = landed ? Math.sin(P(t, it.tt + .5, .35) * Math.PI) : 0;
        const shake = red && landed ? Math.sin(t * 60) * 8 * (1 - P(t, it.tt + .5, .5)) : 0;
        put(c, { x: shake, y: (1 - eoBack(pin)) * 160 - 10 * bump + Math.sin(t * 1.5 + i * 1.3) * 4 * pin, s: (.85 + .15 * eoBack(pin)) * (1 + .03 * bump), op: cl(pin * 3) });
        const k = io(pf), fx = lerp(x0, gx, k), fy = lerp(y0, gy, eo(cl(pf * 1.7)));
        fly.style.transform = `translate(${fx}px,${fy}px) scale(${1 + .1 * Math.sin(Math.PI * pf)})`; fly.style.opacity = pf > 0 && !landed && fx > 236 ? 1 : 0; fly.style.zIndex = fx > x - 24 ? 30 : 5;
        land.style.opacity = landed ? 1 : 0; slot.style.opacity = landed ? 0 : 1;
        put(nm, { y: (1 - eoBack(P(t, it.tt + .4, .35))) * 24, op: cl(P(t, it.tt + .4, .35) * 3) });
        if (flag) put(flag, { s: .3 + .7 * eoBack(P(t, it.tt + .55, .35)), op: cl(P(t, it.tt + .55, .3) * 3) });
      } };
  });
}
const mhot = (cases, t) => { let h = null; cases.forEach(c => { if (t >= c.it.tt - .1 && t < c.it.tt + .7) h = c.it.tool; }); return h; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — « si tu veux… prends ça » : colonne des logos + 6 cases ----- */
const US = [['Formation', 'synthesia', 'formation'], ['Pub', 'runway', 'pub'], ['Vidéos courtes', 'capcut', 'courtes'], ['Podcast', 'descript', 'podcast'], ['Traduire tes vidéos', 'heygen', 'traduire', 34], ['Article en vidéo', 'pictory', 'article', 34]];
scene('usages', ['Si tu veux… prends ça', 'Si tu veux ça…', 'Une formation', 'Une pub', 'Vidéos courtes', 'Un podcast', 'Traduire tes vidéos', 'Un article en vidéo', ...US.map(u => u[0]), ...MORD.map(k => MT[k][0])], (root, m) => {
  const s2 = S(m, 's2');
  /* instants mesurés sur les silences de la voix (trim/s2.wav, tempo appliqué), relatifs au début de la phrase */
  const Q = [0, 1.719, 3.019, 4.67, 6.094, 7.764].map(o => s2.start + o - .1), T = [.733, 2.306, 3.90, 5.388, 7.10, 8.87].map(o => s2.start + o - .05);
  const hd = titres(root, [['Si tu veux ' + kc('ça') + '…', s2.start - .1], ['Une ' + kc('formation'), Q[0]], ['Une ' + kc('pub'), Q[1]], ['Vidéos ' + kc('courtes'), Q[2]], ['Un ' + kc('podcast'), Q[3]], ['Traduire ' + kc('tes vidéos'), Q[4]], ['Un ' + kc('article') + ' en vidéo', Q[5]]]);
  const col = mcol(root, m.start - 1, ['synthesia', 'runway', 'capcut', 'descript', 'heygen', 'pictory']);
  const cases = mgrid(root, US.map(([label, tool, , fs], i) => ({ label, tool, fs, tq: Q[i] - .1, tt: T[i] })));
  ev('whoosh', s2.start, { dur: .6 }); cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { hd(t); col(t, mhot(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 2 — « selon ton métier » : AUTRE forme — un paquet de grandes cartes de profils qui défilent, le logo s'ajoute, le récap se remplit en bas ----- */
const ME = [['Créateur solo', 'capcut', 'createur'], ['Équipe formation', 'synthesia', 'equipe'], ['Marque multilingue', 'heygen', 'multilingue'], ['Motion designer', 'runway', 'motion'], ['Podcaster', 'descript', 'podcast'], ['Marketeur pressé', 'invideo', 'marketeur']];
scene('metiers', ['Selon ton métier', ...ME.map(u => u[0]), ...ME.map(u => MT[u[1]][0])], (root, m) => {
  const s4 = S(m, 's4'), s3 = s4;
  /* instants mesurés sur les silences de la voix (trim/s4.wav = « Selon ton métier » + 6 profils), relatifs au début de la phrase */
  const Q = [1.343, 3.017, 4.814, 6.502, 8.153, 9.635].map(o => s4.start + o - .1), T = [2.258, 3.88, 5.75, 7.418, 8.849, 10.62].map(o => s4.start + o - .05);
  const hd = titres(root, [['Selon ton ' + kc('métier'), s3.start - .1], ...ME.map((u, i) => [kc(u[0]), Q[i]])]);
  const CX = 90, CY = 470, CW = 900, CHH = 720, D = 300;
  const cards = ME.map(([label, tool], i) => {
    const c = mk(root, 'abs', null); c.dataset.deco = ''; c.dataset.box = ''; place(c, CX, CY, CW, CHH); c.style.cssText += ';border-radius:44px;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.18)';
    const lb = txt(c, 'mlab', label, 30, 50, CW - 60, 190); lb.style.cssText += ';display:flex;align-items:center;justify-content:center;text-align:center;font:900 104px/1.02 var(--font);color:#0F1020;letter-spacing:-.03em';
    const sx = (CW - D) / 2, sy = 250;
    const slot = mk(c, 'abs', null); slot.dataset.deco = ''; place(slot, sx, sy, D, D); slot.style.cssText += ';border-radius:70px;border:6px dashed #CFCDE0';
    const land = mbadge(c, tool, sx, sy, D);
    const nm = txt(c, 'mname', MT[tool][0], 30, sy + D + 30, CW - 60, 90); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 74px/90px var(--font);color:${GR11}`;
    return { c, land, slot, nm }; });
  const RX = i => 130 + i * 140, RY = 1250;
  const rec = ME.map(([, tool], i) => { const e = mbadge(root, tool, RX(i) - 50, RY, 100); const n = txt(root, 'mtool', MT[tool][0], RX(i) - 80, RY + 106, 160, 28); n.style.cssText += ';display:flex;justify-content:center;align-items:center;font:800 24px/28px var(--font);color:var(--fg);white-space:nowrap';
    const ph = bx(root, RX(i) - 50, RY, 100, 100, 'border-radius:26px;border:5px dashed #C4C1DA'); ph.dataset.deco = ''; return { e, n, ph }; });
  const OUT = ME.map((_, i) => ME[i + 1] ? Q[i + 1] - .25 : m.end + 5);
  ev('whoosh', s3.start, { dur: .5 }); ME.forEach((_, i) => { ev('whoosh', Q[i] - .2, { dur: .35 }); ev('pop', T[i] + .05); ev('ding', T[i] + .3, { f: 1318 }); });
  return t => { hd(t);
    cards.forEach((k, i) => { const pin = P(t, Q[i] - .25, .5), pout = P(t, OUT[i], .45), on = pin > 0 && pout < 1;
      k.c.style.visibility = on ? 'visible' : 'hidden';
      put(k.c, { x: (1 - eoBack(pin)) * 1100 - eo(pout) * 1100, y: Math.sin(t * 1.4 + i) * 6, r: (1 - eoBack(pin)) * 6 - eo(pout) * 6, op: on ? cl(pin * 3) * (1 - pout * .5) : 0 });
      const pl = P(t, T[i], .4); put(k.land, { s: .4 + .6 * eoBack(pl) }); k.land.style.opacity = pl > 0 ? 1 : 0; k.slot.style.opacity = pl > 0 ? 0 : 1; put(k.nm, { y: (1 - eoBack(P(t, T[i] + .2, .35))) * 30, op: cl(P(t, T[i] + .2, .35) * 3) });
      const pr = P(t, T[i] + .3, .45), r = rec[i]; put(r.e, { s: .3 + .7 * eoBack(pr), op: cl(pr * 3) }); put(r.n, { op: cl(pr * 3) }); r.ph.style.opacity = pr > 0 ? 0 : 1; });
    rec.forEach(r => {}); };
});

/* ----- 3 — « attention aux pièges » : colonne des logos + 4 cases rouges ----- */
const RF = [['Crédits mangés', 'invideo', 'invideo'], ['Cher', 'synthesia', 'synthesia'], ['Techno datée', 'lumen5', 'lumen'], ['Vidéos ratées', 'runway', 'runway']];
scene('pieges', ['Attention aux pièges', 'InVideo : crédits mangés', 'Synthesia : cher', 'Lumen5 : techno datée', 'Runway : vidéos ratées', ...RF.map(u => u[0]), ...MORD.map(k => MT[k][0])], (root, m) => {
  const s6 = S(m, 's6'), s5 = s6;
  const T = [1.16, 2.564, 3.77, 5.05].map(o => s6.start + o - .05);   /* mesuré sur trim/s6.wav */
  const hd = titres(root, [['Attention aux ' + kc('pièges', R11), s5.start - .1], ...RF.map((u, i) => [MT[u[1]][0] + ' : ' + kc(u[0].toLowerCase(), R11), T[i] - .05])]);
  const col = mcol(root, m.start - 1, ['synthesia', 'runway', 'invideo', 'lumen5']);
  const cases = mgrid(root, RF.map(([label, tool], i) => ({ label, tool, tq: s5.start + .3 + i * .12, tt: T[i] })), { red: true });
  ev('whoosh', s5.start, { dur: .5 }); cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('thump', c.it.tt + .48, { amp: .7 }); ev('tick', c.it.tt + .6, { f: 900 }); });
  return t => { hd(t); col(t, mhot(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 4 — appel : « Retrouve le détail en commentant match » → « match » tapé, le comparatif arrive ----- */
scene('cta', ['Commente « match »', 'match', 'Je t’envoie le comparatif', ...MORD.map(k => MT[k][0])], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">match</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = MORD.map((k, i) => mbadge(root, k, 180 + (i % 4) * 190, 470 + Math.floor(i / 4) * 170, 150));
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 850, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1110, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'Je t’envoie le comparatif', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'match', typeAt = wt(k1, 'commentant') + .25, ST = .12, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(wt(k1, 'envoie') - .1, tSend + .2);
  ev('whoosh', m.start + .2, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .35 + i * .06)); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .35 + i * .06, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 5 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const pc = P(t, m.start + .6, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
