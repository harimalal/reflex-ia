OUV.pillY = 1492;
ORIG.systeme = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(59,139,212,.12)'];
ORIG.sujet = ['#E8F3FB', 'rgba(59,139,212,.15)', 'rgba(108,92,231,.09)'];
ORIG.fond = ['#EAF7F1', 'rgba(25,169,116,.15)', 'rgba(59,139,212,.09)'];
ORIG.script = ['#FBF1ED', 'rgba(232,67,147,.11)', 'rgba(255,193,7,.14)'];
ORIG.montage = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(229,56,100,.08)'];
ORIG.retouche = ['#EAF7F1', 'rgba(25,169,116,.15)', 'rgba(108,92,231,.09)'];
ORIG.roles = ['#E8F3FB', 'rgba(59,139,212,.15)', 'rgba(25,169,116,.09)'];
ORIG.outils = ['#FBF1ED', 'rgba(232,67,147,.11)', 'rgba(255,193,7,.14)'];
ORIG.resultat = ['#EAF7F1', 'rgba(25,169,116,.15)', 'rgba(59,139,212,.09)'];
const V17 = '#6C5CE7', GR17 = '#0E8F5F';
/* v7 : reel « système IA ». Zone image x 75 → 1005, y 450 → 1450 ; plan large ; titres par idée ; écrans qui travaillent ;
   un encart « skill » (nom réel du fichier du dépôt) par étape ; pas de « Reflex IA » dans les scènes (camera.js v7). */
const KX0 = 75, KW = 930, KY0 = 450;
const tile = (parent, k, x, y, d) => { const e = mk(parent, 'abs', null); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .1}px ${d * .26}px rgba(20,15,50,.16)`; const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .66}px;height:${d * .66}px;object-fit:contain`; return e; };
/* barre de demande : logo Claude + texte tapé */
function reqBar(root, y, h, prompt, tag) {
  const c = card(root, KX0, y, KW, h);
  logoAt(c, 'claude', 28, (h - 72) / 2, 72);
  const q = ui(c, '', 126, 10, tag ? 520 : 780, h - 20, 'align-items:center;font:800 40px/1.2 var(--font)');
  if (tag) pill(c, tag, KW - 28 - 250, (h - 56) / 2, 250, 56, 'var(--yellow)', 28);
  return { c, q, type(t, a, d) { typeBubble(q, prompt, t, a, d); } };
}
/* encart « skill » : nom réel du fichier + rôle */
function chip2(root, x, y, w, h, file, role, fs = 42) {
  const c = card(root, x, y, w, h);
  ui(c, '.md', 24, (h - 76) / 2, 104, 76, `justify-content:center;border-radius:20px;background:${V17};color:#fff;font:900 36px/1 var(--mono)`);
  ui(c, file, 150, 14, w - 176, 62, `font:800 ${fs}px/1 var(--mono);white-space:nowrap`);
  ui(c, role, 150, h - 14 - 46, w - 176, 46, `font:700 32px/1 var(--font);color:${MUTED};white-space:nowrap`);
  return c;
}

/* règles d'interface (Hari, 11/12) : une seule fenêtre à onglets (on change d'onglet par un clic), aucune mention « Reconstitution »,
   curseur = main qui pointe, index jaune, enfoncement + onde au clic */
const TABS = ['YouTube', 'claude.com', 'script-reel.md', 'montage'];
function tabWin(root, x, y, w, h, active) {
  const wd = bx(root, x, y, w, h, 'background:#fff;border-radius:30px;box-shadow:0 22px 60px rgba(20,15,50,.22);overflow:hidden');
  const bar = bx(wd, 0, 0, w, 76, 'background:#ECEAF3');
  const dd = mk(bar, 'abs', '<i></i><i></i><i></i>'); dd.dataset.deco = ''; place(dd, 24, 28, 76, 20); dd.style.cssText += ';display:flex;gap:10px';
  ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => dd.children[i].style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`);
  const tx = i => 106 + i * 206, tw = 200;
  const tabEls = TABS.map((n, i) => ui(bar, n, tx(i), 14, tw, 62, `justify-content:center;border-radius:18px 18px 0 0;font:800 25px/1 var(--font);white-space:nowrap;overflow:hidden`));
  const view = bx(wd, 0, 76, w, h - 76, 'overflow:hidden;background:#fff');
  return { wd, view, tab: i => ({ x: x + tx(i) + tw / 2, y: y + 44 }),
    upd(t, tClick) { tabEls.forEach((e, i) => { const on = t >= tClick ? i === active : i === active - 1; e.style.background = on ? '#fff' : 'transparent'; e.style.color = on ? INK : MUTED; }); } };
}
const HAND = '<svg viewBox="0 0 64 76" width="100%" height="100%"><path d="M20 38V10a6 6 0 0 1 12 0v22" fill="#FFD93B" stroke="#0F1020" stroke-width="3.5" stroke-linejoin="round"/>'
  + '<path d="M32 32v-4a6 6 0 0 1 12 0v6m0-2a6 6 0 0 1 12 0v14c0 14-8 24-20 24h-4c-9 0-14-5-19-13l-8-13a5 5 0 0 1 8-6l7 7V38" fill="#fff" stroke="#0F1020" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
function makeHand(root, pts, clicks = []) {
  const el = mk(root, 'abs', HAND); el.dataset.deco = ''; place(el, 0, 0, 70, 84); el.style.cssText += ';z-index:50;transform-origin:26px 2px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.28))';
  const rips = clicks.map(() => { const e = bx(root, 0, 0, 90, 90, 'border-radius:50%;border:6px solid #FFD93B;background:rgba(255,217,59,.25);z-index:49'); e.style.opacity = 0; return e; });
  const pos = t => { if (t <= pts[0].t) return pts[0]; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; if (t < b.t) { const p = io(P(t, a.t, b.t - a.t)); return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p) }; } } return pts[pts.length - 1]; };
  return { pos, upd(t, vis = 1) { const q = pos(t); let pr = 0; clicks.forEach(tc => { pr = Math.max(pr, Math.sin(Math.PI * P(t, tc - .1, .24))); });
    el.style.opacity = t >= pts[0].t - .05 ? vis : 0; el.style.transform = `translate(${q.x - 26}px,${q.y - 2}px) scale(${1 - .14 * pr})`;
    clicks.forEach((tc, i) => { const p = P(t, tc, .55), e = rips[i]; if (p <= 0 || p >= 1 || !vis) { e.style.opacity = 0; return; } const c = pos(tc); e.style.transform = `translate(${c.x - 45}px,${c.y - 45}px) scale(${.25 + 1.3 * eo(p)})`; e.style.opacity = 1 - p; }); } };
}

scene('intro', [], introCover);

/* ----- 1 — le système : 4 skills ----- */
const SK4 = [['Monte le reel', 'reel-histoire/SKILL.md'], ['Cherche et vérifie', 'SKILL_RESEARCH.md'], ['Écrit direct', 'SKILL_STYLE_ECRITURE.md'], ['La voix de la marque', 'SKILL_VOIX_REFLEXIA.md']];
scene('systeme', ['Un système : 4 skills', ...SK4.flat()], (root, m) => {
  const s2 = S(m, 's2');
  const hd = titres(root, [['Un système : ' + kc('4 skills'), s2.start + .05]]);
  const cw = 450, ch = 485, gx = 30, gy = 30;
  const cards = SK4.map(([role, file], i) => { const c = card(root, KX0 + (i % 2) * (cw + gx), KY0 + Math.floor(i / 2) * (ch + gy), cw, ch);
    ui(c, '.md', 34, 36, 110, 80, `justify-content:center;border-radius:22px;background:${V17};color:#fff;font:900 38px/1 var(--mono)`);
    ui(c, String(i + 1), cw - 34 - 80, 36, 80, 80, `justify-content:center;border-radius:50%;background:${SOFT};font:900 44px/1 var(--font)`);
    ui(c, role, 34, 150, cw - 68, 200, 'align-items:flex-start;font:900 58px/1.1 var(--font)');
    ui(c, file, 34, ch - 34 - 56, cw - 68, 56, `font:700 25px/1 var(--mono);color:${MUTED};white-space:nowrap`); return c; });
  const tQ = Math.min(wt(s2, 'quatre') - .15, s2.start + .7), tc = cards.map((_, i) => tQ + i * .38);
  ev('whoosh', s2.start + .1, { dur: .4 }); tc.forEach((a, i) => { ev('pop', a); ev('ding', a + .1, { f: 1046 + i * 140, amp: .6 }); });
  return t => { hd(t); cards.forEach((c, i) => pop(c, t, tc[i], 120)); };
});

/* ----- 2 — étape 1 : le sujet (vraie recherche YouTube, puis les vidéos qui surperforment, vidIQ du 30/11/2026) ----- */
const VQ = [['Instagram', '#D6246E', 'Editing Reels with Claude Code…', '153 K vues', 403], ['TikTok', '#111', 'AI video editor in Claude Code…', '1,3 M vues', 1069], ['TikTok', '#111', 'How Claude edits my videos', '417 K vues', 158]];
scene('sujet', ['Étape 1 · Le sujet', 'Cherche les tendances, les concurrents, les vidéos qui surperforment.', ...TABS, 'Vidéos qui surperforment', ...VQ.map(v => v[2])], (root, m) => {
  const s3 = S(m, 's3');
  const hd = titres(root, [['Étape 1 · ' + kc('Le sujet'), s3.start + .05]]);
  const rq = reqBar(root, KY0, 170, 'Cherche les tendances, les concurrents, les vidéos qui surperforment.');
  const WX = KX0, WY2 = 640, WW = KW, WHH = 810;
  const W = tabWin(root, WX, WY2, WW, WHH, 0);
  const Z = .76, sh = shot(W.view, 'assets/shots/youtube-search.jpg', 1280, 2400);
  const tQ = wt(s3, 'demande') - .1, tT = s3.start + .6, tL = Math.max(tQ + .5, tT + .3), tCo = wt(s3, 'concurrents') - .1, tV = wt(s3, 'videos') - .1, tR = wt(s3, 'surperforment') - .1;
  const keys = [{ t: tL, x: 70, y: 0, z: Z }, { t: tCo + .1, x: 70, y: 0, z: Z }, { t: tCo + .9, x: 70, y: 980, z: Z }];
  const M = [mark(sh.inner, 92, 106, 1170, 296), mark(sh.inner, 92, 1050, 1170, 424), mark(sh.inner, 92, 1504, 1170, 300)], tM = [tL + .4, tCo + 1.0, tV + .8];
  const S2 = (ox, oy, k) => ({ x: WX + (ox - k.x) * k.z, y: WY2 + 76 + (oy - k.y) * k.z });
  const k0 = keys[0], k2 = keys[2];
  const cur = makeHand(root, [{ t: s3.start + .1, x: 860, y: 1400 }, { t: tT - .05, ...W.tab(0) }, { t: tL + .2, ...S2(345, 250, k0) }, { t: tCo + 1.1, ...S2(560, 1250, k2) }, { t: tV + 1.0, ...S2(345, 1650, k2) }], [tT, tV + 1.05]);
  const clk = () => {};
  const pn = card(root, KX0, 640, KW, 810);
  ui(pn, 'Vidéos qui surperforment', 30, 22, 870, 72, 'font:900 50px/1 var(--font)');
  const rows = VQ.map(([pf, pc, ti, v, x], i) => { const r = bx(pn, 24, 120 + i * 228, 882, 204, `border-radius:28px;background:${SOFT}`);
    pill(r, pf, 24, 20, 200, 56, pc, 30).style.color = '#fff';
    ui(r, ti, 248, 20, 610, 56, 'font:800 36px/1 var(--font);white-space:nowrap;overflow:hidden');
    ui(r, v, 24, 110, 250, 70, `font:800 38px/1 var(--font);color:${MUTED};white-space:nowrap`);
    const base = bx(r, 280, 132, 340, 26, 'border-radius:13px;background:#E2E0EA'), bar = bx(r, 280, 132, 340, 26, 'border-radius:13px;background:var(--green);transform-origin:0 50%');
    const mu = ui(r, '', 560, 96, 250, 96, 'justify-content:flex-end;font:900 66px/1 var(--font);color:#0E7A50;white-space:nowrap');
    return { r, bar, mu, x }; });
  const tP = tR - .15, tRow = rows.map((_, i) => tP + .3 + i * .32);
  ev('whoosh', s3.start, { dur: .4 }); ticks(tQ, 16); ev('pop', tL); ev('whoosh', tCo + .2, { dur: .5 });
  tM.forEach((a, i) => ev('ding', a, { f: 1046 + i * 160, amp: .6 })); ev('pop', tV + 1.05); ev('whoosh', tP, { dur: .45 }); tRow.forEach((a, i) => { ev('pop', a); ev('ding', a + .45, { f: 1318 + i * 150 }); });
  return t => { hd(t); pop(rq.c, t, s3.start + .1, 120); rq.type(t, tQ, 2.2);
    winIn(W.wd, t, s3.start + .3, tP); W.upd(t, tT);
    sh.upd(t, tL, keys); M.forEach((e, i) => markUpd(e, t, tM[i]));
    cur.upd(t, t < tP - .1 ? 1 : 0); clk(t);
    const pp = P(t, tP, .45); put(pn, { y: (1 - eoBack(pp)) * 260 + Math.sin(t * 1.3) * 5 * pp, s: .94 + .06 * eoBack(pp), op: cl(pp * 3) }); pn.style.visibility = t < tP ? 'hidden' : 'visible';
    rows.forEach(({ r, bar, mu, x }, i) => { const p = P(t, tRow[i], .4); put(r, { x: (1 - eoBack(p)) * 160, op: cl(p * 3) });
      const g = eo(P(t, tRow[i] + .2, .8)); bar.style.transform = `scaleX(${.06 + .94 * g * Math.min(1, x / 1069 * 1.6)})`; mu.textContent = p > 0 ? Math.round(x * g) + '×' : ''; }); };
});

/* ----- 3 — étape 2 : le fond (vraie page claude.com/pricing lue et surlignée, puis le verdict) ----- */
const SRCS = [['claude.com', 'Claude Code inclus dès Pro', 1], ['claude.com', '20 $ par mois, ou 17 $ à l\'année', 1], ['ai.google.dev', 'Voix payée à l\'usage', 1], ['Chiffre non confirmé', 'Écarté', 0]];
scene('fond', ['Étape 2 · Le fond', 'SKILL_RESEARCH.md', 'Protocoles de recherche web', ...TABS, ...SRCS.map(s => s[1])], (root, m) => {
  const s4 = S(m, 's4');
  const hd = titres(root, [['Étape 2 · ' + kc('Le fond'), s4.start + .05]]);
  const chip = chip2(root, KX0, KY0, KW, 140, 'SKILL_RESEARCH.md', 'Protocoles de recherche web');
  const WX = KX0, WY2 = 610, WW = KW, WHH = 840;
  const W = tabWin(root, WX, WY2, WW, WHH, 1);
  const sh = shot(W.view, 'assets/shots/claude-pricing.jpg', 1280, 2400), Z = WW / 1280;
  const tSk = wt(s4, 'skill') - .1, tT = s4.start + .6, tQ = Math.max(wt(s4, 'verifie') - .1, tT + .3), tLi = tQ + .5, tX = wt(s4, 'officiels') + .35;
  const tH1 = tLi + .4, tH2 = tLi + 1.2;
  const KZ = { t: tLi - .2, x: 230, y: 610, z: 1.3 }, KZ2 = { t: tH2 - .15, x: 230, y: 880, z: 1.3 };
  const keys = [{ t: tQ - .2, x: 0, y: 0, z: Z }, { t: tQ + .1, x: 0, y: 0, z: Z }, KZ, { t: tH1 + .25, x: 230, y: 610, z: 1.3 }, KZ2];
  const H1 = mark(sh.inner, 378, 746, 230, 54), H2 = mark(sh.inner, 378, 1258, 160, 46), T1 = tick(sh.inner, 618, 747), T2 = tick(sh.inner, 548, 1255, 50);
  const S2 = (ox, oy, k) => ({ x: WX + (ox - k.x) * k.z, y: WY2 + 76 + (oy - k.y) * k.z });
  const cur = makeHand(root, [{ t: s4.start + .1, x: 860, y: 1420 }, { t: tT - .05, ...W.tab(1) }, { t: KZ.t, x: 780, y: 1300 }, { t: tH1, ...S2(560, 790, KZ) }, { t: tH2, ...S2(520, 1290, KZ2) }], [tT, tH1, tH2]);
  const vd = card(root, KX0, WY2, KW, WHH);
  const rows = SRCS.map(([d, f, ok], i) => { const r = bx(vd, 24, 24 + i * 202, 882, 182, `border-radius:30px;background:${ok ? SOFT : 'rgba(229,56,59,.10)'}`);
    const ic = mk(r, 'abs', ok ? ICON.check() : '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'); ic.dataset.deco = ''; place(ic, 26, 44, 94, 94); ic.style.cssText += `;border-radius:50%;background:${ok ? 'var(--green)' : 'var(--red)'};padding:16px`;
    ui(r, d, 148, 20, 700, 56, `font:800 36px/1 var(--font);color:${MUTED}`); ui(r, f, 148, 86, 710, 72, `font:900 46px/1 var(--font);color:${ok ? INK : '#C62828'};white-space:nowrap`); return r; });
  const tRow = [tX + .15, tX + .4, tX + .65, tX + 1.0];
  ev('whoosh', s4.start, { dur: .4 }); ev('pop', tSk); ev('ding', tSk + .1, { f: 1174 }); ev('whoosh', tQ + .4, { dur: .7 }); ticks(tQ, 8);
  ev('ding', tH1, { f: 1318 }); ev('ding', tH2, { f: 1568 }); ev('whoosh', tX, { dur: .45 }); tRow.forEach((a, i) => i < 3 ? ev('pop', a) : ev('thump', a, { amp: .6 }));
  return t => { hd(t); pop(chip, t, tSk, 100);
    winIn(W.wd, t, s4.start + .2, tX); W.upd(t, tT);
    sh.upd(t, tQ, keys); markUpd(H1, t, tH1); markUpd(H2, t, tH2); [[T1, tH1], [T2, tH2]].forEach(([e, a]) => { const p = P(t, a + .2, .3); e.style.opacity = p > 0 ? 1 : 0; e.style.transform = `scale(${.3 + .7 * eoBack(p)})`; });
    cur.upd(t, t < tX - .1 ? 1 : 0);
    const pv = P(t, tX, .45); put(vd, { y: (1 - eoBack(pv)) * 220, s: .94 + .06 * eoBack(pv), op: cl(pv * 3) }); vd.style.visibility = t < tX ? 'hidden' : 'visible';
    rows.forEach((r, i) => { const p = P(t, tRow[i], .35); put(r, { x: (1 - eoBack(p)) * 160 + (i === 3 && t > tRow[3] + .3 ? Math.sin(t * 40) * 6 * (1 - P(t, tRow[3] + .3, .5)) : 0), op: cl(p * 3) * (i === 3 ? 1 - .4 * P(t, tRow[3] + .8, .4) : 1) }); }); };
});

/* ----- 4 — étape 3 : le script s'écrit en 4 temps (vraies répliques du reel n°16 ; écran reconstitué) ; 2 skills ----- */
const SCR = [['Problème', 'Ton texte a l\'air écrit par une IA ? Tes lecteurs le voient tout de suite.', '#E5383B'], ['Contexte', 'Les contributeurs de Wikipédia en ont même fait la liste.', '#3B8BD4'],
  ['Solution', 'Colle ton texte dans ChatGPT. Ajoute ces règles.', '#19A974'], ['Appel à l\'action', 'Abonne-toi pour mieux utiliser l\'IA, te faciliter la vie…', '#6C5CE7']];
const CARET = '<span style="display:inline-block;width:4px;height:1em;margin-left:3px;vertical-align:-.12em;background:#6C5CE7"></span>';
scene('script', ['Étape 3 · Le script', 'SKILL_STYLE_ECRITURE.md', 'SKILL_VOIX_REFLEXIA.md', 'Écrire direct', 'La voix de la marque', ...TABS, ...SCR.map(s => s[0])], (root, m) => {
  const s5 = S(m, 's5');
  const hd = titres(root, [['Étape 3 · ' + kc('Le script'), s5.start + .05]]);
  const c1 = chip2(root, KX0, KY0, KW, 130, 'SKILL_STYLE_ECRITURE.md', 'Écrire direct', 40), c2 = chip2(root, KX0, KY0 + 150, KW, 130, 'SKILL_VOIX_REFLEXIA.md', 'La voix de la marque', 40);
  const W = tabWin(root, KX0, 750, KW, 700, 2), tT = s5.start + .55;
  const cur = makeHand(root, [{ t: s5.start + .1, x: 860, y: 1420 }, { t: tT - .05, ...W.tab(2) }, { t: tT + .9, x: 900, y: 1380 }], [tT]);
  const secs = SCR.map(([k, l, col], i) => { const y = 14 + i * 158;
    const b = bx(W.view, 28, y + 4, 10, 138, `border-radius:5px;background:${col};transform-origin:50% 0`);
    const h = ui(W.view, k, 58, y, 800, 44, `font:900 34px/1 var(--font);color:${col}`);
    const ln = ui(W.view, '', 58, y + 48, 850, 96, 'align-items:flex-start;font:700 38px/1.28 var(--font)'); return { b, h, ln, l }; });
  const t1 = wt(s5, 'style') - .15, t2 = wt(s5, 'voix') - .15, tQ = wt(s5, 'trois') + .2, tK = [s5.start + 1.3, 0, 0, 0];
  const dur = m.end - tK[0]; for (let i = 1; i < 4; i++) tK[i] = tK[0] + i * Math.max(.7, (dur - .5) / 4);
  ev('whoosh', s5.start, { dur: .4 }); ev('pop', t1); ev('ding', t1 + .1, { f: 1174 }); ev('pop', t2); ev('ding', t2 + .1, { f: 1318 });
  tK.forEach((a, i) => { ev('pop', a); ticks(a + .15, 6, 2900); });
  return t => { hd(t); pop(c1, t, t1, 100); pop(c2, t, t2, 100);
    winIn(W.wd, t, s5.start + .2); W.upd(t, tT); cur.upd(t, t < tT + 1.1 ? 1 : 0);
    secs.forEach(({ b, h, ln, l }, i) => { const a = tK[i], p = P(t, a, .3); h.style.opacity = cl(p * 3); h.style.transform = `translateX(${(1 - eo(p)) * 30}px)`; b.style.transform = `scaleY(${eo(P(t, a, .5))})`;
      const n = Math.round(l.length * cl((t - a - .1) / .8)), typing = t >= a && (i === 3 ? t < a + 1.6 : t < tK[i + 1]);
      ln.innerHTML = l.slice(0, n) + (typing && Math.floor(t * 4) % 2 === 0 ? CARET : ''); }); };
});

/* ----- 5 — étape 4 : le montage (écran reconstitué : voix, animations, sons sur la timeline, rendu, le reel sort) ----- */
scene('montage', ['Étape 4 · Le montage', 'reel-histoire/SKILL.md', 'Monte le reel', 'Rendu', 'Voix', 'Animations', 'Sons', '9:16', ...TABS], (root, m) => {
  const s6 = S(m, 's6');
  const hd = titres(root, [['Étape 4 · ' + kc('Le montage'), s6.start + .05]]);
  const chip = chip2(root, KX0, KY0, KW, 140, 'reel-histoire/SKILL.md', 'Monte le reel');
  const W = tabWin(root, KX0, 610, KW, 840, 3), tTab = s6.start + .55; const v = W.view;
  const cur = makeHand(root, [{ t: s6.start + .1, x: 860, y: 1420 }, { t: tTab - .05, ...W.tab(3) }, { t: tTab + .9, x: 940, y: 1400 }], [tTab]);
  const pv = bx(v, 640, 22, 250, 444, 'border-radius:20px;overflow:hidden;background:#0B1230;box-shadow:0 10px 30px rgba(20,15,50,.25)');
  const pim = img(pv, 'assets/frames/f01.jpg'); pim.style.cssText += ';display:block;width:100%;height:100%;object-fit:cover'; let pcur = 'assets/frames/f01.jpg';
  ui(v, 'Rendu', 40, 50, 400, 56, `font:800 40px/1 var(--font);color:${MUTED}`);
  const pct = ui(v, '0 %', 40, 120, 520, 140, 'font:900 124px/1 var(--font);letter-spacing:-.04em');
  bx(v, 40, 290, 540, 26, 'border-radius:13px;background:#E2E0EA'); const pb = bx(v, 40, 290, 540, 26, 'border-radius:13px;background:var(--violet);transform-origin:0 50%');
  ui(v, '9:16', 40, 350, 200, 56, `font:800 38px/1 var(--font);color:${MUTED}`);
  const TR = [['Voix', '#E84393'], ['Animations', '#6C5CE7'], ['Sons', '#19A974']];
  const lanes = TR.map(([n, col], i) => { const y = 500 + i * 90; ui(v, n, 30, y, 220, 72, `font:900 33px/1 var(--font);color:${col}`);
    return bx(v, 256, y, 640, 72, `border-radius:16px;background:${SOFT};overflow:hidden`); });
  const wv = bx(lanes[0], 0, 0, 640, 72, 'overflow:hidden;transform-origin:0 50%'); const wi = img(wv, 'assets/wave.png'); wi.style.cssText += ';position:absolute;left:0;top:4px;width:640px;height:64px;opacity:.9';
  const th = [1, 2, 3, 4, 5, 6].map(i => { const d = bx(lanes[1], 8 + (i - 1) * 105, 6, 98, 60, 'border-radius:11px;overflow:hidden'); const im = img(d, `assets/frames/f${String(i * 2 - 1).padStart(2, '0')}.jpg`); im.style.cssText += ';display:block;width:100%;height:100%;object-fit:cover'; return d; });
  const SX = [34, 100, 166, 228, 292, 356, 420, 484, 548, 596];
  const sn = SX.map((x, i) => bx(lanes[2], x, 20, 34, 34, `border-radius:${i % 3 ? '50%' : '9px'};background:${['#19A974', '#F2994A', '#3B8BD4'][i % 3]}`));
  const ph = bx(v, 256, 488, 6, 280, 'background:#E5383B;border-radius:3px');
  const out = vid(root, 'r16', 305, 612, 470, 836, 34);
  const tQ = wt(s6, 'monte') - .05, tT = [wt(s6, 'voix') - .1, wt(s6, 'animations') - .1, wt(s6, 'sons') - .1], tS = m.end - .9, tPh = tT[2] + .3, tSk = wt(s6, 'skill') - .1;
  ev('whoosh', s6.start, { dur: .4 }); ev('pop', tSk); ev('ding', tSk + .1, { f: 1174 }); ticks(tQ, 8); ev('whoosh', tT[0], { dur: .5 }); th.forEach((_, i) => ev('pop', tT[1] + i * .08, { amp: .5 })); sn.forEach((_, i) => ev('tick', tT[2] + i * .05, { f: 1800 + i * 90, amp: .4 }));
  ev('ding', tS - .1, { f: 1568 }); ev('whoosh', tS, { dur: .5 }); ev('pop', tS + .2);
  return t => { hd(t); pop(chip, t, tSk, 100);
    winIn(W.wd, t, s6.start + .2); W.upd(t, tTab); cur.upd(t, t < tTab + 1.1 ? 1 : 0);
    const pr = eo(P(t, tQ + .2, tS - .1 - (tQ + .2))); pct.textContent = Math.round(pr * 100) + ' %'; pb.style.transform = `scaleX(${pr})`;
    wv.style.transform = `scaleX(${eo(P(t, tT[0], .8))})`;
    th.forEach((d, i) => { const p = P(t, tT[1] + i * .08, .3); put(d, { y: (1 - eoBack(p)) * 30, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    sn.forEach((d, i) => { const p = P(t, tT[2] + i * .05, .25); d.style.opacity = cl(p * 3); d.style.transform = `scale(${.3 + .7 * eoBack(p)})`; });
    ph.style.transform = `translateX(${P(t, tPh, tS - tPh) * 636}px)`;
    const fi = 1 + Math.min(11, Math.floor(cl((t - tQ) / (tS - tQ)) * 12)); const src = `assets/frames/f${String(fi).padStart(2, '0')}.jpg`; if (src !== pcur) { pcur = src; pim.src = src; PEND.push(pim.decode().catch(() => {})); }
    const po = P(t, tS, .5); put(out.el, { y: (1 - eoBack(po)) * 320 + Math.sin(t * 1.4) * 6 * po, s: .55 + .45 * eoBack(po), op: cl(po * 3) }); out.set(t, tS); out.el.style.visibility = t < tS ? 'hidden' : 'visible';
    W.wd.style.filter = po > 0 ? `blur(${4 * po}px)` : 'none'; };
});

/* ----- 6 — étape 5 : la retouche en une phrase (vraie demande de Hari → vrai résultat, reel n°14) ----- */
scene('retouche', ['Étape 5 · La retouche', 'Garde la partie usages et métiers.', 'Vraie demande'], (root, m) => {
  const s7 = S(m, 's7');
  const hd = titres(root, [['Étape 5 · ' + kc('La retouche'), s7.start + .05]]);
  const rq = reqBar(root, KY0, 190, 'Garde la partie usages et métiers.', 'Vraie demande');
  const after = vid(root, 'r14', 310, 660, 455, 790, 32);
  const tQ = s7.start + .35, tC = Math.min(wt(s7, 'corrige') - .1, tQ + 1.3);
  ev('whoosh', s7.start, { dur: .4 }); ticks(tQ, 10); ev('pop', tQ + 1.2); ev('whoosh', tC, { dur: .5 }); ev('ding', tC + .4, { f: 1568 });
  return t => { hd(t); pop(rq.c, t, s7.start + .1, 120); rq.type(t, tQ, 1.1);
    const pa = P(t, tC, .5); put(after.el, { y: (1 - eoBack(pa)) * 260 + Math.sin(t * 1.4) * 6 * pa, s: .7 + .3 * eoBack(pa), op: cl(pa * 3) }); after.set(t, tC); after.el.style.visibility = t < tC ? 'hidden' : 'visible'; };
});

/* ----- 7 — le workflow : qui fait quoi (Moi / Claude) ----- */
const STEPS = [['Le sujet', 'Moi', 'sujet'], ['Le fond', 'Claude', 'claude'], ['Le script', 'Claude', 'claude'], ['Le montage', 'Claude', 'claude'], ['La retouche', 'Moi', 'valide']];
scene('roles', ['Qui fait quoi', ...STEPS.map(s => s[0]), 'Moi', 'Claude'], (root, m) => {
  const s8 = S(m, 's8');
  const hd = titres(root, [['Qui fait ' + kc('quoi'), s8.start + .05]]);
  const c = card(root, KX0, KY0, KW, 1000);
  const rows = STEPS.map(([n, who], i) => { const r = bx(c, 28, 30 + i * 190, 874, 168, `border-radius:32px;background:${SOFT}`);
    ui(r, String(i + 1), 26, 34, 100, 100, `justify-content:center;border-radius:50%;background:#fff;font:900 56px/1 var(--font);box-shadow:0 6px 16px rgba(20,15,50,.12)`);
    ui(r, n, 156, 24, 420, 120, 'font:900 56px/1.05 var(--font)');
    const me = who === 'Moi', b = ui(r, me ? 'Moi' : 'Claude', 566, 32, 280, 104, `justify-content:center;border-radius:999px;background:${me ? 'var(--yellow)' : V17};color:${me ? INK : '#fff'};font:900 54px/1 var(--font)`);
    return { r, b }; });
  const tW = STEPS.map(([, , k]) => wt(s8, k) - .05), tC = [wt(s8, 'claude', 0) - .05, wt(s8, 'reste') - .6, wt(s8, 'reste') - .25];
  const tB = [wt(s8, 'sujet') - .05, tC[0], tC[1], tC[2], wt(s8, 'valide') - .05];
  ev('whoosh', s8.start, { dur: .4 }); tB.forEach((a, i) => { ev('pop', a); ev('ding', a + .08, { f: 1046 + i * 120, amp: .6 }); });
  return t => { hd(t); pop(c, t, s8.start + .05, 120);
    rows.forEach(({ r, b }, i) => { const p0 = P(t, s8.start + .3 + i * .12, .35); put(r, { x: (1 - eoBack(p0)) * -120, op: cl(p0 * 3) }); const p = P(t, tB[i], .35); put(b, { s: .5 + .5 * eoBack(p), op: cl(p * 3) }); }); };
});

/* ----- 8 — les outils (claude.com/pricing, ai.google.dev/pricing) ----- */
const OUT = [['Claude Code', 'inclus dès Pro · 20 $ par mois', 'claude'], ['Voix · API Google', 'payée à l\'usage', 'gemini'], ['FFmpeg', 'assemble le son et la vidéo · gratuit', 'ffmpeg']];
scene('outils', ['Presque tout est gratuit', ...OUT.map(o => o[0]), ...OUT.map(o => o[1])], (root, m) => {
  const s9 = S(m, 's9');
  const hd = titres(root, [['Presque tout est ' + kc('gratuit'), s9.start + .05]]);
  const keys = ['claude', 'voix', 'ffmpeg'];
  const rows = OUT.map(([n, d, logo], i) => { const c = card(root, KX0, KY0 + i * 335, KW, 310);
    tile(c, logo, 34, 55, 200); ui(c, n, 270, 52, 630, 100, 'font:900 62px/1 var(--font)'); ui(c, d, 270, 162, 630, 100, `font:800 40px/1.15 var(--font);color:${i ? '#0E7A50' : V17}`); return c; });
  const tR = keys.map(k => wt(s9, k, k === 'claude' ? 0 : 0) - .15);
  ev('whoosh', s9.start, { dur: .4 }); tR.forEach((a, i) => { ev('pop', a); ev('ding', a + .1, { f: 1046 + i * 120, amp: .6 }); });
  return t => { hd(t); rows.forEach((c, i) => pop(c, t, tR[i], 120)); };
});

/* ----- 9 — résultat : le mur des 16 vrais reels, puis deux reels en grand ----- */
scene('resultat', ['16 reels en 5 jours'], (root, m) => {
  const s10 = S(m, 's10');
  const hd = titres(root, [['16 reels en ' + kc('5 jours'), s10.start + .05]]);
  const clip = bx(root, KX0, KY0, KW, 1000, 'overflow:hidden;border-radius:24px');
  const wall = bx(clip, 0, 0, KW, 1700, '');
  const WL = [...Array(16)].map((_, i) => picture(wall, `assets/covers/c${16 - i}.jpg`, (i % 4) * 233 + 6, Math.floor(i / 4) * 420, 216, 384, 18));
  const A = vid(root, 'r13', 70, 540, 460, 818, 32), B = vid(root, 'r15', 520, 600, 460, 818, 32);
  const tW = s10.start + .1, tN = wt(s10, 'cinq') - .1, tAB = wt(s10, 'comme') - .1;
  ev('whoosh', tW, { dur: .5 }); WL.forEach((_, i) => ev('tick', tW + .1 + i * .05, { f: 2400, amp: .25 })); ev('thump', tN, { amp: .6 }); ev('pop', tAB); ev('pop', tAB + .15);
  return t => { hd(t);
    const ow = P(t, tAB - .1, .35);
    WL.forEach((d, i) => { const p = P(t, tW + .05 * i, .35); put(d, { s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    put(wall, { y: -520 * eo(P(t, tW, tAB - tW)), op: 1 - ow }); clip.style.visibility = ow >= 1 ? 'hidden' : 'visible';
    [[A, 0], [B, 1]].forEach(([v, i]) => { const p = P(t, tAB + i * .15, .45); put(v.el, { y: (1 - eoBack(p)) * 240 + Math.sin(t * 1.4 + i) * 8 * p, r: (i ? 4 : -4) * p, s: .7 + .3 * eoBack(p), op: cl(p * 3) }); v.set(t, tAB); v.el.style.visibility = t < tAB ? 'hidden' : 'visible'; });
  };
});

/* ----- 10 — appel : « Retrouve le détail de tout ça en commentant « système » » → mot tapé, le protocole arrive ----- */
scene('cta', ['Commente « système »', 'système', 'Le protocole complet', 'Claude Code'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">système</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ['claude', 'gemini', 'ffmpeg'].map((k, i) => tile(root, k, 540 - 330 + i * 228, 470, 200));
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 740, 912, 250); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 36, 65, 120, 120); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 200, 50, 560, 150); ty.style.cssText += ';display:flex;align-items:center;font:900 90px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 912 - 36 - 140, 55, 140, 140); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:36px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1060, 912, 380); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 44, 90, 190, 200);
  const dt = txt(doc, 'mname', 'Le protocole complet', 270, 50, 600, 280); dt.style.cssText += ';display:flex;align-items:center;font:900 76px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'système', typeAt = wt(k1, 'commentant') + .25, ST = .14, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(wt(k1, 'envoie') - .1, tSend + .3);
  ev('whoosh', m.start + .2, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .35 + i * .08)); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .1, { f: 1568 });
  return t => { lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .35 + i * .08, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 5 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const pc = P(t, m.start + .6, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
