/* ===== reel n°23 « Blog Factory » (11/12/2026) — explicatif du skill SKILL_BLOG_FACTORY et de ses 5 skills (BLOG_FACTORY_SKILLS/).
   Style n°21/n°22 : grandes fenêtres à onglets (tabWin), curseur pixel jaune (makeHand), aucun disclaimer, flux qui circulent.
   Les articles montrés sont de VRAIS articles du dépôt (src/content/blog/), photographiés dans le build local (assets/articles/*.png). ===== */
OUV.pillY = 1692;
Object.assign(TOOLS, { claude: ['Claude', 'logo'] });
const BG23 = ['#F6F5FB', 'rgba(108,92,231,.12)', 'rgba(217,119,87,.10)'];
['simple', 'factory', 'skills', 'e1', 'e2', 'e3', 'e4', 'e5', 'a1', 'a2', 'a3', 'a4', 'a5'].forEach(k => ORIG[k] = BG23);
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

/* ----- vues « page d'article » : une capture réelle (960 px de large) qui défile dans un cadre ----- */
const NAT = { 'claw-top': 3522, 'heygen-top': 3714, 'notion-top': 3996, 'claw-toc': 1412, 'claw-table': 1270, 'claw-reddit': 396, 'notion-reddit': 506, 'claw-svg': 414, 'notion-svg': 316,
  'claw-pricing': 426, 'heygen-g2': 450, 'notion-g2p': 754, 'heygen-lien1': 426, 'heygen-lien2': 426, 'heygen-lien3': 614, 'claw-p4': 496 };
function pv(parent, name, x, y, w, h, o = {}) {
  const zoom = o.zoom || 1, k = w * zoom / 960;
  const box = bx(parent, x, y, w, h, 'overflow:hidden;background:#fff' + (o.css ? ';' + o.css : ''));
  const sc = bx(box, 0, 0, Math.round(960 * k), Math.round(NAT[name] * k), ''); const im = img(sc, 'assets/articles/' + name + '.png'); im.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;max-width:none';
  return { box, sc, k, ox: (o.ox || 0) * k };
}
const pvY = (v, t, a, b, y0, y1) => { const y = lerp(y0, y1, io(P(t, a, Math.max(.05, b - a)))); v.sc.style.transform = `translate(${(-v.ox).toFixed(1)}px,${(-y * v.k).toFixed(1)}px)`; };
const pvHalo = (v, r, col, pad = 8) => { const h = bx(v.sc, r[0] * v.k - pad, r[1] * v.k - pad, r[2] * v.k + 2 * pad, r[3] * v.k + 2 * pad, `border:6px solid ${col};border-radius:14px;box-shadow:0 0 24px ${col}`); h.style.opacity = 0; return h; };
const hlUpd = (h, t, a, b = 1e9) => { const p = P(t, a, .3), q = P(t, b, .3); h.style.opacity = (cl(p * 2) * (1 - q)).toFixed(3); h.style.transform = `scale(${(1.06 - .06 * eoBack(p)).toFixed(3)})`; };
const RECTS = { claw: { h1: [48, 402, 864, 125], p1: [48, 1325, 862, 298], box: [48, 3005, 862, 488] }, heygen: { h1: [48, 402, 864, 125], p1: [48, 1325, 862, 476], box: [48, 3139, 862, 546] }, notion: { h1: [48, 402, 864, 125], p1: [48, 1374, 862, 476], box: [48, 3421, 862, 546] } };
const WORDS23 = { claw: '5 903 mots', heygen: '5 259 mots', notion: '5 308 mots' };
const chipWords = (parent, txt, x, y) => { const c = bx(parent, x, y, 250, 64, `border-radius:32px;background:${G21};box-shadow:0 8px 20px rgba(14,143,95,.4)`); T(c, txt, 0, 0, 250, 64, 'justify-content:center;font:900 30px/1 var(--font);color:#fff;white-space:nowrap'); c.style.zIndex = 8; return c; };
const popIn = (e, t, a) => { const q = P(t, a, .4); put(e, { s: .55 + .45 * eoBack(q), op: cl(q * 3) }); e.style.visibility = q <= 0 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — une commande simple : le prompt, la réponse plate ----- */
scene('simple', ['Une commande simple', 'écris-moi un article SEO', 'Court', 'Générique', 'Sans sources'], (root, m) => {
  const s = S(m, 's2');
  const hd = titres(root, [['Une commande ' + kc('simple', R21), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Claude', k: 'claude' }]); const P0 = TW.panes[0]; P0.style.background = '#FAF9F5';
  const box = bx(P0, 40, 34, 920, 150, 'border-radius:36px;background:#fff;border:4px solid #E6E3F2;box-shadow:0 14px 34px rgba(20,15,50,.10)');
  const ty = T(box, '', 40, 0, 700, 150, 'font:600 46px/1 var(--font);color:#0F1020;white-space:nowrap;overflow:hidden');
  const snd = bx(P0, 836, 56, 106, 106, `border-radius:50%;background:${OR21};box-shadow:0 10px 24px rgba(217,119,87,.45)`); snd.innerHTML = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 36V14M14 23l10-10 10 10" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'; snd.style.padding = '24px';
  const resp = bx(P0, 40, 232, 920, 560, 'border-radius:30px;background:#fff;border:3px solid #ECEAF3;box-shadow:0 14px 34px rgba(20,15,50,.08)');
  logoAt(resp, 'claude', 30, 28, 52);
  T(resp, 'Introduction', 106, 24, 760, 60, 'font:900 40px/1 var(--font)');
  T(resp, 'Le SEO est essentiel pour votre site web. Dans cet article, nous allons voir pourquoi le référencement est important.', 36, 110, 850, 220, `align-items:flex-start;display:block;font:400 36px/1.4 Georgia,'Times New Roman',serif;color:#2A2B3C`);
  [800, 640, 520].forEach((w, i) => bx(resp, 36, 350 + i * 52, w, 26, 'border-radius:13px;background:#E6E3F2'));
  T(resp, 'Conclusion : le SEO est un levier puissant.', 36, 520, 850, 60, `justify-content:flex-start;font:400 34px/1 Georgia,'Times New Roman',serif;color:#2A2B3C`);
  const CH = [['Court', 'court', 40, 230], ['Générique', 'generique', 296, 300], ['Sans sources', 'sources', 626, 334]].map(([lab, w, x, wd]) => {
    const c = bx(P0, x, 842, wd, 100, 'border-radius:50px;background:#fff;border:5px solid ' + R21 + ';box-shadow:0 12px 26px rgba(229,56,59,.25)'); rond(c, crossIc, 22, 22, 54, R21); T(c, lab, 88, 0, wd - 100, 90, 'font:900 40px/1 var(--font);color:#0F1020;white-space:nowrap'); return { c, a: wt(s, w) - .15 }; });
  const PROMPT = 'écris-moi un article SEO', tType0 = s.start + .25, tType1 = Math.min(s.start + 2.4, wt(s, 'resultat') - .7), tSend = wt(s, 'resultat') - .3, tResp = wt(s, 'resultat') + .05, tW = s.start - .25;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tSend, x: WX + 836 + 53, y: PY + 56 + 53 }]), [tSend]);
  ev('whoosh', tW, { dur: .4 }); ticks(tType0, 12); ev('tick', tSend, { f: 2400 }); ev('pop', tResp); CH.forEach(k => ev('thump', k.a + .05, { amp: .3 }));
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW]);
    typeIn(ty, PROMPT, t, tType0, tType1);
    put(snd, { s: t >= tSend ? 1 - .1 * Math.sin(Math.PI * P(t, tSend, .3)) : 1 });
    const q = P(t, tResp, .5); put(resp, { y: (1 - eoBack(q)) * 90, op: cl(q * 3) }); resp.style.visibility = q <= 0 ? 'hidden' : 'visible';
    CH.forEach(k => rise(k.c, t, k.a, 60)); hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 2 — le Blog Factory : un skill = un rédacteur SEO ----- */
scene('factory', ['Le skill Blog Factory', 'SKILL_BLOG_FACTORY', 'skill principal', 'Rédacteur SEO'], (root, m) => {
  const s = S(m, 's3');
  const hd = titres(root, [['Le skill ' + kc('Blog Factory', G21), s.start - .1]]);
  const g = bx(root, -20, 420, 1120, 1000, 'border-radius:50%;background:radial-gradient(circle,rgba(217,119,87,.50) 0%,rgba(217,119,87,.16) 42%,rgba(217,119,87,0) 68%)');
  const card = bx(root, 70, 560, 940, 420, 'border-radius:52px;background:#fff;box-shadow:0 0 0 14px rgba(255,255,255,.7),0 34px 90px rgba(217,119,87,.45)'); card.style.zIndex = 4; card.dataset.bleed = '';
  const dc = bx(card, 54, 84, 200, 250, `border-radius:30px;background:${OR21};box-shadow:0 16px 34px rgba(217,119,87,.45)`); T(dc, '.md', 0, 0, 200, 250, 'justify-content:center;font:900 64px/1 var(--font);color:#fff;letter-spacing:.02em');
  T(card, 'SKILL_BLOG_FACTORY', 290, 90, 640, 90, 'font:900 56px/1 var(--font);letter-spacing:-.03em;white-space:nowrap');
  T(card, 'le skill principal', 290, 196, 600, 60, `font:700 38px/1 var(--font);color:${MU21}`);
  const tg = bx(card, 290, 272, 330, 70, `border-radius:35px;background:#ECE9FB`); T(tg, 'Phases 0 à 4', 0, 0, 330, 70, `justify-content:center;font:900 34px/1 var(--font);color:${VI21}`);
  const ring = mk(root, 'abs', `<svg viewBox="0 0 1000 480" width="100%" height="100%"><rect x="6" y="6" width="988" height="468" rx="70" fill="none" stroke="${OR21}" stroke-width="4" stroke-dasharray="12 16" opacity=".8"/></svg>`); ring.dataset.deco = ''; place(ring, 40, 530, 1000, 480); ring.style.zIndex = 3;
  const chip = bx(root, 130, 1190, 820, 180, `border-radius:90px;background:${YE21};box-shadow:0 22px 56px rgba(0,0,0,.2)`); chip.style.zIndex = 5; chip.dataset.bleed = '';
  rond(chip, '<svg viewBox="0 0 48 48" width="100%" height="100%"><circle cx="24" cy="16" r="9" fill="#fff"/><path d="M7 42c0-10 8-15 17-15s17 5 17 15z" fill="#fff"/></svg>', 28, 24, 132, '#0F1020');
  T(chip, 'Rédacteur SEO', 190, 0, 600, 180, 'font:900 68px/1 var(--font);letter-spacing:-.03em;white-space:nowrap');
  const S0 = svgLayer(root, 2), tChip = wt(s, 'redacteur') - .2, tW = s.start - .1;
  const f1 = flux(root, 540, 990, 540, 1190, 3, 6), f2 = flux(root, 300, 990, 300, 1190, 2, 6), f3 = flux(root, 780, 990, 780, 1190, 2, 6);
  ev('whoosh', tW, { dur: .5 }); ev('ding', tW + .35, { f: 1174 }); ev('pop', tChip); ev('ding', tChip + .3, { f: 1568 });
  return t => { hd(t); const p = P(t, tW, .55); put(card, { s: .7 + .3 * eoBack(p), op: cl(p * 3), y: Math.sin(t * 1.4) * 6 * p }); put(g, { s: (.6 + .4 * eoBack(p)) * (1 + .05 * Math.sin(t * 2.2)), op: cl(p * 2) });
    ring.style.opacity = cl(p * 2); ring.style.transform = `scale(${(1 + .02 * Math.sin(t * 2)).toFixed(3)})`;
    const q = P(t, tChip, .5); put(chip, { y: (1 - eoBack(q)) * 120, s: .85 + .15 * eoBack(q), op: cl(q * 3) }); chip.style.visibility = q <= 0 ? 'hidden' : 'visible';
    [f1, f2, f3].forEach(f => f(t, tChip + .2, .5)); };
});

/* ----- 3 — les cinq skills spécialisés (vrais noms de fichiers de BLOG_FACTORY_SKILLS/) ----- */
const SK23 = [['Recherche', 'SKILL_RESEARCH.md', 'données vérifiées', VI21, 'recherche'], ['Mise en page', 'SKILL_ARTICLE_LAYOUT.md', 'structure de l’article', G21, 'mise'], ['Écriture humaine', 'SKILL_HUMAN_WRITING.md', 'style et registres', R21, 'ecriture'],
  ['SEO & GEO', 'SKILL_SEO_GEO.md', 'référencement, moteurs IA', OR21, 'seo'], ['Audit', 'SKILL_AUDIT_CONTENU.md', 'la note finale', '#C79A00', 'audit']];
scene('skills', ['Cinq skills spécialisés', 'SKILL_BLOG_FACTORY.md', 'skill principal', ...SK23.map(k => k[0]), ...SK23.map(k => k[1]), ...SK23.map(k => k[2])], (root, m) => {
  const s4 = S(m, 's4'), s4b = S(m, 's4b');
  const hd = titres(root, [['Cinq skills ' + kc('spécialisés'), s4.start - .1]]);
  const ban = bx(root, 40, 470, 1000, 190, 'border-radius:40px;background:#fff;box-shadow:0 0 0 10px rgba(217,119,87,.25),0 26px 70px rgba(217,119,87,.35)'); ban.style.zIndex = 6; ban.dataset.bleed = '';
  const dc = bx(ban, 30, 28, 110, 134, `border-radius:20px;background:${OR21}`); T(dc, '.md', 0, 0, 110, 134, 'justify-content:center;font:900 40px/1 var(--font);color:#fff');
  T(ban, 'SKILL_BLOG_FACTORY.md', 170, 36, 800, 70, 'font:900 50px/1 var(--font);letter-spacing:-.03em;white-space:nowrap'); T(ban, 'le skill principal', 170, 112, 700, 50, `font:700 34px/1 var(--font);color:${MU21}`);
  const S0 = svgLayer(root, 3); sline(S0, 20, 565, 44, 565, 'rgba(108,92,231,.45)', 10); const ln = sline(S0, 20, 565, 20, 1440, 'rgba(108,92,231,.35)', 10); ln.setAttribute('stroke-dasharray', 880); ln.setAttribute('stroke-dashoffset', 880);
  const RW = SK23.map(([nm, fl, ro, col, w], i) => { const y = 706 + i * 150, a = wt(s4b, w) - .12;
    const r = bx(root, 40, y, 1000, 138, 'border-radius:30px;background:#fff;box-shadow:0 14px 36px rgba(20,15,50,.13)'); r.style.zIndex = 6; r.dataset.bleed = '';
    bx(r, 0, 0, 20, 138, `background:${col};border-radius:30px 0 0 30px`); const num = bx(r, 46, 34, 70, 70, `border-radius:50%;background:${col}`); T(num, String(i + 1), 0, 0, 70, 70, 'justify-content:center;font:900 38px/1 var(--font);color:#fff');
    T(r, nm, 140, 16, 520, 62, 'font:900 46px/1 var(--font);letter-spacing:-.02em;white-space:nowrap'); T(r, fl, 140, 84, 560, 40, `font:700 26px/1 ${MONO};color:${MU21};white-space:nowrap`);
    T(r, ro, 600, 0, 370, 138, `justify-content:flex-end;text-align:right;font:800 30px/1.15 var(--font);color:${col}`);
    const fx = flux(root, 20, 565, 20, y + 69, 3, 7); return { r, a, fx, y }; });
  ev('whoosh', s4.start, { dur: .5 }); ev('ding', s4.start + .3, { f: 1174 }); RW.forEach(k => { ev('pop', k.a); ev('ding', k.a + .25, { f: 1568 }); });
  return t => { hd(t); const p = P(t, s4.start - .1, .5); put(ban, { y: (1 - eoBack(p)) * -120, s: .9 + .1 * eoBack(p), op: cl(p * 3) });
    ln.setAttribute('stroke-dashoffset', (880 * (1 - io(P(t, RW[0].a, RW[4].a - RW[0].a + .8)))).toFixed(1));
    RW.forEach(k => { const q = P(t, k.a, .45); put(k.r, { x: (1 - eoBack(q)) * 520, op: cl(q * 3) }); k.r.style.visibility = q <= 0 ? 'hidden' : 'visible'; k.fx(t, k.a + .35, .5); }); };
});

/* ----- 4 — étape 1 : les vraies questions des gens (Google, Reddit) ----- */
const FAQ23 = ['OpenClaw est-il vraiment gratuit ?', 'Combien coûte OpenClaw par mois ?', 'Faut-il un Mac mini pour faire tourner OpenClaw ?', 'Qu’est-ce que le heartbeat d’OpenClaw et pourquoi coûte-t-il ?', 'OpenClaw est-il sûr ?', 'OpenClaw ou Hermes Agent : lequel est le moins cher ?'];
scene('e1', ['Les vraies questions', 'Google', 'Reddit', 'combien coûte openclaw', 'Autres questions posées', ...FAQ23], (root, m) => {
  const s = S(m, 's5');
  const hd = titres(root, [['Les vraies ' + kc('questions'), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Google' }, { n: 'Reddit' }]); const [PG, PR] = TW.panes; PG.style.background = '#fff'; PR.style.background = '#F6F7F8';
  const sb = bx(PG, 40, 34, 920, 100, 'border-radius:50px;border:3px solid #DADCE0;background:#fff;box-shadow:0 8px 22px rgba(20,15,50,.08)');
  sb.innerHTML = '<svg viewBox="0 0 48 48" width="56" height="56" style="position:absolute;left:30px;top:22px"><circle cx="20" cy="20" r="12" fill="none" stroke="#5F6368" stroke-width="5"/><path d="M29 29l12 12" stroke="#5F6368" stroke-width="5" stroke-linecap="round"/></svg>';
  const qy = T(sb, '', 110, 0, 780, 94, 'font:500 40px/1 Arial,sans-serif;color:#202124;white-space:nowrap;overflow:hidden');
  T(PG, 'Autres questions posées', 48, 170, 900, 60, 'font:700 36px/1 Arial,sans-serif;color:#202124');
  const GR = FAQ23.slice(0, 4).map((q, i) => { const r = bx(PG, 40, 250 + i * 150, 920, 130, 'border-radius:26px;background:#fff;border:3px solid #E8EAED;box-shadow:0 8px 20px rgba(20,15,50,.07)');
    T(r, q, 32, 0, 780, 130, 'font:500 34px/1.2 Arial,sans-serif;color:#202124'); r.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 48 48" width="52" height="52" style="position:absolute;right:30px;top:39px"><path d="M12 18l12 12 12-12" fill="none" stroke="#5F6368" stroke-width="5" stroke-linecap="round"/></svg>'); return r; });
  const rh = bx(PR, 0, 0, 1000, 120, 'background:#fff;border-bottom:3px solid #E4E5E8'); const rl = bx(rh, 36, 24, 74, 74, 'border-radius:50%;background:#FF4500'); T(rh, 'reddit', 128, 0, 400, 120, 'font:900 56px/1 var(--font);color:#FF4500;letter-spacing:-.03em');
  const RR = FAQ23.slice(1, 5).map((q, i) => { const r = bx(PR, 30, 150 + i * 190, 940, 170, 'border-radius:24px;background:#fff;border:3px solid #E4E5E8');
    r.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 48 90" width="60" height="110" style="position:absolute;left:26px;top:30px"><path d="M24 6l16 18H8z" fill="#FF4500"/><path d="M24 84L8 66h32z" fill="#9AA0A6"/></svg>`); T(r, q, 120, 0, 780, 170, 'font:800 36px/1.2 var(--font);color:#1C1C1C'); return r; });
  const QTXT = 'combien coûte openclaw', tW = s.start - .25, tR = wt(s, 'reddit') - .3, a0 = s.start + .6;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tR, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }]), [tR]);
  ev('whoosh', tW, { dur: .4 }); ticks(s.start + .2, 10); GR.forEach((r, i) => ev('pop', a0 + i * .5)); ev('tick', tR, { f: 2400 }); ev('whoosh', tR + .05, { dur: .4 }); RR.forEach((r, i) => ev('pop', tR + .6 + i * .45));
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, tR]); typeIn(qy, QTXT, t, s.start + .15, s.start + 1.3);
    GR.forEach((r, i) => { const q = P(t, a0 + i * .5, .4); put(r, { y: (1 - eoBack(q)) * 80, op: cl(q * 3) }); r.style.visibility = q <= 0 ? 'hidden' : 'visible'; });
    RR.forEach((r, i) => { const q = P(t, tR + .6 + i * .45, .4); put(r, { y: (1 - eoBack(q)) * 80, op: cl(q * 3) }); r.style.visibility = q <= 0 ? 'hidden' : 'visible'; });
    hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 5 — étape 2 : la recherche web (prix officiels, avis G2 et Capterra, citations de vrais utilisateurs) ----- */
scene('e2', ['La recherche web', 'Prix officiels', 'Avis G2', 'Citations'], (root, m) => {
  const s = S(m, 's6');
  const hd = titres(root, [['La ' + kc('recherche', G21) + ' web', s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Prix officiels' }, { n: 'Avis G2' }, { n: 'Citations' }]); const [P0, P1, P2] = TW.panes;
  const v0 = pv(P0, 'claw-pricing', 20, 24, 960, 450, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' });
  const l0 = T(P0, 'Les prix, lus sur les pages officielles', 30, 520, 940, 80, `font:900 46px/1.1 var(--font);color:${G21}`);
  const v1 = pv(P1, 'heygen-g2', 20, 24, 960, 450, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' }), v1b = pv(P1, 'notion-g2p', 20, 500, 960, 450, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' });
  const v2 = pv(P2, 'claw-reddit', 20, 24, 960, 400, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' }), v2b = pv(P2, 'notion-reddit', 20, 450, 960, 500, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' });
  const tW = s.start - .25, tA = wt(s, 'avis') - .1, tC = wt(s, 'citations') - .1;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tA, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }, { t: tC, x: TW.tabXY(2)[0], y: TW.tabXY(2)[1] }]), [tA, tC]);
  ev('whoosh', tW, { dur: .4 }); ev('pop', s.start + .4); ev('tick', tA, { f: 2400 }); ev('whoosh', tA + .05, { dur: .4 }); ev('tick', tC, { f: 2400 }); ev('whoosh', tC + .05, { dur: .4 });
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, tA, tC]);
    pvY(v0, t, s.start, s.end, 0, 0); pvY(v1b, t, tA, tC, 0, 60); pvY(v2b, t, tC, s.end, 0, 40);
    [v0.box, l0].forEach((e, i) => rise(e, t, s.start + .1 + i * .3, 60)); [v1.box, v1b.box].forEach((e, i) => rise(e, t, tA + .15 + i * .25, 70)); [v2.box, v2b.box].forEach((e, i) => rise(e, t, tC + .15 + i * .25, 70));
    hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 6 — étape 3 : la rédaction (plus de 5 000 mots, introduction qui part de ta situation) puis la voix change de registre ----- */
scene('e3', ['La rédaction', 'Un ton humain', 'Rédaction', 'Registres', '5 259 mots', 'Tu as une vidéo qui marche.', 'OpenClaw est gratuit.', 'Le devis part un mardi après-midi, soigné, relu deux fois.'], (root, m) => {
  const s7 = S(m, 's7'), s8 = S(m, 's8');
  const hd = titres(root, [['La ' + kc('rédaction'), s7.start - .1], ['Un ton ' + kc('humain', G21), s8.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'HeyGen ou ElevenLabs' }, { n: 'Trois intros' }]); const [PA, PB] = TW.panes;
  const v = pv(PA, 'heygen-top', 0, 0, 1000, 984);
  const hT = pvHalo(v, RECTS.heygen.h1, VI21, 10), hI = pvHalo(v, RECTS.heygen.p1, G21, 10);
  const cnt = chipWords(PA, '0 mot', 730, 16); put(cnt, {}); cnt.style.zIndex = 9;
  const tW = s7.start - .25, tIntro = wt(s7, 'introduction') - .2, tMil = wt(s7, 'mille'), tTab = s8.start - .15;
  const IN3 = [['HeyGen · ElevenLabs', 'Tu as une vidéo qui marche.', VI21], ['OpenClaw', 'OpenClaw est gratuit.', OR21], ['Notion AI', 'Le devis part un mardi après-midi, soigné, relu deux fois.', G21]];
  const CD = IN3.map(([nm, tx, col], i) => { const c = bx(PB, 40, 44 + i * 300, 920, 270, `border-radius:34px;background:#fff;border:6px solid ${col};box-shadow:0 16px 40px rgba(20,15,50,.12)`);
    const tg = bx(c, 34, 26, 400, 56, `border-radius:28px;background:${col}`); T(tg, nm, 0, 0, 400, 56, 'justify-content:center;font:900 28px/1 var(--font);color:#fff;white-space:nowrap');
    T(c, '« ' + tx + ' »', 34, 100, 850, 150, `align-items:flex-start;display:block;font:italic 400 44px/1.25 Georgia,'Times New Roman',serif;color:#14151F`); return c; });
  const hand = makeHand(root, handPath({ t: s7.start, x: 900, y: 1440 }, [{ t: tTab, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }]), [tTab]);
  ev('whoosh', tW, { dur: .4 }); ev('pop', s7.start + .6); ev('ding', tIntro + .2, { f: 1568 }); ev('tick', tTab, { f: 2400 }); ev('whoosh', tTab + .05, { dur: .4 }); CD.forEach((c, i) => ev('pop', tTab + .5 + i * .9));
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, tTab]);
    pvY(v, t, s7.start + 1.7, tIntro + .6, 330, 1250); hlUpd(hT, t, s7.start + .4, tIntro - .1); hlUpd(hI, t, tIntro, tTab);
    const n = Math.round(5259 * eo(P(t, s7.start + .4, Math.max(.6, tMil - s7.start))));
    cnt.firstChild.textContent = n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' mots'; rise(cnt, t, s7.start + .3, 40);
    CD.forEach((c, i) => { const q = P(t, tTab + .5 + i * .9, .45); put(c, { x: (1 - eoBack(q)) * 420, op: cl(q * 3) }); c.style.visibility = q <= 0 ? 'hidden' : 'visible'; });
    hand.upd(t, t < s8.end ? 1 : 0); };
});

/* ----- 7 — étape 4 : l'audit (5 critères, seuil 80/100, sinon on corrige) ----- */
scene('e4', ['L’audit', 'L’ audit', 'SEO technique', 'Qualité du contenu', 'Facilité de lecture', 'Rétention', 'Détection IA', '80', '100', 'Corriger', 'Ré-auditer'], (root, m) => {
  const s = S(m, 's9');
  const hd = titres(root, [['L’' + kc('audit', G21), s.start - .1]]);
  const C = bx(root, 40, 470, 1000, 1040, 'border-radius:40px;background:#fff;box-shadow:0 28px 72px rgba(20,15,50,.2)'); C.dataset.bleed = '';
  const CR = [['SEO technique', .96], ['Qualité du contenu', .92], ['Facilité de lecture', 1], ['Rétention', .94], ['Détection IA', 1]];
  const RR = CR.map(([lb, v], i) => { const y = 40 + i * 108; T(C, lb, 40, y, 420, 80, 'font:800 38px/1 var(--font);white-space:nowrap');
    const tr = bx(C, 470, y + 26, 440, 30, 'border-radius:15px;background:#EEEDF5'); const fl = bx(tr, 0, 0, 440 * v, 30, `border-radius:15px;background:${G21};transform-origin:0 50%`); const ck = rond(C, checkIc, 922, y + 8, 64, G21); return { fl, ck, a: s.start + .5 + i * .42 }; });
  const gauge = bx(C, 40, 620, 920, 220, `border-radius:36px;background:#EEF8F3;border:6px solid ${G21}`);
  T(gauge, 'Score', 40, 0, 280, 220, `font:900 44px/1 var(--font);color:${G21}`);
  T(gauge, '≥ 80 / 100', 280, 0, 620, 220, 'justify-content:flex-end;font:900 110px/1 var(--font);letter-spacing:-.04em;white-space:nowrap');
  const lp = bx(C, 40, 872, 920, 130, `border-radius:36px;background:#FFF1EE;border:5px solid ${R21}`);
  lp.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 60 60" width="90" height="90" style="position:absolute;left:34px;top:20px" class="loop"><path d="M12 30a18 18 0 0 1 32-11M48 30a18 18 0 0 1-32 11" fill="none" stroke="${R21}" stroke-width="6" stroke-linecap="round"/><path d="M42 8l4 12-12 2zM18 52l-4-12 12-2z" fill="${R21}"/></svg>`);
  T(lp, 'Sinon : on corrige et on ré-audite', 150, 0, 740, 130, 'font:900 40px/1.15 var(--font);color:#0F1020');
  const tG = wt(s, 'vingt') - .3, tL = wt(s, 'corrige') - .5;
  ev('whoosh', s.start, { dur: .5 }); RR.forEach(r => { ev('tick', r.a, { f: 2200 }); ev('ding', r.a + .35, { f: 1318 }); }); ev('ding', tG + .3, { f: 1760 }); ev('thump', tG + .25, { amp: .5 }); ev('whoosh', tL, { dur: .4 });
  return t => { hd(t); winIn(C, t, s.start - .1);
    RR.forEach(r => { r.fl.style.transform = `scaleX(${eo(P(t, r.a, .5)).toFixed(3)})`; popIn(r.ck, t, r.a + .4); });
    const pg = P(t, tG, .5); put(gauge, { s: .9 + .1 * eoBack(pg), op: cl(pg * 3) }); gauge.style.visibility = pg <= 0 ? 'hidden' : 'visible';
    const pl = P(t, tL, .45); put(lp, { y: (1 - eoBack(pl)) * 80, op: cl(pl * 3) }); lp.style.visibility = pl <= 0 ? 'hidden' : 'visible'; lp.querySelector('.loop').style.transform = `rotate(${((t - tL) * 140).toFixed(1)}deg)`; };
});

/* ----- 8 — étape 5 : le build vérifie les liens internes, puis publication ----- */
scene('e5', ['Build puis publication', 'Le build puis la mise en ligne', 'npm run build', 'liens internes : OK', 'build : OK', 'git push origin main', 'publié sur Cloudflare Pages'], (root, m) => {
  const s = S(m, 's10');
  const hd = titres(root, [['Le ' + kc('build', G21) + ' puis la mise en ligne', s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Terminal', k: 'claude', dark: true }]); const P0 = TW.panes[0];
  const L = [[Sx('$ ') + 'npm run build', .0], [Mu('> check-internal-links.mjs'), 0], [G('✓') + ' liens internes : OK', 0], [G('✓') + ' build : OK', 0], [Sx('$ ') + 'git push origin main', 0], [G('✓') + ' publié sur Cloudflare Pages', 0]];
  const lines = codeLines(P0, L.map(l => l[0]), 44, 60, 920, 120, 38);
  const tW = s.start - .25, tB = s.start + .3, tLk = wt(s, 'lien') - .2, tOk = wt(s, 'lien') + .9, tPush = wt(s, 'publie') - .8, tPub = wt(s, 'publie') + .1;
  const TT = [tB, tB + .7, tLk, tOk, tPush, tPub];
  const big = bx(P0, 44, 800, 912, 150, `border-radius:36px;background:rgba(123,224,168,.16);border:4px solid #7BE0A8`); T(big, 'Liens internes vérifiés avant chaque publication', 20, 0, 872, 150, 'justify-content:center;text-align:center;font:900 40px/1.15 var(--font);color:#7BE0A8');
  ev('whoosh', tW, { dur: .4 }); ticks(tB, 8); TT.slice(1).forEach(x => ev('tick', x, { f: 1900 })); ev('ding', tOk + .1, { f: 1568 }); ev('ding', tPub + .1, { f: 1760 });
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW]); revealLines(lines, t, TT);
    const q = P(t, tOk, .45); put(big, { y: (1 - eoBack(q)) * 90, op: cl(q * 3) }); big.style.visibility = q <= 0 ? 'hidden' : 'visible'; };
});

/* ----- 9 et 15 — appels : « Commente « blog » » ----- */
function ctaScene(id, sid, label, docTxt) {
  scene(id, ['Commente « blog »', 'blog', docTxt, 'SKILL_BLOG_FACTORY.md'], (root, m) => {
    const k1 = S(m, sid); root.style.setProperty('--fg', '#fff');
    const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">blog</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
    const fc = bx(root, 84, 470, 846, 190, 'border-radius:40px;background:#fff;box-shadow:0 0 0 10px rgba(217,119,87,.3),0 24px 60px rgba(0,0,0,.35)');
    const dc = bx(fc, 28, 26, 110, 138, `border-radius:20px;background:${OR21}`); T(dc, '.md', 0, 0, 110, 138, 'justify-content:center;font:900 40px/1 var(--font);color:#fff'); T(fc, 'SKILL_BLOG_FACTORY.md', 168, 36, 650, 70, 'font:900 42px/1 var(--font);letter-spacing:-.03em;white-space:nowrap'); T(fc, '+ ses 5 skills', 168, 112, 600, 50, `font:700 34px/1 var(--font);color:${MU21}`);
    const cm = bx(root, 84, 760, 846, 200, 'border-radius:40px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35)');
    const av = bx(cm, 34, 50, 100, 100, 'border-radius:50%;background:#C9C4F2');
    const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
    const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
    const doc = bx(root, 84, 1040, 846, 260, 'border-radius:40px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35)');
    const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
    const dt = txt(doc, 'mname', docTxt, 220, 30, 590, 200); dt.style.cssText += ';display:flex;align-items:center;font:900 48px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
    const WORD = 'blog', typeAt = wt(k1, 'commente') + .25, ST = .1, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(tSend + .3, wt(k1, label) - .1);
    ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
    return t => { lab(t);
      const p0 = P(t, m.start + .2, .5); put(fc, { y: (1 - eoBack(p0)) * 120, s: .92 + .08 * eoBack(p0), op: cl(p0 * 3) });
      const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
      ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
      const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
      const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
  });
}
ORIG.cta1 = ORIG.cta;
ctaScene('cta1', 's11', 'envoie', 'Le skill et ses 5 skills');

/* ----- 10 — les articles obtenus : trois vrais articles (onglets), plus de 5 000 mots ----- */
scene('a1', ['Les articles obtenus', 'De vrais articles', 'OpenClaw', 'HeyGen', 'Notion AI', '5 903 mots', '5 259 mots', '5 308 mots'], (root, m) => {
  const s = S(m, 's12');
  const hd = titres(root, [['De vrais ' + kc('articles', G21), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'OpenClaw' }, { n: 'HeyGen' }, { n: 'Notion AI' }]); const [P0, P1, P2] = TW.panes;
  const K = ['claw', 'heygen', 'notion'], V = [P0, P1, P2].map((p, i) => pv(p, K[i] + '-top', 0, 0, 1000, 984)), CW = K.map((k, i) => chipWords([P0, P1, P2][i], WORDS23[k], 730, 16));
  const tW = s.start - .25, t1 = s.start + 1.5, t2 = s.start + 2.9;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: t1, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }, { t: t2, x: TW.tabXY(2)[0], y: TW.tabXY(2)[1] }]), [t1, t2]);
  ev('whoosh', tW, { dur: .4 }); ev('tick', t1, { f: 2400 }); ev('whoosh', t1 + .05, { dur: .4 }); ev('tick', t2, { f: 2400 }); ev('whoosh', t2 + .05, { dur: .4 }); CW.forEach((c, i) => ev('pop', [s.start + .3, t1 + .3, t2 + .3][i]));
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, t1, t2]);
    V.forEach((v, i) => pvY(v, t, [s.start, t1, t2][i], [t1, t2, s.end + 1][i], 120, 900)); CW.forEach((c, i) => rise(c, t, [s.start + .3, t1 + .3, t2 + .3][i], 40)); hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 11 — un titre pensé pour la recherche, une introduction qui part de ton problème ----- */
scene('a2', ['Titre et introduction', 'OpenClaw', 'HeyGen'], (root, m) => {
  const s = S(m, 's13');
  const hd = titres(root, [['Titre et ' + kc('introduction'), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'OpenClaw' }, { n: 'HeyGen' }]); const [P0, P1] = TW.panes;
  const v0 = pv(P0, 'claw-top', 0, 0, 1000, 984), v1 = pv(P1, 'heygen-top', 0, 0, 1000, 984);
  const h0 = pvHalo(v0, RECTS.claw.h1, VI21, 10), h1 = pvHalo(v1, RECTS.heygen.p1, G21, 10), b1 = pvHalo(v1, RECTS.heygen.box, OR21, 10);
  const tW = s.start - .25, tIntro = wt(s, 'introduction') - .35;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tIntro, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }]), [tIntro]);
  ev('whoosh', tW, { dur: .4 }); ev('ding', s.start + .5, { f: 1568 }); ev('tick', tIntro, { f: 2400 }); ev('whoosh', tIntro + .05, { dur: .4 }); ev('ding', tIntro + .9, { f: 1568 });
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, tIntro]);
    pvY(v0, t, s.start, tIntro, 330, 420); hlUpd(h0, t, s.start + .3, tIntro);
    pvY(v1, t, tIntro, s.end + 1, 1180, 1330); hlUpd(h1, t, tIntro + .6, 1e9); hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 12 — sommaire, tableaux, citations de vrais utilisateurs ----- */
scene('a3', ['Sommaire, tableaux, citations', 'Sommaire et tableaux', 'Sommaire', 'Tableau', 'Citations'], (root, m) => {
  const s = S(m, 's14');
  const hd = titres(root, [['Sommaire et ' + kc('tableaux', G21), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Sommaire' }, { n: 'Tableau' }, { n: 'Citations' }]); const [P0, P1, P2] = TW.panes;
  const v0 = pv(P0, 'claw-toc', 20, 10, 960, 960), v1 = pv(P1, 'claw-table', 20, 10, 960, 960), v2 = pv(P2, 'claw-reddit', 20, 24, 960, 400, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' }), v2b = pv(P2, 'notion-reddit', 20, 450, 960, 500, { css: 'border-radius:22px;box-shadow:0 14px 34px rgba(20,15,50,.12)' });
  const tW = s.start - .25, tT = wt(s, 'tableaux') - .1, tC = wt(s, 'citations') - .1;
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: tT, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }, { t: tC, x: TW.tabXY(2)[0], y: TW.tabXY(2)[1] }]), [tT, tC]);
  ev('whoosh', tW, { dur: .4 }); ev('tick', tT, { f: 2400 }); ev('whoosh', tT + .05, { dur: .4 }); ev('tick', tC, { f: 2400 }); ev('whoosh', tC + .05, { dur: .4 });
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, tT, tC]);
    pvY(v0, t, s.start, tT, 0, 380); pvY(v1, t, tT, tC, 200, 620); rise(v2.box, t, tC + .15, 70); rise(v2b.box, t, tC + .4, 70); hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 13 — illustrations SVG insérées dans l'article ----- */
scene('a4', ['Des illustrations SVG', 'Graphique', 'Schéma', 'SVG'], (root, m) => {
  const s = S(m, 's15');
  const hd = titres(root, [['Des illustrations ' + kc('SVG', VI21), s.start - .1]]);
  const TW = tabWin(root, WX, WY3, WW, WH3, [{ n: 'Graphique' }, { n: 'Schéma' }]); const [P0, P1] = TW.panes;
  const v0 = pv(P0, 'claw-svg', 0, 100, 1000, 480, { zoom: 1.1, ox: 48, css: 'border-radius:26px;box-shadow:0 18px 44px rgba(20,15,50,.16)' }), v1 = pv(P1, 'notion-svg', 0, 100, 1000, 370, { zoom: 1.1, ox: 48, css: 'border-radius:26px;box-shadow:0 18px 44px rgba(20,15,50,.16)' });
  const lb0 = bx(P0, 40, 620, 420, 90, `border-radius:45px;background:${VI21};box-shadow:0 12px 28px rgba(108,92,231,.4)`), lb1 = bx(P1, 40, 510, 420, 90, `border-radius:45px;background:${VI21};box-shadow:0 12px 28px rgba(108,92,231,.4)`);
  [lb0, lb1].forEach(b => T(b, 'Dessiné en SVG', 0, 0, 420, 90, 'justify-content:center;font:900 38px/1 var(--font);color:#fff;white-space:nowrap'));
  const tW = s.start - .25, t1 = Math.min(s.start + 2.2, s.end - .6);
  const hand = makeHand(root, handPath({ t: s.start, x: 900, y: 1440 }, [{ t: t1, x: TW.tabXY(1)[0], y: TW.tabXY(1)[1] }]), [t1]);
  ev('whoosh', tW, { dur: .4 }); ev('pop', s.start + .5); ev('tick', t1, { f: 2400 }); ev('whoosh', t1 + .05, { dur: .4 }); ev('pop', t1 + .5);
  return t => { hd(t); tabsIn(TW, t, tW); TW.upd(t, [tW, t1]); pvY(v0, t, 0, 1, 0, 0); pvY(v1, t, 0, 1, 0, 0);
    rise(v0.box, t, s.start + .1, 70); rise(lb0, t, s.start + .5, 50); rise(v1.box, t, t1 + .15, 70); rise(lb1, t, t1 + .5, 50); hand.upd(t, t < s.end ? 1 : 0); };
});

/* ----- 14 — maillage interne : un lien dans l'article, trois articles reliés ----- */
const LK23 = ['HeyGen, Synthesia ou Colossyan : quel avatar IA français ?', 'ElevenLabs vs Resemble AI : quel clonage vocal (2026) ?', 'DeepL, Google Translate ou Claude : quel traducteur IA (2026)'];
scene('a5', ['Le maillage interne', ...LK23], (root, m) => {
  const s = S(m, 's16');
  const hd = titres(root, [['Le ' + kc('maillage', G21) + ' interne', s.start - .1]]);
  const art = bx(root, 40, 470, 1000, 470, 'border-radius:34px;background:#fff;box-shadow:0 24px 64px rgba(20,15,50,.2)'); art.dataset.bleed = '';
  const v = pv(art, 'heygen-lien1', 0, 0, 1000, 470); const lk = pvHalo(v, [48, 100, 744, 100], '#FFC400', 8); lk.style.background = 'rgba(255,217,59,.35)';
  const S0 = svgLayer(root, 3);
  const CARDS = LK23.map((ti, i) => { const y = 1050 + i * 150, c = bx(root, 40, y, 1000, 130, 'border-radius:30px;background:#fff;box-shadow:0 14px 36px rgba(20,15,50,.14);border-left:16px solid ' + [VI21, OR21, G21][i]); c.style.zIndex = 6; c.dataset.bleed = '';
    T(c, ti, 40, 0, 930, 130, 'font:800 34px/1.2 var(--font);color:#0F1020'); const x1 = 400 + i * 120, ln = sline(S0, x1, 940, x1, y, 'rgba(108,92,231,.35)', 8); const L = 1050 - 940 + i * 150; ln.setAttribute('stroke-dasharray', L); ln.setAttribute('stroke-dashoffset', L);
    return { c, ln, L, a: wt(s, ['liens', 'autres', 'maillage'][i]) - .15, fx: flux(root, x1, 940, x1, y, 3, 5), y }; });
  const tW = s.start - .1;
  ev('whoosh', tW, { dur: .5 }); ev('ding', s.start + .5, { f: 1568 }); CARDS.forEach(k => { ev('pop', k.a); ev('ding', k.a + .3, { f: 1318 }); });
  return t => { hd(t); winIn(art, t, tW); hlUpd(lk, t, s.start + .5, 1e9);
    CARDS.forEach(k => { const q = P(t, k.a, .45); put(k.c, { x: (1 - eoBack(q)) * 520, op: cl(q * 3) }); k.c.style.visibility = q <= 0 ? 'hidden' : 'visible'; k.ln.setAttribute('stroke-dashoffset', (k.L * (1 - eo(P(t, k.a, .5)))).toFixed(1)); k.fx(t, k.a + .4, .5); }); };
});

ORIG.cta = ORIG.cta;
ctaScene('cta', 'k1', 'envoie', 'Le skill et ses 5 skills');
