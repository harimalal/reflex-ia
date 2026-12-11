OUV.pillY = 1330;
ORIG.reglage = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(59,139,212,.12)'];
const V11 = '#6C5CE7', R11 = '#E5383B', GR11 = '#0E8F5F';
/* v7 : cartes pleine hauteur (x 75 → 1005, y 450 → 1450), plan large, titres par idée (titres()) */
const KX0 = 75, KW = 930, KY0 = 450, KH = 1000;
const bigCard = (root, h = KH, y = KY0) => card(root, KX0, y, KW, h);
const tile = (parent, k, x, y, d) => { const e = mk(parent, 'abs', null); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .1}px ${d * .26}px rgba(20,15,50,.16)`; const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .64}px;height:${d * .64}px;object-fit:contain`; return e; };
/* carte de conversation ChatGPT (exemple) : en-tête, bulle de l'utilisateur à droite, point d'écriture, zone de réponse dessous */
function chat(root, q) {
  const c = bigCard(root);
  logoAt(c, 'chatgpt', 40, 34, 72);
  ui(c, 'ChatGPT', 132, 34, 400, 72, 'font:900 50px/1 var(--font)');
  pill(c, 'Exemple', KW - 40 - 210, 40, 210, 60, 'var(--yellow)', 32);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 140, KW, 3); sep.style.background = LINE;
  const qb = ui(c, q, 200, 176, 700, 300, `padding:30px 38px;border-radius:44px 44px 10px 44px;background:${SOFT};font:800 56px/1.2 var(--font)`);
  const av = mk(c, 'abs', null); av.dataset.deco = ''; place(av, 40, 512, 72, 72); av.style.cssText += ';border-radius:50%;background:#fff;box-shadow:0 0 0 3px ' + LINE;
  logoAt(av, 'chatgpt', 9, 9, 54);
  const dt = dots(c, 136, 520);
  return { c, qb, av, dt };
}
const Q0 = 'Je quitte mon job demain pour vendre des bougies. Bonne idée ?';

scene('intro', [], introCover);

/* ----- 1 — le problème en conversation (exemple) ----- */
scene('avant', ['Il valide tout', 'ChatGPT', 'Exemple', Q0, 'Excellente idée ! Fonce, tu vas cartonner !'], (root, m) => {
  const s2 = S(m, 's2');
  const hd = titres(root, [['Il valide ' + kc('tout'), m.start + .05]]);
  const { c, qb, av, dt } = chat(root, Q0);
  const ans = ui(c, '<span><span class="hl" style="--p:1">Excellente idée !</span><br>Fonce, tu vas<br>cartonner !</span>', 140, 520, 760, 440, 'align-items:flex-start;font:900 88px/1.16 var(--font)');
  const tq = wt(s2, 'tu') - .1, tA = wt(s2, 'applaudit') - .15;
  ev('whoosh', m.start + .1, { dur: .4 }); ev('pop', tq + .05); ev('pop', tA + .05); ev('ding', tA + .2, { f: 1318 });
  return t => { hd(t); pop(c, t, m.start, 140); pop(qb, t, tq, 50); av.style.opacity = t >= tq + .5 ? 1 : 0; dotsUpd(dt, t, tq + .5, tA); pop(ans, t, tA, 40); };
});

/* ----- 2 — contexte : la mise à jour OpenAI du 29/10/2026, puis « règle-le toi-même » ----- */
scene('contexte', ['OpenAI corrige', 'Règle-le toi-même', 'OpenAI', '29 octobre 2026', 'Mise à jour de ChatGPT gratuit', 'Réponses plus courtes', 'Moins d\'accord avec toi', 'Free, Go, sans compte', 'Source : notes de version OpenAI', 'Règle-le toi-même', 'en 30 secondes', 'Règle-le toi-même en 30 secondes'], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const hd = titres(root, [['OpenAI ' + kc('corrige'), s3.start], ['Règle-le ' + kc('toi-même'), s4.start]]);
  const c = bigCard(root);
  logoAt(c, 'chatgpt', 44, 44, 84);
  ui(c, 'OpenAI', 150, 44, 300, 84, 'font:900 56px/1 var(--font)');
  pill(c, '29 octobre 2026', KW - 44 - 370, 52, 370, 68, SOFT, 36);
  ui(c, 'Mise à jour de ChatGPT gratuit', 44, 170, 842, 150, 'font:900 64px/1.08 var(--font)');
  const R = ['Réponses plus courtes', 'Moins d\'accord avec toi', 'Free, Go, sans compte'];
  const rows = R.map((s, i) => { const r = mk(c, 'abs', null); r.dataset.deco = ''; place(r, 44, 360 + i * 170, 842, 142); r.style.cssText += `;border-radius:32px;background:${SOFT}`;
    const ic = mk(r, 'abs', ICON.check()); ic.dataset.deco = ''; place(ic, 28, 28, 86, 86); ic.style.cssText += ';border-radius:50%;background:var(--green);padding:15px';
    ui(r, s, 140, 14, 690, 114, 'font:900 54px/1.05 var(--font)'); return r; });
  ui(c, 'Source : notes de version OpenAI', 44, 900, 842, 64, `font:700 32px/1 var(--font);color:${MUTED}`);
  const big = ui(root, '<span><span style="white-space:nowrap">Règle-le toi-même</span><br><span class="hl" style="--p:1">en 30 secondes</span></span>', KX0, 600, KW, 520, 'justify-content:center;text-align:center;font:900 104px/1.14 var(--font)');
  const tR = [wt(s3, 'corrige') - .1, wt(s3, 'moins') - .1, wt(s3, 'gratuite') - .1], tOut = s4.start - .2;
  ev('whoosh', s3.start + .2, { dur: .4 }); tR.forEach(a => { ev('pop', a); ev('ding', a + .1, { f: 1318 }); }); ev('whoosh', tOut, { dur: .4 }); ev('pop', s4.start + .2); ev('ding', s4.start + .5, { f: 1568 });
  return t => { hd(t);
    const out = P(t, tOut, .35); const pi = P(t, s3.start + .15, .45);
    put(c, { y: (1 - eoBack(pi)) * 160 - eo(out) * 260 + Math.sin(t * 1.5) * 7 * pi, s: (.94 + .06 * eoBack(pi)) * (1 + .01 * Math.sin(t * 1.1)), op: cl(pi * 3) * (1 - out) }); c.style.visibility = out >= 1 ? 'hidden' : 'visible';
    rows.forEach((r, i) => { const p = P(t, tR[i], .4); put(r, { x: (1 - eoBack(p)) * -120 + Math.sin(t * 1.8 + i * 1.7) * 6 * p, op: cl(p * 3) }); });
    const pb = P(t, s4.start + .1, .5); put(big, { y: (1 - eoBack(pb)) * 140 + Math.sin(t * 1.6) * 8 * pb, s: (.9 + .1 * eoBack(pb)) * (1 + .025 * Math.sin(t * 2.2) * pb), op: cl(pb * 3) }); big.style.visibility = t < s4.start ? 'hidden' : 'visible';
  };
});

/* ----- 3 — le réglage pas à pas : Paramètres → Personnalisation → Instructions personnalisées → 4 lignes → Enregistrer ----- */
const LINES = ['Dis-moi franchement quand je me trompe.', 'Commence par les points faibles.', 'Si tu n\'es pas sûr, dis-le.', 'Zéro compliment inutile.'];
scene('reglage', ['Ouvre les paramètres', 'Personnalisation', 'Instructions personnalisées', 'Colle ces 4 lignes', 'Enregistre', 'Paramètres', 'Interface simplifiée',
  'Général', 'Notifications', 'Applis', 'Données', 'Compte', 'Activer la personnalisation', 'Enregistrer', 'Enregistré', ...LINES, LINES.join(' ')], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6');
  const tP = wt(s5, 'personnalisation'), tI = wt(s5, 'instructions'), tL = [wt(s6, 'dis-moi'), wt(s6, 'commence'), wt(s6, 'si'), wt(s6, 'zero')];
  const tS = Math.max(wt(s6, 'enregistre') + .05, tL[3] + 1.3);
  const hd = titres(root, [['Ouvre les ' + kc('paramètres'), s5.start], [kc('Personnalisation'), tP - .1], ['Instructions ' + kc('personnalisées'), tI - .1], ['Colle ces ' + kc('4 lignes'), s6.start], [kc('Enregistre'), tS - .2]]);
  const c = bigCard(root);
  const h1 = ui(c, 'Paramètres', 40, 34, 520, 76, 'font:900 56px/1 var(--font)'), h2 = ui(c, 'Personnalisation', 40, 34, 560, 76, 'font:900 56px/1 var(--font)');
  pill(c, 'Interface simplifiée', KW - 40 - 330, 44, 330, 58, SOFT, 28);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 140, KW, 3); sep.style.background = LINE;
  const list = mk(c, 'abs', null); list.dataset.deco = ''; place(list, 0, 150, KW, 840);
  const ITEMS = ['Général', 'Notifications', 'Personnalisation', 'Applis', 'Données', 'Compte'];
  const rows = ITEMS.map((s, i) => ui(list, s, 26, 6 + i * 138, KW - 52, 122, 'padding-left:34px;border-radius:30px;font:800 54px/1 var(--font)'));
  const pan = mk(c, 'abs', null); pan.dataset.deco = ''; place(pan, 0, 150, KW, 850);
  ui(pan, 'Activer la personnalisation', 40, 8, 650, 96, 'font:800 46px/1.1 var(--font)');
  const tog = mk(pan, 'abs', '<i></i>'); tog.dataset.deco = ''; place(tog, KW - 40 - 130, 20, 130, 72); tog.style.cssText += ';border-radius:999px;background:var(--green)';
  tog.firstChild.style.cssText = 'position:absolute;right:8px;top:8px;width:56px;height:56px;border-radius:50%;background:#fff;display:block';
  ui(pan, 'Instructions personnalisées', 40, 118, 850, 70, 'font:900 50px/1 var(--font)');
  const area = mk(pan, 'abs', null); area.dataset.deco = ''; place(area, 40, 204, 850, 508); area.style.cssText += `;border-radius:30px;border:4px solid ${LINE};background:#FCFCFE`;
  const tl = ui(pan, '', 72, 230, 790, 460, 'align-items:flex-start;white-space:pre-line;font:800 52px/1.26 var(--font)');
  const btn = ui(pan, 'Enregistrer', 40, 736, 850, 100, `justify-content:center;border-radius:30px;background:${INK};color:#fff;font:900 50px/1 var(--font)`);
  const CX = KX0, CY = KY0 + 150;
  const cur = makeCursor(root, [{ t: s5.start + .2, x: 860, y: 1400 }, { t: tP - .15, x: CX + 360, y: CY + 6 + 2 * 138 + 60 }, { t: tP + .5, x: CX + 360, y: CY + 6 + 2 * 138 + 60 },
    { t: tI - .1, x: CX + 420, y: CY + 150 }, { t: tL[0] - .3, x: CX + 420, y: CY + 150 }, { t: tL[0] + .1, x: 900, y: 1400 }, { t: tS - .5, x: 900, y: 1400 }, { t: tS - .05, x: CX + 440, y: CY + 786 }, { t: tS + 2, x: CX + 440, y: CY + 786 }]);
  const clicks = makeClicks(root, cur, [tP, tI, tS]);
  ev('whoosh', s5.start + .05, { dur: .4 }); [tP, tI, tS].forEach(a => ev('tick', a, { f: 2400 })); ev('ding', tS + .1, { f: 1568 });
  tL.forEach((a, i) => { const end = i < 3 ? tL[i + 1] - .25 : a + 1.2; const n = Math.max(3, Math.round((end - a) / .09)); for (let k = 0; k < n; k++) ev('tick', a + k * (end - a) / n, { f: 2600 + (k % 5) * 60, amp: .35 }); });
  return t => { hd(t); pop(c, t, s5.start, 140);
    const sw = P(t, tP + .25, .45), k = io(sw);
    put(list, { x: -1000 * k }); put(pan, { x: 1000 * (1 - k) }); list.style.visibility = sw >= 1 ? 'hidden' : 'visible'; pan.style.visibility = sw <= 0 ? 'hidden' : 'visible';
    h1.style.visibility = t < tP + .45 ? 'visible' : 'hidden'; h2.style.visibility = t < tP + .45 ? 'hidden' : 'visible';
    rows.forEach((r, i) => { const on = i === 2 && t >= tP - .05; r.style.background = on ? 'rgba(108,92,231,.14)' : 'transparent'; r.style.color = on ? 'var(--violet)' : INK; });
    area.style.borderColor = t >= tI ? 'var(--violet)' : LINE;
    tl.textContent = LINES.map((ln, i) => { const end = i < 3 ? tL[i + 1] - .25 : tL[i] + 1.2; return ln.slice(0, Math.round(ln.length * cl((t - tL[i]) / Math.max(.2, end - tL[i])))); }).filter((x, i) => t >= tL[i]).join('\n');
    const done = t >= tS; btn.textContent = done ? 'Enregistré' : 'Enregistrer'; btn.style.background = done ? 'var(--green)' : INK;
    btn.style.transform = `scale(${1 - .06 * Math.sin(P(t, tS - .1, .25) * Math.PI)})`;
    cur.upd(t); clicks(t); };
});

/* ----- 4 — le résultat, même question (exemple) ----- */
const QS = ['Tu as déjà des clients ?', 'Tu peux tenir plusieurs mois ?', 'Tu as testé le week-end ?'];
scene('apres', ['Après : il te questionne', 'ChatGPT', 'Exemple', Q0, 'Attends. Avant de te lancer :', ...QS], (root, m) => {
  const s8 = S(m, 's8');
  const hd = titres(root, [['Après : il te ' + kc('questionne'), m.start + .05]]);
  const { c, qb, av, dt } = chat(root, Q0);
  const ans = ui(c, '<span><span class="hl" style="--p:1">Attends.</span> Avant de te lancer :</span>', 136, 508, 760, 100, 'font:900 56px/1.1 var(--font)');
  const bl = QS.map((s, i) => ui(c, s, 136, 640 + i * 116, 750, 98, `padding:0 34px;border-radius:30px;background:${SOFT};font:800 46px/1.1 var(--font)`));
  const tq = s8.start + .1, tA = wt(s8, 'la') - .1, tB = wt(s8, 'bonnes') - .1;
  ev('whoosh', m.start + .1, { dur: .4 }); ev('pop', tq + .05); ev('pop', tA + .05); QS.forEach((_, i) => { ev('pop', tB + i * .45); ev('ding', tB + i * .45 + .1, { f: 1174 + i * 140 }); });
  return t => { hd(t); pop(c, t, m.start, 140); pop(qb, t, tq, 50); av.style.opacity = t >= tq + .4 ? 1 : 0; dotsUpd(dt, t, tq + .4, tA); pop(ans, t, tA, 40);
    bl.forEach((b, i) => pop(b, t, tB + i * .45, 50)); };
});

/* ----- 5 — bonus : Claude, mêmes lignes dans les préférences du profil (interface simplifiée) ----- */
scene('bonus', ['Ça marche avec Claude', 'Préférences de ton profil', 'Interface simplifiée', 'Enregistrer', 'Enregistré', ...LINES, LINES.join(' ')], (root, m) => {
  const s9 = S(m, 's9');
  const tC = wt(s9, 'claude') - .1, tT = wt(s9, 'colle'), tE = wt(s9, 'profil') + .1, tS = tE + .5;
  const hd = titres(root, [['Ça marche avec ' + kc('Claude'), m.start + .05], ['Préférences de ton ' + kc('profil'), wt(s9, 'preferences') - .1]]);
  const c = bigCard(root);
  logoAt(c, 'claude', 40, 34, 72);
  ui(c, 'Claude', 132, 34, 400, 72, 'font:900 50px/1 var(--font)');
  pill(c, 'Interface simplifiée', KW - 40 - 330, 44, 330, 58, SOFT, 28);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 140, KW, 3); sep.style.background = LINE;
  ui(c, 'Préférences de ton profil', 40, 168, 850, 80, 'font:900 56px/1 var(--font)');
  ui(c, 'Valables pour toutes les conversations', 40, 252, 850, 56, `font:700 34px/1 var(--font);color:${MUTED}`);
  const area = mk(c, 'abs', null); area.dataset.deco = ''; place(area, 40, 340, 850, 480); area.style.cssText += `;border-radius:30px;border:4px solid ${LINE};background:#FCFCFE`;
  const tl = ui(c, '', 72, 366, 790, 430, 'align-items:flex-start;white-space:pre-line;font:800 52px/1.26 var(--font)');
  const btn = ui(c, 'Enregistrer', 40, 860, 850, 100, `justify-content:center;border-radius:30px;background:${INK};color:#fff;font:900 50px/1 var(--font)`);
  const cur = makeCursor(root, [{ t: tC, x: 880, y: 1400 }, { t: tT - .2, x: KX0 + 420, y: KY0 + 560 }, { t: tT + .3, x: KX0 + 420, y: KY0 + 560 }, { t: tE, x: 900, y: 1400 }, { t: tS - .05, x: KX0 + 440, y: KY0 + 910 }, { t: tS + 2, x: KX0 + 440, y: KY0 + 910 }]);
  const clicks = makeClicks(root, cur, [tT, tS]);
  ev('whoosh', tC, { dur: .4 }); ev('tick', tT, { f: 2400 }); ev('tick', tS, { f: 2400 }); ev('ding', tS + .1, { f: 1568 });
  const span = Math.max(1.6, tE - tT - .2), per = span / LINES.length;
  LINES.forEach((ln, i) => { const a = tT + .2 + i * per, n = Math.max(3, Math.round(per / .09)); for (let k = 0; k < n; k++) ev('tick', a + k * per / n, { f: 2600 + (k % 5) * 60, amp: .35 }); });
  return t => { hd(t); pop(c, t, tC, 160);
    area.style.borderColor = t >= tT ? 'var(--violet)' : LINE;
    tl.textContent = LINES.map((ln, i) => { const a = tT + .2 + i * per; return ln.slice(0, Math.round(ln.length * cl((t - a) / (per * .9)))); }).filter((x, i) => t >= tT + .2 + i * per).join('\n');
    const done = t >= tS; btn.textContent = done ? 'Enregistré' : 'Enregistrer'; btn.style.background = done ? 'var(--green)' : INK;
    btn.style.transform = `scale(${1 - .06 * Math.sin(P(t, tS - .1, .25) * Math.PI)})`;
    cur.upd(t); clicks(t); };
});

/* ----- 6 — appel : « Retrouve le détail de tout ça en commentant « non » » → « non » tapé, les 4 lignes arrivent ----- */
scene('cta', ['Commente « règle »', 'règle', 'Les 4 lignes à copier', 'ChatGPT', 'Claude'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">règle</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ['chatgpt', 'claude'].map((k, i) => tile(root, k, 540 - 150 - 14 + i * 178, 470, 150));
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 740, 912, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 560, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 912 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1010, 912, 300); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 70, 150, 160);
  const dt = txt(doc, 'mname', 'Les 4 lignes à copier', 224, 40, 650, 220); dt.style.cssText += ';display:flex;align-items:center;font:900 64px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'règle', typeAt = wt(k1, 'commentant') + .25, ST = .16, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(wt(k1, 'envoie') - .1, tSend + .3);
  ev('whoosh', m.start + .2, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .35 + i * .08)); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .35 + i * .08, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 5 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const pc = P(t, m.start + .6, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
