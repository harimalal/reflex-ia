/* ===== reel n°5 v5 « 28 comparatifs d'outils IA » (6/12/2026, retours de Hari : voix Zubenelgenubi, images entières, deux fenêtres,
   seulement des interfaces où l'on clique, écrit, déplace la souris ; « trop de jaune » au n°5 → surlignages violets).
   Vrai : captures de reflex-ia.com du 6/12 (tableaux dépliés en entier, grilles « cas d'usage » et « profils » de 3 comparatifs : voix IA, code, CRM),
   tableau voix IA plié du 27/11 (version ordinateur), titres réels de SKILL_COMPARATIF_FACTORY.md.
   Reconstitué : éditeur, discussion avec une IA (exemple), terminal Claude Code (étiquetés « Reconstitution »). ===== */
OUV.pillY = 1330;
const C5 = { systeme: '#6C5CE7', criteres: '#19A974', tableau: '#E5A800', usages: '#3B8BD4', profils: '#E84393', chiffres: '#E5383B' };
Object.assign(ORIG, { systeme: ['#F1EFFD', 'rgba(108,92,231,.13)', 'rgba(229,56,100,.07)'], criteres: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], tableau: ['#FFF8E1', 'rgba(229,168,0,.16)', 'rgba(59,139,212,.08)'],
  usages: ['#E8F3FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'], profils: ['#FDEFF4', 'rgba(232,67,147,.13)', 'rgba(108,92,231,.07)'], chiffres: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'] });
const MONO = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
const labs = (root, list) => swap(root, 'lbl', list.map(([html, a]) => ({ html, a })), 40, LAB_Y, 1000, LAB_H);
const box = (p, x, y, w, h, css = '') => { const e = mk(p, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, h); e.style.cssText += ';' + css; return e; };
const pic = (p, src, x, y, w, h, css = '') => { const b = box(p, x, y, w, h, 'overflow:hidden;border-radius:8px;background:#fff;' + css); const i = img(b, src); i.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain'; return b; };
const showAt = (e, t, a) => { const p = P(t, a, .25); e.style.opacity = cl(p * 3); e.style.transform = `translateX(${(1 - eo(p)) * 26}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };
/* surlignage violet (pas de jaune) : apparaît au clic, léger rebond */
const hl5 = (p, x, y, w, h) => box(p, x, y, w, h, 'z-index:6;border:5px solid #6C5CE7;border-radius:12px;background:rgba(108,92,231,.10);box-shadow:0 0 0 4px rgba(255,255,255,.75)');
const hlUpd = (e, t, a, b = 1e9) => { const p = P(t, a, .3), q = P(t, b, .25); e.style.opacity = cl(p * 3) * (1 - q); e.style.transform = `scale(${1.12 - .12 * eoBack(p)})`; e.style.visibility = p <= 0 || q >= 1 ? 'hidden' : 'visible'; };
/* tableaux réels (captures du 6/12, dépliés) et coordonnées des en-têtes mesurées dans la page */
const TB = {
  voix: { src: 'assets/shots/voix-table.jpg', W: 1419, H: 538, th: { outil: [58, 234], c1: [291, 83], c2: [374, 83], c3: [457, 83], score: [623, 79], prix: [702, 187], avis: [889, 309] } },
  code: { src: 'assets/shots/code-table.jpg', W: 1520, H: 538, th: { c1: [304, 99], c2: [404, 84], c3: [488, 83] } },
  crm: { src: 'assets/shots/crm-table.jpg', W: 1494, H: 600, th: { c1: [309, 107], c2: [416, 123], c3: [539, 83] } } };
/* une table entière posée dans un parent, avec ses colonnes surlignables */
function table5(p, k, x, y, w) { const T = TB[k], s = w / T.W, h = Math.round(T.H * s), b = pic(p, T.src, x, y, w, h, 'box-shadow:0 8px 22px rgba(20,15,50,.14)');
  const col = (c, hh = 58) => { const [cx, cw] = T.th[c]; return hl5(p, x + cx * s - 4, y - 4, cw * s + 8, hh === 'all' ? h + 8 : hh * s + 8); }; return { b, s, h, col }; }
/* terminal Claude Code (reconstitution) */
function term(p, x, y, w, h) {
  const T = box(p, x, y, w, h, 'background:#16161E;overflow:hidden');
  logoAt(T, 'claude', 20, 14, 36); ui(T, 'Claude Code', 66, 10, 400, 44, `font:700 25px/1 ${MONO};color:#F0EEE6;white-space:nowrap`);
  box(T, 0, 62, w, 2, 'background:#2C2C3A');
  const line = (y, html, col = '#E6E6F0', fs = 27) => ui(T, html, 24, y, w - 48, 46, `font:600 ${fs}px/1.2 ${MONO};color:${col};white-space:pre`);
  return { T, line };
}
const B5 = s => `<span style="color:#9AD1FF">●</span> ${s}`, G5 = s => `<span style="color:#5BD68F">${s}</span>`, M5 = s => `<span style="color:#8C8FA8">${s}</span>`;
/* carte « Outils » */
const OUT5 = 'Claude Code + un skill : il cherche, note et met en forme chaque comparatif.';
function outils5(root, s, color) {
  const card = box(root, 40, 1404, 1000, 136, 'z-index:22;border-radius:30px;background:rgba(255,255,255,.97);box-shadow:0 18px 44px rgba(20,15,50,.18)');
  const tl = box(card, 18, 10, 150, 116); logoAt(tl, 'claude', 41, 4, 68); ui(tl, 'Claude Code', -10, 80, 170, 30, 'justify-content:center;font:800 19px/1 var(--font);white-space:nowrap');
  ui(card, `<span><b style="color:${color}">Outils :</b> ${OUT5}</span>`, 186, 10, 700, 116, 'display:flex;align-items:center;font:700 27px/1.25 var(--font);white-space:normal');
  const a = s.start + .35; ev('pop', a, { amp: .35 });
  return t => { const q = P(t, a, .45); card.style.opacity = cl(q * 3); card.style.transform = `translateY(${(1 - eoBack(q)) * 60}px)`; card.style.visibility = q <= 0 ? 'hidden' : 'visible'; tl.style.transform = `scale(${.4 + .6 * eoBack(P(t, a + .15, .4))})`; };
}
const OUTC = ['Outils :', 'Claude Code', OUT5];

/* ----- 0 — ouverture : la couverture en calques (o0, o1, o2) ----- */
scene('intro', [], introCover);

/* ----- 1 — skill + système, face à une simple demande ; critères puis note (A : le fichier / la discussion / le vrai tableau ; B : Claude Code) ----- */
const SKL = ['# SKILL : COMPARATIF_FACTORY REFLEX IA', '## QUAND INVOQUER CETTE SKILL', '## SOURCES ET RÉFÉRENCES', '## OBJECTIFS À ATTEINDRE', '## PHASE 0 : LECTURE DE LA SOURCE', '## PHASE 1 : REFORMATAGE', '### 3. Encart critères', '### 6. Tableau comparatif principal', '### 7. Ce que créent les utilisateurs', '### 8. Recommandations par profil', '## PHASE 2 : QA', '## PHASE 3 : PUBLICATION'];
scene('systeme', ['Un skill et un système', 'Une simple demande', 'Les critères indispensables', 'Une note par outil', ...OUTC], (root, m) => {
  const s0 = S(m, 's0'), sb = S(m, 's0b'), s2 = S(m, 's2'), s3 = S(m, 's3');
  const hd = labs(root, [['Un skill et un système', s0.start - .1], ['Une simple demande', sb.start - .1], ['Les critères indispensables', s2.start - .1], ['Une note par outil', s3.start - .1]]), od = outils5(root, s0, C5.systeme);
  const D = duo4(root, { tabA: 'SKILL.md', tabB: 'Terminal', tagA: 'Reconstitution', bgB: '#16161E' }), A = D.A, B = D.B;
  /* A1 : le vrai fichier du skill (titres réels) qui défile dans un éditeur */
  const E = box(A.st, 0, 0, CW, D.VHA, 'background:#FBFBFD;overflow:hidden'), EB = box(E, 0, 0, CW, 1200);
  const sl = SKL.map((tx, i) => ui(EB, tx, 70, 14 + i * 52, 900, 46, `font:${tx.startsWith('###') ? 600 : 800} ${tx.startsWith('# ') ? 28 : 25}px/1 ${MONO};color:${tx.startsWith('###') ? '#3D3D52' : '#6C5CE7'};white-space:nowrap`));
  SKL.forEach((_, i) => ui(EB, String(i + 1), 8, 14 + i * 52, 46, 46, `justify-content:flex-end;font:500 22px/1 ${MONO};color:#B0AEC0`));
  /* A2 : une simple demande à une IA (exemple, discussion reconstituée) */
  const Ch = box(A.st, 0, 0, CW, D.VHA, 'background:#FAF9F5');
  const ub = ui(Ch, '', 340, 24, 636, 70, `justify-content:flex-start;padding:0 24px;border-radius:22px;background:${CA.user};font:500 29px/1 var(--font);color:${CA.ink};white-space:nowrap`);
  logoAt(Ch, 'chatgpt', 24, 124, 44); logoAt(Ch, 'claude', 76, 124, 44);
  const ans = ui(Ch, '', 140, 120, 600, 150, `align-items:flex-start;display:block;font:400 29px/1.4 ${SERIF};color:${CA.ink}`);
  const stamp = ui(Ch, 'Superficiel', 760, 250, 220, 70, 'justify-content:center;border:5px solid #E5383B;border-radius:14px;font:900 32px/1 var(--font);color:#E5383B;white-space:nowrap;transform-origin:50% 50%');
  const exm = pill(Ch, 'Exemple', 24, 340, 150, 46, '#0F1020', 22); exm.style.color = '#fff';
  /* A3 : le vrai tableau du comparatif voix IA, entier */
  const V = box(A.st, 0, 0, CW, D.VHA, 'background:#fff'), tv = table5(V, 'voix', 16, 26, 968);
  const hC = ['c1', 'c2', 'c3'].map(c => tv.col(c)), hS = tv.col('score', 'all');
  /* B : Claude Code */
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const pr = line(80, '', '#F0EEE6', 28);
  const L = [[B5('Skill : SKILL_COMPARATIF_FACTORY.md'), wt(s0, 'skill') - .1], [B5('Étape 1 · critères indispensables'), s2.start + .2], [M5('  Qualité · Clonage · Langues'), wt(s2, 'indispensables') - .1],
    [B5('Étape 2 · une note par outil'), s3.start + .1], [M5('  Recherche web : G2, Capterra, Trustpilot'), wt(s3, 'recherches') - .2]].map(([h, a], i) => ({ e: line(136 + i * 46, h), a }));
  const tP = s0.start + .1, tPe = wt(s0, 'skill') - .2, tAsk = sb.start + .2, tAns = wt(sb, 'franchement') - .1, tSup = wt(sb, 'superficiel') - .1, tV = s2.start - .1;
  const tCrit = [wt(s2, 'compte') - .1, wt(s2, 'vraiment') - .1, wt(s2, 'indispensables') - .1], tScore = wt(s3, 'note') - .1;
  const thc = c => { const [cx, cw] = TB.voix.th[c]; return { x: 16 + (cx + cw / 2) * tv.s, y: 26 + 28 * tv.s }; };
  const cur = makeCursor(A.st, [{ t: s0.start, x: 800, y: 330 }, { t: sb.start, x: 600, y: 200 }, { t: tAsk - .1, x: 700, y: 60 }, { t: tSup, x: 860, y: 300 }, { t: tV + .2, x: 700, y: 300 },
    ...tCrit.flatMap((a, i) => { const q = thc(['c1', 'c2', 'c3'][i]); return [{ t: a - .2, x: q.x, y: q.y }, { t: a + .1, x: q.x, y: q.y }]; }), { t: tScore - .25, ...thc('score') }, { t: m.end, ...thc('score') }]);
  const clk = makeClicks(A.st, cur, [tAsk - .05, ...tCrit, tScore]);
  ticks(tP, 8, 2500); ticks(tAsk, 8, 2500); ev('thump', tSup, { amp: .45 }); [...tCrit, tScore].forEach(a => ev('pop', a, { amp: .4 })); L.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); ev('whoosh', tV, { dur: .4 });
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const ph = t < sb.start - .1 ? 1 : t < tV ? 2 : 3; E.style.display = ph === 1 ? 'block' : 'none'; Ch.style.display = ph === 2 ? 'block' : 'none'; V.style.display = ph === 3 ? 'block' : 'none';
    A.tab.textContent = ph === 1 ? 'SKILL.md' : ph === 2 ? 'Chat IA' : 'reflex-ia.com';
    EB.style.transform = `translateY(${-lerp(0, 230, P(t, s0.start + .3, sb.start - s0.start))}px)`; sl.forEach((e, i) => { e.style.background = i === 7 && t > s0.start + 1.2 ? 'rgba(108,92,231,.10)' : 'none'; });
    typeIn(ub, 'Compare les outils de voix IA', t, tAsk, tAsk + 1.0); show(ub, t, tAsk);
    typeIn(ans, 'Voici quelques outils populaires : ElevenLabs, Murf, Play.ht. Chacun a ses points forts.', t, tAns - 1.2, tAns + .2);
    const ps = P(t, tSup, .35); stamp.style.opacity = cl(ps * 3); stamp.style.transform = `rotate(-8deg) scale(${1.6 - .6 * eoBack(ps)})`;
    hC.forEach((e, i) => hlUpd(e, t, tCrit[i], tScore - .1)); hlUpd(hS, t, tScore);
    typeIn(pr, '> /comparatif voix IA', t, tP, tPe); L.forEach(({ e, a }) => showAt(e, t, a));
    cur.upd(t, 1); clk(t); };
});

/* ----- 2 — le piège : pas les mêmes critères (A : les 3 vrais tableaux, colonnes cliquées ; B : les critères de chaque type) ----- */
scene('criteres', ['Pas les mêmes critères', 'Voix IA', 'Code', 'CRM', ...OUTC], (root, m) => {
  const c1 = S(m, 'c1'), c2 = S(m, 'c2'), c3 = S(m, 'c3'), c4 = S(m, 'c4');
  const hd = labs(root, [['Pas les mêmes critères', c1.start - .1], ['Voix IA', c2.start - .1], ['Code', c3.start - .1], ['CRM', c4.start - .1]]), od = outils5(root, c1, C5.criteres);
  const D = duo4(root, { tabA: 'reflex-ia.com', tabB: 'Terminal', bgB: '#16161E' }), A = D.A, B = D.B;
  const K = ['voix', 'code', 'crm'], panes = K.map(k => { const pn = box(A.st, 0, 0, CW, D.VHA, 'background:#fff'); const tb = table5(pn, k, 16, Math.round((D.VHA - TB[k].H * 968 / TB[k].W) / 2), 968); return { pn, tb, hs: ['c1', 'c2', 'c3'].map(c => tb.col(c, 'all')) }; });
  const SEN = [c2, c3, c4], KEYS = [['qualit', 'clonage', 'langues'], ['suggestions', 'autonomie', 'diteur'], ['pipeline', 'automatisation', 'native']];
  const tw = SEN.map((s, i) => KEYS[i].map(k => wt(s, k) - .15));
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const pr = line(80, '', '#F0EEE6', 28);
  const L = [[B5('Critères propres à chaque type d\'outil'), c1.start + 1.2], [G5('Voix IA') + '  Qualité · Clonage · Langues', tw[0][0]], [G5('Code') + '     Suggestions · Agentique · IDE', tw[1][0]], [G5('CRM') + '      Pipeline · Marketing auto. · IA native', tw[2][0]]].map(([h, a], i) => ({ e: line(136 + i * 52, h), a }));
  const tS = [c1.start - .1, c3.start - .15, c4.start - .15];
  const pos = (k, c) => { const T5 = TB[K[k]], s = 968 / T5.W, [cx, cw] = T5.th[c], y0 = Math.round((D.VHA - T5.H * s) / 2); return { x: 16 + (cx + cw / 2) * s, y: y0 + 28 * s }; };
  const pts = [{ t: c1.start, x: 820, y: 330 }]; tw.forEach((row, k) => row.forEach((a, j) => { const q = pos(k, ['c1', 'c2', 'c3'][j]); pts.push({ t: a - .25, ...q }, { t: a + .05, ...q }); })); pts.push({ t: m.end, x: 820, y: 330 });
  const cur = makeCursor(A.st, pts), clk = makeClicks(A.st, cur, tw.flat());
  tw.flat().forEach(a => ev('pop', a, { amp: .4 })); ticks(c1.start + .2, 8, 2500); tS.slice(1).forEach(a => ev('whoosh', a, { dur: .4 }));
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const k = t < tS[1] ? 0 : t < tS[2] ? 1 : 2;
    panes.forEach((p, i) => { const vis = i === k; p.pn.style.display = vis ? 'block' : 'none'; const pin = P(t, tS[i], .4); if (i > 0) p.pn.style.transform = `translateX(${(1 - eo(pin)) * 240}px)`; p.pn.style.opacity = i > 0 ? cl(pin * 2) : 1; p.hs.forEach((e, j) => hlUpd(e, t, tw[i][j])); });
    typeIn(pr, '> mêmes critères pour tous ?', t, c1.start + .1, c1.start + 1.0); L.forEach(({ e, a }) => showAt(e, t, a));
    cur.upd(t, 1); clk(t); };
});

/* ----- 3 — le tableau : outils, notes sur 20, prix, avis (grande fenêtre : le vrai tableau voix IA, entier) ----- */
scene('tableau', ['Notes sur 20 · prix · avis'], (root, m) => {
  const tb = S(m, 'tb1'), hd = labs(root, [['Notes sur 20 · prix · avis', tb.start - .1]]);
  const A = app4(root, { tab: 'reflex-ia.com', speed: null, bg: '#fff', tag: 'Capture réelle' });
  const W0 = 1051, H0 = 830, s = 968 / W0, h = Math.round(H0 * s), y0 = Math.round((A.VH - h) / 2), tbl = pic(A.st, 'assets/pc/voix-tableau.jpg', 16, y0, 968, h, 'box-shadow:0 8px 22px rgba(20,15,50,.14)');
  const TH = { outil: [58, 151], score: [541, 58], prix: [599, 114], avis: [713, 118] }, K = ['outil', 'score', 'prix', 'avis'], KW = ['outils', 'notes', 'prix', 'avis'];
  const hs = K.map(k => { const [x, w] = TH[k]; return hl5(A.st, 16 + x * s - 4, y0 - 4, w * s + 8, h + 8); });
  const ta = KW.map(k => wt(tb, k) - .15), pos = k => { const [x, w] = TH[k]; return { x: 16 + (x + w / 2) * s, y: y0 + 28 * s }; };
  const cur = makeCursor(A.st, [{ t: m.start, x: 800, y: 700 }, ...K.flatMap((k, i) => [{ t: ta[i] - .25, ...pos(k) }, { t: ta[i] + .05, ...pos(k) }]), { t: m.end, x: 700, y: 760 }]);
  const clk = makeClicks(A.st, cur, ta); ta.forEach(a => ev('pop', a, { amp: .45 })); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05); hs.forEach((e, i) => hlUpd(e, t, ta[i], i < 3 ? ta[i + 1] - .05 : 1e9)); cur.upd(t, 1); clk(t);
    tbl.style.transform = `scale(${1 + .015 * Math.sin(t * 1.3)})`; };
});

/* ----- 4 — les cas d'usage (grande fenêtre : la vraie grille, cartes cliquées une à une) ----- */
scene('usages', ['Les cas d\'usage'], (root, m) => {
  const u = S(m, 'u1'), hd = labs(root, [['Les cas d\'usage', u.start - .1]]);
  const A = app4(root, { tab: 'reflex-ia.com', speed: null, bg: '#fff', tag: 'Capture réelle' });
  const W0 = 673, H0 = 739, s = 830 / H0, w = Math.round(W0 * s), x0 = Math.round((CW - w) / 2), y0 = 20, g = pic(A.st, 'assets/shots/voix-usages.jpg', x0, y0, w, 830);
  const CARDS = [0, 125, 251, 376, 501, 626], hs = CARDS.map(y => hl5(A.st, x0 - 4, y0 + y * s - 4, 672 * s + 8, 111 * s + 8));
  const n = CARDS.length, ta = CARDS.map((_, i) => u.start + .5 + i * ((m.end - u.start - 1.0) / n));
  const cur = makeCursor(A.st, [{ t: m.start, x: 880, y: 700 }, ...ta.flatMap((a, i) => { const q = { x: x0 + 560 * s, y: y0 + (CARDS[i] + 55) * s }; return [{ t: a - .25, ...q }, { t: a + .05, ...q }]; })]);
  const clk = makeClicks(A.st, cur, ta); ta.forEach(a => ev('pop', a, { amp: .35 })); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05); hs.forEach((e, i) => hlUpd(e, t, ta[i], i < n - 1 ? ta[i + 1] - .05 : 1e9)); cur.upd(t, 1); clk(t); };
});

/* ----- 5 — les profils : créateur, équipe, développeur, agence (grande fenêtre : la vraie grille des profils) ----- */
scene('profils', ['Un outil par profil'], (root, m) => {
  const pf = S(m, 'pf1'), hd = labs(root, [['Un outil par profil', pf.start - .1]]);
  const A = app4(root, { tab: 'reflex-ia.com', speed: null, bg: '#fff', tag: 'Capture réelle' });
  const W0 = 673, H0 = 717, s = 830 / H0, w = Math.round(W0 * s), x0 = Math.round((CW - w) / 2), y0 = 20, g = pic(A.st, 'assets/shots/voix-profils.jpg', x0, y0, w, 830);
  const PC = [[0, 0, 329, 221], [343, 0, 329, 221], [0, 235, 329, 245], [343, 235, 329, 245], [0, 494, 329, 221], [343, 494, 329, 221]], hs = PC.map(([x, y, cw, ch]) => hl5(A.st, x0 + x * s - 4, y0 + y * s - 4, cw * s + 8, ch * s + 8));
  const KW = ['profil', 'créateur', 'équipe', 'développeur', 'agence'], ta = [wt(pf, 'adapt') - .1, wt(pf, 'créateur') - .15, wt(pf, 'équipe') - .15, wt(pf, 'développeur') - .15, wt(pf, 'agence') - .15];
  const IDX = [4, 0, 1, 2, 3], ctr = i => { const [x, y, cw, ch] = PC[i]; return { x: x0 + (x + cw * .7) * s, y: y0 + (y + ch * .55) * s }; };
  const cur = makeCursor(A.st, [{ t: m.start, x: 880, y: 760 }, ...ta.flatMap((a, j) => [{ t: a - .25, ...ctr(IDX[j]) }, { t: a + .05, ...ctr(IDX[j]) }]), { t: m.end, ...ctr(5) }]);
  const clk = makeClicks(A.st, cur, ta); ta.forEach(a => ev('pop', a, { amp: .4 })); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05); ta.forEach((a, j) => hlUpd(hs[IDX[j]], t, a, j < ta.length - 1 ? ta[j + 1] - .05 : 1e9)); cur.upd(t, 1); clk(t); };
});

/* ----- 6 — les chiffres et la limite (A : les vraies grilles, on compte en cliquant ; B : le comptage dans Claude Code) ----- */
scene('chiffres', ['6 cas d\'usage · 6 à 8 profils', 'Notes = mes sources', ...OUTC], (root, m) => {
  const n2 = S(m, 'n2'), n3 = S(m, 'n3'), hd = labs(root, [['6 cas d\'usage · 6 à 8 profils', n2.start - .1], ['Notes = mes sources', n3.start - .1]]), od = outils5(root, n2, C5.chiffres);
  const D = duo4(root, { tabA: 'reflex-ia.com', tabB: 'Terminal', bgB: '#16161E' }), A = D.A, B = D.B;
  const H = 400, su = H / 739, sp = H / 717, wu = Math.round(673 * su), wp = Math.round(673 * sp), gx = Math.round((CW - wu - wp - 40) / 2);
  pic(A.st, 'assets/shots/voix-usages.jpg', gx, 10, wu, H); pic(A.st, 'assets/shots/voix-profils.jpg', gx + wu + 40, 10, wp, H);
  const UC = [0, 125, 251, 376, 501, 626].map(y => ({ x: gx + 300 * su, y: 10 + (y + 55) * su })), PCc = [[0, 0], [343, 0], [0, 235], [343, 235], [0, 494], [343, 494]].map(([x, y]) => ({ x: gx + wu + 40 + (x + 160) * sp, y: 10 + (y + 110) * sp }));
  const tU = wt(n2, 'cas') - .4, tP = wt(n2, 'profils') - 1.0, tu = UC.map((_, i) => tU + i * .16), tp = PCc.map((_, i) => tP + i * .16);
  const hU = hl5(A.st, gx - 4, 6, wu + 8, H + 8), hP = hl5(A.st, gx + wu + 36, 6, wp + 8, H + 8);
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const pr = line(80, '', '#F0EEE6', 28);
  const L = [[G5('28') + ' comparatifs', n2.start + .2], [G5('6') + ' cas d\'usage dans chacun', tU + 1.0], [G5('6 à 8') + ' profils dans chacun', tP + 1.0], [B5('Notes : mes sources'), n3.start + .2], [M5('  pas un test indépendant'), wt(n3, 'indépendant') - .2]].map(([h, a], i) => ({ e: line(136 + i * 46, h), a }));
  const cur = makeCursor(A.st, [{ t: m.start, x: 900, y: 300 }, ...tu.map((a, i) => ({ t: a, ...UC[i] })), ...tp.map((a, i) => ({ t: a, ...PCc[i] })), { t: m.end, x: 900, y: 300 }]);
  const clk = makeClicks(A.st, cur, [...tu, ...tp]); [...tu, ...tp].forEach(a => ev('tick', a, { f: 2600, amp: .35 })); ticks(m.start + .2, 8, 2500); L.forEach(({ a }) => ev('ding', a, { f: 1318, amp: .4 }));
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    hlUpd(hU, t, tu[5] + .1, tP - .1); hlUpd(hP, t, tp[5] + .1, n3.start);
    typeIn(pr, '> compte les cas d\'usage et les profils', t, m.start + .1, m.start + 1.0); L.forEach(({ e, a }) => showAt(e, t, a)); cur.upd(t, 1); clk(t); };
});

/* ----- 7 — appel : commente « comparatif » ----- */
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
