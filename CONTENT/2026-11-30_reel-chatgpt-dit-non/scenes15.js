/* ===== reel n°15 — « ChatGPT te dit toujours oui ? » : sujet tendance Instagram/TikTok FR (novembre 2026), tutoriel pas à pas.
   Récit : problème (il valide tout) → preuve en conversation (exemple) → contexte (mise à jour OpenAI du 29/10/2026) → réglage en 30 s
   (Paramètres → Personnalisation → Instructions personnalisées, 4 lignes, Enregistrer) → résultat (exemple) → bonus Claude → « Abonne-toi ».
   Interfaces simplifiées dessinées en HTML (marquées « Exemple » / « Interface simplifiée ») ; chemin des réglages vérifié sur help.openai.com.
   Instants calés sur les mots de la voix (timeline.js). ===== */
const PEND = []; window.__wait = () => Promise.all(PEND.splice(0));
const TOOLS = { chatgpt: ['ChatGPT', 'logo'], claude: ['Claude', 'logo'] };
const ORDER = ['chatgpt', 'claude'];
const TILE = 96, LAB_Y = 292, LAB_H = 120;
const INK = '#0F1020', MUTED = '#6A6B80', LINE = '#E4E2EE', SOFT = '#F2F1F7';
function badge(parent, k, x, y, d = TILE) {
  const [n, c] = TOOLS[k]; const e = mk(parent, 'abs', null); e.dataset.deco = ''; place(e, x, y, d, d);
  e.style.cssText += `;border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .1}px ${d * .26}px rgba(20,15,50,.16)`;
  const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .64}px;height:${d * .64}px;object-fit:contain`;
  return e;
}
/* mot de la voix → instant (début du n-ième mot qui contient `sub`) */
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const wt = (s, sub, n = 0) => { const k = norm(sub); const w = s.words.filter(x => norm(x.w).includes(k))[n]; return w ? w.t0 : s.start; };
/* briques d'interface */
const card = (root, x, y, w, h) => { const c = mk(root, 'abs', null); c.dataset.deco = ''; place(c, x, y, w, h); c.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 18px 48px rgba(20,15,50,.14);overflow:hidden'; return c; };
const ui = (parent, html, x, y, w, h, css = '') => { const e = txt(parent, 'ui', html, x, y, w, h); e.style.cssText += ';display:flex;align-items:center;color:' + INK + ';letter-spacing:-.015em;' + css; return e; };
const pill = (parent, html, x, y, w, h, bg = 'var(--yellow)', fs = 30) => ui(parent, html, x, y, w, h, `justify-content:center;border-radius:999px;background:${bg};font:900 ${fs}px/1 var(--font)`);
const logoAt = (parent, k, x, y, d) => { const i = img(parent, `assets/logos/${k}.png`); i.style.cssText += `;position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;object-fit:contain`; return i; };
const dots = (parent, x, y) => { const e = mk(parent, 'abs', '<i></i><i></i><i></i>'); e.dataset.deco = ''; place(e, x, y, 130, 50); e.style.cssText += ';display:flex;gap:14px;align-items:center';
  [...e.children].forEach(d => d.style.cssText = 'width:22px;height:22px;border-radius:50%;background:#B9B6CC;display:block'); return e; };
const dotsUpd = (e, t, a, b) => { const on = t >= a && t < b; e.style.opacity = on ? 1 : 0; [...e.children].forEach((d, i) => d.style.transform = `translateY(${on ? -8 * Math.max(0, Math.sin(t * 9 - i * .9)) : 0}px)`); };
const pop = (e, t, a, dy = 60) => { const p = P(t, a, .4); put(e, { y: (1 - eoBack(p)) * dy + Math.sin(t * 1.5 + a) * 6 * p, s: (.94 + .06 * eoBack(p)) * (1 + .008 * Math.sin(t * 1.1 + a) * p), op: cl(p * 3) }); };
const typeIn = (e, full, t, a, b) => { const n = Math.round(full.length * cl((t - a) / Math.max(.2, b - a))); e.textContent = full.slice(0, n); };
/* carte de conversation ChatGPT (exemple) */
function chat(root, q) {
  const c = card(root, 84, 440, 846, 1060);
  logoAt(c, 'chatgpt', 36, 34, 64);
  ui(c, 'ChatGPT', 120, 34, 360, 64, 'font:900 44px/1 var(--font)');
  pill(c, 'Exemple', 846 - 36 - 190, 40, 190, 54);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 126, 846, 3); sep.style.background = LINE;
  const qb = ui(c, q, 206, 160, 604, 262, `padding:28px 34px;border-radius:40px 40px 10px 40px;background:${SOFT};font:800 48px/1.2 var(--font)`);
  const av = mk(c, 'abs', null); av.dataset.deco = ''; place(av, 36, 452, 64, 64); av.style.cssText += ';border-radius:50%;background:#fff;box-shadow:0 0 0 3px ' + LINE;
  logoAt(av, 'chatgpt', 8, 8, 48);
  const dt = dots(c, 124, 458);
  return { c, qb, av, dt };
}

/* ----- 0 — ouverture : la couverture, la voix pose le problème ----- */
scene('intro', [], (root, m) => {
  const im = img(root, 'assets/intro.png'); im.style.cssText += ';position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:50% 40%';
  ev('thump', m.start + .15, { amp: .6 }); { const s1 = S(m, 's1'); ev('ding', s1.start + dv(s1) * .78, { f: 1568 }); }
  return t => { const p = P(t, m.start, m.end - m.start); im.style.transform = `scale(${1.06 - .06 * eo(p)})`; };
});

/* ----- 1 — le problème, en conversation (exemple) ----- */
scene('avant', ['Le problème', 'ChatGPT', 'Exemple', 'Je quitte mon job demain pour vendre des bougies. Bonne idée ?', 'Excellente idée ! Fonce, tu vas cartonner !'], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Le problème', a: m.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const { c, qb, av, dt } = chat(root, 'Je quitte mon job demain pour vendre des bougies. Bonne idée ?');
  const ans = ui(c, '<span><span class="hl" style="--p:1">Excellente idée !</span><br>Fonce, tu vas cartonner !</span>', 124, 450, 690, 260, 'align-items:flex-start;font:900 70px/1.12 var(--font)');
  const tq = wt(s2, 'tu') - .1, tA = wt(s2, 'applaudit') - .15;
  ev('whoosh', m.start + .1, { dur: .4 }); ev('pop', tq + .05); ev('pop', tA + .05); ev('ding', tA + .2, { f: 1318 });
  return t => { lab(t); pop(c, t, m.start, 140); pop(qb, t, tq, 50); av.style.opacity = t >= tq + .5 ? 1 : 0; dotsUpd(dt, t, tq + .5, tA); pop(ans, t, tA, 40); };
});

/* ----- 2 — contexte : la mise à jour OpenAI du 29 octobre 2026, puis « règle-le toi-même » ----- */
scene('contexte', ['Pas qu\'une impression', 'La solution', 'OpenAI', '29 octobre 2026', 'Mise à jour de ChatGPT gratuit', 'Réponses plus courtes', 'Moins d\'accord avec toi', 'Source : notes de version OpenAI', 'Règle-le toi-même', 'en 30 secondes', 'Règle-le toi-même en 30 secondes'], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'Pas qu\'une impression', a: s3.start }, { html: 'La solution', a: s4.start }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 520, 846, 760);
  logoAt(c, 'chatgpt', 40, 44, 76);
  ui(c, 'OpenAI', 134, 44, 300, 76, 'font:900 50px/1 var(--font)');
  pill(c, '29 octobre 2026', 846 - 40 - 330, 52, 330, 60, SOFT, 32);
  ui(c, 'Mise à jour de ChatGPT gratuit', 40, 170, 766, 130, 'font:900 56px/1.08 var(--font)');
  const rows = ['Réponses plus courtes', 'Moins d\'accord avec toi'].map((s, i) => { const r = mk(c, 'abs', null); r.dataset.deco = ''; place(r, 40, 340 + i * 150, 766, 124); r.style.cssText += `;border-radius:30px;background:${SOFT}`;
    const ic = mk(r, 'abs', ICON.check()); ic.dataset.deco = ''; place(ic, 26, 22, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--green);padding:14px';
    ui(r, s, 130, 12, 620, 100, 'font:900 50px/1 var(--font)'); return r; });
  ui(c, 'Source : notes de version OpenAI', 40, 660, 766, 60, `font:700 30px/1 var(--font);color:${MUTED}`);
  const big = ui(root, '<span><span style="white-space:nowrap">Règle-le toi-même</span><br><span class="hl" style="--p:1">en 30 secondes</span></span>', 84, 700, 846, 420, 'justify-content:center;text-align:center;font:900 96px/1.12 var(--font)');
  const tR = [wt(s3, 'corrige') - .1, wt(s3, 'moins') - .1], tOut = s4.start - .2;
  ev('whoosh', s3.start + .2, { dur: .4 }); tR.forEach(a => { ev('pop', a); ev('ding', a + .1, { f: 1318 }); }); ev('whoosh', tOut, { dur: .4 }); ev('pop', s4.start + .2); ev('ding', s4.start + .5, { f: 1568 });
  return t => { lab(t);
    const out = P(t, tOut, .35); const pi = P(t, s3.start + .15, .45);
    put(c, { y: (1 - eoBack(pi)) * 160 - eo(out) * 260 + Math.sin(t * 1.5) * 7 * pi, s: (.94 + .06 * eoBack(pi)) * (1 + .01 * Math.sin(t * 1.1)), op: cl(pi * 3) * (1 - out) }); c.style.visibility = out >= 1 ? 'hidden' : 'visible';
    rows.forEach((r, i) => { const p = P(t, tR[i], .4); put(r, { x: (1 - eoBack(p)) * -120 + Math.sin(t * 1.8 + i * 1.7) * 6 * p, op: cl(p * 3) }); });
    const pb = P(t, s4.start + .1, .5); put(big, { y: (1 - eoBack(pb)) * 140 + Math.sin(t * 1.6) * 8 * pb, s: (.9 + .1 * eoBack(pb)) * (1 + .025 * Math.sin(t * 2.2) * pb), op: cl(pb * 3) }); big.style.visibility = t < s4.start ? 'hidden' : 'visible';
  };
});

/* ----- 3 — le réglage, pas à pas : Paramètres → Personnalisation → Instructions personnalisées → 4 lignes → Enregistrer ----- */
const LINES = ['Dis-moi franchement quand je me trompe.', 'Commence par les points faibles.', 'Si tu n\'es pas sûr, dis-le.', 'Zéro compliment inutile.'];
scene('reglage', ['Ouvre les paramètres', 'Personnalisation', 'Instructions personnalisées', 'Colle ces 4 lignes', 'Enregistre', 'Paramètres', 'Interface simplifiée',
  'Général', 'Notifications', 'Applis', 'Données', 'Compte', 'Activer la personnalisation', 'Enregistrer', 'Enregistré', ...LINES, LINES.join(' ')], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6'), s7 = S(m, 's7');
  const tP = wt(s5, 'personnalisation'), tI = wt(s5, 'instructions'), tL = [wt(s6, 'dis-moi'), wt(s6, 'commence'), wt(s6, 'si'), wt(s6, 'zero')], tS = s7.start + .35;
  const lab = swap(root, 'lbl', [{ html: 'Ouvre les paramètres', a: s5.start }, { html: 'Personnalisation', a: tP - .1 }, { html: 'Instructions personnalisées', a: tI - .1, fs: 56 }, { html: 'Colle ces 4 lignes', a: s6.start }, { html: 'Enregistre', a: s7.start }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 440, 846, 1080);
  const h1 = ui(c, 'Paramètres', 36, 34, 520, 70, 'font:900 50px/1 var(--font)'), h2 = ui(c, 'Personnalisation', 36, 34, 520, 70, 'font:900 50px/1 var(--font)');
  pill(c, 'Interface simplifiée', 846 - 36 - 300, 42, 300, 54, SOFT, 26);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 130, 846, 3); sep.style.background = LINE;
  /* écran 1 : la liste des paramètres */
  const list = mk(c, 'abs', null); list.dataset.deco = ''; place(list, 0, 150, 846, 760);
  const ITEMS = ['Général', 'Notifications', 'Personnalisation', 'Applis', 'Données', 'Compte'];
  const rows = ITEMS.map((s, i) => { const r = ui(list, s, 24, i * 124, 798, 108, `padding-left:30px;border-radius:26px;font:800 46px/1 var(--font)`); return r; });
  /* écran 2 : personnalisation */
  const pan = mk(c, 'abs', null); pan.dataset.deco = ''; place(pan, 0, 150, 846, 920);
  ui(pan, 'Activer la personnalisation', 36, 10, 600, 90, 'font:800 42px/1.1 var(--font)');
  const tog = mk(pan, 'abs', '<i></i>'); tog.dataset.deco = ''; place(tog, 846 - 36 - 120, 22, 120, 66); tog.style.cssText += ';border-radius:999px;background:var(--green)';
  tog.firstChild.style.cssText = 'position:absolute;right:7px;top:7px;width:52px;height:52px;border-radius:50%;background:#fff;display:block';
  ui(pan, 'Instructions personnalisées', 36, 130, 774, 64, 'font:900 42px/1 var(--font)');
  const area = mk(pan, 'abs', null); area.dataset.deco = ''; place(area, 36, 210, 774, 520); area.style.cssText += `;border-radius:28px;border:4px solid ${LINE};background:#FCFCFE`;
  const tl = ui(pan, '', 66, 236, 714, 470, 'align-items:flex-start;white-space:pre-line;font:800 46px/1.28 var(--font)');
  const btn = ui(pan, 'Enregistrer', 36, 770, 774, 110, `justify-content:center;border-radius:30px;background:${INK};color:#fff;font:900 46px/1 var(--font)`);
  /* curseur et clics */
  const CX = 84, CY = 440 + 150;
  const cur = makeCursor(root, [{ t: s5.start + .2, x: 820, y: 1480 }, { t: tP - .15, x: CX + 330, y: CY + 2 * 124 + 60 }, { t: tP + .5, x: CX + 330, y: CY + 2 * 124 + 60 },
    { t: tI - .1, x: CX + 420, y: CY + 300 }, { t: tL[0] - .3, x: CX + 420, y: CY + 300 }, { t: tL[0] + .1, x: 860, y: 1440 }, { t: s7.start + .1, x: 860, y: 1440 }, { t: tS - .05, x: CX + 430, y: CY + 825 }, { t: tS + 2, x: CX + 430, y: CY + 825 }]);
  const clicks = makeClicks(root, cur, [tP, tI, tS]);
  ev('whoosh', s5.start + .05, { dur: .4 }); [tP, tI, tS].forEach(a => ev('tick', a, { f: 2400 })); ev('ding', tS + .1, { f: 1568 });
  tL.forEach((a, i) => { const end = i < 3 ? tL[i + 1] - .25 : a + 1.2; const n = Math.max(3, Math.round((end - a) / .09)); for (let k = 0; k < n; k++) ev('tick', a + k * (end - a) / n, { f: 2600 + (k % 5) * 60, amp: .35 }); });
  return t => { lab(t); pop(c, t, s5.start, 140);
    const sw = P(t, tP + .25, .45), k = io(sw);
    put(list, { x: -900 * k }); put(pan, { x: 900 * (1 - k) }); list.style.visibility = sw >= 1 ? 'hidden' : 'visible'; pan.style.visibility = sw <= 0 ? 'hidden' : 'visible';
    h1.style.visibility = t < tP + .45 ? 'visible' : 'hidden'; h2.style.visibility = t < tP + .45 ? 'hidden' : 'visible';
    rows.forEach((r, i) => { r.style.background = i === 2 && t >= tP - .05 ? 'rgba(108,92,231,.14)' : 'transparent'; r.style.color = i === 2 && t >= tP - .05 ? 'var(--violet)' : INK; });
    area.style.borderColor = t >= tI ? 'var(--violet)' : LINE;
    tl.textContent = LINES.map((ln, i) => { const end = i < 3 ? tL[i + 1] - .25 : tL[i] + 1.2; return ln.slice(0, Math.round(ln.length * cl((t - tL[i]) / Math.max(.2, end - tL[i])))); }).filter((x, i) => t >= tL[i]).join('\n');
    const done = t >= tS; btn.textContent = done ? 'Enregistré' : 'Enregistrer'; btn.style.background = done ? 'var(--green)' : INK;
    btn.style.transform = `scale(${1 - .06 * Math.sin(P(t, tS - .1, .25) * Math.PI)})`;
    cur.upd(t); clicks(t); };
});

/* ----- 4 — le résultat, même question (exemple) ----- */
const QS = ['Tu as déjà des clients ?', 'Tu peux tenir plusieurs mois ?', 'Tu as testé le week-end ?'];
scene('apres', ['Le résultat', 'ChatGPT', 'Exemple', 'Je quitte mon job demain pour vendre des bougies. Bonne idée ?', 'Attends. Avant de te lancer :', ...QS], (root, m) => {
  const s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'Le résultat', a: m.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const { c, qb, av, dt } = chat(root, 'Je quitte mon job demain pour vendre des bougies. Bonne idée ?');
  const ans = ui(c, '<span><span class="hl" style="--p:1">Attends.</span> Avant de te lancer :</span>', 124, 450, 690, 90, 'font:900 50px/1.1 var(--font)');
  const bl = QS.map((s, i) => ui(c, s, 124, 570 + i * 140, 690, 116, `padding:0 30px;border-radius:28px;background:${SOFT};font:800 44px/1.1 var(--font)`));
  const tq = s8.start + .1, tA = wt(s8, 'la') - .1, tB = wt(s8, 'bonnes') - .1;
  ev('whoosh', m.start + .1, { dur: .4 }); ev('pop', tq + .05); ev('pop', tA + .05); QS.forEach((_, i) => { ev('pop', tB + i * .45); ev('ding', tB + i * .45 + .1, { f: 1174 + i * 140 }); });
  return t => { lab(t); pop(c, t, m.start, 140); pop(qb, t, tq, 50); av.style.opacity = t >= tq + .4 ? 1 : 0; dotsUpd(dt, t, tq + .4, tA); pop(ans, t, tA, 40);
    bl.forEach((b, i) => pop(b, t, tB + i * .45, 50)); };
});

/* ----- 5 — bonus : Claude ----- */
scene('bonus', ['Bonus : Claude', 'Mêmes 4 lignes', 'dans les préférences de ton profil'], (root, m) => {
  const s9 = S(m, 's9');
  const lab = swap(root, 'lbl', [{ html: 'Bonus : Claude', a: m.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 560, 846, 780);
  const lg = mk(c, 'abs', null); lg.dataset.deco = ''; place(lg, 323, 70, 200, 200); lg.style.cssText += `;border-radius:52px;background:${SOFT}`; logoAt(lg, 'claude', 30, 30, 140);
  ui(c, '<span>Mêmes <span class="hl" style="--p:1">4 lignes</span></span>', 40, 330, 766, 130, 'justify-content:center;font:900 84px/1 var(--font)');
  ui(c, 'dans les préférences de ton profil', 40, 490, 766, 140, `justify-content:center;text-align:center;font:800 50px/1.15 var(--font);color:${MUTED}`);
  const tC = wt(s9, 'claude') - .1;
  ev('whoosh', tC, { dur: .4 }); ev('ding', tC + .3, { f: 1568 });
  return t => { lab(t); pop(c, t, tC, 160); };
});

/* ----- 6 — appel : abonne-toi ----- */
scene('cta', ['Abonne-toi', 'Reflex IA', 'S\'abonner', 'Abonné', 'Mieux utiliser l\'IA', 'Te faciliter la vie', 'Gagner de l\'argent'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: '<span class="hl" style="margin:0 .08em;--p:1">Abonne-toi</span>', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 540 - 180 - 12 + i * 204, 470, 180));
  const cd = mk(root, 'abs', null); cd.dataset.deco = ''; place(cd, 84, 700, 846, 190); cd.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const avc = mk(cd, 'abs', null); avc.dataset.deco = ''; place(avc, 34, 45, 100, 100); avc.style.cssText += ';border-radius:50%;background:#0F1020;display:flex;align-items:center;justify-content:center';
  const dot = mk(avc, null, null); dot.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--red)';
  const nm = txt(cd, 'mname', 'Reflex IA', 158, 60, 300, 70); nm.style.cssText += ';display:flex;align-items:center;font:900 52px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const btn = txt(cd, 'mname', 'S\'abonner', 476, 45, 336, 100); btn.style.cssText += ';display:flex;align-items:center;justify-content:center;border-radius:999px;font:900 44px/1 var(--font);color:#fff;letter-spacing:-.02em;background:#6C5CE7';
  const B = [['Mieux utiliser l\'IA', 'mieux'], ['Te faciliter la vie', 'faciliter'], ['Gagner de l\'argent', 'gagner']];
  const rows = B.map(([s, w], i) => { const r = mk(root, 'abs', null); r.dataset.deco = ''; place(r, 84, 970 + i * 170, 846, 130); r.style.cssText += ';background:#fff;border-radius:34px;box-shadow:0 18px 44px rgba(0,0,0,.3)';
    const ic = mk(r, 'abs', ICON.check()); ic.dataset.deco = ''; place(ic, 28, 25, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--green);padding:14px';
    const tx = txt(r, 'mname', s, 132, 15, 690, 100); tx.style.cssText += ';display:flex;align-items:center;font:900 54px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
    return { r, at: wt(k1, w) - .08 }; });
  const clickAt = k1.start + .95;
  ev('whoosh', m.start + .3, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .4 + i * .07)); ev('pop', m.start + .45);
  ev('tick', clickAt, { f: 2400 }); ev('ding', clickAt + .1, { f: 1568 });
  rows.forEach(({ at }) => { ev('whoosh', at, { dur: .3 }); ev('ding', at + .25, { f: 1318 }); });
  return t => {
    lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .4 + i * .07, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 6 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const p = P(t, m.start + .25, .5); put(cd, { y: (1 - eoBack(p)) * 260, s: .94 + .06 * eoBack(p), op: cl(p * 3) });
    const done = t >= clickAt, press = Math.sin(P(t, clickAt - .1, .25) * Math.PI);
    btn.textContent = done ? 'Abonné' : 'S\'abonner'; btn.style.background = done ? 'var(--green)' : '#6C5CE7'; btn.style.transform = `scale(${1 - .08 * press})`;
    rows.forEach(({ r, at }) => { const q = P(t, at, .45); put(r, { y: (1 - eoBack(q)) * 140, s: .9 + .1 * eoBack(q), op: cl(q * 3) }); });
  };
});
