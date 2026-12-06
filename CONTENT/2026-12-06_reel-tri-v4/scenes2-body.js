/* ===== reel n°2 v4 « Trier 511 vidéos YouTube avec Claude in Chrome » (6/12/2026, retour de Hari : même texte, même voix, visuels en enregistrement d'écran accéléré).
   La liste YouTube est la VRAIE (captures du playbook, 432 × 276 px, empilées et défilées) ; le curseur, le menu « Supprimer de À regarder plus tard », la barre de défilement,
   les compteurs et le panneau Claude in Chrome sont reconstitués au plus près. ===== */
OUV.pillY = 1330;
const C2 = { probleme: '#3B8BD4', hook: '#6C5CE7', criteres: '#E84393', extension: '#19A974', methode: '#E5A800', suppression: '#E5383B', resultat: '#19A974' };
Object.assign(ORIG, { probleme: ['#E8F3FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'], hook: ['#EEECFB', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'], criteres: ['#FDEFF4', 'rgba(232,67,147,.13)', 'rgba(108,92,231,.07)'],
  extension: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], methode: ['#FFF8E1', 'rgba(229,168,0,.16)', 'rgba(59,139,212,.08)'], suppression: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'], resultat: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(108,92,231,.07)'] });
const lab2 = (root, text, s) => swap(root, 'lbl', [{ html: text, a: s.start - .1 }], 40, LAB_Y, 1000, LAB_H);
/* carte « Outils » : l'outil, ce qu'il fait, pourquoi */
const OUT2 = 'Claude in Chrome : il trie ta liste dans ton onglet YouTube, sans mot de passe.';
function outils2(root, s, color) {
  const card = mk(root, 'abs', null); card.dataset.deco = ''; place(card, 40, 1404, 1000, 136); card.style.cssText += ';z-index:22;border-radius:30px;background:rgba(255,255,255,.97);box-shadow:0 18px 44px rgba(20,15,50,.18)';
  const tiles = [['chrome', 'Chrome'], ['claude', 'Claude']].map(([lg, name], i) => { const tl = mk(card, 'abs', null); tl.dataset.deco = ''; place(tl, 18 + i * 104, 10, 96, 116); logoAt(tl, lg, 14, 4, 68); ui(tl, name, -6, 80, 108, 30, 'justify-content:center;font:800 19px/1 var(--font);white-space:nowrap'); return tl; });
  ui(card, `<span><b style="color:${color}">Outils :</b> ${OUT2}</span>`, 250, 10, 640, 116, 'display:flex;align-items:center;font:700 27px/1.25 var(--font);white-space:normal');
  const a = s.start + .35; ev('pop', a, { amp: .35 });
  return t => { const q = P(t, a, .45); card.style.opacity = cl(q * 3); card.style.transform = `translateY(${(1 - eoBack(q)) * 60}px)`; card.style.visibility = q <= 0 ? 'hidden' : 'visible'; tiles.forEach((tl, i) => { const r = P(t, a + .15 + i * .1, .4); tl.style.transform = `scale(${.4 + .6 * eoBack(r)})`; }); };
}
/* la vraie liste YouTube : captures empilées, défilement vertical (sy), barre de défilement */
const CAPN = 16;
function yt2(parent, x, y, w) {
  const sc = w / 432, h = Math.round(276 * sc), box = mk(parent, 'abs', null); box.dataset.deco = ''; place(box, x, y, w, h); box.style.cssText += ';overflow:hidden;border-radius:14px;background:#fff;box-shadow:0 12px 30px rgba(20,15,50,.2)';
  const stack = mk(box, 'abs', null); stack.dataset.deco = ''; place(stack, 0, 0, w, h * CAPN);
  for (let i = 0; i < CAPN; i++) { const im = img(stack, `assets/captures/cap${String(i + 1).padStart(2, '0')}.jpg`); im.style.cssText += `;position:absolute;left:0;top:${i * h}px;width:${w}px;height:${h}px`; }
  const tr = mk(box, 'abs', null); tr.dataset.deco = ''; place(tr, w - 12, 0, 12, h); tr.style.background = 'rgba(0,0,0,.05)';
  const th = mk(tr, 'abs', null); th.dataset.deco = ''; place(th, 2, 0, 8, 34); th.style.cssText += ';border-radius:4px;background:rgba(0,0,0,.35)';
  return { box, stack, w, h, pitch: 66 * sc, upd: (sy, blur = 0) => { stack.style.transform = `translateY(${-sy}px)`; stack.style.filter = blur > .2 ? `blur(${blur.toFixed(1)}px)` : 'none'; th.style.top = (sy / (h * (CAPN - 1)) * (h - 34)).toFixed(1) + 'px'; } };
}
/* compteur : libellé + grand nombre */
function counter2(parent, x, y, w, h, label, color = INK) {
  const c = mk(parent, 'abs', null); c.dataset.deco = ''; place(c, x, y, w, h); c.style.cssText += ';border-radius:22px;background:#fff;border:2px solid #E4E2EE;box-shadow:0 10px 26px rgba(20,15,50,.12)';
  const num = ui(c, '0', 0, 10, w, h * .62, `justify-content:center;font:900 ${Math.round(h * .5)}px/1 var(--font);color:${color};letter-spacing:-.03em`);
  ui(c, label, 0, h * .66, w, h * .3, 'justify-content:center;font:700 25px/1 var(--font);color:#6A6B80;white-space:nowrap');
  return { c, num };
}
/* panneau Claude in Chrome (à droite du navigateur) */
function panel2(parent, x, y, w, h) {
  const p = mk(parent, 'abs', null); p.dataset.deco = ''; place(p, x, y, w, h); p.style.cssText += `;border-radius:20px;background:${CA.bg};border:2px solid ${CA.line};box-shadow:0 12px 30px rgba(20,15,50,.16);overflow:hidden`;
  logoAt(p, 'claude', 16, 14, 40); ui(p, 'Claude', 66, 12, 140, 44, `font:800 27px/1 var(--font);color:${CA.ink}`); ui(p, 'youtube.com', w - 176, 12, 160, 44, `justify-content:flex-end;font:600 22px/1 var(--font);color:${CA.mut};white-space:nowrap`);
  const hr = mk(p, 'abs', null); hr.dataset.deco = ''; place(hr, 0, 66, w, 2); hr.style.background = CA.line; return p;
}
/* petite zone défilante (fil d'activité) : item(y, h) ; upd(sy) masque ce qui sort du cadre */
function feed2(parent, x, y, w, h) {
  const clip = mk(parent, 'abs', null); clip.dataset.deco = ''; place(clip, x, y, w, h); clip.style.overflow = 'hidden';
  const body = mk(clip, 'abs', null); body.dataset.deco = ''; place(body, 0, 0, w, 3000); const items = [];
  return { item: (yy, hh) => { const e = mk(body, 'abs', null); e.dataset.deco = ''; place(e, 0, yy, w, hh); items.push({ e, yy, hh }); return e; },
    upd: sy => { body.style.transform = `translateY(${(-sy).toFixed(1)}px)`; items.forEach(({ e, yy, hh }) => { const top = yy - sy; e.style.display = (top + hh < 4 || top > h - 4) ? 'none' : 'block'; }); } };
}

/* ----- 0 — ouverture : la couverture en calques (t1, t2) ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : la liste « À regarder plus tard » qui n'en finit pas (vraie liste qui défile) ----- */
scene('probleme', ['Ta liste « À regarder plus tard »'], (root, m) => {
  const s = S(m, 'p1'), hd = lab2(root, 'Ta liste « À regarder plus tard »', s);
  const A = app4(root, { tab: 'youtube.com', bg: '#fff' }), WALL = [[16, 16], [512, 16], [16, 333], [512, 333], [16, 650], [512, 650]].map(([x, y]) => yt2(A.st, x, y, 472)), Y = WALL[0];
  const cur = makeCursor(A.st, [{ t: m.start + .4, x: 840, y: 520 }, { t: m.start + 1.6, x: 600, y: 360 }, { t: m.end - .3, x: 700, y: 600 }]);
  ev('whoosh', m.start + .2, { dur: .5 }); for (let k = 0; k < 6; k++) ev('tick', m.start + .6 + k * .5, { f: 2400, amp: .25 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    WALL.forEach((Yk, k) => { const sp = 5 + (k % 3) * 2.2 + k * .4; Yk.upd(valAt([{ t: m.start, v: k * Yk.h * 1.3 }, { t: m.end, v: k * Yk.h * 1.3 + Yk.h * sp }], t) % (Yk.h * 15), 2 + 2.4 * Math.sin(Math.PI * P(t, m.start, m.end - m.start))); });
    A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 20, z: 1.05 }]); cur.upd(t, 1); };
});

/* ----- 2 — la situation : 585 annoncées, 511 chargées ----- */
scene('hook', ['Ma liste : 585 annoncées'], (root, m) => {
  const h1 = S(m, 'h1'), h2 = S(m, 'h2'), hd = lab2(root, 'Ma liste : 585 annoncées', h1);
  const A = app4(root, { tab: 'youtube.com', bg: '#fff' }), Y = yt2(A.st, 16, 16, 640);
  const c1 = counter2(A.st, 676, 16, 308, 190, 'vidéos annoncées', INK), c2 = counter2(A.st, 676, 222, 308, 190, 'chargées dans la page', C2.hook);
  const fd = feed2(A.st, 16, 450, 968, 400), tgA = tool4(fd.item(0, 100), 'chrome', 'Ouvre la liste « À regarder plus tard »', [], 0, 0, 968), tg = tool4(fd.item(112, 150), 'chrome', 'Défile jusqu\'au bas de la page', ['Chargement de nouvelles vidéos…'], 0, 0, 968), tgC = tool4(fd.item(274, 150), 'chrome', 'Compte les vidéos chargées', ['Vidéos dans la page'], 0, 0, 968);
  const t1 = h1.start + .2, t2 = h2.start + .1;
  ev('whoosh', m.start + .2, { dur: .4 }); ev('pop', t1, { amp: .45 }); ev('ding', t1 + .5, { f: 1175 }); ev('pop', t2, { amp: .45 }); ev('ding', t2 + .5, { f: 1568 }); ticks(t2 - 1.0, 9, 2500);
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    Y.upd(valAt([{ t: m.start, v: 0 }, { t: m.end, v: Y.h * 12 }], t), 1.5 + 2 * Math.sin(Math.PI * P(t, m.start, m.end - m.start)));
    const p1 = P(t, t1, .8), p2 = P(t, t2, .9); app(c1.c, t, t1 - .1, 20); c1.num.textContent = String(Math.round(585 * eo(p1))); app(c2.c, t, t2 - .1, 20); c2.num.textContent = String(Math.round(511 * eo(p2)));
    tool4Upd(tgA, t, m.start + .3, m.start + 1.0); tool4Upd(tg, t, m.start + 1.0, t2 + .2); tool4Upd(tgC, t, t2 - .2, t2 + 1.0); fd.upd(0); A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]); };
});

/* ----- 3 — mes critères : les mots s'écrivent dans le panneau Claude in Chrome (la caméra s'approche) ----- */
const CRIT = [['Je lui donne mes critères', INK, 0, 'c1', 'critères'], ['À supprimer :', RED, 0, 'c2', 'supprimer'], ['• Mangas', INK, 1, 'c2', 'mangas'], ['• Moins de 10 minutes', INK, 1, 'c2', 'minutes'], ['• Hors IA et business', INK, 1, 'c2', 'business'],
  ['• Titres putaclic', INK, 1, 'c3', 'putaclic'], ['• Revues de personnalités', INK, 1, 'c3', 'personnalit'], ['• Tutos d\'outils', INK, 1, 'c3', 'tutos'], ['À garder :', OK_G, 0, 'c4', 'garder'], ['• Formations', INK, 1, 'c4', 'formations'], ['• Startups', INK, 1, 'c4', 'startups'], ['• SaaS', INK, 1, 'c4', 'saas'], ['• Plus de 40 minutes sur Claude Code', INK, 1, 'c4', 'claude']];
scene('criteres', ['Mes critères', ...howCopy2()], (root, m) => {
  const s = S(m, 'c1'), hd = lab2(root, 'Mes critères', s), od = outils2(root, s, C2.criteres);
  const A = app4(root, { tab: 'youtube.com', bg: '#fff' }), Y = yt2(A.st, 16, 16, 640), Y2 = yt2(A.st, 16, 440, 640);
  const P2 = panel2(A.st, 672, 16, 312, 838);
  const LN = CRIT.map(([tx, col, ind, sid, key], i) => { const e = ui(P2, tx, 18 + ind * 12, 84 + i * 56 + (i >= 1 ? 8 : 0) + (i >= 8 ? 10 : 0), 290, 48, `font:${ind ? 600 : 800} 24px/1.1 var(--font);color:${col};white-space:nowrap`); return { e, tx, a: Math.max(m.start + .2, wt(S(m, sid), key, 0) - .2) }; });
  const cur = makeCursor(A.st, [{ t: m.start + .3, x: 820, y: 500 }, { t: m.start + 1.5, x: 800, y: 130 }, { t: m.end - 1, x: 800, y: 700 }]);
  LN.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); ev('whoosh', m.start + .2, { dur: .4 });
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05);
    Y.upd(valAt([{ t: m.start, v: Y.h * 2 }, { t: m.end, v: Y.h * 7 }], t), 1.8); Y2.upd(valAt([{ t: m.start, v: Y.h * 9 }, { t: m.end, v: Y.h * 14 }], t), 1.8);
    LN.forEach(({ e, tx, a }, i) => { typeIn(e, tx, t, a, a + Math.min(.9, .09 * tx.length + .1)); e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; });
    A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: m.start + 1.6, x: 0, y: 0, z: 1 }, { t: m.start + 2.6, x: 330, y: 20, z: 1.45 }, { t: m.end - .8, x: 330, y: 20, z: 1.45 }, { t: m.end, x: 0, y: 0, z: 1 }]); cur.upd(t, t < m.start + 3 ? 1 : 0); };
});
function howCopy2() { return ['Outils :', 'Chrome', 'Claude', OUT2]; }

/* ----- 4 — pourquoi l'extension Chrome : la vraie page de l'extension, puis la comparaison et l'onglet déjà connecté ----- */
scene('extension', ['Pourquoi l\'extension Chrome', ...howCopy2()], (root, m) => {
  const x1 = S(m, 'x1'), x2 = S(m, 'x2'), x3 = S(m, 'x3'), hd = lab2(root, 'Pourquoi l\'extension Chrome', x1), od = outils2(root, x1, C2.extension);
  const A = app4(root, { tab: 'claude.com', bg: '#fff' }), T0 = m.start;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.overflow = 'hidden';
  const sh = shot(pgBox, 'assets/shots/chrome.jpg', 1280, 2400);
  const cur0 = makeCursor(pgBox, [{ t: T0 + .3, x: 820, y: 640 }, { t: T0 + 1.6, x: 380, y: 380 }]);
  const tCh = T0 + 4.6, Y = yt2(A.st, 16, 16, 640), P2 = panel2(A.st, 672, 16, 312, 300);
  const ring = mk(A.st, 'abs', null); ring.dataset.deco = ''; place(ring, 10, 10, 652, 421); ring.style.cssText += `;border-radius:18px;border:6px solid ${OK_G};box-shadow:0 0 30px rgba(25,169,116,.5)`;
  const fd = feed2(A.st, 16, 450, 968, 400), CMP = [['claude', 'Claude Code', 'pas utilisé pour ce tri', wt(x1, 'code') - .2], ['claude', 'Claude Cowork', 'pas utilisé pour ce tri', wt(x1, 'cowork') - .2], ['chrome', 'Claude in Chrome', 'dans la page YouTube', wt(x1, 'chrome') - .2]];
  const rows = CMP.map(([lg, n, st2, a], i) => { const r = fd.item(i * 84, 76), c = mk(r, 'abs', null); c.dataset.deco = ''; place(c, 0, 0, 968, 70); c.style.cssText += `;border-radius:16px;background:#fff;border:2px solid ${i === 2 ? OK_G : '#E4E2EE'};box-shadow:0 6px 16px rgba(60,50,30,.06)`;
    logoAt(c, lg, 16, 12, 46); ui(c, n, 76, 0, 400, 70, 'font:800 30px/1 var(--font);white-space:nowrap'); ui(c, st2, 500, 0, 440, 70, `justify-content:flex-end;font:700 27px/1 var(--font);color:${i === 2 ? OK_G : '#9B998F'};white-space:nowrap`); return { r, a }; });
  const i4 = fd.item(262, 130), tg = tool4(i4, 'chrome', 'Onglet YouTube · déjà connecté', ['Aucun mot de passe à donner'], 0, 0, 968);
  const tR = Math.max(wt(x3, 'onglet') - .3, x3.start), tK = wt(x2, 'page') - .3;
  [CMP[0][3], CMP[1][3], CMP[2][3]].forEach(a => ev('pop', a, { amp: .4 })); ev('ding', CMP[2][3] + .2, { f: 1568 }); ev('whoosh', tK, { dur: .35 }); ev('ding', tR + .8, { f: 1760 }); ev('whoosh', T0 + .3, { dur: .4 });
  const cur = makeCursor(A.st, [{ t: tCh + .2, x: 880, y: 600 }, { t: tK, x: 300, y: 200 }]);
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05);
    const sw = t >= tCh; pgBox.style.display = sw ? 'none' : 'block'; A.st.style.display = sw ? 'block' : 'none'; A.tab.textContent = sw ? 'youtube.com' : 'claude.com';
    sh.upd(t, T0 + .05, [{ t: T0, x: 0, y: 0, z: .78 }, { t: T0 + .3, x: 0, y: 0, z: .78 }, { t: T0 + 1.6, x: 250, y: 250, z: 1.25 }, { t: tCh, x: 250, y: 270, z: 1.28 }]); cur0.upd(t, t < tCh ? 1 : 0);
    if (!sw) return; Y.upd(Y.h * 3.2, 0);
    rows.forEach(({ r, a }) => app(r, t, a, 20)); const pr = P(t, tK, .4); ring.style.opacity = cl(pr * 3) * (.55 + .45 * Math.sin(t * 5)); show(ring, t, tK);
    tool4Upd(tg, t, tR, tR + .9); fd.upd(valAt([{ t: 0, v: 0 }, { t: tR - .3, v: 0 }, { t: tR + .3, v: 0 }], t));
    A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]); cur.upd(t, t >= tCh + .2 && t < tK + .8 ? 1 : 0); };
});

/* ----- 5 — la méthode : il fait défiler, relève, classe (la liste défile, les étapes se cochent) ----- */
scene('methode', ['La méthode', ...howCopy2()], (root, m) => {
  const s2 = S(m, 'm2'), s3 = S(m, 'm3'), hd = lab2(root, 'La méthode', s2), od = outils2(root, s2, C2.methode);
  const A = app4(root, { tab: 'youtube.com', bg: '#fff' }), Y = yt2(A.st, 16, 16, 640), P2 = panel2(A.st, 672, 16, 312, 838);
  const MSG = [['Trie ma liste', m.start + .15, m.start + .95]], tS = MSG[0][2];
  const ub = ui(P2, '', 14, 84, 284, 56, `justify-content:flex-start;padding:0 16px;border-radius:16px;background:${CA.user};font:500 24px/1 var(--font);color:${CA.ink};white-space:nowrap`);
  const fd = feed2(A.st, 16, 450, 640, 404), R1 = ['Titre', 'Chaîne', 'Durée'], R2 = ['Moins de 10 min : supprimer', 'Mot-clé « manga » : supprimer', 'Plus de 40 min, Claude Code : garder'];
  const b1 = fd.item(0, 100), g1 = tool4(b1, 'chrome', 'Fait défiler toute la liste', [], 0, 0, 640);
  const b2 = fd.item(112, 180), g2 = tool4(b2, 'chrome', 'Relève chaque vidéo', R1, 0, 0, 640);
  const b3 = fd.item(304, 230), g3 = tool4(b3, 'chrome', 'Classe : durée et mots-clés', R2, 0, 0, 640);
  const tA = tS + .15, tB = Math.max(tA + 1.0, wt(s2, 'releve') - .3), tC = Math.max(tB + 1.5, wt(s3, 'classe') - .3), tOk = Math.max(tC + 1.8, wt(s3, 'relis') - .2);
  const ok = ui(P2, 'Je relis ce qu\'il garde', 14, 160, 284, 56, `justify-content:center;border-radius:16px;background:#E4F7EC;font:700 24px/1 var(--font);color:${OK_G};white-space:nowrap`);
  ev('whoosh', tA, { dur: .35 }); ev('ding', tB, { f: 1318 }); ev('ding', tC, { f: 1568 }); ev('ding', tOk, { f: 1760 }); ticks(tS - .8, 8, 2600);
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05);
    Y.upd(valAt([{ t: m.start, v: Y.h * 3 }, { t: m.end, v: Y.h * 14 }], t), 2 + 2 * Math.sin(Math.PI * P(t, m.start, m.end - m.start)));
    const cur = MSG[0]; typeIn(ub, cur[0], t, cur[1], cur[2]); show(ub, t, cur[1]);
    tool4Upd(g1, t, tA, tB); tool4Upd(g2, t, tB, tC); tool4Upd(g3, t, tC, tOk); app(ok, t, tOk);
    fd.upd(valAt([{ t: 0, v: 0 }, { t: tB, v: 0 }, { t: tC + .3, v: 150 }], t)); A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: tC, x: 0, y: 0, z: 1 }, { t: tC + .8, x: 0, y: 180, z: 1.25 }, { t: m.end, x: 0, y: 160, z: 1.25 }]); };
});

/* ----- 6 — la suppression en boucle : menu, « Supprimer de À regarder plus tard », puis accéléré ----- */
scene('suppression', ['Suppression en boucle', ...howCopy2()], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), hd = lab2(root, 'Suppression en boucle', s1), od = outils2(root, s1, C2.suppression);
  const A = app4(root, { tab: 'youtube.com', bg: '#fff' }), Y = yt2(A.st, 16, 16, 640), CN = counter2(A.st, 676, 16, 308, 220, 'vidéos dans la liste', C2.suppression);
  const dx = 16 + Y.w * .947, dy = 16 + Y.h * .3;
  const menu = mk(A.st, 'abs', null); menu.dataset.deco = ''; place(menu, dx - 360, dy + 10, 350, 224); menu.style.cssText += ';z-index:30;border-radius:16px;background:#fff;box-shadow:0 12px 36px rgba(0,0,0,.35);border:1px solid #E4E2EE;overflow:hidden';
  const MI = ['Ajouter à la file d\'attente', 'Enregistrer dans une playlist', 'Supprimer de À regarder plus tard', 'Partager'], mis = MI.map((tx, i) => { const r = mk(menu, 'abs', null); r.dataset.deco = ''; place(r, 0, 6 + i * 53, 350, 52); r.style.background = i === 2 ? '#F2F2F2' : '#fff'; ui(r, tx, 18, 0, 320, 52, `font:${i === 2 ? 800 : 500} 21px/1 var(--font);color:#0F0F0F;white-space:nowrap`); return r; });
  const toast = mk(A.st, 'abs', null); toast.dataset.deco = ''; place(toast, 30, 16 + Y.h - 74, 380, 56); toast.style.cssText += ';z-index:30;border-radius:12px;background:#222'; ui(toast, 'Supprimée de À regarder plus tard', 18, 0, 350, 56, 'font:600 21px/1 var(--font);color:#fff;white-space:nowrap');
  const acc = pill(A.st, 'Accéléré ×8', 676, 252, 308, 58, '#0F1020', 27); acc.style.color = '#fff';
  const fd = feed2(A.st, 16, 450, 640, 404), i0 = fd.item(0, 100), tg = tool4(i0, 'chrome', 'Boucle de suppression', [], 0, 0, 640);
  const n400 = ui(A.st, 'Un geste toutes les 400 ms', 676, 330, 308, 100, 'justify-content:center;text-align:center;font:800 30px/1.15 var(--font);color:#23233A;white-space:normal');
  const tAcc = Math.max(wt(s2, 'acceler') - .1, s2.start + 1), t0 = s1.start + .9, gap = 1.15, real = [0, 1, 2].map(i => t0 + i * gap), cnt = [511, 510, 509, 508];
  const FAST0 = tAcc, FAST1 = m.end - .4;
  const cur = makeCursor(A.st, [{ t: t0 - .5, x: 600, y: 300 }, ...real.flatMap((a, i) => [{ t: a, x: dx, y: dy }, { t: a + .45, x: dx - 250, y: dy + 10 + 2 * 53 + 26 }, { t: a + gap - .3, x: dx - 250, y: dy + 10 + 2 * 53 + 26 }]), { t: FAST0, x: dx - 250, y: dy + 140 }, { t: m.end, x: dx - 250, y: dy + 140 }]);
  const clk = makeClicks(A.st, cur, real.flatMap(a => [a + .1, a + .5]));
  real.forEach(a => { ev('pop', a + .1, { amp: .35 }); ev('pop', a + .5, { amp: .5 }); ev('thump', a + .55, { amp: .3 }); }); ev('whoosh', FAST0, { dur: .5 }); for (let k = 0; k < 18; k++) ev('tick', FAST0 + k * .16, { f: 2700 + (k % 3) * 80, amp: .3 }); ev('ding', FAST1, { f: 1760 });
  return t => { hd(t); od(t); winIn(A.W.wd, t, m.start - .05);
    let n = 511, sy = Y.h * 14, mo = false, tstShow = false;
    real.forEach((a, i) => { if (t >= a + .55) n = 511 - (i + 1); if (t >= a + .1 && t < a + .55) mo = true; if (t >= a + .5 && t < a + .5 + .9) tstShow = true; sy += Y.pitch * Math.min(1, Math.max(0, P(t, a + .55, .25))) * 0; });
    if (t >= FAST0) { const pf = io(P(t, FAST0, FAST1 - FAST0)); n = Math.round(lerp(508, 48, pf)); tstShow = t < FAST1 + .3 && Math.sin(t * 22) > -.2; }
    CN.num.textContent = String(n); const sc = t >= FAST0 && t < FAST1 ? 1 + .04 * Math.sin(t * 30) : 1; CN.c.style.transform = `scale(${sc})`;
    const gone = real.filter(a => t >= a + .55).length, pf2 = t >= FAST0 ? io(P(t, FAST0, FAST1 - FAST0)) : 0;
    Y.upd(Y.h * 4 + gone * Y.pitch * 1 + pf2 * Y.h * 8, t >= FAST0 && t < FAST1 ? 4 : 0);
    menu.style.display = mo ? 'block' : 'none'; mis[2].style.background = t >= real[0] + .3 ? '#E8E8E8' : '#F2F2F2'; toast.style.opacity = tstShow ? 1 : 0;
    acc.style.opacity = cl(P(t, tAcc - .1, .3) * 3); n400.style.opacity = t < tAcc ? 1 : .0; tool4Upd(tg, t, s1.start, m.end - .3); fd.upd(0);
    A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: t0 - .2, x: 0, y: 0, z: 1 }, { t: t0 + .3, x: 0, y: 0, z: 1.12 }, { t: real[2] + .9, x: 0, y: 0, z: 1.12 }, { t: FAST0, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]); cur.upd(t, t >= t0 - .5 ? 1 : 0); clk(t); };
});

/* ----- 7 — le résultat : de 511 à 48 vidéos, environ 90 % supprimées, une quinzaine de minutes ----- */
scene('resultat', ['Le résultat', '≈ 90 %', '≈ 15 min'], (root, m) => {
  const r1 = S(m, 'r1'), r2 = S(m, 'r2'), hd = lab2(root, 'Le résultat', r1);
  const A = app4(root, { tab: 'youtube.com', bg: '#fff', speed: null }), Y = yt2(A.st, 16, 16, 640), C1 = counter2(A.st, 676, 16, 308, 200, 'vidéos dans la liste', C2.resultat);
  const bar = mk(A.st, 'abs', null); bar.dataset.deco = ''; place(bar, 676, 236, 308, 40); bar.style.cssText += ';border-radius:20px;background:#E4E2EE;overflow:hidden'; const fill = mk(bar, 'abs', null); fill.dataset.deco = ''; place(fill, 0, 0, 308, 40); fill.style.cssText += `;background:${OK_G};transform-origin:0 50%`;
  const ch = ui(A.st, '≈ 90 % supprimées', 676, 290, 308, 50, 'justify-content:center;font:900 30px/1 var(--font);color:#0F1020;white-space:nowrap');
  const clk = ui(A.st, '≈ 15 min', 676, 356, 308, 90, 'justify-content:center;font:900 66px/1 var(--font);color:#6C5CE7;white-space:nowrap');
  const fd = feed2(A.st, 16, 450, 640, 404), i0 = fd.item(0, 150), tg = tool4(i0, 'chrome', 'Liste triée', ['Vidéos gardées après ma relecture'], 0, 0, 640);
  const t1 = r1.start + .6, t2 = Math.max(r1.start + 1.2, wt(r2, 'environ') - .2);
  ev('whoosh', m.start + .2, { dur: .4 }); ev('thump', t1, { amp: .5 }); ev('ding', t1 + .2, { f: 1175 }); ev('pop', t2, { amp: .5 }); ev('ding', t2 + .3, { f: 1760 }); ev('pop', t2 + 1.0, { amp: .4 });
  return t => { hd(t); winIn(A.W.wd, t, m.start - .05);
    const pn = P(t, r1.start + .2, 1.2); C1.num.textContent = String(Math.round(lerp(511, 48, io(pn)))); Y.upd(Y.h * 14 - Y.pitch * 2 * 0 + 0, 0);
    app(bar, t, t2 - .1, 14); fill.style.transform = `scaleX(${.9 * io(P(t, t2, .9))})`; app(ch, t, t2, 14); app(clk, t, t2 + 1.0, 14); tool4Upd(tg, t, t1, t1 + .9); fd.upd(0);
    A.cam(t, [{ t: m.start, x: 0, y: 0, z: 1 }, { t: t2, x: 0, y: 0, z: 1 }, { t: m.end, x: 150, y: 0, z: 1.1 }]); };
});

/* ----- 8 — appel : abonne-toi (carte du compte Reflex IA) ----- */
scene('cta', ['Abonne-toi', 'Reflex IA', 'S\'abonner', 'Abonné', 'Mieux utiliser l\'IA', 'Te faciliter la vie', 'Gagner de l\'argent'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: '<span class="hl" style="margin:0 .08em;--p:1">Abonne-toi</span>', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 84 + i * 225, 470, 170));
  const card = mk(root, 'abs', null); card.dataset.deco = ''; place(card, 84, 700, 846, 190); card.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(card, 'abs', null); av.dataset.deco = ''; place(av, 34, 45, 100, 100); av.style.cssText += ';border-radius:50%;background:#0F1020;display:flex;align-items:center;justify-content:center';
  const dot = mk(av, null, null); dot.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--red)';
  const nm = txt(card, 'mname', 'Reflex IA', 158, 60, 300, 70); nm.style.cssText += ';display:flex;align-items:center;font:900 52px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const btn = txt(card, 'mname', 'S\'abonner', 476, 45, 336, 100); btn.style.cssText += ';display:flex;align-items:center;justify-content:center;border-radius:999px;font:900 44px/1 var(--font);color:#fff;letter-spacing:-.02em;background:#6C5CE7';
  const B = [['Mieux utiliser l\'IA', .68], ['Te faciliter la vie', 2.15], ['Gagner de l\'argent', 3.28]];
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
