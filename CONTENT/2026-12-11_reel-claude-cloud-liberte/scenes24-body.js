/* ===== reel n°24 « Ne reste pas esclave de l'IA : Claude Code sur le cloud » (11/12/2026).
   Style n°21/n°22 : grandes fenêtres à onglets (tabWin), curseur pixel jaune (makeHand), aucun disclaimer, flux qui circulent.
   Faits : doc officielle Claude Code (sessions cloud) + stack du dépôt. Illustrations vectorielles, aucune mention « reconstitution ». ===== */
OUV.pillY = 1692;
Object.assign(TOOLS, { claude: ['Claude', 'logo'], github: ['GitHub', 'logo'], cloudflare: ['Cloudflare', 'logo'], astro: ['Astro', 'logo'], notion: ['Notion', 'logo'], chrome: ['Chrome', 'logo'] });
const BG23 = ['#F6F5FB', 'rgba(108,92,231,.12)', 'rgba(217,119,87,.10)'];
['confus', 'avant', 'cloud', 'lancer', 'stack', 'skills', 'valider', 'libre'].forEach(k => ORIG[k] = BG23);
const R21 = '#E5383B', G21 = '#0E8F5F', VI21 = '#6C5CE7', OR21 = '#D97757', MU21 = '#6A6B80', YE21 = '#FFD93B';
const MONO = "'JetBrains Mono','SF Mono',Menlo,Consolas,monospace";
const rise = (e, t, a, dy = 120) => { const p = P(t, a, .45); put(e, { y: (1 - eoBack(p)) * dy, s: .9 + .1 * eoBack(p), op: cl(p * 3) }); e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };
const T = (p, html, x, y, w, h, css) => ui(p, html, x, y, w, h, css);
const svgNS = 'http://www.w3.org/2000/svg';
const svgLayer = (root, z = 2) => { const s = mk(root, 'abs', '<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg>'); s.dataset.deco = ''; place(s, 0, 0, 1080, 1920); s.style.zIndex = z; return s.firstChild; };
const sline = (S0, x1, y1, x2, y2, col, w = 8) => { const l = document.createElementNS(svgNS, 'line'); [['x1', x1], ['y1', y1], ['x2', x2], ['y2', y2], ['stroke', col], ['stroke-width', w], ['stroke-linecap', 'round']].forEach(([k, v]) => l.setAttribute(k, v)); S0.appendChild(l); return l; };
const CHEV = c => `<svg viewBox="0 0 30 30" width="100%" height="100%"><path d="M8 5l13 10-13 10" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function flux(root, x1, y1, x2, y2, n = 3, z = 5) {   /* flèches qui circulent le long d'un lien : sortie violette, retour verte */
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const mkA = c => { const e = mk(root, 'abs', CHEV(c)); e.dataset.deco = ''; place(e, 0, 0, 34, 34); e.style.zIndex = z; return e; };
  const out = [...Array(n)].map(() => mkA(VI21)), back = [...Array(Math.max(1, n - 1))].map(() => mkA(G21));
  return (t, a, speed = .55, on = 1) => { const vis = t >= a ? on : 0;
    out.forEach((e, i) => { const f = ((t - a) * speed + i / n) % 1; const x = lerp(x1, x2, f), y = lerp(y1, y2, f); e.style.opacity = vis * Math.sin(Math.PI * f); e.style.transform = `translate(${x - 17}px,${y - 17}px) rotate(${ang}deg)`; });
    back.forEach((e, i) => { const f = ((t - a) * speed * .8 + i / back.length + .5) % 1; const x = lerp(x2, x1, f), y = lerp(y2, y1, f); e.style.opacity = vis * .85 * Math.sin(Math.PI * f); e.style.transform = `translate(${x - 17}px,${y - 17}px) rotate(${ang + 180}deg) scale(.8)`; }); };
}
const WX = 40, WY3 = 440, WW = 1000, WH3 = 1070, PY = WY3 + 86;
const tabsIn = (TW, t, a, out = 1e9) => winIn(TW.wd, t, a, out);
const crossIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>';
const checkIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const rond = (p, ic, x, y, d, col) => { const e = mk(p, 'abs', ic); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${col};padding:${d * .14}px;box-shadow:0 6px 14px rgba(0,0,0,.18)`; return e; };


/* ===== helpers n°24 ===== */
const svgBox = (p, svg, x, y, w, h, z = 3) => { const e = mk(p, 'abs', svg); e.dataset.deco = ''; place(e, x, y, w, h); e.style.zIndex = z; return e; };
const SKIN = '#8A5A3B', TEAL = '#0E8F5F', NAVY = '#1E2250', HAIR = '#1B1410';
const limb = (pts, col, w) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pulse = (t, f = 2) => .5 + .5 * Math.sin(t * f * Math.PI * 2);
const hideShow = (e, p) => { e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };
const CLOUD = '<svg viewBox="0 0 660 430" width="100%" height="100%"><path d="M150 380c-80 0-140-50-140-120 0-62 46-108 108-116C130 70 190 20 270 20c70 0 128 38 150 96 12-6 28-9 44-9 68 0 126 52 126 118 0 22-6 40-14 54 8 12 12 28 12 42 0 60-70 59-110 59z" fill="#fff"/></svg>';
const MIC = c => `<svg viewBox="0 0 48 48" width="100%" height="100%"><rect x="18" y="6" width="12" height="24" rx="6" fill="${c}"/><path d="M11 24c0 8 6 13 13 13s13-5 13-13M24 37v6" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — tout ça peut te perdre : quatre produits, un seul choix ----- */
scene('confus', ['Voici comment', 'Claude Code', 'Claude in Chrome', 'Application de bureau', 'Cowork', '?', 'Mon choix'], (root, m) => {
  const s = S(m, 's1');
  const hd = titres(root, [['Voici ' + kc('comment', VI21), s.start - .1]]);
  const DEF = [['Claude Code', 'claude', 60, 500], ['Claude in Chrome', 'chrome', 590, 500], ['Application de bureau', null, 60, 880], ['Cowork', 'claude', 590, 880]];
  const SCR = '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="8" y="14" width="84" height="58" rx="9" fill="#6C5CE7"/><rect x="38" y="78" width="24" height="8" rx="4" fill="#6C5CE7"/><rect x="26" y="84" width="48" height="6" rx="3" fill="#6C5CE7"/></svg>';
  const tiles = DEF.map(([nm, k, x, y], i) => { const c = bx(root, x, y, 430, 320, 'border-radius:40px;background:#fff;box-shadow:0 20px 50px rgba(20,15,50,.16)'); c.dataset.bleed = ''; c.style.zIndex = 4;
    if (k) logoAt(c, k, 165, 40, 100); else { const ic = mk(c, 'abs', SCR); ic.dataset.deco = ''; place(ic, 165, 40, 100, 100); }
    T(c, nm, 15, 170, 400, 120, 'font:900 36px/1.15 var(--font);text-align:center;color:#0F1020'); return { c, x, y }; });
  const Q = [[400, 470], [930, 470], [400, 850], [930, 850]].map(([x, y], i) => { const q = bx(root, x, y, 84, 84, `border-radius:50%;background:${YE21};box-shadow:0 10px 22px rgba(0,0,0,.18)`); q.style.zIndex = 6; T(q, '?', 0, 0, 84, 84, 'justify-content:center;font:900 56px/1 var(--font)'); return q; });
  const chip = bx(root, 200, 1280, 680, 110, `border-radius:55px;background:${G21};box-shadow:0 16px 40px rgba(14,143,95,.45)`); T(chip, 'Mon choix', 0, 0, 680, 110, 'justify-content:center;font:900 54px/1 var(--font);color:#fff'); chip.style.zIndex = 6; chip.dataset.bleed = '';
  const tMoi = wt(s, 'moi') - .05, tW = s.start - .1;
  ev('whoosh', tW, { dur: .5 }); [0, 1, 2, 3].forEach(i => ev('pop', tW + .1 + i * .12)); ev('whoosh', tMoi, { dur: .5 }); ev('ding', tMoi + .4, { f: 1318 });
  return t => { hd(t); const pm = eo(P(t, tMoi, .6));
    tiles.forEach((k, i) => { const p = P(t, tW + i * .12, .5); const wob = (1 - pm) * Math.sin(t * 3 + i * 1.7) * 2.6;
      if (i === 0) { const dx = 540 - (k.x + 215), dy = 760 - (k.y + 160); put(k.c, { x: dx * pm, y: dy * pm + (1 - eoBack(p)) * 120, s: (.9 + .1 * eoBack(p)) * (1 + .38 * pm), op: cl(p * 3), r: wob }); }
      else put(k.c, { y: (1 - eoBack(p)) * 120 + pm * 40, s: (.9 + .1 * eoBack(p)) * (1 - .35 * pm), op: cl(p * 3) * (1 - .8 * pm), r: wob }); hideShow(k.c, p); });
    Q.forEach((q, i) => put(q, { y: Math.sin(t * 2.4 + i) * 9, s: (1 + .12 * Math.sin(t * 3 + i)) * (1 - pm), op: cl(P(t, tW + .4 + i * .15, .4) * 3) * (1 - pm) }));
    const pc = P(t, tMoi + .3, .5); put(chip, { y: (1 - eoBack(pc)) * 120, s: .85 + .15 * eoBack(pc), op: cl(pc * 3) }); hideShow(chip, pc); };
});

/* ----- 2 — avant : collé à l'ordinateur, esclave de l'IA ----- */
scene('avant', ['Au début : collé', "Esclave de l'IA", 'Toujours allumé'], (root, m) => {
  const s2 = S(m, 's2'), s3 = S(m, 's3');
  const hd = titres(root, [['Au début : ' + kc('collé', R21), s2.start - .1], ["Esclave de " + kc("l'IA", R21), s3.start - .1]]);
  const scr = bx(root, 350, 480, 660, 440, `border-radius:32px;background:#0F1020;box-shadow:0 30px 70px rgba(20,15,50,.35);border:10px solid #2A2B3C`); scr.dataset.bleed = ''; scr.style.zIndex = 4;
  const inner = bx(scr, 24, 24, 600, 380, 'overflow:hidden'); const strip = bx(inner, 0, 0, 600, 960, '');
  const COLS = ['#5EE6A8', '#6C9CFF', '#FFD93B', '#FF8A7A', '#C9C4F2', '#5EE6A8'], WS = [430, 300, 500, 360, 260, 470];
  for (let i = 0; i < 24; i++) { bx(strip, 20 + (i % 3 === 1 ? 40 : 0), 18 + i * 40, WS[i % 6], 18, `border-radius:9px;background:${COLS[i % 6]};opacity:.85`); }
  const base = bx(root, 320, 925, 720, 44, 'border-radius:0 0 28px 28px;background:linear-gradient(#D7D3E8,#B9B4D0);box-shadow:0 18px 36px rgba(20,15,50,.25)'); base.style.zIndex = 4;
  const chip = bx(root, 520, 1010, 420, 80, `border-radius:40px;background:#fff;box-shadow:0 12px 30px rgba(20,15,50,.2)`); chip.style.zIndex = 6; chip.dataset.bleed = '';
  const dot = bx(chip, 26, 26, 28, 28, `border-radius:50%;background:${G21}`); T(chip, 'Toujours allumé', 70, 0, 340, 80, 'font:900 34px/1 var(--font);white-space:nowrap');
  const PER = `<svg viewBox="0 0 330 560" width="100%" height="100%"><path d="M70 380c0-80 40-130 100-130s100 50 100 130v150H70z" fill="${TEAL}"/><circle cx="170" cy="150" r="64" fill="${SKIN}"/><path d="M104 136c4-50 40-72 76-70 34 2 60 28 58 70-18-26-44-36-70-36s-48 12-64 36z" fill="${HAIR}"/><circle cx="148" cy="158" r="7" fill="#1B1410"/><circle cx="196" cy="158" r="7" fill="#1B1410"/><path d="M146 196c14 10 36 10 50 0" fill="none" stroke="#1B1410" stroke-width="6" stroke-linecap="round"/>${limb([[250, 300], [300, 360], [318, 420]], SKIN, 34)}${limb([[92, 300], [60, 380], [80, 440]], SKIN, 34)}</svg>`;
  const per = svgBox(root, PER, 30, 840, 330, 560, 5);
  const sweat = bx(root, 220, 920, 26, 44, 'border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#8EC9FF'); sweat.style.zIndex = 6;
  const CH = svgBox(root, '<svg viewBox="0 0 1080 1920" width="100%" height="100%"></svg>', 0, 0, 1080, 1920, 5); const CS = CH.firstChild;
  const links = [...Array(9)].map((_, i) => { const e = document.createElementNS(svgNS, 'ellipse'); e.setAttribute('rx', 20); e.setAttribute('ry', 12); e.setAttribute('fill', 'none'); e.setAttribute('stroke', '#7D7A92'); e.setAttribute('stroke-width', 7); CS.appendChild(e); return e; });
  const clock = bx(root, 690, 1120, 290, 290, 'border-radius:50%;background:#fff;box-shadow:0 22px 56px rgba(20,15,50,.22);border:10px solid #ECEAF3'); clock.style.zIndex = 4;
  for (let i = 0; i < 12; i++) bx(clock, 135 - 3 + 0, 8, 6, i % 3 === 0 ? 26 : 14, `background:#0F1020;border-radius:3px;transform-origin:3px 127px;transform:rotate(${i * 30}deg)`);
  const hh = bx(clock, 132, 56, 10, 84, `background:#0F1020;border-radius:5px;transform-origin:5px 84px`), mh = bx(clock, 133, 30, 8, 110, `background:${R21};border-radius:4px;transform-origin:4px 110px`);
  const night = bx(root, 0, 0, 1080, 1920, 'background:#0B1433;opacity:0'); night.style.zIndex = 1; night.dataset.deco = ''; night.dataset.bleed = '';
  const tW = s2.start - .1, tS = s3.start;
  ev('whoosh', tW, { dur: .5 }); ev('pop', tW + .3); ev('thump', tS + .2, { amp: .5 }); ev('thump', tS + 1.0, { amp: .4 });
  return t => { hd(t);
    const p = P(t, tW, .55); put(scr, { y: (1 - eoBack(p)) * 140, s: .9 + .1 * eoBack(p), op: cl(p * 3) }); put(base, { op: cl(p * 3) });
    strip.style.transform = `translateY(${-((t * 130) % 240)}px)`;
    const pp = P(t, tW + .25, .5); put(per, { y: (1 - eoBack(pp)) * 140 + Math.sin(t * 1.6) * 5, op: cl(pp * 3), s: 1 }); hideShow(per, pp);
    const pc = P(t, tW + .6, .5); put(chip, { y: (1 - eoBack(pc)) * 80, op: cl(pc * 3) }); hideShow(chip, pc); dot.style.opacity = (.5 + .5 * pulse(t, 1.2)).toFixed(2);
    const px = 250, py = 1215, ex = 345, ey = 950, tight = P(t, tS, .8); const sag = 150 - 120 * tight;
    links.forEach((e, i) => { const u = i / (links.length - 1), x = lerp(px, ex, u), y = lerp(py, ey, u) + Math.sin(u * Math.PI) * sag + Math.sin(t * 3 + i) * 3 * (1 - tight);
      e.setAttribute('cx', x.toFixed(1)); e.setAttribute('cy', y.toFixed(1)); e.setAttribute('transform', `rotate(${(i % 2 ? 90 : 0) + 20 * u},${x.toFixed(1)},${y.toFixed(1)})`); e.style.opacity = cl(pp * 3); });
    const hrs = (t - tW) * 55; hh.style.transform = `rotate(${hrs / 12}deg)`; mh.style.transform = `rotate(${hrs}deg)`; put(clock, { op: cl(pc * 3), s: 1 + .04 * Math.sin(t * 2) * tight });
    night.style.opacity = (.22 * P(t, tW, s3.end - tW)).toFixed(3);
    const sw = P(t, tS + .5, .6); put(sweat, { y: sw * 60, op: cl(sw * 4) * (1 - sw) * .9 }); hideShow(sweat, sw); };
});

/* ----- 3 — aujourd'hui : Claude Code sur le cloud, il travaille quand je ferme mon ordinateur ----- */
scene('cloud', ["Aujourd'hui : le cloud", 'Il travaille sans moi', 'Article', 'Carrousel', 'Site'], (root, m) => {
  const s4 = S(m, 's4'), s5 = S(m, 's5');
  const hd = titres(root, [["Aujourd'hui : " + kc('le cloud', VI21), s4.start - .1], ['Il ' + kc('travaille', G21) + ' sans moi', s5.start - .1]]);
  const g = bx(root, -20, 420, 1120, 760, 'border-radius:50%;background:radial-gradient(circle,rgba(108,92,231,.40) 0%,rgba(108,92,231,.14) 44%,rgba(108,92,231,0) 70%)');
  const cl0 = svgBox(root, CLOUD, 90, 470, 900, 588, 3); cl0.style.filter = 'drop-shadow(0 30px 60px rgba(108,92,231,.40))';
  const lg = bx(root, 410, 640, 260, 260, 'border-radius:50%;background:#fff;box-shadow:0 0 0 16px rgba(108,92,231,.18),0 22px 50px rgba(20,15,50,.25)'); lg.style.zIndex = 5; logoAt(lg, 'claude', 45, 45, 170);
  const ring = svgBox(root, `<svg viewBox="0 0 340 340" width="100%" height="100%"><circle cx="170" cy="170" r="160" fill="none" stroke="${VI21}" stroke-width="6" stroke-dasharray="10 18" stroke-linecap="round"/></svg>`, 370, 600, 340, 340, 5);
  const LAP = `<svg viewBox="0 0 330 250" width="100%" height="100%"><rect x="10" y="190" width="310" height="36" rx="14" fill="#C9C4F2"/><rect x="110" y="200" width="110" height="8" rx="4" fill="#8E88C9"/></svg>`;
  const lapB = svgBox(root, LAP, 60, 1200, 330, 250, 4);
  const lid = bx(root, 90, 1230, 270, 170, 'border-radius:20px 20px 6px 6px;background:#fff;border:10px solid #2A2B3C;transform-origin:50% 100%;box-shadow:0 16px 40px rgba(20,15,50,.25)'); lid.style.zIndex = 5; const lscr = bx(lid, 14, 14, 232, 122, `border-radius:10px;background:#0F1020`);
  const moon = svgBox(root, `<svg viewBox="0 0 60 60" width="100%" height="100%"><path d="M38 6a24 24 0 1 0 16 38A20 20 0 0 1 38 6z" fill="#FFD93B"/></svg>`, 255, 1120, 70, 70, 6);
  const OUT = [['Article', 430], ['Carrousel', 640], ['Site', 850]].map(([nm, x], i) => { const c = bx(root, x, 1240, 190, 230, 'border-radius:28px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.16)'); c.style.zIndex = 5; c.dataset.bleed = '';
    const pv = bx(c, 20, 20, 150, 120, `border-radius:16px;background:${['#ECE9FB', '#FFF1E8', '#E6F6EF'][i]}`);
    [0, 1, 2].forEach(j => bx(pv, 14, 16 + j * 30, [110, 80, 96][j], 14, `border-radius:7px;background:${[VI21, OR21, G21][i]};opacity:${.9 - j * .25}`));
    T(c, nm, 0, 150, 190, 70, 'justify-content:center;font:900 34px/1 var(--font)'); return c; });
  const fl = OUT.map((c, i) => flux(root, 540, 1060, 525 + i * 210, 1235, 3, 6));
  const tW = s4.start - .1, tClose = wt(s5, 'ferme') - .15, tOut = [wt(s4, 'cloud') + .6, wt(s5, 'travaille') + .1, wt(s5, 'ferme') + .5];
  ev('whoosh', tW, { dur: .5 }); ev('ding', tW + .4, { f: 1174 }); ev('thump', tClose + .1, { amp: .5 }); tOut.forEach(a => { ev('pop', a); ev('ding', a + .25, { f: 1568 }); });
  return t => { hd(t); const p = P(t, tW, .6);
    put(cl0, { s: .6 + .4 * eoBack(p), op: cl(p * 3), y: Math.sin(t * 1.3) * 8 * p }); put(g, { s: (.7 + .3 * eoBack(p)) * (1 + .04 * Math.sin(t * 2)), op: cl(p * 2) });
    put(lg, { s: (.5 + .5 * eoBack(p)) * (1 + .03 * Math.sin(t * 2.4)), op: cl(p * 3), y: Math.sin(t * 1.3) * 8 * p }); put(ring, { r: t * 30, op: cl(p * 2), s: .6 + .4 * eoBack(p) });
    const pl = P(t, s4.end - .3, .5); put(lapB, { op: cl(pl * 3), y: (1 - eoBack(pl)) * 120 }); put(lid, { op: cl(pl * 3), y: (1 - eoBack(pl)) * 120 }); hideShow(lapB, pl); hideShow(lid, pl);
    const pc = io(P(t, tClose, .55)); lid.style.transform = `translateY(${(1 - eoBack(pl)) * 120}px) scaleY(${(1 - .9 * pc).toFixed(3)})`; lscr.style.background = pc > .3 ? '#2A2B3C' : '#0F1020';
    const pm = P(t, tClose + .4, .5); put(moon, { s: .5 + .5 * eoBack(pm), op: cl(pm * 3), y: Math.sin(t * 2) * 5 }); hideShow(moon, pm);
    OUT.forEach((c, i) => { const q = P(t, tOut[i], .5); put(c, { y: (1 - eoBack(q)) * 150, s: .8 + .2 * eoBack(q), op: cl(q * 3) }); hideShow(c, q); }); fl.forEach((f, i) => f(t, tOut[i] + .2, .55)); };
});

/* ----- 4 — je le lance depuis mon navigateur ou mon téléphone (vrai : claude.ai/code, onglet Code de l'app) ----- */
scene('lancer', ['Un navigateur ou un téléphone', 'Claude Code', 'claude.ai/code', 'Prépare le contenu de la semaine', 'Code', 'Contenu de la semaine', 'En cours'], (root, m) => {
  const s = S(m, 's6');
  const hd = titres(root, [['Un ' + kc('navigateur', VI21) + ' ou un ' + kc('téléphone', OR21), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, 700, [{ n: 'Claude Code', k: 'claude' }]); const P0 = TW.panes[0]; P0.style.background = '#FAF9F5';
  const addr = bx(P0, 40, 24, 920, 76, 'border-radius:38px;background:#ECEAF3'); T(addr, 'claude.ai/code', 30, 0, 700, 76, `justify-content:flex-start;font:700 34px/1 var(--font);color:${MU21}`);
  const box = bx(P0, 40, 150, 920, 250, 'border-radius:36px;background:#fff;border:4px solid #E6E3F2;box-shadow:0 14px 34px rgba(20,15,50,.10)');
  const ty = T(box, '', 40, 30, 840, 100, 'justify-content:flex-start;font:600 46px/1.1 var(--font);color:#0F1020;white-space:nowrap;overflow:hidden');
  const snd = bx(box, 790, 130, 100, 100, `border-radius:50%;background:${OR21};box-shadow:0 10px 24px rgba(217,119,87,.45)`); snd.innerHTML = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 36V14M14 23l10-10 10 10" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  const PROMPT = 'Prépare le contenu de la semaine', tType0 = s.start + .15, tType1 = wt(s, 'navigateur') + .4, tSend = tType1 + .25, tPh = wt(s, 'telephone') - .55;
  const sess = bx(P0, 40, 450, 920, 120, 'border-radius:30px;background:#fff;border:3px solid #ECEAF3'); T(sess, 'Contenu de la semaine', 40, 0, 560, 120, 'justify-content:flex-start;font:800 38px/1 var(--font)'); const st = bx(sess, 640, 30, 240, 60, `border-radius:30px;background:#E6F6EF`); T(st, 'En cours', 0, 0, 240, 60, `justify-content:center;font:900 30px/1 var(--font);color:${G21}`);
  /* téléphone */
  const ph = bx(root, 300, 470, 480, 1000, 'border-radius:70px;background:#0F1020;box-shadow:0 40px 90px rgba(20,15,50,.45);border:14px solid #2A2B3C'); ph.style.zIndex = 8; ph.dataset.bleed = '';
  const pscr = bx(ph, 14, 14, 424, 944, 'border-radius:50px;background:#FAF9F5;overflow:hidden');
  logoAt(pscr, 'claude', 40, 50, 64); T(pscr, 'Claude Code', 120, 50, 280, 64, 'justify-content:flex-start;font:900 36px/1 var(--font)');
  const mic = bx(pscr, 112, 330, 200, 200, `border-radius:50%;background:${OR21};box-shadow:0 0 0 0 rgba(217,119,87,.4)`); const mi = mk(mic, 'abs', MIC('#fff')); mi.dataset.deco = ''; place(mi, 50, 50, 100, 100);
  const wv = [...Array(9)].map((_, i) => bx(pscr, 52 + i * 38, 600, 20, 20, `border-radius:10px;background:${VI21}`));
  const pty = T(pscr, '', 24, 680, 376, 120, 'font:700 30px/1.2 var(--font);text-align:center;color:#0F1020');
  const nav = bx(pscr, 0, 840, 424, 104, 'background:#fff;border-top:3px solid #ECEAF3'); const nb = bx(nav, 110, 14, 204, 76, 'border-radius:38px;background:#ECE9FB'); T(nb, 'Code', 0, 0, 204, 76, `justify-content:center;font:900 38px/1 var(--font);color:${VI21}`);
  const tW = s.start - .25;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tSend, x: WX + 40 + 790 + 50, y: PY + 150 + 130 + 50 }]), [tSend]);
  ev('whoosh', tW, { dur: .4 }); ticks(tType0, 14); ev('tick', tSend, { f: 2400 }); ev('pop', tSend + .3); ev('whoosh', tPh, { dur: .5 }); ev('ding', tPh + .5, { f: 1318 });
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW]);
    typeIn(ty, PROMPT, t, tType0, tType1); put(snd, { s: t >= tSend ? 1 - .1 * Math.sin(Math.PI * P(t, tSend, .3)) : 1 });
    const q = P(t, tSend + .3, .5); put(sess, { y: (1 - eoBack(q)) * 70, op: cl(q * 3) }); hideShow(sess, q);
    const po = eo(P(t, tPh, .55)); if (po > 0) { put(TW.wd, { x: -po * 1200, op: 1 - po }); TW.wd.style.visibility = po >= 1 ? 'hidden' : 'visible'; }
    const pi = P(t, tPh, .6); put(ph, { x: (1 - eoBack(pi)) * 900, s: .92 + .08 * eoBack(pi), op: cl(pi * 3), r: (1 - eo(pi)) * 6 }); hideShow(ph, pi);
    mic.style.boxShadow = `0 0 0 ${(pulse(t, 1.6) * 34).toFixed(0)}px rgba(217,119,87,${(.35 - pulse(t, 1.6) * .3).toFixed(2)})`;
    wv.forEach((e, i) => { const h = 20 + 80 * Math.abs(Math.sin(t * 7 + i * 1.3)) * (t > tPh + .4 ? 1 : 0); e.style.height = h.toFixed(0) + 'px'; e.style.top = (610 - h / 2 + 10).toFixed(0) + 'px'; });
    typeIn(pty, PROMPT, t, tPh + .5, Math.min(m.end - .8, tPh + 2.6)); hand.upd(t, t < tPh ? 1 : 0); };
});

/* ----- 5 — mon stack : Claude au centre, flux vers Notion / GitHub / Cloudflare + prévisualisations / Astro / skills ----- */
scene('stack', ['Mon stack', 'Pilote tout', 'Notion', 'Activité, clients, calendrier', 'GitHub', 'Code et contenus', 'Cloudflare', 'Publication', 'Prévisualisation', 'En ligne', 'Astro', 'Le site', 'Mes skills', 'Blog Factory', 'Carousel Factory', 'Content Factory'], (root, m) => {
  const s7 = S(m, 's7'), s8 = S(m, 's8'), s9 = S(m, 's8b');
  const hd = titres(root, [['Mon ' + kc('stack', VI21), s7.start - .1]]);
  const NOD = (x, y, w, h, k, ti, sub, col) => { const c = bx(root, x, y, w, h, `border-radius:36px;background:#fff;box-shadow:0 18px 46px rgba(20,15,50,.16);border-left:14px solid ${col}`); c.style.zIndex = 5; c.dataset.bleed = '';
    logoAt(c, k, 30, 26, 92); T(c, ti, 140, 26, w - 160, 50, `justify-content:flex-start;font:900 42px/1 var(--font);letter-spacing:-.02em`); T(c, sub, 140, 80, w - 150, 40, `justify-content:flex-start;font:700 27px/1 var(--font);color:${MU21};white-space:nowrap`); return c; };
  const g = bx(root, 90, 640, 900, 440, 'border-radius:50%;background:radial-gradient(circle,rgba(217,119,87,.45) 0%,rgba(217,119,87,.12) 50%,rgba(217,119,87,0) 72%)');
  const hub = bx(root, 410, 760, 260, 260, 'border-radius:50%;background:#fff;box-shadow:0 0 0 16px rgba(217,119,87,.22),0 26px 60px rgba(20,15,50,.3)'); hub.style.zIndex = 6; logoAt(hub, 'claude', 45, 45, 170);
  const hch = bx(root, 400, 1034, 280, 56, `border-radius:28px;background:${OR21};box-shadow:0 10px 24px rgba(217,119,87,.4)`); hch.style.zIndex = 7; T(hch, 'Pilote tout', 0, 0, 280, 56, 'justify-content:center;font:900 30px/1 var(--font);color:#fff');
  const nN = NOD(50, 470, 440, 150, 'notion', 'Notion', 'Activité, clients, calendrier', VI21), nG = NOD(590, 470, 440, 150, 'github', 'GitHub', 'Code et contenus', '#0F1020');
  const nC = NOD(50, 1110, 440, 230, 'cloudflare', 'Cloudflare', 'Publication', OR21), nA = NOD(590, 1110, 440, 150, 'astro', 'Astro', 'Le site', '#7C3AED');
  const pv = bx(nC, 30, 140, 230, 60, `border-radius:30px;background:#ECE9FB`); T(pv, 'Prévisualisation', 0, 0, 230, 60, `justify-content:center;font:900 24px/1 var(--font);color:${VI21};white-space:nowrap`);
  const ol = bx(nC, 276, 140, 130, 60, `border-radius:30px;background:#E6F6EF`); T(ol, 'En ligne', 0, 0, 130, 60, `justify-content:center;font:900 24px/1 var(--font);color:${G21};white-space:nowrap`);
  const nS = bx(root, 50, 1370, 980, 150, `border-radius:36px;background:#fff;box-shadow:0 18px 46px rgba(20,15,50,.16);border-left:14px solid ${G21}`); nS.style.zIndex = 5; nS.dataset.bleed = '';
  T(nS, 'Mes skills', 36, 14, 300, 50, 'justify-content:flex-start;font:900 38px/1 var(--font)');
  [['Blog Factory', VI21], ['Carousel Factory', OR21], ['Content Factory', G21]].forEach(([nm, col], i) => { const c = bx(nS, 36 + i * 305, 72, 290, 62, `border-radius:31px;background:${col}`); T(c, nm, 0, 0, 290, 62, 'justify-content:center;font:900 27px/1 var(--font);color:#fff;white-space:nowrap'); });
  const NODES = [[nN, 270, 545, wt(s7, 'notion') - .15], [nG, 810, 545, wt(s8, 'github') - .15], [nC, 270, 1225, wt(s8, 'cloudflare') - .15], [nA, 810, 1185, wt(s9, 'astro') - .15], [nS, 540, 1445, wt(s9, 'skills') - .15]];
  const tHub = wt(s7, 'pilote') - .3, tPv = wt(s8, 'previsualisations') - .2;
  const fl = [[430, 810, 270, 620], [650, 810, 810, 620], [430, 960, 270, 1110], [650, 960, 810, 1110], [540, 1030, 540, 1370]].map(a => flux(root, ...a, 3, 8));
  const S0 = svgLayer(root, 4), LN = [[430, 810, 270, 620], [650, 810, 810, 620], [430, 960, 270, 1110], [650, 960, 810, 1110], [540, 1030, 540, 1370]].map(([a, b, c, d]) => { const l = sline(S0, a, b, c, d, 'rgba(108,92,231,.30)', 8), L = Math.hypot(c - a, d - b); l.setAttribute('stroke-dasharray', L); l.setAttribute('stroke-dashoffset', L); return { l, L }; });
  const tW = s7.start - .1;
  ev('whoosh', tW, { dur: .5 }); ev('ding', tHub + .3, { f: 1174 }); NODES.forEach(n => { ev('pop', n[3]); ev('ding', n[3] + .3, { f: 1318 }); }); ev('ding', tPv + .2, { f: 1568 });
  return t => { hd(t); const p = P(t, tHub, .6);
    put(g, { s: (.7 + .3 * eoBack(p)) * (1 + .04 * Math.sin(t * 2)), op: cl(p * 2) }); put(hub, { s: (.5 + .5 * eoBack(p)) * (1 + .025 * Math.sin(t * 2.4)), op: cl(p * 3) }); put(hch, { s: .6 + .4 * eoBack(p), op: cl(p * 3) });
    NODES.forEach(([c, , , a], i) => { const q = P(t, a, .5); put(c, { y: (1 - eoBack(q)) * 120, s: .85 + .15 * eoBack(q), op: cl(q * 3) }); hideShow(c, q); fl[i](t, a + .25, .5); LN[i].l.setAttribute('stroke-dashoffset', (LN[i].L * (1 - eo(P(t, a - .1, .6)))).toFixed(1)); });
    const qp = P(t, tPv, .4); put(pv, { s: 1 + .08 * Math.sin(Math.PI * qp) * (t < tPv + 1.2 ? 1 : 0) }); pv.style.boxShadow = qp > 0 ? `0 0 ${(18 * pulse(t, 1.4)).toFixed(0)}px rgba(108,92,231,.55)` : 'none'; };
});

/* ----- 6 — je dicte, les skills font le travail ----- */
scene('skills', ['Je dicte et les skills bossent', 'Prépare le contenu de la semaine', '.md', 'SKILL_BLOG_FACTORY.md', 'Articles', 'SKILL_CAROUSEL_FACTORY_V3.md', 'Carrousels', 'SKILL_CONTENT_FACTORY.md', 'Contenus'], (root, m) => {
  const s = S(m, 's9');
  const hd = titres(root, [['Je ' + kc('dicte', OR21) + ' et les ' + kc('skills', VI21) + ' bossent', s.start - .1]]);
  const bub = bx(root, 50, 470, 980, 250, 'border-radius:44px;background:#fff;box-shadow:0 20px 56px rgba(20,15,50,.18)'); bub.style.zIndex = 5; bub.dataset.bleed = '';
  const mic = bx(bub, 36, 50, 150, 150, `border-radius:50%;background:${OR21};box-shadow:0 0 0 0 rgba(217,119,87,.4)`); const mi = mk(mic, 'abs', MIC('#fff')); mi.dataset.deco = ''; place(mi, 38, 38, 74, 74);
  const wv = [...Array(7)].map((_, i) => bx(bub, 216 + i * 30, 110, 14, 14, `border-radius:7px;background:${VI21}`));
  const ty = T(bub, '', 450, 40, 500, 170, 'justify-content:flex-start;font:700 40px/1.15 var(--font);color:#0F1020');
  const CARDS = [['SKILL_BLOG_FACTORY.md', 'Articles', VI21, 0], ['SKILL_CAROUSEL_FACTORY_V3.md', 'Carrousels', OR21, 1], ['SKILL_CONTENT_FACTORY.md', 'Contenus', G21, 2]].map(([fn, tag, col, i]) => { const y = 790 + i * 230;
    const c = bx(root, 50, y, 980, 200, `border-radius:40px;background:#fff;box-shadow:0 18px 46px rgba(20,15,50,.16);border-left:16px solid ${col}`); c.style.zIndex = 5; c.dataset.bleed = '';
    const dc = bx(c, 36, 30, 110, 140, `border-radius:20px;background:${col}`); T(dc, '.md', 0, 0, 110, 140, 'justify-content:center;font:900 38px/1 var(--font);color:#fff');
    T(c, fn, 176, 50, 560, 100, 'justify-content:flex-start;font:900 32px/1.1 var(--font);letter-spacing:-.02em;word-break:break-all');
    const tg = bx(c, 740, 60, 210, 80, `border-radius:40px;background:${col};opacity:.95`); T(tg, tag, 0, 0, 210, 80, 'justify-content:center;font:900 32px/1 var(--font);color:#fff'); return c; });
  const REQ = 'Prépare le contenu de la semaine', tD = wt(s, 'dicte') - .2, tS = wt(s, 'skills') - .1, tT0 = s.start + .3, tT1 = wt(s, 'veux') + .3;
  const fl = [0, 1, 2].map(i => flux(root, 540, i ? 770 + i * 230 - 30 : 722, 540, 790 + i * 230, 2, 6));
  const tW = s.start - .1; ev('whoosh', tW, { dur: .5 }); ticks(tT0, 12); CARDS.forEach((c, i) => { ev('pop', tS + i * .55); ev('ding', tS + i * .55 + .25, { f: 1318 + i * 120 }); });
  return t => { hd(t); const p = P(t, tW, .5); put(bub, { y: (1 - eoBack(p)) * 120, s: .92 + .08 * eoBack(p), op: cl(p * 3) });
    mic.style.boxShadow = `0 0 0 ${(pulse(t, 1.6) * 30).toFixed(0)}px rgba(217,119,87,${(.35 - pulse(t, 1.6) * .3).toFixed(2)})`;
    wv.forEach((e, i) => { const on = t > tT0 - .1 && t < tT1 + .4 ? 1 : 0.15, h = 14 + 70 * Math.abs(Math.sin(t * 8 + i * 1.4)) * on; e.style.height = h.toFixed(0) + 'px'; e.style.top = (135 - h / 2).toFixed(0) + 'px'; });
    typeIn(ty, REQ, t, tT0, tT1);
    CARDS.forEach((c, i) => { const q = P(t, tS + i * .55, .5); put(c, { x: (1 - eoBack(q)) * 700, op: cl(q * 3) }); hideShow(c, q); fl[i](t, tS + i * .55 + .3, .55); }); };
});

/* ----- 7 — je valide les livrables et la qualité (onglets : modifications, qualité, en ligne) ----- */
scene('valider', ['Je valide', 'Modifications', 'Qualité', 'En ligne', 'Lignes ajoutées', 'Lignes retirées', 'Titre et introduction', 'Sources vérifiées', 'Liens internes', 'Build vert', 'Valider', 'Publié'], (root, m) => {
  const s = S(m, 's10');
  const hd = titres(root, [['Je ' + kc('valide', G21), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Modifications' }, { n: 'Qualité' }, { n: 'En ligne', k: 'cloudflare' }]); const [P0, P1, P2] = TW.panes;
  const sum = bx(P0, 40, 30, 920, 110, 'border-radius:30px;background:#F6F5FB'); const a1 = bx(sum, 24, 22, 410, 66, `border-radius:33px;background:#E6F6EF`); T(a1, 'Lignes ajoutées', 0, 0, 410, 66, `justify-content:center;font:900 32px/1 var(--font);color:${G21}`); const a2 = bx(sum, 480, 22, 410, 66, `border-radius:33px;background:#FDE8E8`); T(a2, 'Lignes retirées', 0, 0, 410, 66, `justify-content:center;font:900 32px/1 var(--font);color:${R21}`);
  const DL = [...Array(11)].map((_, i) => { const add = [1, 2, 3, 6, 7, 8, 9].includes(i), del = [4, 5].includes(i); const r = bx(P0, 40, 170 + i * 76, 920, 62, `border-radius:14px;background:${add ? '#E9F8F0' : del ? '#FDEEEE' : '#F6F5FB'}`);
    T(r, add ? '+' : del ? '−' : '', 20, 0, 50, 62, `font:900 38px/1 var(--font);color:${add ? G21 : R21}`); bx(r, 90, 22, [520, 380, 640, 300, 440, 560, 360, 600, 480, 330, 420][i], 18, `border-radius:9px;background:${add ? '#7DD3A8' : del ? '#F2A1A1' : '#D9D6E6'}`); return r; });
  const CK = ['Titre et introduction', 'Sources vérifiées', 'Liens internes', 'Build vert'].map((nm, i) => { const r = bx(P1, 40, 50 + i * 190, 920, 160, 'border-radius:34px;background:#fff;border:4px solid #ECEAF3;box-shadow:0 14px 34px rgba(20,15,50,.10)'); T(r, nm, 190, 0, 700, 160, 'justify-content:flex-start;font:900 46px/1 var(--font)'); const em = bx(r, 34, 28, 104, 104, 'border-radius:50%;border:8px solid #D9D6E6;background:#fff'); const ok = rond(r, checkIc, 34, 28, 104, G21); ok.style.zIndex = 3; return { r, ok, em }; });
  const btn = bx(P2, 160, 120, 680, 170, `border-radius:85px;background:${G21};box-shadow:0 20px 50px rgba(14,143,95,.45)`); T(btn, 'Valider', 0, 0, 680, 170, 'justify-content:center;font:900 76px/1 var(--font);color:#fff');
  const live = bx(P2, 80, 340, 840, 480, 'border-radius:40px;background:#fff;border:4px solid #ECEAF3;box-shadow:0 20px 60px rgba(20,15,50,.14)'); logoAt(live, 'cloudflare', 330, 50, 180); T(live, 'En ligne', 0, 270, 840, 90, 'justify-content:center;font:900 74px/1 var(--font)');
  const pb = bx(live, 270, 380, 300, 70, `border-radius:35px;background:#E6F6EF`); T(pb, 'Publié', 0, 0, 300, 70, `justify-content:center;font:900 38px/1 var(--font);color:${G21}`);
  const tW = s.start - .25, tQ = wt(s, 'livrables') + .3, tA = tQ + 3.1, tB = tA + 1.3;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tQ, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }, { t: tA, x: TW.tabXY(2)[0], y: TW.tabXY(2)[1] }, { t: tB, x: WX + 160 + 340, y: PY + 120 + 85 }]), [tQ, tA, tB]);
  ev('whoosh', tW, { dur: .4 }); ev('tick', tQ, { f: 2400 }); ev('whoosh', tQ + .05, { dur: .4 }); CK.forEach((c, i) => ev('ding', tQ + .5 + i * .45, { f: 1174 + i * 120 })); ev('tick', tA, { f: 2400 }); ev('whoosh', tA + .05, { dur: .4 }); ev('tick', tB, { f: 2400 }); ev('ding', tB + .3, { f: 1568 });
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, tQ, tA]);
    DL.forEach((r, i) => rise(r, t, tW + .3 + i * .07, 40)); put(sum, { op: 1 });
    CK.forEach((c, i) => { const a = tQ + .4 + i * .45; rise(c.r, t, tQ + .1 + i * .12, 60); const q = P(t, a, .35); put(c.ok, { s: .3 + .7 * eoBack(q), op: cl(q * 4) }); hideShow(c.ok, q); });
    put(btn, { s: t >= tB ? 1 - .06 * Math.sin(Math.PI * P(t, tB, .3)) : 1 }); btn.style.background = t >= tB + .15 ? '#0A6B47' : G21;
    const q = P(t, tB + .25, .55); put(live, { y: (1 - eoBack(q)) * 120, s: .88 + .12 * eoBack(q), op: cl(q * 3) }); hideShow(live, q); hand.upd(t, t < m.end ? 1 : 0); };
});

/* ----- 8 — libre : la chaîne se brise, puis sport, promenade, café ----- */
const figFree = `<svg viewBox="0 0 400 520" width="100%" height="100%"><path d="M110 380c0-70 30-210 90-210s90 140 90 210z" fill="${TEAL}"/>${limb([[135, 210], [78, 140], [58, 70]], SKIN, 34)}${limb([[265, 210], [322, 140], [342, 70]], SKIN, 34)}${limb([[160, 380], [150, 500]], NAVY, 42)}${limb([[240, 380], [250, 500]], NAVY, 42)}<circle cx="200" cy="112" r="58" fill="${SKIN}"/><path d="M142 100c4-46 36-66 62-64 30 2 52 26 54 64-16-22-38-32-62-32s-40 10-54 32z" fill="${HAIR}"/><circle cx="180" cy="118" r="7" fill="#1B1410"/><circle cx="222" cy="118" r="7" fill="#1B1410"/><path d="M170 140c18 22 44 22 62 0" fill="none" stroke="#1B1410" stroke-width="6" stroke-linecap="round"/></svg>`;
function lifeCard(kind) {
  const W = 900, H = 900, sky = { sport: ['#CFF3E4', '#F6F5FB'], walk: ['#FFE6CF', '#F6F5FB'], cafe: ['#E2DDFB', '#F6F5FB'] }[kind], gr = { sport: '#B9E3CC', walk: '#D5EBC2', cafe: '#EBD8C6' }[kind];
  const c = bx(root_ref.r, 90, 470, W, H, 'border-radius:50px;overflow:hidden;background:#fff;box-shadow:0 26px 70px rgba(20,15,50,.22)'); c.style.zIndex = 5; c.dataset.bleed = '';
  const sv = mk(c, 'abs', `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%"><defs><linearGradient id="sk${kind}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk${kind})"/><circle cx="730" cy="150" r="78" fill="#FFD93B"/><rect y="690" width="${W}" height="210" fill="${gr}"/><g id="dyn${kind}"></g></svg>`); sv.dataset.deco = ''; place(sv, 0, 0, W, H);
  const G = sv.querySelector('#dyn' + kind); const ns = 'http://www.w3.org/2000/svg';
  const chip = bx(c, 36, 36, 400, 96, `border-radius:48px;background:#fff;box-shadow:0 14px 34px rgba(20,15,50,.2)`); T(chip, 'Livrable prêt', 100, 0, 290, 96, 'justify-content:flex-start;font:900 34px/1 var(--font);white-space:nowrap'); rond(chip, checkIc, 18, 18, 60, G21); chip.style.zIndex = 4;
  const arm = (sx, sy, a) => { const ex = sx + 70 * Math.sin(a), ey = sy + 70 * Math.cos(a); return [[sx, sy], [ex, ey], [ex + 58 * Math.sin(a + 1.3), ey + 58 * Math.cos(a + 1.3)]]; };
  const leg = (hx, hy, b) => { const kx = hx + 92 * Math.sin(b), ky = hy + 92 * Math.cos(b), b2 = b - .7 - .5 * Math.sin(b); return [[hx, hy], [kx, ky], [kx + 88 * Math.sin(b2), ky + 88 * Math.cos(b2)]]; };
  const trees = [0, 1, 2, 3].map(i => i);
  const upd = t => {
    let h = '';
    if (kind === 'sport' || kind === 'walk') { const sp = kind === 'sport' ? 7.5 : 3.4, am = kind === 'sport' ? .95 : .5, ph = t * sp, bob = Math.abs(Math.sin(ph)) * (kind === 'sport' ? 14 : 6);
      if (kind === 'walk') trees.forEach(i => { const x = ((i * 330 - t * 70) % 1320 + 1320) % 1320 - 200; h += `<rect x="${x + 36}" y="540" width="26" height="170" rx="10" fill="#9C6B4A"/><circle cx="${x + 49}" cy="520" r="${70 + (i % 2) * 14}" fill="#7CC38F"/>`; });
      h += `<line x1="0" y1="800" x2="${W}" y2="800" stroke="#fff" stroke-width="8" stroke-dasharray="40 50" stroke-dashoffset="${(t * (kind === 'sport' ? 420 : 160)).toFixed(0)}" opacity=".9"/>`;
      const hx = 430, hy = 520 - bob, sy = 372 - bob;
      h += limb(leg(hx, hy, Math.sin(ph) * am), NAVY, 44) + limb(leg(hx, hy, Math.sin(ph + Math.PI) * am), '#2D3270', 44);
      h += limb(arm(hx + 6, sy + 10, Math.sin(ph + Math.PI) * am), SKIN, 30);
      h += `<path d="M${hx - 58} ${hy + 6}c-6-70 4-130 ${kind === 'sport' ? 12 : 0}-${(hy - sy) + 6}h88c0 60 8 120 0 ${(hy - sy) + 6}z" fill="${TEAL}"/>`;
      h += limb(arm(hx + 6, sy + 10, Math.sin(ph) * am), SKIN, 34);
      h += `<circle cx="${hx + 10}" cy="${sy - 70}" r="52" fill="${SKIN}"/><path d="M${hx - 42} ${sy - 80}c6-44 40-62 66-58 28 4 42 28 40 58-16-20-34-28-58-28s-36 10-48 28z" fill="${HAIR}"/><circle cx="${hx + 32}" cy="${sy - 66}" r="6" fill="#1B1410"/>`;
    } else { const wob = Math.sin(t * 2) * 6;
      h += `<rect x="230" y="560" width="440" height="26" rx="13" fill="#8E6A52"/><rect x="438" y="586" width="24" height="170" rx="10" fill="#8E6A52"/><rect x="408" y="748" width="84" height="16" rx="8" fill="#8E6A52"/>`;
      h += `<rect x="520" y="510" width="62" height="50" rx="10" fill="#fff"/><path d="M582 520c26 0 26 26 0 26" fill="none" stroke="#fff" stroke-width="8"/>`;
      [0, 1, 2].forEach(i => { const o = ((t * .8 + i / 3) % 1); h += `<path d="M${540 + i * 18} ${500}c-10-${20 + o * 10} 10-${40 + o * 10} 0-${60 + o * 14}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${(1 - o).toFixed(2)}" transform="translate(${Math.sin(t * 3 + i) * 4},${-o * 20})"/>`; });
      h += `<rect x="150" y="420" width="36" height="300" rx="12" fill="#C9C4F2"/>`;
      h += limb([[330, 600], [430, 620], [440, 740]], NAVY, 46);
      h += `<path d="M280 360c-20 70-14 150 4 240h92c4-80 6-160-8-240z" fill="${TEAL}"/>`;
      h += limb([[340, 420], [420, 500], [470, 440 + wob]], SKIN, 30);
      h += `<rect x="458" y="${392 + wob}" width="40" height="64" rx="8" fill="#0F1020" transform="rotate(-18 478 ${424 + wob})"/>`;
      h += `<circle cx="338" cy="300" r="52" fill="${SKIN}"/><path d="M286 292c6-44 40-62 66-58 28 4 42 28 40 58-16-20-34-28-58-28s-36 10-48 28z" fill="${HAIR}"/><circle cx="362" cy="306" r="6" fill="#1B1410"/>`; }
    G.innerHTML = h; };
  return { c, upd, chip };
}
const root_ref = { r: null };
scene('libre', ['Ne reste plus esclave', 'Pendant ton sport', 'Pendant ta promenade', 'Devant un café', 'Livrable prêt'], (root, m) => {
  root_ref.r = root;
  const s11 = S(m, 's11'), sa = S(m, 's12a'), sb = S(m, 's12b'), sc = S(m, 's12c');
  const tS = sa.start - .15, tP = sb.start - .15, tC = sc.start - .15, tBreak = wt(s11, 'plus') - .1;
  const hd = titres(root, [['Ne reste plus ' + kc('esclave', R21), s11.start - .1], ['Pendant ton ' + kc('sport', G21), tS], ['Pendant ta ' + kc('promenade', OR21), tP], ['Devant un ' + kc('café', VI21), tC]]);
  const fig = svgBox(root, figFree, 330, 470, 420, 546, 5);
  const CH = svgBox(root, '<svg viewBox="0 0 1080 1920" width="100%" height="100%"></svg>', 0, 0, 1080, 1920, 5); const CS = CH.firstChild;
  const NL = 13, links = [...Array(NL)].map((_, i) => { const e = document.createElementNS(svgNS, 'ellipse'); e.setAttribute('rx', 34); e.setAttribute('ry', 20); e.setAttribute('fill', 'none'); e.setAttribute('stroke', '#7D7A92'); e.setAttribute('stroke-width', 10); CS.appendChild(e); return e; });
  const sparks = [...Array(10)].map((_, i) => { const e = bx(root, 540, 1180, 18, 18, `border-radius:50%;background:${i % 2 ? YE21 : OR21}`); e.style.zIndex = 6; return e; });
  const cards = ['sport', 'walk', 'cafe'].map(lifeCard), starts = [tS, tP, tC], ends = [tP, tC, 1e9];
  const tW = s11.start - .1;
  ev('whoosh', tW, { dur: .5 }); ev('thump', tBreak, { amp: .8 }); ev('ding', tBreak + .2, { f: 1568 }); ev('ding', tBreak + .45, { f: 2093 }); starts.forEach((a, i) => { ev('whoosh', a, { dur: .5 }); ev('ding', a + 1.3, { f: 1318 + i * 150 }); });
  return t => { hd(t); const p = P(t, tW, .55), br = P(t, tBreak, .9), outP = P(t, tS - .6, .5);
    put(fig, { y: (1 - eoBack(p)) * 160 - outP * 160 + Math.sin(t * 3) * 6 * (1 - outP), s: (.85 + .15 * eoBack(p)) * (1 + .04 * br), op: cl(p * 3) * (1 - outP) }); hideShow(fig, p);
    links.forEach((e, i) => { const u = i / (NL - 1), x = lerp(80, 1000, u), y = 1180 + Math.sin(u * Math.PI) * 18; const left = u < .5, d = br * br * 520;
      const dx = (left ? -1 : 1) * br * 160, dy = d * (1 + (i % 3) * .2), rot = (left ? -1 : 1) * br * 70 * (1 + (i % 2));
      e.setAttribute('cx', (x + dx).toFixed(1)); e.setAttribute('cy', (y + dy).toFixed(1)); e.setAttribute('transform', `rotate(${(i % 2 ? 90 : 0) + rot},${(x + dx).toFixed(1)},${(y + dy).toFixed(1)})`); e.style.opacity = cl(p * 3) * (1 - outP) * (1 - cl((br - .6) * 2.5)); });
    sparks.forEach((e, i) => { const a = i / sparks.length * Math.PI * 2, r = 220 * eo(P(t, tBreak, .6)); put(e, { x: Math.cos(a) * r, y: Math.sin(a) * r * .8, op: br > 0 && br < 1 ? 1 - br : 0, s: 1 - .5 * br }); });
    cards.forEach((k, i) => { const a = starts[i], b = ends[i], pin = eo(P(t, a, .55)), pout = i < 2 ? eo(P(t, b - .05, .5)) : 0, vis = t >= a - .02 && pout < 1;
      put(k.c, { x: (1 - pin) * 1000 - pout * 1100, op: 1 }); k.c.style.visibility = vis ? 'visible' : 'hidden'; if (vis) k.upd(t - a);
      const q = P(t, a + 1.0, .4); put(k.chip, { s: .6 + .4 * eoBack(q), op: cl(q * 3), y: (1 - eoBack(q)) * -40 }); hideShow(k.chip, q); }); };
});

/* ----- appel : « cloud » ----- */
function ctaScene(id, sid, label, docTxt) {
  scene(id, ['Commente « cloud »', 'cloud', docTxt, 'Mon stack', 'Claude, Notion, GitHub, Cloudflare, Astro'], (root, m) => {
    const k1 = S(m, sid); root.style.setProperty('--fg', '#fff');
    const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">cloud</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
    const fc = bx(root, 84, 470, 846, 190, 'border-radius:40px;background:#fff;box-shadow:0 0 0 10px rgba(108,92,231,.3),0 24px 60px rgba(0,0,0,.35)');
    ['claude', 'notion', 'github', 'cloudflare', 'astro'].forEach((k, i) => logoAt(fc, k, 36 + i * 160, 44, 100));
    const cm = bx(root, 84, 760, 846, 200, 'border-radius:40px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35)');
    const av = bx(cm, 34, 50, 100, 100, 'border-radius:50%;background:#C9C4F2');
    const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
    const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
    const doc = bx(root, 84, 1040, 846, 260, 'border-radius:40px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35)');
    const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
    const dt = txt(doc, 'mname', docTxt, 220, 30, 590, 200); dt.style.cssText += ';display:flex;align-items:center;font:900 48px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
    const WORD = 'cloud', typeAt = wt(k1, 'commente') + .25, ST = .1, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(tSend + .3, wt(k1, label) - .1);
    ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
    return t => { lab(t);
      const p0 = P(t, m.start + .2, .5); put(fc, { y: (1 - eoBack(p0)) * 120, s: .92 + .08 * eoBack(p0), op: cl(p0 * 3) });
      const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
      ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
      const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
      const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
  });
}
ORIG.cta = ORIG.cta;
ctaScene('cta', 'k1', 'envoie', 'Mon stack, étape par étape');
