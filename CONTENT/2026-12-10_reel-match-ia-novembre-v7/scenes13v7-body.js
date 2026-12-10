/* ===== reel n°13 v7 « Quelle IA choisir ? » — format v2 (logos des IA en colonne + grande grille 2 × 2 qui se remplit, le logo vole dans sa case quand la voix le nomme),
   retour de Hari sur le n°11 v7 (« mieux avec les logos et le classement derrière comme avant ») + règles v7 : pas de « Reflex IA » en scène, fond pleine page à ronds flous, caméra fixe, titres en gros.
   Sources : pages officielles lues le 30/11/2026 (../2026-11-30_reel-match-ia-novembre/SCRIPT.md). ===== */
OUV.pillY = 1330;
Object.assign(TOOLS, { chatgpt: ['ChatGPT', 'logo'], claude: ['Claude', 'logo'], gemini: ['Gemini', 'logo'], mistral: ['Mistral', 'logo'] });
const ORD13 = ['chatgpt', 'claude', 'gemini', 'mistral'];
const BG13 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['nouveau', 'usages'].forEach(k => ORIG[k] = BG13);
ORIG.gratuit = ['#FBF1ED', 'rgba(229,56,100,.10)', 'rgba(255,193,7,.12)'];
const TL13 = 120, ROWY13 = i => 476 + i * 270, COLX13 = 84 + (150 - TL13) / 2, R13 = '#E5383B';
/* colonne des IA : carré blanc + nom dessous ; celle qui est nommée est cerclée de jaune */
function toolCol13(root, tIn) {
  const rows = ORD13.map((k, i) => { const b = badge(root, k, COLX13, ROWY13(i), TL13); const tx = txt(root, 'mtool', TOOLS[k][0], 84, ROWY13(i) + TL13 + 6, 150, 28);
    tx.style.cssText += ';display:flex;justify-content:center;align-items:center;font:800 28px/28px var(--font);color:var(--fg);letter-spacing:-.01em;white-space:nowrap'; b.style.zIndex = 6; tx.style.zIndex = 6; return { k, b, tx }; });
  return (t, hot) => rows.forEach(({ k, b, tx }, i) => { const p = P(t, tIn + i * .06, .4), h = hot === k ? 1 : 0;
    put(b, { y: (1 - eoBack(p)) * 90, s: 1 + .08 * h, op: cl(p * 3) }); put(tx, { y: (1 - eoBack(p)) * 90, op: cl(p * 3) });
    b.style.outline = h ? '5px solid var(--yellow)' : 'none'; b.style.outlineOffset = '-5px'; });
}
/* grille 2 × 2 de grandes cases (328 × 537) : intitulé, emplacement du logo, nom ; le logo vole de la colonne à sa case */
function grille13(root, items, opt = {}) {
  const red = !!opt.red, isNew = !!opt.isNew, W = 328, H = 537, G = 18, X0 = 256, Y0 = 440, D = 200;
  return items.map((it, i) => { const x = X0 + (i % 2) * (W + G), y = Y0 + Math.floor(i / 2) * (H + G);
    const c = mk(root, 'abs', null); c.dataset.deco = ''; c.dataset.box = ''; place(c, x, y, W, H); c.style.cssText += ';border-radius:30px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.13)';
    const lb = txt(c, 'mlab', it.label, 20, 44, W - 40, 110); lb.style.cssText += `;display:flex;align-items:center;justify-content:center;text-align:center;font:900 ${it.fs || 42}px/1.04 var(--font);color:#0F1020;letter-spacing:-.025em`;
    const sy = 186, sx = (W - D) / 2;
    const slot = mk(c, 'abs', null); slot.dataset.deco = ''; place(slot, sx, sy, D, D); slot.style.cssText += `;border-radius:${D * .25}px;border:5px dashed #CFCDE0`;
    const land = badge(c, it.tool, sx, sy, D);
    const nm = txt(c, 'mname', TOOLS[it.tool][0], 16, sy + D + 22, W - 32, 50); nm.style.cssText += `;display:flex;justify-content:center;align-items:center;font:900 40px/50px var(--font);color:${red ? 'var(--red)' : '#0E8F5F'}`;
    const fly = badge(root, it.tool, 0, 0, D); fly.style.zIndex = 30;
    const x0 = COLX13 + TL13 / 2 - D / 2, y0 = ROWY13(ORD13.indexOf(it.tool)) + TL13 / 2 - D / 2, gx = x + sx, gy = y + sy;
    let flag = null;
    if (isNew) { flag = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 6l4.6 12.4L41 24l-12.4 4.6L24 41l-4.6-12.4L7 24l12.4-5.6z" fill="#0F1020"/></svg>'); flag.dataset.deco = ''; place(flag, sx + D - 30, sy - 30, 64, 64); flag.style.cssText += ';border-radius:50%;background:var(--yellow);padding:10px;box-shadow:0 6px 14px rgba(0,0,0,.2)'; }
    else if (red) { flag = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 8v20M24 36v3" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/></svg>'); flag.dataset.deco = ''; place(flag, sx + D - 30, sy - 30, 64, 64); flag.style.cssText += `;border-radius:50%;background:${R13};padding:10px;box-shadow:0 6px 14px rgba(0,0,0,.2)`; }
    return { it, upd(t) { const pin = P(t, it.tq, .4), pf = P(t, it.tt, .5), landed = pf >= 1, bump = landed ? Math.sin(P(t, it.tt + .5, .35) * Math.PI) : 0;
        const shake = red && landed ? Math.sin(t * 60) * 8 * (1 - P(t, it.tt + .5, .5)) : 0;
        put(c, { x: shake, y: (1 - eoBack(pin)) * 160 - 10 * bump, s: (.85 + .15 * eoBack(pin)) * (1 + .03 * bump), op: cl(pin * 3) });
        const k = io(pf), fx = lerp(x0, gx, k), fy = lerp(y0, gy, eo(cl(pf * 1.7)));
        fly.style.transform = `translate(${fx}px,${fy}px) scale(${1 + .1 * Math.sin(Math.PI * pf)})`; fly.style.opacity = pf > 0 && !landed && fx > 236 ? 1 : 0; fly.style.zIndex = fx > x - 24 ? 30 : 5;
        land.style.opacity = landed ? 1 : 0; slot.style.opacity = landed ? 0 : 1;
        put(nm, { y: (1 - eoBack(P(t, it.tt + .4, .35))) * 24, op: cl(P(t, it.tt + .4, .35) * 3) });
        if (flag) put(flag, { s: .3 + .7 * eoBack(P(t, it.tt + .55, .35)), op: cl(P(t, it.tt + .55, .3) * 3) }); } }; });
}
const hot13 = (cases, t) => { let h = null; cases.forEach(c => { if (t >= c.it.tt - .1 && t < c.it.tt + .7) h = c.it.tool; }); return h; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — ce qui est sorti depuis l'été : une case par IA, son logo vole dedans quand la voix la nomme ----- */
const NW13 = [['GPT-6', 'chatgpt', 'chatgpt'], ['Fable, son plus fort', 'claude', 'claude'], ['Gemini 4', 'gemini', 'gemini'], ['Le Chat devient Vibe', 'mistral', 'mistral', 38]];
scene('nouveau', ['Ce qui est sorti', ...NW13.map(u => u[0]), ...ORD13.map(k => TOOLS[k][0]), 'Depuis l’été,', 'tout a bougé'], (root, m) => {
  const s2 = S(m, 's2');
  const hd = titres(root, [['Ce qui est ' + kc('sorti'), s2.start - .1]]);
  const col = toolCol13(root, m.start - 1);
  const ctx = mk(root, 'abs', null); ctx.dataset.deco = ''; place(ctx, 256, 640, 674, 500); ctx.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 16px 40px rgba(20,15,50,.13)';
  const ctxT = txt(ctx, 'mlab', '<div>Depuis l’été,</div><div><span class="hl" style="--p:1">tout a bougé</span></div>', 30, 60, 614, 380); ctxT.style.cssText += ';display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:900 76px/1.12 var(--font);color:#0F1020;letter-spacing:-.03em';
  const W4 = ['chatgpt', 'claude', 'google', 'chat'].map((w, i) => i === 3 ? wt(s2, 'mistral') : wt(s2, w, 0));
  const ctxIn = s2.start - .05, ctxOut = W4[0] - .55;
  ev('pop', ctxIn + .05);
  const cases = grille13(root, NW13.map(([label, tool, w, fs], i) => ({ label, tool, fs, tq: W4[i] - .15, tt: W4[i] + .1 })), { isNew: true });
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1568 }); });
  return t => { hd(t); col(t, hot13(cases, t)); cases.forEach(c => c.upd(t));
    const pi = P(t, ctxIn, .4), po = P(t, ctxOut, .3); put(ctx, { y: (1 - eoBack(pi)) * 120 - po * 80, s: .9 + .1 * eoBack(pi), op: t >= ctxOut + .3 ? 0 : cl(pi * 3) * (1 - po) }); ctx.style.visibility = t >= ctxOut + .3 || t < ctxIn ? 'hidden' : 'visible'; };
});

/* ----- 2 — si tu veux… prends ça : usages du comparatif ----- */
const US13 = [['Écrire un long texte', 'claude', 'ecrire', 'claude'], ['Images et vidéo', 'gemini', 'images', 'gemini'], ['Un peu de tout', 'chatgpt', 'peu', 'chatgpt'], ['Données en Europe', 'mistral', 'garder', 'mistral']];
scene('usages', ['Si tu veux… prends ça', ...US13.map(u => u[0]), ...ORD13.map(k => TOOLS[k][0])], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const hd = titres(root, [['Si tu veux… ' + kc('prends ça'), s3.start - .05]]);
  const col = toolCol13(root, m.start - 1);
  const cases = grille13(root, US13.map(([label, tool, q, a], i) => ({ label, tool, tq: wt(s4, q) - .1, tt: wt(s4, a) - .05 })));
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('ding', c.it.tt + .48, { f: 1318 }); });
  return t => { hd(t); col(t, hot13(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 3 — le gratuit : une case rouge par IA ----- */
const RF13 = [['Version allégée + pub', 'chatgpt', 'chatgpt'], ['Quota toutes les 5 h', 'claude', 'claude'], ['Top modèles payants', 'gemini', 'gemini'], ['Messages limités', 'mistral', 'vibe']];
scene('gratuit', ['Gratuit : attention', ...RF13.map(u => u[0]), ...ORD13.map(k => TOOLS[k][0])], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6');
  const hd = titres(root, [['Gratuit : ' + kc('attention', R13), s5.start - .05]]);
  const col = toolCol13(root, m.start - 1);
  const cases = grille13(root, RF13.map(([label, tool, w], i) => ({ label, tool, tq: s5.start + .3 + i * .12, tt: wt(s6, w) + .05 })), { red: true });
  cases.forEach(c => { ev('pop', c.it.tq + .05); ev('whoosh', c.it.tt, { dur: .35 }); ev('thump', c.it.tt + .48, { amp: .5 }); ev('tick', c.it.tt + .6, { f: 900 }); });
  return t => { hd(t); col(t, hot13(cases, t)); cases.forEach(c => c.upd(t)); };
});

/* ----- 4 — appel : « Retrouve le détail de tout ça en commentant « IA » » ----- */
scene('cta', ['Commente « IA »', 'IA', 'Le détail de tout ça'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">IA</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'Le détail de tout ça', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'IA', typeAt = wt(k1, 'commentant') + .1, ST = .14, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(tSend + .3, wt(k1, 'detail') - .1);
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
