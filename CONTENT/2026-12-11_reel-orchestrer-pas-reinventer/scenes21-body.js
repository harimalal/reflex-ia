/* ===== reel n°21 « Ne réinvente pas la roue » (11/12/2026, idée et validation de Hari).
   Format logos + cases : Claude au centre, les outils éprouvés viennent se brancher autour quand la voix les nomme.
   Intro : vrais Shorts YouTube publics captés le 11/12/2026 (sources/veille-shorts-2026-12-11.json), vues et dates relevées telles quelles.
   Règles v7 : pas de « Reflex IA » en scène (camera.js), fond pleine page à ronds flous, caméra fixe, titres en gros. Metricool : initiale (logo non disponible). ===== */
OUV.pillY = 1400;
Object.assign(TOOLS, { claude: ['Claude', 'logo'], youtube: ['YouTube', 'logo'], metricool: ['Metricool', 'logo'], brevo: ['Brevo', 'logo'], calendly: ['Calendly', 'logo'],
  hubspot: ['HubSpot', 'logo'], googleforms: ['Google Forms', 'logo'], googlesheets: ['Google Sheets', 'logo'] });
const BG21 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.07)'];
['vague', 'vrai', 'usages', 'orchestre', 'focus'].forEach(k => ORIG[k] = BG21);
ORIG.piege = ['#FBF1ED', 'rgba(229,56,100,.10)', 'rgba(255,193,7,.12)'];
const R21 = '#E5383B', G21 = '#0E8F5F', VI21 = '#6C5CE7';
const boxTxt = (p, html, x, y, w, h, css) => { const e = txt(p, 'mlab', html, x, y, w, h); e.style.cssText += ';display:flex;align-items:center;justify-content:center;text-align:center;' + css; return e; };
const rise = (e, t, a, dy = 120) => { const p = P(t, a, .45); put(e, { y: (1 - eoBack(p)) * dy, s: .9 + .1 * eoBack(p), op: cl(p * 3) }); e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };
const strike = (p, x, y, w) => { const e = bx(p, x, y, w, 10, `background:${R21};border-radius:5px;transform-origin:0 50%`); e.style.transform = 'scaleX(0)'; return e; };
const strikeUpd = (e, t, a) => { e.style.transform = `scaleX(${eo(P(t, a, .35)).toFixed(3)})`; };
const crossIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>';
const checkIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const rond = (p, ic, x, y, d, col) => { const e = mk(p, 'abs', ic); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${col};padding:${d * .14}px;box-shadow:0 6px 14px rgba(0,0,0,.18)`; return e; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — la vague de tutos : 5 vrais Shorts YouTube (titre, vues, date relevés le 11/12/2026) ----- */
const SH21 = [
  ['nIsSK5iqr9M', 'He Spent 11 Weeks Making a Game With…', '774 k vues', 'il y a 1 mois'],
  ['gVxN-F22N6o', 'Claude Fable 5 in Antigravity Build…', '430 k vues', 'il y a 5 mois'],
  ['fwhcOK_OsRU', 'Build apps with Claude Code plus…', '203 k vues', 'il y a 5 mois'],
  ['x3TiPhHP5-g', 'I Built These 3 Apps With Claude…', '174 k vues', 'il y a 2 mois'],
  ['JscSoSLiAes', 'Here is how you can build and lunch a…', '109 k vues', 'il y a 5 mois']];
scene('vague', ['Crée ton appli avec Claude', ...SH21.map(s => s[2]), 'Shorts YouTube publics, vues relevées le 11 décembre'], (root, m) => {
  const s2 = S(m, 's2');
  const hd = titres(root, [['Crée ton ' + kc('appli') + ' avec Claude', s2.start - .1]]);
  const W = 242, H = 430, POS = [[84, 425], [386, 425], [688, 425], [235, 970], [537, 970]];
  const cards = SH21.map(([id, ti, vu, qd], i) => { const [x, y] = POS[i];
    const c = bx(root, x, y, W, H + 100, 'border-radius:22px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.16);overflow:hidden');
    const th = img(c, `assets/shorts/${id}.jpg`); th.style.cssText += `;position:absolute;left:0;top:0;width:${W}px;height:${H}px;object-fit:cover`;
    const yt = bx(c, 10, 10, 60, 42, 'border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center'); const yi = img(yt, 'assets/logos/youtube.png'); yi.style.cssText += ';width:40px;height:40px;object-fit:contain';
    const t1 = txt(c, 'mlab', ti, 10, H + 6, W - 20, 50); t1.style.cssText += ';font:800 20px/24px var(--font);color:#0F1020;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;letter-spacing:-.01em';
    const t2 = txt(c, 'mlab', `<b style="color:${R21}">${vu}</b> · ${qd}`, 10, H + 60, W - 20, 32); t2.style.cssText += ';font:700 21px/32px var(--font);color:#6A6B80;white-space:nowrap';
    return { c, a: s2.start + .15 + i * Math.min(.75, (s2.end - s2.start - 1) / 5) }; });
  const src = txt(root, 'mlab', 'Shorts YouTube publics, vues relevées le 11 décembre', 84, 1504, 846, 34); src.style.cssText += ';text-align:center;font:700 24px/34px var(--font);color:#6A6B80';
  cards.forEach(k => { ev('pop', k.a + .05); });
  return t => { hd(t); cards.forEach((k, i) => { const p = P(t, k.a, .45); put(k.c, { y: (1 - eoBack(p)) * 160, r: (i % 2 ? 2 : -2) * (1 - eo(p)), s: .85 + .15 * eoBack(p), op: cl(p * 3) }); k.c.style.visibility = p <= 0 ? 'hidden' : 'visible'; });
    put(src, { op: cl(P(t, cards[4].a + .4, .4) * 3) }); };
});

/* ----- 2 — et c'est vrai : ton outil maison (trois coches) ----- */
scene('vrai', ['Et c’est vrai', 'Ton outil maison', 'Claude Code', 'Sans être développeur', 'Tes propres outils', 'Presque gratuit'], (root, m) => {
  const s3 = S(m, 's3');
  const hd = titres(root, [['Et c’est ' + kc('vrai', G21), s3.start - .1]]);
  const c = carte(root, 84, 470, 846, 960);
  const lg = badge(c, 'claude', 303, 60, 240);
  const h1 = boxTxt(c, 'Ton outil maison', 30, 330, 786, 90, 'font:900 64px/1 var(--font);color:#0F1020;letter-spacing:-.03em');
  const h2 = boxTxt(c, 'avec Claude Code', 30, 420, 786, 60, 'font:800 40px/1 var(--font);color:#6A6B80');
  const LI = [['Sans être développeur', 'developpeur'], ['Tes propres outils', 'outils'], ['Presque gratuit', 'gratuitement']];
  const rows = LI.map(([l, w], i) => { const y = 530 + i * 135; const r = bx(c, 50, y, 746, 110, 'border-radius:24px;background:#EEF8F3');
    rond(r, checkIc, 22, 20, 70, G21); const tx = txt(r, 'mlab', l, 120, 0, 610, 110); tx.style.cssText += ';display:flex;align-items:center;font:900 46px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
    return { r, a: wt(s3, w) - .05 }; });
  ev('pop', s3.start + .1); rows.forEach(k => { ev('pop', k.a + .05); ev('ding', k.a + .3, { f: 1318 }); });
  return t => { hd(t); rise(c, t, s3.start - .05); rows.forEach(k => rise(k.r, t, k.a, 60)); };
});

/* ----- 3 — le piège : des semaines à refaire, tu hérites de tout, ton temps part dans l'outil ----- */
scene('piege', ['Pourquoi refaire ?', 'Tu hérites de tout', 'Ton temps perdu', 'Outil éprouvé', 'Des années de retours clients', 'Ton outil maison', 'Des semaines à refaire', 'Les bugs', 'Les réglages', 'La mise en ligne', 'Les comptes', 'Sur l’outil', 'Pas sur ton travail'], (root, m) => {
  const s4 = S(m, 's4'), s5 = S(m, 's5'), s6 = S(m, 's6');
  const hd = titres(root, [['Pourquoi ' + kc('refaire') + ' ?', s4.start - .1], ['Tu hérites de ' + kc('tout', R21), s5.start - .1], ['Ton temps ' + kc('perdu', R21), s6.start - .1]]);
  const A = carte(root, 84, 450, 410, 400), B = carte(root, 520, 450, 410, 400);
  boxTxt(A, 'Outil éprouvé', 15, 30, 380, 70, 'font:900 46px/1 var(--font);color:' + G21);
  const aT = boxTxt(A, 'Des années de retours clients', 20, 120, 370, 240, 'font:900 50px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em');
  boxTxt(B, 'Ton outil maison', 15, 30, 380, 70, 'font:900 46px/1 var(--font);color:' + R21);
  const bT = boxTxt(B, 'Des semaines à refaire', 20, 120, 370, 240, 'font:900 50px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em');
  const L = carte(root, 84, 880, 846, 560);
  const LI = [['Les bugs', 'bugs'], ['Les réglages', 'reglages'], ['La mise en ligne', 'ligne'], ['Les comptes', 'comptes']];
  const rows = LI.map(([l, w], i) => { const r = bx(L, 30, 30 + i * 128, 786, 108, 'border-radius:24px;background:#FDEDED');
    rond(r, crossIc, 22, 19, 70, R21); const tx = txt(r, 'mlab', l, 120, 0, 650, 108); tx.style.cssText += ';display:flex;align-items:center;font:900 50px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
    return { r, a: wt(s5, w) - .1 }; });
  const F = carte(root, 84, 880, 846, 560);
  const f1 = boxTxt(F, 'Sur l’outil', 30, 90, 786, 160, `font:900 110px/1 var(--font);color:${R21};letter-spacing:-.04em`);
  const f2 = boxTxt(F, 'Pas sur ton travail', 30, 300, 786, 130, 'font:900 76px/1 var(--font);color:#0F1020;letter-spacing:-.03em');
  const aA = wt(s4, 'annees') - .1, aB = wt(s4, 'semaines') - .1, aL = s5.start, aF = s6.start;
  ev('pop', aB + .05); ev('pop', aA + .05); ev('whoosh', aL, { dur: .4 }); rows.forEach(k => { ev('thump', k.a + .1, { amp: .45 }); }); ev('whoosh', aF, { dur: .4 }); ev('thump', wt(s6, 'outil') + .1, { amp: .6 });
  return t => { hd(t);
    rise(B, t, s4.start - .05); rise(A, t, aA - .25); put(bT, { op: cl(P(t, aB, .4) * 3) }); put(aT, { op: cl(P(t, aA, .4) * 3) });
    const out = P(t, aF - .1, .35); rise(L, t, aL - .1); if (t >= aF - .1) put(L, { x: -1100 * io(out), op: 1 - out }); L.style.visibility = t < aL - .1 || out >= 1 ? 'hidden' : 'visible';
    rows.forEach(k => rise(k.r, t, k.a, 50));
    rise(F, t, aF + .1); put(f1, { s: .6 + .4 * eoBack(P(t, wt(s6, 'outil') - .1, .4)), op: cl(P(t, wt(s6, 'outil') - .1, .3) * 3) }); put(f2, { op: cl(P(t, wt(s6, 'travail') - .2, .3) * 3) }); };
});

/* ----- moyeu : Claude au centre, 6 outils autour, reliés par un trait quand ils se branchent ----- */
const HUB21 = [['Tes posts', 'metricool'], ['Ta newsletter', 'brevo'], ['Tes rendez-vous', 'calendly'], ['Suivi clients', 'hubspot'], ['Tes formulaires', 'googleforms'], ['Tes chiffres', 'googlesheets']];
const HX = [84, 660], HY = [450, 815, 1180], HW = 270, HH = 300, CX = 507, CY = 945, CD = 200;
function hub21(root) {
  const svg = mk(root, 'abs', '<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg>'); svg.dataset.deco = ''; place(svg, 0, 0, 1080, 1920); svg.style.zIndex = 2;
  const S0 = svg.firstChild;
  const core = badge(root, 'claude', CX - CD / 2, CY - CD / 2, CD); core.style.zIndex = 8;
  const cn = boxTxt(root, 'Claude', CX - 90, CY + CD / 2 + 14, 180, 60, 'font:900 42px/1 var(--font);color:#0F1020;background:#fff;border-radius:30px;box-shadow:0 8px 20px rgba(20,15,50,.12)'); cn.style.zIndex = 8;
  const nodes = HUB21.map(([lab, k], i) => { const x = HX[i % 2], y = HY[Math.floor(i / 2)];
    const c = bx(root, x, y, HW, HH, 'border-radius:30px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.13)'); c.style.zIndex = 6;
    const lb = boxTxt(c, lab, 10, 14, HW - 20, 70, 'font:900 32px/1.05 var(--font);color:#0F1020;letter-spacing:-.02em');
    const slot = bx(c, (HW - 140) / 2, 92, 140, 140, 'border-radius:36px;border:5px dashed #CFCDE0');
    const lg = badge(c, k, (HW - 140) / 2, 92, 140);
    const nm = boxTxt(c, TOOLS[k][0], 8, 240, HW - 16, 50, `font:900 30px/1 var(--font);color:${G21};white-space:nowrap`);
    const ex = i % 2 ? x : x + HW, ey = y + HH / 2, len = Math.hypot(CX - ex, CY - ey);
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln.setAttribute('x1', ex); ln.setAttribute('y1', ey); ln.setAttribute('x2', CX); ln.setAttribute('y2', CY);
    ln.setAttribute('stroke', VI21); ln.setAttribute('stroke-width', '8'); ln.setAttribute('stroke-linecap', 'round'); ln.setAttribute('stroke-dasharray', len); ln.setAttribute('stroke-dashoffset', len); S0.appendChild(ln);
    return { c, lb, slot, lg, nm, ln, len, ex, ey }; });
  /* q : instant d'apparition de la case ; a : instant où l'outil se branche */
  const upd = (t, tIn, q, a) => { const pc = P(t, tIn, .5); put(core, { s: .5 + .5 * eoBack(pc), op: cl(pc * 3) }); put(cn, { op: cl(pc * 3) });
    nodes.forEach((n, i) => { const pq = P(t, q[i], .4), pa = P(t, a[i], .45), on = pa >= 1;
      put(n.c, { y: (1 - eoBack(pq)) * 120 - 8 * Math.sin(Math.PI * P(t, a[i] + .4, .35)), s: .88 + .12 * eoBack(pq), op: cl(pq * 3) });
      n.lg.style.opacity = cl(pa * 2); n.lg.style.transform = `scale(${(.4 + .6 * eoBack(pa)).toFixed(3)})`; n.slot.style.opacity = on ? 0 : 1; put(n.nm, { op: cl(P(t, a[i] + .25, .3) * 3) });
      n.ln.setAttribute('stroke-dashoffset', (n.len * (1 - eo(P(t, a[i] + .1, .45)))).toFixed(1)); }); };
  return { nodes, core, upd };
}

/* ----- 4 — six exemples : chaque outil se branche à Claude quand la voix le nomme ----- */
scene('usages', ['6 outils éprouvés', 'Claude', ...HUB21.map(h => h[0]), ...HUB21.map(h => TOOLS[h[1]][0])], (root, m) => {
  const s7 = S(m, 's7');
  const hd = titres(root, [['6 outils ' + kc('éprouvés', G21), s7.start - .1]]);
  const H = hub21(root);
  const Q = ['posts', 'newsletter', 'rendez', 'suivi', 'formulaires', 'chiffres'].map(w => wt(s7, w) - .15);
  const A = ['metricool', 'brevo', 'calendly', 'hubspot', 'forms', 'sheets'].map(w => wt(s7, w) - .05);
  ev('pop', s7.start + .05); Q.forEach(q => ev('pop', q + .05)); A.forEach(a => { ev('whoosh', a, { dur: .3 }); ev('ding', a + .4, { f: 1568 }); });
  return t => { hd(t); H.upd(t, s7.start - .1, Q, A); };
});

/* ----- 5 — Claude prépare, l'outil exécute ; sa force : tout orchestrer ----- */
scene('orchestre', ['Claude prépare, l’outil exécute', 'Claude prépare , l’outil exécute', 'Il orchestre', 'Claude', ...HUB21.map(h => h[0]), ...HUB21.map(h => TOOLS[h[1]][0]), 'Orchestrer'], (root, m) => {
  const s8 = S(m, 's8'), s9 = S(m, 's9');
  const hd = titres(root, [['Claude ' + kc('prépare') + '<span style="margin-left:-.22em;margin-right:.25em">,</span>l’outil ' + kc('exécute', G21), s8.start - .1], ['Il ' + kc('orchestre'), s9.start - .1]]);
  const H = hub21(root); const z = m.start - 1, Z = H.nodes.map(() => z);
  /* paquets : Claude → Metricool (posts), Brevo (newsletter), Google Sheets (tableur) */
  const PK = [[0, 'posts'], [1, 'newsletter'], [5, 'tableur']].map(([i, w]) => { const e = bx(root, 0, 0, 64, 64, `border-radius:16px;background:${VI21};box-shadow:0 8px 18px rgba(108,92,231,.45)`); e.style.zIndex = 7; return { e, n: H.nodes[i], a: wt(s8, w) - .1 }; });
  const orc = pastille(root, 'Orchestrer', CX - 140, CY + CD / 2 + 80, 280, VI21, 38); orc.style.zIndex = 9;
  const tO = wt(s9, 'orchestrer') - .1;
  PK.forEach(p => { ev('whoosh', p.a, { dur: .35 }); ev('ding', p.a + .55, { f: 1318 }); }); ev('pop', tO); ev('ding', tO + .2, { f: 1760 });
  return t => { hd(t); H.upd(t, z, Z, Z);
    PK.forEach(p => { const k = P(t, p.a, .6), on = k > 0 && k < 1; const x = lerp(CX, p.n.ex, io(k)) - 32, y = lerp(CY, p.n.ey, io(k)) - 32;
      p.e.style.transform = `translate(${x}px,${y}px) scale(${1 + .2 * Math.sin(Math.PI * k)})`; p.e.style.opacity = on ? 1 : 0;
      p.n.c.style.outline = t >= p.a + .55 && t < p.a + 1.4 ? `6px solid ${G21}` : 'none'; p.n.c.style.outlineOffset = '-6px'; });
    const pulse = t >= tO ? .5 + .5 * Math.sin((t - tO) * 6) : 0; H.nodes.forEach(n => n.ln.setAttribute('stroke-width', (8 + 6 * pulse).toFixed(1)));
    put(H.core, { s: 1 + .08 * pulse }); pastilleUpd(orc, t, tO); };
});

/* ----- 6 — ton objectif : ton résultat ; reste focus ----- */
scene('focus', ['Ton objectif', 'Reste focus', 'Devenir développeur', 'Lancer un SaaS', 'Ton résultat'], (root, m) => {
  const s10 = S(m, 's10');
  const tF = wt(s10, 'focus') - .2;
  const hd = titres(root, [['Ton ' + kc('objectif'), s10.start - .1], ['Reste ' + kc('focus', G21), tF - .3]]);
  const LI = [['Devenir développeur', 'developpeur', 0], ['Lancer un SaaS', 'saas', 0], ['Ton résultat', 'resultat', 1]];
  const rows = LI.map(([l, w, ok], i) => { const y = 470 + i * 330; const c = carte(root, 84, y, 846, 290, ok ? `background:#EEF8F3;border:6px solid ${G21}` : '');
    const ic = rond(c, ok ? checkIc : crossIc, 40, 95, 100, ok ? G21 : R21);
    const tx = txt(c, 'mlab', l, 170, 0, 640, 290); tx.style.cssText += `;display:flex;align-items:center;font:900 ${ok ? 76 : 64}px/1.05 var(--font);color:#0F1020;letter-spacing:-.03em`;
    const st = ok ? null : strike(c, 160, 140, 640);
    return { c, ic, st, a: wt(s10, w) - .15, ok, at: ok ? wt(s10, w) - .15 : s10.start + .1 + i * .25 }; });
  rows.forEach(r => { ev('pop', r.at); if (r.ok) ev('ding', r.a + .3, { f: 1760 }); else ev('thump', r.a + .35, { amp: .45 }); });
  return t => { hd(t); rows.forEach(r => { rise(r.c, t, r.at, 90); put(r.ic, { s: .4 + .6 * eoBack(P(t, r.a + .3, .35)), op: cl(P(t, r.a + .3, .3) * 3) }); if (r.st) strikeUpd(r.st, t, r.a + .35);
    if (r.ok) put(r.c, { s: 1 + .05 * Math.sin(Math.PI * P(t, tF, .5)) }); }); };
});

/* ----- 7 — appel : « Commente « outils » » ----- */
scene('cta', ['Commente « outils »', 'outils', 'La liste des outils à brancher à Claude'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">outils</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const row = ['metricool', 'brevo', 'calendly', 'claude', 'hubspot', 'googleforms', 'googlesheets'].map((k, i) => badge(root, k, 84 + i * 122, 530, 104));
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'La liste des outils à brancher à Claude', 220, 30, 590, 200); dt.style.cssText += ';display:flex;align-items:center;font:900 48px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'outils', typeAt = wt(k1, 'commente') + .25, ST = .1, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(tSend + .3, wt(k1, 'liste') - .1);
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    row.forEach((b, i) => { const p = P(t, m.start + .2 + i * .06, .45); put(b, { y: (1 - eoBack(p)) * 80 + Math.sin(t * 1.6 + i) * 5 * p, op: cl(p * 3) }); });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
