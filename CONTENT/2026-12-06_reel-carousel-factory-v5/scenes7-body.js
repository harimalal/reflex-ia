/* ===== reel n°7 v5 « Carousel Factory : un système, plein de carrousels » (6/12/2026, retours de Hari : voix Zubenelgenubi, images entières,
   seulement des interfaces où l'on clique, écrit, déplace la souris, pas tout dans une fenêtre).
   Vrai : slides Reflex IA (carrousel n°4, CARROUSELS_INSTAGRAM), slides « Les Confits » et EndoReconversion (assets du reel n°7 v1), palettes réelles des trois univers.
   Reconstitué : visionneuse, téléphone Instagram, explorateur de fichiers, terminal Claude Code, commentaires Instagram. ===== */
OUV.pillY = 1330;
Object.assign(ORIG, { reflexia: ['#E8F3FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'], confitures: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'], coaching: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'],
  meme: ['#F3F1FA', 'rgba(108,92,231,.13)', 'rgba(229,56,100,.07)'], systeme: ['#FFF8E1', 'rgba(229,168,0,.16)', 'rgba(59,139,212,.08)'] });
const MONO = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
const SL = k => `assets/slides/${k}.jpg`;
const labs = (root, list) => swap(root, 'lbl', list.map(([html, a]) => ({ html, a })), 40, LAB_Y, 1000, LAB_H);
const box = (p, x, y, w, h, css = '') => { const e = mk(p, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, h); e.style.cssText += ';' + css; return e; };
const pic = (p, src, x, y, w, h, css = '') => { const b = box(p, x, y, w, h, 'overflow:hidden;border-radius:10px;background:#fff;' + css); const i = img(b, src); i.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain'; return b; };
/* carte « Outils » */
const OUT3 = 'Claude Code : il lit tes données, applique ta charte et suit le modèle choisi.';
function outils3(root, s, color) {
  const card = box(root, 40, 1404, 1000, 136, 'z-index:22;border-radius:30px;background:rgba(255,255,255,.97);box-shadow:0 18px 44px rgba(20,15,50,.18)');
  const tl = box(card, 18, 10, 150, 116); logoAt(tl, 'claude', 41, 4, 68); ui(tl, 'Claude Code', -10, 80, 170, 30, 'justify-content:center;font:800 19px/1 var(--font);white-space:nowrap');
  ui(card, `<span><b style="color:${color}">Outils :</b> ${OUT3}</span>`, 186, 10, 700, 116, 'display:flex;align-items:center;font:700 27px/1.25 var(--font);white-space:normal');
  const a = s.start + .35; ev('pop', a, { amp: .35 });
  return t => { const q = P(t, a, .45); card.style.opacity = cl(q * 3); card.style.transform = `translateY(${(1 - eoBack(q)) * 60}px)`; card.style.visibility = q <= 0 ? 'hidden' : 'visible'; tl.style.transform = `scale(${.4 + .6 * eoBack(P(t, a + .15, .4))})`; };
}
/* terminal Claude Code (reconstitution) : lignes posées à l'avance, révélées / tapées dans le temps */
function term(p, x, y, w, h) {
  const T = box(p, x, y, w, h, 'background:#16161E;overflow:hidden');
  logoAt(T, 'claude', 20, 14, 36); ui(T, 'Claude Code', 66, 10, 400, 44, `font:700 25px/1 ${MONO};color:#F0EEE6;white-space:nowrap`);
  box(T, 0, 62, w, 2, 'background:#2C2C3A');
  const line = (y, html, col = '#E6E6F0', fs = 30) => ui(T, html, 24, y, w - 48, 48, `font:600 ${fs}px/1.2 ${MONO};color:${col};white-space:pre`);
  return { T, line };
}
const showAt = (e, t, a) => { const p = P(t, a, .25); e.style.opacity = cl(p * 3); e.style.transform = `translateX(${(1 - eo(p)) * 26}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };


/* ----- 0 — ouverture : la couverture en calques (o1) ----- */
scene('intro', [], introCover);

/* ----- 1 — Reflex IA : visionneuse, on clique les vignettes du vrai carrousel n°4 ----- */
scene('reflexia', ['Reflex IA, les outils IA'], (root, m) => {
  const a1 = S(m, 'a1'), hd = labs(root, [['Reflex IA, les outils IA', a1.start - .1]]);
  const A = app4(root, { tab: 'Aperçu', speed: null, bg: '#F4F3F8' }), st = A.st;
  const KS = ['ra01', 'ra02', 'ra03', 'ra04', 'ra05', 'ra06', 'ra07', 'ra08'];
  const film = box(st, 16, 30, 170, 800, 'overflow:hidden'), fs = box(film, 0, 0, 170, 199 * KS.length);
  const TH = KS.map((k, i) => pic(fs, SL(k), 10, 6 + i * 199, 150, 187, 'box-shadow:0 4px 12px rgba(20,15,50,.14)'));
  const MV = box(st, 230, 30, 640, 800, 'overflow:hidden;border-radius:14px;background:#fff;box-shadow:0 14px 34px rgba(20,15,50,.18)');
  const MI = KS.map(k => { const i = img(MV, SL(k)); i.style.cssText += ';position:absolute;left:0;top:0;width:640px;height:800px;object-fit:contain;opacity:0'; return i; });
  const nm = ui(st, 'carrousel-4', 890, 30, 100, 40, 'font:700 20px/1 var(--font);color:#6A6B80;white-space:nowrap');
  const n = 6, CT = Array.from({ length: n }, (_, i) => m.start + .5 + i * ((m.end - m.start - 1.0) / n)), idx = i => i + 1;
  const scr = i => Math.max(0, idx(i) - 2) * 199;
  const pts = [{ t: m.start, x: 700, y: 700 }]; CT.forEach((a, i) => { const y = 30 + 6 + idx(i) * 199 - scr(i) + 90; pts.push({ t: a - .25, x: 100, y }, { t: a + .1, x: 100, y }); });
  const cur = makeCursor(st, pts), clk = makeClicks(st, cur, CT);
  CT.forEach(a => { ev('pop', a, { amp: .35 }); ev('whoosh', a + .05, { dur: .25, amp: .22 }); }); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    let cur_i = 0; CT.forEach((a, i) => { if (t >= a) cur_i = idx(i); });
    let sy = 0; CT.forEach((a, i) => { sy = lerp(sy, scr(i), io(P(t, a - .6, .3))); }); fs.style.transform = `translateY(${-sy}px)`;
    MI.forEach((e, i) => { let o = 0; if (i === cur_i) { const a = CT.find((x, j) => idx(j) === i); o = a ? cl(P(t, a, .2) * 1.2) : 1; } e.style.opacity = o; e.style.transform = `scale(${i === cur_i ? 1 : .98})`; });
    TH.forEach((e, i) => e.style.outline = i === cur_i ? '5px solid #6C5CE7' : 'none');
    cur.upd(t, 1); clk(t); };
});

/* ----- 2 — confitures : téléphone, on fait glisser le vrai carrousel « Les Confits » au doigt ----- */
scene('confitures', ['Une marque de confitures'], (root, m) => {
  const b1 = S(m, 'b1'), hd = labs(root, [['Une marque de confitures', b1.start - .1]]);
  const PH = box(root, 270, 440, 540, 960, 'z-index:5;border-radius:64px;background:#111;box-shadow:0 30px 70px rgba(20,15,50,.35)');
  const sc = box(PH, 18, 18, 504, 924, 'border-radius:48px;background:#fff;overflow:hidden');
  const tag = pill(root, 'Reconstitution', 830, 450, 210, 44, 'var(--yellow)', 22); tag.dataset.deco = '';
  const hdr = box(sc, 0, 40, 504, 80); box(hdr, 20, 12, 56, 56, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)');
  ui(hdr, 'Les Confits', 90, 0, 300, 80, 'font:800 27px/1 var(--font);white-space:nowrap');
  const KS = ['f102', 'f201', 'f301', 'f401', 'f501', 'f601'], MW = 504, MH = 630, media = box(sc, 0, 130, MW, MH, 'overflow:hidden;background:#000'), strip = box(media, 0, 0, MW * KS.length, MH);
  KS.forEach((k, i) => { const im = img(strip, SL(k)); im.style.cssText += `;position:absolute;left:${i * MW}px;top:0;width:${MW}px;height:${MH}px;object-fit:contain`; });
  const dots = KS.map((_, i) => box(sc, MW / 2 - KS.length * 11 + i * 22, 130 + MH + 18, 10, 10, 'border-radius:50%;background:#C7C7CC'));
  const ns = 5, ST = Array.from({ length: ns }, (_, i) => m.start + .4 + i * ((m.end - m.start - .9) / ns));
  const swp = makeSwipes(root, ST.map(a => ({ a: a - .05, b: a + .35, x0: 720, x1: 380, y: 440 + 18 + 130 + 330 })));
  ST.forEach(a => ev('whoosh', a, { dur: .3, amp: .25 })); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); const p = P(t, m.start - .05, .45); PH.style.opacity = cl(p * 3); PH.style.transform = `translateY(${(1 - eoBack(p)) * 200}px)`; tag.style.opacity = cl(P(t, m.start + .3, .3) * 3);
    let k = 0; ST.forEach(a => { k += io(P(t, a, .35)); }); strip.style.transform = `translateX(${-k * MW}px)`; dots.forEach((d, i) => d.style.background = i === Math.round(k) ? '#0095F6' : '#C7C7CC'); swp(t); };
});

/* ----- 3 — coaching : explorateur, on glisse une slide pour la remettre dans l'ordre, puis sa charte ----- */
scene('coaching', ['Du coaching, avec sa propre charte'], (root, m) => {
  const d1 = S(m, 'd1'), hd = labs(root, [['Du coaching, avec sa propre charte', d1.start - .1]]);
  const A = app4(root, { tab: 'Fichiers', speed: null, bg: '#F7F6FA' }), st = A.st;
  ui(st, 'Coaching · carrousel', 30, 14, 600, 50, 'font:800 28px/1 var(--font);white-space:nowrap');
  const KS = ['e01', 'e06', 'e04', 'e07'], POS = [[30, 80], [350, 80], [30, 478], [350, 478]];
  const T = KS.map((k, i) => pic(st, SL(k), POS[i][0], POS[i][1], 300, 375, 'box-shadow:0 8px 20px rgba(20,15,50,.16)'));
  const tD0 = m.start + .5, tD1 = tD0 + 1.0;   /* on glisse « e04 » (bas gauche) à la place de « e06 » (haut droite) */
  const pan = box(st, 680, 80, 300, 420, 'border-radius:20px;background:#fff;border:2px solid #E4E2EE;box-shadow:0 10px 26px rgba(20,15,50,.10)');
  ui(pan, 'Charte', 24, 14, 250, 50, 'font:800 30px/1 var(--font)');
  const PAL = ['#1F7A4F', '#BFE8D2', '#FAF4E8'], sw = PAL.map((c, i) => box(pan, 24 + i * 88, 84, 76, 76, `border-radius:16px;background:${c};border:2px solid #E4E2EE`));
  const rows = [['Couleurs', 180], ['Police', 240], ['Logo', 300]].map(([n, y]) => ui(pan, n, 24, y, 250, 48, 'font:700 26px/1 var(--font);color:#3D3D52'));
  const tC = Math.max(tD1 + .4, wt(d1, 'charte') - .3), tPick = tC + .7;
  const cur = makeCursor(st, [{ t: m.start, x: 600, y: 760 }, { t: tD0 - .1, x: 180, y: 660 }, { t: tD0 + .1, x: 180, y: 660 }, { t: tD1, x: 500, y: 260 }, { t: tC - .1, x: 560, y: 360 }, { t: tPick - .05, x: 742, y: 202 }, { t: tPick + .5, x: 742, y: 202 }, { t: tPick + 1.3, x: 200, y: 300 }, { t: tPick + 2.1, x: 480, y: 300 }, { t: tPick + 2.9, x: 200, y: 680 }, { t: tPick + 3.7, x: 480, y: 680 }, { t: m.end + .5, x: 820, y: 380 }]);
  const clk = makeClicks(st, cur, [tD0, tD1, tPick]);
  ev('pop', tD0, { amp: .35 }); ev('thump', tD1, { amp: .35 }); ev('whoosh', tC, { dur: .35 }); ev('pop', tPick, { amp: .4 }); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    const dp = io(P(t, tD0, tD1 - tD0)), sp = io(P(t, tD1 - .1, .3));
    const lerpP = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
    const pE04 = t < tD0 ? POS[2] : t < tD1 ? (() => { const q = cur.pos(t); return [q.x - 150, q.y - 180]; })() : POS[1];
    const pE06 = lerpP(POS[1], POS[2], sp);
    T[2].style.left = pE04[0] + 'px'; T[2].style.top = pE04[1] + 'px'; T[2].style.zIndex = t >= tD0 && t < tD1 ? 10 : 1; T[2].style.transform = `rotate(${t >= tD0 && t < tD1 ? -3 * dp : 0}deg) scale(${t >= tD0 && t < tD1 ? 1.04 : 1})`;
    T[1].style.left = pE06[0] + 'px'; T[1].style.top = pE06[1] + 'px';
    app(pan, t, tC, 30); rows.forEach((r, i) => app(r, t, tC + .15 + i * .12, 14));
    const on = t >= tPick; T.forEach((e, i) => { e.style.outline = on ? '5px solid #1F7A4F' : 'none'; const q = cur.pos(t), r = { x: parseFloat(e.style.left), y: parseFloat(e.style.top) }; const hv = on && q.x > r.x && q.x < r.x + 300 && q.y > r.y && q.y < r.y + 375; e.style.boxShadow = hv ? '0 18px 40px rgba(20,15,50,.35)' : '0 8px 20px rgba(20,15,50,.16)'; }); sw[0].style.boxShadow = on ? '0 0 0 4px #fff,0 0 0 8px #1F7A4F' : 'none';
    cur.upd(t, 1); clk(t); };
});

/* ----- 4 — même système : la même commande, trois chartes (B), trois carrousels sortent (A) ----- */
scene('meme', ['Même système'], (root, m) => {
  const e1 = S(m, 'e1'), hd = labs(root, [['Même système', e1.start - .1]]);
  const D = duo4(root, { tabA: 'sortie', tabB: 'Terminal', tagA: 'Vraies slides', bgA: '#F4F3F8', bgB: '#16161E' }), A = D.A, B = D.B;
  const KS = ['ra01', 'f102', 'e01'], P3 = KS.map((k, i) => pic(A.st, SL(k), 25 + i * 325, 22, 300, 375, 'box-shadow:0 8px 20px rgba(20,15,50,.18)'));
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const CMD = ['> carrousel --charte reflexia', '> carrousel --charte confitures', '> carrousel --charte coaching'];
  const L = CMD.map((c, i) => line(84 + i * 64, '')), OK = CMD.map((_, i) => tick(T, 900, 88 + i * 64, 40));
  const fin = line(84 + 3 * 64, '<span style="color:#5BD68F">●</span> même système, même commande');
  const span = (m.end - m.start - .8) / 3.4, TS = [0, 1, 2].map(i => m.start + .3 + i * span), tFin = Math.max(TS[2] + span * .9, wt(e1, 'même') - .1);
  TS.forEach(a => { ticks(a, 6, 2500); ev('pop', a + span * .75, { amp: .4 }); }); ev('ding', tFin, { f: 1568 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    L.forEach((e, i) => typeIn(e, CMD[i], t, TS[i], TS[i] + span * .6)); OK.forEach((e, i) => e.style.opacity = t >= TS[i] + span * .7 ? 1 : 0);
    P3.forEach((e, i) => { const p = P(t, TS[i] + span * .75, .35); e.style.opacity = cl(p * 3); e.style.transform = `scale(${.6 + .4 * eoBack(p)})`; }); showAt(fin, t, tFin); };
});

/* ----- 5 — ce qu'on donne : données, charte, modèle (A = le dossier du projet, on clique ; B = Claude Code lit) ----- */
scene('systeme', ['Trois choses', 'Les données', 'La charte', 'Le modèle', 'Le système fait le reste', 'Outils :', 'Claude Code', OUT3], (root, m) => {
  const n1 = S(m, 'n1'), n2 = S(m, 'n2'), n3 = S(m, 'n3'), n4 = S(m, 'n4'), n5 = S(m, 'n5');
  const hd = labs(root, [['Trois choses', n1.start - .1], ['Les données', n2.start - .1], ['La charte', n3.start - .1], ['Le modèle', n4.start - .1], ['Le système fait le reste', n5.start - .1]]), od = outils3(root, n1, '#E5A800');
  const D = duo4(root, { tabA: 'projet-carrousel', tabB: 'Terminal', tagA: 'Reconstitution', bgA: '#fff', bgB: '#16161E' }), A = D.A, B = D.B;
  /* A : barre latérale des trois dossiers + contenu */
  const side = box(A.st, 0, 0, 250, D.VHA, 'background:#F4F3F8;border-right:2px solid #E4E2EE');
  const FOLD = ['donnees', 'charte', 'modele'].map((n, i) => { const r = box(side, 12, 20 + i * 74, 226, 62, 'border-radius:14px'); box(r, 14, 16, 40, 30, 'border-radius:6px;background:#6C9BFF'); ui(r, n, 66, 0, 160, 62, 'font:700 27px/1 var(--font);white-space:nowrap'); return r; });
  const C = box(A.st, 270, 0, CW - 270, D.VHA);
  const pane = () => box(C, 0, 0, CW - 270, D.VHA);
  const P1 = pane(), FILES = [['texte.md', 'texte'], ['photos/', 'photos'], ['angle.md', 'angle']].map(([n, k], i) => { const r = box(P1, 10, 24 + i * 84, 680, 70, 'border-radius:14px;background:#fff;border:2px solid #E4E2EE'); box(r, 18, 18, 30, 34, `border-radius:5px;background:${i === 1 ? '#6C9BFF' : '#C9C6D8'}`); ui(r, n, 66, 0, 500, 70, 'font:700 28px/1 var(--font);white-space:nowrap'); return { r, a: wt(n2, k) - .15 }; });
  const P2 = pane(), PALS = [['Reflex IA', ['#FFD93B', '#6C5CE7', '#0F1020']], ['Confitures', ['#F2A03D', '#B3204D', '#4E2750']], ['Coaching', ['#1F7A4F', '#BFE8D2', '#FAF4E8']]];
  const pr = PALS.map(([n, cs], i) => { const r = box(P2, 10, 20 + i * 76, 680, 64, 'border-radius:14px;background:#fff;border:2px solid #E4E2EE'); ui(r, n, 18, 0, 220, 64, 'font:700 26px/1 var(--font);white-space:nowrap'); cs.forEach((c, j) => box(r, 250 + j * 62, 10, 44, 44, `border-radius:10px;background:${c};border:2px solid #E4E2EE`)); return r; });
  const ch2 = [['police.css', 'police'], ['logo.svg', 'logo']].map(([n, k], i) => { const r = box(P2, 10 + i * 345, 260, 335, 64, 'border-radius:14px;background:#fff;border:2px solid #E4E2EE'); box(r, 16, 16, 28, 32, 'border-radius:5px;background:#C9C6D8'); ui(r, n, 58, 0, 260, 64, 'font:700 26px/1 var(--font);white-space:nowrap'); return { r, a: wt(n3, k) - .15 }; });
  const P3p = pane(), MODS = [['f102', 'Liste', 'liste'], ['f201', 'Fabrication', 'fabrication'], ['f401', 'Coulisses', 'coulisses'], ['f501', 'Pédagogie', 'pédagogie']];
  const md = MODS.map(([k, n, w], i) => { const g = box(P3p, 6 + i * 178, 18, 166, 330); pic(g, SL(k), 0, 0, 166, 207, 'box-shadow:0 6px 16px rgba(20,15,50,.16)'); ui(g, n, 0, 216, 166, 40, 'justify-content:center;font:800 24px/1 var(--font);white-space:nowrap'); return { g, a: wt(n4, w) - .15 }; });
  const P4 = pane(), OUTK = ['ra01', 'f102', 'e01'], outs = OUTK.map((k, i) => pic(P4, SL(k), 10 + i * 236, 20, 220, 275, 'box-shadow:0 8px 20px rgba(20,15,50,.18)'));
  /* B : Claude Code lit les trois dossiers */
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const pl = line(80, ''), PROMPT = '> Fais un carrousel : donnees/ charte/ modele/';
  const BL = [['<span style="color:#5BD68F">Données</span>  texte, photos, angle', n2.start + .2], ['<span style="color:#5BD68F">Charte</span>   couleurs, police, logo', n3.start + .2], ['<span style="color:#5BD68F">Modèle</span>   structure « Liste »', n4.start + .3], ['<span style="color:#9AD1FF">●</span> Carrousel généré', n5.start + .6]].map(([h, a], i) => ({ e: line(140 + i * 54, h), a }));
  const tF = [wt(n1, 'données') - .1, wt(n1, 'charte') - .1, wt(n1, 'modèle') - .1], tO = [n2.start + .05, n3.start + .05, n4.start + .05], tL = wt(n4, 'liste') + .1;
  const fy = i => 20 + i * 74 + 31, AX = 40, AY = 490;
  const pts = [{ t: m.start, x: 600, y: 300 }]; tF.forEach(a => pts.push({ t: a, x: 120, y: fy(tF.indexOf(a)) })); tO.forEach((a, i) => pts.push({ t: a - .2, x: 120, y: fy(i) }, { t: a + .1, x: 120, y: fy(i) }));
  pts.push({ t: tL - .2, x: 270 + 6 + 83, y: 18 + 100 }, { t: tL + .2, x: 270 + 6 + 83, y: 18 + 100 }, { t: n5.start + .3, x: 600, y: 330 }, { t: m.end, x: 640, y: 340 });
  const cur = makeCursor(A.st, pts), clk = makeClicks(A.st, cur, [...tO, tL]);
  [...tO, tL].forEach(a => ev('pop', a, { amp: .35 })); ticks(m.start + .4, 9, 2500); BL.forEach(({ a }) => ev('ding', a, { f: 1318 })); FILES.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); md.forEach(({ a }) => ev('pop', a, { amp: .3 })); OUTK.forEach((_, i) => ev('pop', n5.start + .6 + i * .3, { amp: .35 }));
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const ph = t < tO[0] ? 0 : t < tO[1] ? 1 : t < tO[2] ? 2 : t < n5.start ? 3 : 4;
    [P1, P2, P3p, P4].forEach((p, i) => p.style.display = ph === i + 1 ? 'block' : 'none');
    FOLD.forEach((r, i) => { const hov = ph === 0 && t >= tF[i] - .05, sel = ph === i + 1; r.style.background = sel ? '#E4DEFF' : hov ? '#EEEBF8' : 'transparent'; r.style.transform = `scale(${hov && t < tF[i] + .5 ? 1.04 : 1})`; });
    FILES.forEach(({ r, a }) => app(r, t, a, 20)); pr.forEach((r, i) => app(r, t, wt(n3, 'couleurs') - .2 + i * .15, 20)); ch2.forEach(({ r, a }) => app(r, t, a, 20));
    md.forEach(({ g, a }, i) => { app(g, t, a, 24); g.style.outline = 'none'; }); if (t >= tL && ph === 3) md[0].g.firstChild.style.outline = '5px solid #6C5CE7';
    outs.forEach((e, i) => { const p = P(t, n5.start + .6 + i * .3, .35); e.style.opacity = cl(p * 3); e.style.transform = `scale(${.6 + .4 * eoBack(p)})`; });
    typeIn(pl, PROMPT, t, m.start + .4, m.start + 1.6); BL.forEach(({ e, a }) => showAt(e, t, a));
    cur.upd(t, 1); clk(t); };
});

/* ----- 6 — appel : on tape « carrousel » dans les commentaires d'une publication Instagram ----- */
scene('cta', ['Commente « carrousel »'], (root, m) => {
  const k1 = S(m, 'k1'), hd = labs(root, [['Commente « carrousel »', k1.start - .1]]);
  const A = app4(root, { tab: 'instagram.com', speed: null, bg: '#fff' }), st = A.st;
  const media = pic(st, SL('ra01'), 24, 24, 480, 600, 'border-radius:12px');
  const col = box(st, 528, 24, 456, 820);
  box(col, 0, 0, 56, 56, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(col, 'reflexia', 70, 0, 300, 56, 'font:800 28px/1 var(--font);white-space:nowrap'); logoAt(col, 'instagram', 400, 6, 44);
  box(col, 0, 76, 456, 2, 'background:#EFEFEF');
  const cm = box(col, 0, 100, 456, 70); box(cm, 0, 8, 50, 50, 'border-radius:50%;background:#C7C7CC'); const cmt = ui(cm, '<b>toi</b>&nbsp; carrousel', 66, 0, 380, 66, 'font:500 28px/1 var(--font);white-space:nowrap');
  const field = box(st, 24, 660, 960, 90, 'border-radius:20px;border:2px solid #DBDBDB;background:#FAFAFA'), inp = ui(field, '', 28, 0, 700, 90, 'font:500 32px/1 var(--font);color:#262626;white-space:nowrap');
  const ph = ui(field, 'Ajouter un commentaire…', 28, 0, 700, 90, 'font:500 32px/1 var(--font);color:#8E8E8E;white-space:nowrap');
  const pub = ui(field, 'Publier', 790, 0, 150, 90, 'justify-content:center;font:800 30px/1 var(--font);color:#0095F6;white-space:nowrap');
  const tC = wt(k1, 'commente') - .5, tT0 = tC + .3, tT1 = tT0 + .9, tP = tT1 + .3;
  const cur = makeCursor(st, [{ t: m.start, x: 600, y: 400 }, { t: tC - .05, x: 300, y: 705 }, { t: tT1, x: 300, y: 705 }, { t: tP - .05, x: 865, y: 705 }, { t: tP + .4, x: 865, y: 705 }, { t: tP + 1.4, x: 760, y: 135 }, { t: tP + 2.4, x: 300, y: 300 }, { t: m.end + .5, x: 420, y: 520 }]);
  const clk = makeClicks(st, cur, [tC, tP]);
  ev('pop', tC, { amp: .35 }); ticks(tT0, 9, 2500); ev('pop', tP, { amp: .45 }); ev('ding', tP + .15, { f: 1568 }); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    typeIn(inp, 'carrousel', t, tT0, tT1); ph.style.opacity = t < tT0 ? 1 : 0; inp.style.opacity = t < tP ? 1 : 0; field.style.borderColor = t >= tC && t < tP ? '#0095F6' : '#DBDBDB';
    pub.style.opacity = t >= tT0 && t < tP ? 1 : .35; app(cm, t, tP + .05, 20);
    cur.upd(t, 1); clk(t); };
});
