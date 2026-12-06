/* ===== reel n°6 v5 « Mon site tourne à 0 € » (6/12/2026, retours de Hari : voix Zubenelgenubi, images entières, deux fenêtres,
   seulement des interfaces où l'on clique, écrit, déplace la souris).
   Vrai : les pages du site Reflex IA (captures du build local du 27/11/2026, 1 280 px ramenés à 1 000 px, positions des liens dans pages.json),
   les chartes « océan » et « forêt » (builds de démonstration), les noms de fichiers du dépôt, 132 articles dans src/content/blog.
   Reconstitué : Claude Code, GitHub, Cloudflare Pages, Instagram, onglets des autres solutions (étiquetés « Reconstitution » / « Illustration »). ===== */
OUV.pillY = 1330;
const C6 = { ouverture: '#6C5CE7', compare: '#E5383B', pieces: '#3B8BD4', code: '#E5A800', pages: '#19A974', charte: '#E84393', masse: '#19A974' };
Object.assign(ORIG, { ouverture: ['#F1EFFD', 'rgba(108,92,231,.13)', 'rgba(229,56,100,.07)'], compare: ['#F3F1FA', 'rgba(229,56,59,.10)', 'rgba(108,92,231,.07)'], pieces: ['#E8F3FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'],
  code: ['#FFF8E1', 'rgba(229,168,0,.16)', 'rgba(59,139,212,.08)'], pages: ['#ECFAF9', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], charte: ['#FBF1ED', 'rgba(232,67,147,.12)', 'rgba(255,193,7,.12)'], masse: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(108,92,231,.07)'] });
const MONO = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace", K6 = 0.78125;   /* 1 px CSS de la page (1 280 px) = 0,78125 px à l'écran (1 000 px) */
const labs = (root, list) => swap(root, 'lbl', list.map(([html, a]) => ({ html, a })), 40, LAB_Y, 1000, LAB_H);
const box = (p, x, y, w, h, css = '') => { const e = mk(p, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, h); e.style.cssText += ';' + css; return e; };
const pic = (p, src, x, y, w, h, css = '') => { const b = box(p, x, y, w, h, 'overflow:hidden;border-radius:8px;background:#fff;' + css); const i = img(b, src); i.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain'; return b; };
const showAt = (e, t, a) => { const p = P(t, a, .25); e.style.opacity = cl(p * 3); e.style.transform = `translateX(${(1 - eo(p)) * 26}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };
/* page du site : image pleine largeur (1 000 px) dans un cadre ; upd(sy) fait défiler */
function page6(parent, src, H, y = 0, vh = 870) { const b = box(parent, 0, y, CW, vh, 'overflow:hidden;background:#fff'); const im = img(b, src); im.style.cssText += `;position:absolute;left:0;top:0;width:${CW}px;height:${H}px`; return { b, upd: sy => { im.style.transform = `translateY(${(-Math.max(0, Math.min(H - vh, sy))).toFixed(1)}px)`; } }; }
/* barre d'adresse (on y tape une URL) */
function urlBar(parent, w = 968) { const u = box(parent, 16, 8, w, 46, 'z-index:5;border-radius:23px;background:#F1F0F6;border:2px solid #E4E2EE'); const t = ui(u, '', 22, 0, w - 44, 46, 'font:600 23px/1 var(--font);color:#3D3D52;white-space:nowrap'); return { u, t }; }
/* terminal Claude Code (reconstitution) */
function term(p, x, y, w, h) {
  const T = box(p, x, y, w, h, 'background:#16161E;overflow:hidden');
  logoAt(T, 'claude', 20, 14, 36); ui(T, 'Claude Code', 66, 10, 400, 44, `font:700 25px/1 ${MONO};color:#F0EEE6;white-space:nowrap`);
  box(T, 0, 62, w, 2, 'background:#2C2C3A');
  const line = (y, html, col = '#E6E6F0', fs = 28) => ui(T, html, 24, y, w - 48, 46, `font:600 ${fs}px/1.2 ${MONO};color:${col};white-space:pre`);
  return { T, line };
}
const OK = s => `<span style="color:#5BD68F">${s}</span>`, BL = s => `<span style="color:#9AD1FF">${s}</span>`;
/* encart qui glisse depuis le bas (par-dessus une zone d'image, jamais sur du texte) */
function encart(parent, x, y, w, h, html, sub, bg = '#0F1020') {
  const e = box(parent, x, y, w, h, `z-index:40;border-radius:26px;background:${bg};box-shadow:0 18px 44px rgba(0,0,0,.35)`);
  ui(e, html, 0, sub ? 10 : 0, w, sub ? h * .58 : h, 'justify-content:center;font:900 46px/1 var(--font);color:#fff;white-space:nowrap');
  if (sub) ui(e, sub, 0, h * .6, w, h * .32, 'justify-content:center;font:700 24px/1 var(--font);color:#C9C8D8;white-space:nowrap');
  return (t, a, out = 1e9) => { const p = P(t, a, .45), q = P(t, out, .3); e.style.opacity = cl(p * 3) * (1 - q); e.style.transform = `translateY(${(1 - eoBack(p)) * 120}px) scale(${.85 + .15 * eoBack(p)})`; e.style.visibility = p <= 0 || q >= 1 ? 'hidden' : 'visible'; };
}
/* carte « Outils » */
const OUT6 = 'GitHub garde le code, Cloudflare le met en ligne, Astro crée les pages, Claude Code pilote.';
function outils6(root, s, color) {
  const card = box(root, 40, 1404, 1000, 136, 'z-index:22;border-radius:30px;background:rgba(255,255,255,.97);box-shadow:0 18px 44px rgba(20,15,50,.18)');
  const tiles = [['github', 'GitHub'], ['cloudflare', 'Cloudflare'], ['astro', 'Astro'], ['claude', 'Claude Code']].map(([lg, n], i) => { const tl = box(card, 12 + i * 88, 12, 84, 112); logoAt(tl, lg, 14, 4, 56); ui(tl, n, -14, 72, 112, 30, 'justify-content:center;font:800 15px/1 var(--font);white-space:nowrap'); return tl; });
  ui(card, `<span><b style="color:${color}">Outils :</b> ${OUT6}</span>`, 372, 8, 530, 120, 'display:flex;align-items:center;font:700 24px/1.25 var(--font);white-space:normal');
  const a = s.start + .35; ev('pop', a, { amp: .35 });
  return t => { const q = P(t, a, .45); card.style.opacity = cl(q * 3); card.style.transform = `translateY(${(1 - eoBack(q)) * 60}px)`; card.style.visibility = q <= 0 ? 'hidden' : 'visible'; tiles.forEach((tl, i) => { tl.style.transform = `scale(${.4 + .6 * eoBack(P(t, a + .12 + i * .08, .4))})`; }); };
}
const OUTC = ['Outils :', 'GitHub', 'Cloudflare', 'Astro', 'Claude Code', OUT6];

/* ----- 0 — ouverture : la couverture en calques (o0) ----- */
scene('intro', [], introCover);

/* ----- 1 — le site : comparatifs filtrés par type d'outil, puis un article (vraies pages, clics) ; « mise en ligne : 0 € » ----- */
scene('ouverture', ['Simples · fiables · efficaces', 'Mise en ligne : 0 €', 'hors nom de domaine et abonnement Claude'], (root, m) => {
  const o1 = S(m, 'o1'), o2 = S(m, 'o2'), hd = labs(root, [['Simples · fiables · efficaces', o1.start - .1], ['Mise en ligne : 0 €', o2.start - .1]]);
  const A = app4(root, { tab: 'reflex-ia.com/comparatifs/', speed: null, bg: '#fff', tag: 'Capture réelle' }), st = A.st;
  const F0 = page6(st, 'assets/pc/comparatifs-f0.jpg', 2031), F1 = page6(st, 'assets/pc/comparatifs-f1.jpg', 973), F2 = page6(st, 'assets/pc/comparatifs-f2.jpg', 2031), AR = page6(st, 'assets/pc/article.jpg', 5000);
  const chip = (x, y, w, h) => ({ x: (x + w / 2) * K6, y: (y + h / 2) * K6 }), cIMG = chip(1043, 296, 122, 33), cAUT = chip(189, 296, 187, 33), cCard = chip(72, 507, 363, 288);
  const ring = box(st, 72 * K6 - 8, 507 * K6 - 8, 363 * K6 + 16, 288 * K6 + 16, 'z-index:6;border-radius:18px;border:6px solid #6C5CE7;box-shadow:0 0 0 6px rgba(255,255,255,.7),0 18px 40px rgba(20,15,50,.3)');
  const a = o1.start, t1 = a + .45, t2 = Math.min(a + 1.5, o2.start - 1.6), t3 = Math.min(a + 2.5, o2.start - .9), t4 = o2.start - .2;
  const cur = makeCursor(st, [{ t: m.start, x: 700, y: 600 }, { t: t1, x: cIMG.x, y: cIMG.y }, { t: t2, x: cCard.x + 60, y: cCard.y }, { t: t3, x: cAUT.x, y: cAUT.y }, { t: t4, x: cCard.x, y: cCard.y }, { t: m.end, x: 640, y: 520 }]);
  const clk = makeClicks(st, cur, [t1, t3, t4]);
  const enc = encart(root, 190, 1150, 700, 150, 'Mise en ligne : 0 €', 'hors nom de domaine et abonnement Claude'), tZ = wt(o2, 'zéro') - .15;
  [t1, t3, t4].forEach(x => ev('pop', x, { amp: .4 })); ev('whoosh', t4 + .05, { dur: .4 }); ev('pop', tZ, { amp: .5 }); ev('ding', tZ + .3, { f: 1568 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    const ph = t < t1 + .05 ? 0 : t < t3 + .05 ? 1 : t < t4 + .05 ? 2 : 3; [F0, F1, F2, AR].forEach((p, i) => p.b.style.display = ph === i ? 'block' : 'none');
    A.tab.textContent = ph < 3 ? 'reflex-ia.com/comparatifs/' : 'reflex-ia.com/blog/…';
    F0.upd(0); F1.upd(0); F2.upd(0); AR.upd(valAt([{ t: t4, v: 0 }, { t: t4 + .3, v: 0 }, { t: m.end, v: 900 }], t));
    const rp = P(t, t2 - .1, .3); ring.style.opacity = (ph === 1 || ph === 2) && t >= t2 - .1 ? cl(rp * 3) : 0; ring.style.transform = `scale(${1.08 - .08 * eoBack(rp)})`;
    enc(t, tZ); cur.upd(t, 1); clk(t); };
});

/* ----- 2 — d'autres moyens, mais plus vite : on ferme les onglets des autres solutions, reste le site ----- */
scene('compare', ['D\'autres moyens, mais plus vite', 'Plus rapide avec mon système'], (root, m) => {
  const v1 = S(m, 'v1'), hd = labs(root, [['D\'autres moyens, mais plus vite', v1.start - .1]]);
  const A = app4(root, { tab: 'Navigateur', speed: null, bg: '#fff' }), st = A.st;
  const TABS = ['Page à la main', 'Wix', 'WordPress', 'reflex-ia.com'], TW = 236;
  const tabs = TABS.map((n, i) => { const tb = box(st, 12 + i * (TW + 8), 8, TW, 54, `z-index:4;border-radius:14px 14px 0 0;background:${i === 3 ? '#fff' : '#E4E2EE'};border:2px solid #D9D6E5`); ui(tb, n, 16, 0, TW - 60, 54, 'font:700 22px/1 var(--font);white-space:nowrap');
    if (i < 3) { const x = box(tb, TW - 46, 11, 30, 30, 'border-radius:50%;background:#CFCBE0'); ui(x, '×', 0, -3, 30, 30, 'justify-content:center;font:800 26px/1 var(--font);color:#3D3D52'); } return tb; });
  /* contenu générique des autres onglets (gris, sans affirmation) puis la vraie page d'accueil */
  const sk = box(st, 0, 62, CW, A.VH - 62, 'background:#F4F3F8'); [[40, 40, 600, 40], [40, 110, 900, 24], [40, 150, 820, 24], [40, 220, 440, 300], [520, 220, 440, 300], [40, 560, 920, 24], [40, 600, 760, 24]].forEach(([x, y, w, h]) => box(sk, x, y, w, h, 'border-radius:12px;background:#E4E2EE'));
  const H = page6(st, 'assets/pc/home.jpg', 2481, 62, A.VH - 62);
  const tC = [0, 1, 2].map(i => v1.start + .5 + i * Math.min(.9, (wt(v1, 'vite') - v1.start - .8) / 3)), xC = i => 12 + i * (TW + 8) + TW - 31;
  const cur = makeCursor(st, [{ t: m.start, x: 700, y: 500 }, ...tC.flatMap((a, i) => [{ t: a - .25, x: xC(0), y: 34 }, { t: a + .1, x: xC(0), y: 34 }]), { t: m.end, x: 600, y: 520 }]);
  const clk = makeClicks(st, cur, tC); const enc = encart(root, 170, 1170, 740, 130, 'Plus rapide avec mon système', null, '#19A974'), tV = wt(v1, 'vite') - .2;
  tC.forEach(a => { ev('pop', a, { amp: .4 }); ev('whoosh', a + .05, { dur: .25, amp: .3 }); }); ev('ding', tV + .3, { f: 1568 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    const closed = tC.filter(a => t >= a + .12).length;
    tabs.forEach((tb, i) => { const sh = [0, 1, 2].filter(j => j < i).reduce((q, j) => q + io(P(t, tC[j] + .15, .25)), 0); const v = i < 3 ? 1 - P(t, tC[i] + .02, .12) : 1;
      tb.style.opacity = v; tb.style.display = v <= 0 ? 'none' : 'block'; tb.style.transform = `translateX(${-sh * (TW + 8)}px)`; });
    const home = closed >= 3; sk.style.display = home ? 'none' : 'block'; H.b.style.display = home ? 'block' : 'none'; H.upd(valAt([{ t: tC[2], v: 0 }, { t: m.end, v: 500 }], t));
    A.tab.textContent = home ? 'reflex-ia.com' : TABS[Math.min(2, closed)];
    enc(t, tV); cur.upd(t, 1); clk(t); };
});

/* ----- 3 — le stack minimum : A = GitHub, puis Cloudflare Pages, puis les pages créées ; B = Claude Code qui pilote ----- */
const FILES = ['AGENT', 'AUTOMATION', 'CONTENT', 'functions', 'public', 'scripts', 'src', 'astro.config.mjs', 'package.json'];
scene('pieces', ['Le stack minimum', 'GitHub héberge le code', 'Cloudflare gère les évolutions', 'Astro crée les pages', ...OUTC], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), s3 = S(m, 's3'), s4 = S(m, 's4');
  const hd = labs(root, [['Le stack minimum', s1.start - .1], ['GitHub héberge le code', s2.start - .1], ['Cloudflare gère les évolutions', s3.start - .1], ['Astro crée les pages', s4.start - .1]]), od = outils6(root, s1, C6.pieces);
  const D = duo4(root, { tabA: 'github.com', tabB: 'Terminal', tagA: 'Reconstitution', bgB: '#16161E' }), A = D.A, B = D.B;
  /* A1 : dépôt GitHub (noms de fichiers réels) */
  const G = box(A.st, 0, 0, CW, D.VHA, 'background:#fff'); logoAt(G, 'github', 20, 12, 44); ui(G, 'harimalal / reflex-ia', 78, 8, 500, 52, 'font:800 27px/1 var(--font);white-space:nowrap');
  pill(G, 'main', 780, 12, 100, 42, '#EAF2FF', 22);
  const rows = FILES.map((f, i) => { const r = box(G, 20, 70 + i * 38, 960, 36, `border-radius:8px;background:${i % 2 ? '#fff' : '#F6F8FA'}`); ui(r, (f.includes('.') ? '' : '▸ ') + f, 16, 0, 600, 36, `font:600 22px/1 ${MONO};color:#24292F;white-space:nowrap`); return r; });
  const blog = box(G, 20, 70 + 6 * 38, 960, 36, 'border-radius:8px;background:#DDF4FF;border:2px solid #54AEFF'); ui(blog, 'src / content / blog · 132 articles', 16, 0, 900, 36, `font:700 22px/1 ${MONO};color:#0969DA;white-space:nowrap`);
  /* A2 : Cloudflare Pages (reconstitution, sans chiffre inventé) */
  const CF = box(A.st, 0, 0, CW, D.VHA, 'background:#fff'); logoAt(CF, 'cloudflare', 20, 10, 54); ui(CF, 'Pages · reflex-ia', 88, 8, 500, 56, 'font:800 28px/1 var(--font);white-space:nowrap');
  const dep = box(CF, 20, 86, 960, 96, 'border-radius:16px;border:2px solid #E4E2EE;background:#FAFAFC'); ui(dep, 'Production · branche main', 24, 0, 520, 96, 'font:700 26px/1 var(--font);white-space:nowrap');
  const st1 = ui(dep, 'En cours…', 600, 0, 330, 96, 'justify-content:flex-end;font:800 26px/1 var(--font);color:#E5A800;white-space:nowrap');
  const btn = ui(CF, 'Voir le site', 720, 206, 260, 64, 'justify-content:center;border-radius:14px;background:#F38020;font:800 26px/1 var(--font);color:#fff;white-space:nowrap');
  const live = page6(CF, 'assets/pc/home.jpg', 2481, 290, D.VHA - 290);
  /* A3 : Astro crée les pages : six vraies pages, entières */
  const PG = [['home', 2481], ['article', 5000], ['comparatifs', 3281], ['guides', 2928], ['systemes', 777], ['base-news', 1039]];
  const AS = box(A.st, 0, 0, CW, D.VHA, 'background:#F4F3F8'); let xx = 14; const PH = 262;
  const thumbs = PG.map(([k, h]) => { const w = Math.round(1000 / h * PH), th = pic(AS, `assets/pc/${k}.jpg`, xx, 74, w, PH, 'box-shadow:0 6px 18px rgba(20,15,50,.16)'); xx += w + 12; return th; });
  /* B : Claude Code */
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const pr = line(78, '', '#F0EEE6', 28), L = [[BL('●') + ' git push origin main', s2.start], [OK('✓') + ' Code envoyé sur GitHub', wt(s2, 'code') - .1], [BL('●') + ' Cloudflare : mise en ligne lancée', s3.start + .1], [OK('✓') + ' En ligne', wt(s3, 'ligne') - .1], [BL('●') + ' astro build : pages depuis les articles', s4.start]].map(([h, a], i) => ({ e: line(130 + i * 46, h), a }));
  const tT = s1.start + .2, tTe = Math.min(tT + 1.3, s2.start - .2), tSrc = s2.start + .6, tBtn = wt(s3, 'ligne') + .1;
  const cur = makeCursor(A.st, [{ t: m.start, x: 700, y: 360 }, { t: tSrc, x: 300, y: 70 + 6 * 38 + 18 }, { t: s3.start, x: 600, y: 300 }, { t: tBtn - .3, x: 850, y: 238 }, { t: tBtn + .2, x: 850, y: 238 }, { t: m.end, x: 600, y: 300 }]);
  const clk = makeClicks(A.st, cur, [tSrc, tBtn]);
  ticks(tT, 10, 2500); L.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); ev('pop', tSrc, { amp: .4 }); ev('pop', tBtn, { amp: .4 }); ev('ding', wt(s3, 'ligne'), { f: 1568 }); thumbs.forEach((_, i) => ev('pop', s4.start + .3 + i * .22, { amp: .25 }));
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const ph = t < s3.start ? 0 : t < s4.start ? 1 : 2; G.style.display = ph === 0 ? 'block' : 'none'; CF.style.display = ph === 1 ? 'block' : 'none'; AS.style.display = ph === 2 ? 'block' : 'none';
    A.tab.textContent = ph === 0 ? 'github.com' : ph === 1 ? 'dash.cloudflare.com' : 'astro build';
    rows.forEach((r, i) => app(r, t, m.start + .1 + i * .05, 10)); blog.style.opacity = t >= tSrc ? cl(P(t, tSrc, .2) * 3) : 0; rows[6].style.visibility = t >= tSrc ? 'hidden' : 'visible';
    const ok = t >= wt(s3, 'ligne') - .1; st1.textContent = ok ? 'Succès' : 'En cours…'; st1.style.color = ok ? '#19A974' : '#E5A800'; btn.style.transform = `scale(${1 - .06 * Math.sin(Math.PI * P(t, tBtn - .05, .2))})`;
    live.b.style.opacity = cl(P(t, tBtn + .1, .3) * 3); live.upd(valAt([{ t: tBtn, v: 0 }, { t: s4.start, v: 300 }], t));
    thumbs.forEach((th, i) => { const p = P(t, s4.start + .3 + i * .22, .3); th.style.opacity = cl(p * 3); th.style.transform = `translateY(${(1 - eoBack(p)) * 60}px)`; });
    typeIn(pr, '> Mets le site en ligne', t, tT, tTe); L.forEach(({ e, a }) => showAt(e, t, a)); cur.upd(t, 1); clk(t); };
});

/* ----- 4 — Claude Code pilote : je lui parle normalement (illustration) ----- */
scene('code', ['Claude Code pilote tout', '0 ligne de code tapée'], (root, m) => {
  const n1 = S(m, 'n1'), hd = labs(root, [['Claude Code pilote tout', n1.start - .1]]);
  const D = duo4(root, { tabA: 'reflex-ia.com', tabB: 'Terminal', tagA: 'Build de démonstration', tagB: 'Illustration', bgB: '#16161E' }), A = D.A, B = D.B;
  const H0 = page6(A.st, 'assets/pc/base-home.jpg', 1875, 0, D.VHA), H1 = page6(A.st, 'assets/pc/ocean-home.jpg', 1875, 0, D.VHA);
  const { T, line } = term(B.st, 0, 0, CW, D.VHB);
  const inp = box(T, 20, 78, 960, 100, 'border-radius:18px;border:2px solid #3A3A4C;background:#1F1F2A'), txt = ui(inp, '', 20, 0, 920, 100, `align-items:center;display:flex;font:600 28px/1.3 ${MONO};color:#F0EEE6;white-space:normal`);
  const MSG = 'Passe la charte du site en bleu océan, et mets-le en ligne';
  const L = [[OK('✓') + ' Couleurs changées dans tout le site', .45], [OK('✓') + ' Site vérifié avant la mise en ligne', .62], [OK('✓') + ' En ligne sur Cloudflare', .78]];
  const els = L.map(([h], i) => line(196 + i * 52, h)), tT = n1.start + .2, tTe = tT + Math.min(2.0, (n1.end - n1.start) * .3), tSend = tTe + .2;
  const tL = L.map(([, f]) => n1.start + (n1.end - n1.start) * f), tW = tL[0];
  const cur = makeCursor(B.st, [{ t: m.start, x: 700, y: 300 }, { t: tT - .1, x: 500, y: 128 }, { t: tTe, x: 500, y: 128 }, { t: tSend, x: 940, y: 128 }, { t: m.end, x: 800, y: 330 }]);
  const clk = makeClicks(B.st, cur, [tT - .05, tSend]); const enc = encart(root, 210, 700, 660, 130, '0 ligne de code tapée', null, '#E5A800'), tZ = wt(n1, 'ligne') - .2;
  ticks(tT, 14, 2500); ev('pop', tSend, { amp: .45 }); ev('whoosh', tSend + .05, { dur: .3 }); tL.forEach(a => ev('ding', a, { f: 1318 })); ev('whoosh', tW, { dur: .5 }); ev('pop', tZ, { amp: .5 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const sw = io(P(t, tW, .7)); H1.b.style.clipPath = `inset(0 ${(100 - 100 * sw).toFixed(1)}% 0 0)`; const sy = valAt([{ t: m.start, v: 0 }, { t: m.end, v: 380 }], t); H0.upd(sy); H1.upd(sy);
    typeIn(txt, MSG, t, tT, tTe); els.forEach((e, i) => showAt(e, t, tL[i])); enc(t, tZ); cur.upd(t, 1); clk(t); };
});

/* ----- 5 — les pages obtenues : on navigue dans le vrai site (clics dans le menu, URL tapées) ----- */
scene('pages', ['Accueil', 'Articles', 'Comparatifs', 'Rubriques', 'Page de vente', 'Formulaire newsletter'], (root, m) => {
  const g = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'].map(id => S(m, id)), NAMES = ['Accueil', 'Articles', 'Comparatifs', 'Rubriques', 'Page de vente', 'Formulaire newsletter'];
  const hd = labs(root, NAMES.map((n, i) => [n, g[i].start - .1]));
  const A = app4(root, { tab: 'reflex-ia.com', speed: null, bg: '#fff', tag: 'Capture réelle' }), st = A.st, U = urlBar(st);
  const P6 = [['home', 2481], ['article', 5000], ['comparatifs', 3281], ['guides', 2928], ['systemes', 777], ['base-news', 1039]].map(([k, h]) => page6(st, `assets/pc/${k}.jpg`, h, 62, A.VH - 62));
  const URLS = ['reflex-ia.com', 'reflex-ia.com/blog/combien-coute-openclaw…', 'reflex-ia.com/comparatifs/', 'reflex-ia.com/guides/', 'reflex-ia.com/systemes/', 'reflex-ia.com/newsletter'];
  /* moments de clic (un par phrase) et positions (pages.json, en px CSS → écran) */
  const tc = g.map((s, i) => i === 0 ? s.start : s.start - .25);
  const homeScroll = 1100, cardY = 62 + 1453 * K6 / K6 * 0 + (1860 + 162) * K6 - homeScroll, cardX = (105 + 128) * K6;
  const navC = { x: (214 + 38) * K6, y: 62 + 30 * K6 }, navG = { x: (398 + 22) * K6, y: 62 + 30 * K6 };
  const cur = makeCursor(st, [{ t: m.start, x: 700, y: 600 }, { t: tc[1] - .4, x: cardX, y: cardY }, { t: tc[1] + .1, x: cardX, y: cardY }, { t: tc[2] - .3, x: navC.x, y: navC.y }, { t: tc[2] + .1, x: navC.x, y: navC.y }, { t: tc[3] - .3, x: navG.x, y: navG.y }, { t: tc[3] + .1, x: navG.x, y: navG.y },
    { t: tc[4] - .3, x: 400, y: 31 }, { t: tc[4] + .1, x: 400, y: 31 }, { t: tc[5] - .3, x: 400, y: 31 }, { t: tc[5] + .1, x: 400, y: 31 }, { t: m.end, x: 560, y: 600 }]);
  const clk = makeClicks(st, cur, tc.slice(1)); tc.slice(1).forEach(a => { ev('pop', a, { amp: .4 }); ev('whoosh', a + .1, { dur: .3, amp: .3 }); }); ticks(tc[4] + .1, 6, 2500); ticks(tc[5] + .1, 6, 2500);
  const LIM = [homeScroll, 1500, 1400, 1300, 0, 200];
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    let k = 0; tc.forEach((a, i) => { if (t >= a + .12) k = i; }); P6.forEach((p, i) => p.b.style.display = i === k ? 'block' : 'none');
    const a = tc[k] + .12, b = k < 5 ? tc[k + 1] : m.end; P6[k].upd(lerp(0, LIM[k], k === 0 ? io(P(t, a + .3, Math.max(.5, b - a - .8))) : P(t, a + .3, Math.max(.5, b - a - .3))));
    if (k >= 4) typeIn(U.t, URLS[k], t, tc[k] + .1, tc[k] + .7); else U.t.textContent = URLS[k];
    U.u.style.borderColor = k >= 4 && t < tc[k] + .9 ? '#6C5CE7' : '#E4E2EE'; A.tab.textContent = 'reflex-ia.com'; cur.upd(t, 1); clk(t); };
});

/* ----- 6 — la charte : une seule demande (B), toute la page change puis toutes les pages (A, builds de démonstration) ----- */
scene('charte', ['Une charte, une seule fois', 'Toutes les pages suivent', ...OUTC], (root, m) => {
  const c1 = S(m, 'c1'), c2 = S(m, 'c2'), hd = labs(root, [['Une charte, une seule fois', c1.start - .1], ['Toutes les pages suivent', c2.start - .1]]), od = outils6(root, c1, C6.charte);
  const D = duo4(root, { tabA: 'reflex-ia.com', tabB: 'Terminal', tagA: 'Build de démonstration', bgB: '#16161E' }), A = D.A, B = D.B;
  const H0 = page6(A.st, 'assets/pc/base-home.jpg', 1875, 0, D.VHA), H1 = page6(A.st, 'assets/pc/ocean-home.jpg', 1875, 0, D.VHA);
  const GR = box(A.st, 0, 0, CW, D.VHA, 'background:#F4F3F8'), TH = 290, KS = [['home', 1875], ['article', 1875], ['news', 1039], ['systemes', 777]];
  const mkRow = th => { let x = 12; return KS.map(([k, h]) => { const w = Math.round(1000 / h * TH), e = pic(GR, `assets/pc/${th}-${k}.jpg`, x, 60, w, TH, 'box-shadow:0 6px 18px rgba(20,15,50,.16)'); x += w + 10; return e; }); };
  const RB = mkRow('ocean'), RF = mkRow('foret'); ui(GR, 'Accueil · Article · Newsletter · Page de vente', 16, 8, 960, 46, 'font:800 25px/1 var(--font);white-space:nowrap');
  const { T, line } = term(B.st, 0, 0, CW, D.VHB), pr = line(78, '', '#F0EEE6', 28);
  const L = [[BL('●') + ' Charte remplacée une seule fois', wt(c1, 'seule') - .1], [OK('✓') + ' Toutes les pages suivent', c2.start + .2], [BL('●') + ' Variante forêt', c2.start + (c2.end - c2.start) * .6]].map(([h, a], i) => ({ e: line(140 + i * 52, h), a }));
  const tT = c1.start + .1, tTe = Math.min(tT + 1.3, wt(c1, 'seule') - .3), tW = wt(c1, 'seule') - .05, tF = L[2].a + .1;
  const cur = makeCursor(B.st, [{ t: m.start, x: 700, y: 300 }, { t: tT - .1, x: 300, y: 100 }, { t: tTe + .1, x: 940, y: 100 }, { t: m.end, x: 800, y: 300 }]); const clk = makeClicks(B.st, cur, [tT - .05, tTe + .1]);
  ticks(tT, 10, 2500); ev('whoosh', tW, { dur: .5 }); ev('ding', tW + .4, { f: 1568 }); ev('whoosh', c2.start, { dur: .4 }); ev('whoosh', tF, { dur: .5 }); L.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 }));
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const grid = t >= c2.start; H0.b.style.display = H1.b.style.display = grid ? 'none' : 'block'; GR.style.display = grid ? 'block' : 'none';
    const sw = io(P(t, tW, .7)); H1.b.style.clipPath = `inset(0 ${(100 - 100 * sw).toFixed(1)}% 0 0)`; const sy = valAt([{ t: m.start, v: 0 }, { t: c2.start, v: 260 }], t); H0.upd(sy); H1.upd(sy);
    const fw = io(P(t, tF, .7)); RB.forEach((e, i) => { const p = P(t, c2.start + .05 + i * .1, .3); e.style.opacity = cl(p * 3); e.style.transform = `scale(${.8 + .2 * eoBack(p)})`; }); RF.forEach(e => { e.style.clipPath = `inset(0 ${(100 - 100 * fw).toFixed(1)}% 0 0)`; e.style.opacity = fw > 0 ? 1 : 0; });
    typeIn(pr, '> Passe la charte en bleu océan', t, tT, tTe); L.forEach(({ e, a }) => showAt(e, t, a)); cur.upd(t, 1); clk(t); };
});

/* ----- 7 — tous les articles en une demande (illustration) ; rien ne casse : le build vérifie avant la mise en ligne ----- */
const BLOGF = ['article_alternatives_claude_2026', 'blog_2026-05-15_automatiser-avec-make-et-ia', 'blog_2026-07-26_clay-n8n-pipeline-automatique', 'blog_2026-08-03_notion-ai-vs-coda-ai-vs-craft-comparatif-2026', 'blog_2026-08-08_jasper-brand-voice-configuration-equipe',
  'blog_2026-08-12_taskade-freelances-organiser-clients', 'blog_2026-08-16_writesonic-ecommerce-fiches-produits-masse', 'blog_2026-09-14_notion-ai-proposition-commerciale-pandadoc-2026', 'blog_2026-09-19_generer-fiches-produits-shopify-make-2026', 'blog_2026-09-23_runway-vs-kling-vs-veo3-generation-video-ia',
  'blog_2026-09-30_automatiser-suivi-candidatures-rh-make-notion-2026', 'blog_2026-10-04_notebooklm-gemini-notebook-avis-prix-limites-2026', 'compare_2026-08-05_seo-recherche-ia-2026', 'compare_2026-08-15_gemini-claude-gpt5-llm-2026', 'compare_2026-10-01_app-builders-ia-lovable-bolt-replit-2026'];
scene('masse', ['Tous les articles', 'Une seule demande', 'Sans que rien ne casse', '132 articles', ...OUTC], (root, m) => {
  const m1 = S(m, 'm1'), m2 = S(m, 'm2'), m3 = S(m, 'm3'), hd = labs(root, [['Tous les articles', m1.start - .1], ['Une seule demande', m2.start - .1], ['Sans que rien ne casse', m3.start - .1]]), od = outils6(root, m1, C6.masse);
  const D = duo4(root, { tabA: 'src/content/blog', tabB: 'Terminal', tagA: 'Illustration', bgB: '#16161E' }), A = D.A, B = D.B;
  const head = box(A.st, 0, 0, CW, 56, 'background:#F6F8FA;z-index:3'); ui(head, 'src / content / blog', 20, 0, 600, 56, `font:800 25px/1 ${MONO};white-space:nowrap`); const cnt = pill(head, '132 articles', 760, 8, 220, 40, '#0F1020', 22); cnt.style.color = '#fff';
  const list = box(A.st, 0, 56, CW, D.VHA - 56, 'overflow:hidden'), body = box(list, 0, 0, CW, BLOGF.length * 2 * 44);
  const rows = [...BLOGF, ...BLOGF].map((f, i) => { const r = box(body, 12, i * 44, 976, 40, 'border-radius:8px;background:#fff;border:1px solid #EEE'); const n = ui(r, f + '.md', 16, 0, 880, 40, `font:600 20px/1 ${MONO};color:#24292F;white-space:nowrap`); const ck = tickBadge(r, 940, 6, 28); return { r, ck }; });
  const { T, line } = term(B.st, 0, 0, CW, D.VHB), pr = line(78, '', '#F0EEE6', 28);
  const L = [[BL('●') + ' Optimise les 132 articles', m2.start + .2], [BL('●') + ' npm run build', m3.start], [OK('✓') + ' Liens vérifiés', wt(m3, 'casse')], [OK('✓') + ' Champs vérifiés', wt(m3, 'vérifie') - .1], [OK('✓') + ' Build vert, mise en ligne', wt(m3, 'ligne') - .3]].map(([h, a], i) => ({ e: line(124 + i * 46, h), a }));
  const tT = m1.start + .2, tTe = Math.min(tT + 1.2, m2.start - .2), tW0 = m2.start + .3, tW1 = m3.start + .2;
  const cur = makeCursor(B.st, [{ t: m.start, x: 700, y: 300 }, { t: tT - .1, x: 300, y: 100 }, { t: tTe + .1, x: 940, y: 100 }, { t: m.end, x: 800, y: 320 }]); const clk = makeClicks(B.st, cur, [tT - .05, tTe + .1]);
  ticks(tT, 9, 2500); L.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); for (let k = 0; k < 12; k++) ev('tick', tW0 + k * (tW1 - tW0) / 12, { f: 2900, amp: .22 }); ev('ding', L[4].a + .2, { f: 1760 });
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05); winIn(B.W.wd, t, m.start + .1);
    const sy = valAt([{ t: m.start, v: 0 }, { t: tW0, v: 0 }, { t: m.end, v: BLOGF.length * 44 }], t); body.style.transform = `translateY(${-sy}px)`;
    rows.forEach(({ r, ck }, i) => { const a = tW0 + (i / rows.length) * (tW1 - tW0) * 1.6; const on = t >= a; r.style.background = on ? '#E6F7EE' : '#fff'; ck.style.opacity = on ? 1 : 0; ck.style.transform = `scale(${on ? .5 + .5 * eoBack(P(t, a, .25)) : .5})`; });
    typeIn(pr, '> Optimise tous les articles', t, tT, tTe); L.forEach(({ e, a }) => showAt(e, t, a)); cur.upd(t, 1); clk(t); };
});

/* ----- 8 — appel : on tape « site » dans les commentaires (Instagram, reconstitution) ----- */
scene('cta', ['Commente « site »', 'Tu veux le même système ?', 'Publier'], (root, m) => {
  const k1 = S(m, 'k1'), hd = labs(root, [['Tu veux le même système ?', k1.start - .1], ['Commente « site »', wt(k1, 'commente') - .1]]);
  const A = app4(root, { tab: 'instagram.com', speed: null, bg: '#fff' }), st = A.st;
  const hdr = box(st, 0, 0, CW, 84); box(hdr, 24, 14, 56, 56, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(hdr, 'reflexia', 96, 0, 300, 84, 'font:800 28px/1 var(--font);white-space:nowrap'); logoAt(hdr, 'instagram', CW - 76, 18, 48);
  const cov = pic(st, 'out/couverture.png', 30, 96, 420, 747, 'box-shadow:0 8px 24px rgba(0,0,0,.2)');
  ui(st, 'Commentaires', 480, 96, 480, 50, 'font:800 28px/1 var(--font);white-space:nowrap');
  const mine = box(st, 480, 170, 500, 80, 'border-radius:18px;background:#F4F3F8'); box(mine, 14, 14, 52, 52, 'border-radius:50%;background:#6C5CE7'); ui(mine, '<b>toi</b>&nbsp; site', 80, 0, 400, 80, 'font:600 28px/1 var(--font);white-space:nowrap');
  const field = box(st, 480, 760, 500, 70, 'border-radius:35px;border:2px solid #DBDBDB'), ftx = ui(field, '', 24, 0, 330, 70, 'font:600 28px/1 var(--font);white-space:nowrap'), pub = ui(field, 'Publier', 360, 0, 120, 70, 'justify-content:center;font:800 26px/1 var(--font);color:#0095F6;white-space:nowrap');
  const tF = wt(k1, 'commente') - .2, tTy = tF + .3, tPub = tTy + .9;
  const cur = makeCursor(st, [{ t: m.start, x: 700, y: 500 }, { t: tF, x: 600, y: 795 }, { t: tTy + .5, x: 600, y: 795 }, { t: tPub, x: 920, y: 795 }, { t: m.end, x: 860, y: 600 }]);
  const clk = makeClicks(st, cur, [tF, tPub]); ev('pop', tF, { amp: .4 }); ticks(tTy, 4, 2500); ev('pop', tPub, { amp: .5 }); ev('ding', tPub + .15, { f: 1568 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05); typeIn(ftx, 'site', t, tTy, tTy + .5); if (t >= tPub + .1) ftx.textContent = ''; field.style.borderColor = t >= tF && t < tPub + .1 ? '#0095F6' : '#DBDBDB';
    app(mine, t, tPub + .1, 30); cov.style.transform = `scale(${1 + .015 * Math.sin(t * 1.5)})`; cur.upd(t, 1); clk(t); };
});
