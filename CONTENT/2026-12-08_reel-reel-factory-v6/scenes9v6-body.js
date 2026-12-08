/* ===== reel n°9 v6 « Usine à reels » — style caméra validé (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026).
   Un plateau par scène, la caméra va chercher ce que dit la voix, glissements ; titre court par idée ; sous-titres gardés.
   Vrai : images des reels publiés n°1 à 8 (REELS_INSTAGRAM, 6 images/s), les deux vrais avant/après du n°8 (fond sombre → clair,
   couverture au titre illisible → lisible), la vraie demande de Hari « Refais la couverture, qu'on voie bien le titre » et la réponse,
   le texte de ce reel, les noms réels des briques (glisse, halo, sticker, pastille) et des fichiers du système.
   Reconstitué (étiqueté) : éditeur de montage à la main, espace Claude, document de validation, conversations, Instagram. ===== */
OUV.pillY = 1330;
const Q9BG = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['craft', 'claude', 'valide', 'refait', 'systeme', 'nouvelle', 'montage'].forEach(k => ORIG[k] = Q9BG);
const Q9M = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace", Q9V = '#6C5CE7', Q9G = '#19A974';
const q9tag = (p, text, x, y, w = 300) => ui(p, text, x, y, w, 36, 'justify-content:center;border-radius:18px;background:rgba(15,16,32,.08);font:700 20px/1 var(--font);color:#6A6B80;white-space:nowrap');
/* un vrai reel qui défile (18 images, 6 images/s, en boucle) */
function q9clip(p, k, x, y, w, css = '') {
  const h = Math.round(w * 16 / 9), b = bx(p, x, y, w, h, 'border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.22);' + css);
  const fr = []; for (let i = 1; i <= 18; i++) { const im = img(b, `assets/reels/r${k}/${String(i).padStart(2, '0')}.jpg`); im.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0'; fr.push(im); }
  let cur = -1; const upd = (t, a = 0) => { const n = Math.floor(Math.max(0, t - a) * 6) % 18; if (n !== cur) { if (cur >= 0) fr[cur].style.opacity = 0; fr[n].style.opacity = 1; cur = n; } };
  upd(0); return { b, w, h, upd };
}
/* une vraie image fixe en format reel */
const q9still = (p, src, x, y, w) => { const h = Math.round(w * 16 / 9), b = bx(p, x, y, w, h, 'border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.22)'); const i = img(b, src); i.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover'; return { b, i, h }; };
const q9bubble = (p, html, x, y, w, h, me = true) => ui(p, html, x, y, w, h, `justify-content:flex-start;padding:0 30px;border-radius:26px;background:${me ? '#F0EEE6' : '#fff'};${me ? '' : 'border:2px solid #E5E2D8;'}font:600 36px/1.3 var(--font);color:#141413;white-space:normal`);
const q9show = (e, t, a) => { const p = P(t, a, .25); e.style.opacity = cl(p * 3); e.style.transform = `translateY(${((1 - eo(p)) * 24).toFixed(1)}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le fond, puis la forme : un vrai reel qu'on quitte, puis le montage à la main (éditeur reconstitué) ----- */
scene('craft', ['Il faut du fond', 'Sinon on décroche', 'Et de la forme', 'Des effets', 'Des transitions', 'Tout écrit au mot près'], (root, m) => {
  const s2 = S(m, 's2'), s3 = S(m, 's3');
  const tDe = wt(s2, 'decroche') - .15, tFo = wt(s3, 'forme') - .2, tEf = wt(s3, 'effets') - .15, tTr = wt(s3, 'transition') - .15, tEc = wt(s3, 'ecrit') - .2;
  const hd = titres(root, [['Il faut ' + kc('du fond'), s2.start - .1], ['Sinon on ' + kc('décroche'), tDe - .1], ['Et de ' + kc('la forme'), tFo], ['Des ' + kc('effets'), tEf], ['Des ' + kc('transitions'), tTr], ['Tout écrit ' + kc('au mot près'), tEc]]);
  const PL = plateau(root), W = PL.w;
  /* le fil : un vrai reel, puis le pouce le fait défiler */
  const feed = bx(W, 270, 20, 540, 960, 'border-radius:26px;overflow:hidden;background:#0F1020;box-shadow:0 24px 60px rgba(20,15,50,.25)');
  const A = q9clip(feed, 7, 0, 0, 540, 'border-radius:0;box-shadow:none'), B = q9clip(feed, 4, 0, 960, 540, 'border-radius:0;box-shadow:none');
  q9tag(W, 'Vrais reels', 830, 40, 200);
  /* l'éditeur à la main (reconstitution) */
  const E = carte(W, 40, 1100, 1000, 1000, 'overflow:hidden'); ui(E, 'Montage à la main', 30, 18, 600, 60, 'font:900 36px/1 var(--font);white-space:nowrap'); recon(E, 750, 30);
  const PV = q9clip(E, 3, 30, 96, 250, 'border-radius:14px;box-shadow:none;border:2px solid #E4E2EE');
  const pan = bx(E, 310, 96, 660, 444, 'border-radius:18px;background:#F6F5FB'); ui(pan, 'Effets', 24, 14, 300, 50, 'font:800 30px/1 var(--font);white-space:nowrap');
  const FX = ['Zoom', 'Fondu', 'Glisse', 'Halo', 'Secousse', 'Sticker'].map((n, i) => ui(pan, n, 24 + (i % 2) * 318, 84 + Math.floor(i / 2) * 116, 296, 96, 'justify-content:center;border-radius:16px;background:#fff;border:2px solid #E4E2EE;font:700 32px/1 var(--font);white-space:nowrap'));
  const TY = [600, 700, 800, 900], TN = ['Vidéo', 'Effets', 'Texte', 'Voix'];
  TN.forEach((n, i) => { ui(E, n, 24, TY[i], 130, 80, 'font:800 26px/1 var(--font);color:#6A6B80;white-space:nowrap'); bx(E, 160, TY[i], 816, 80, 'border-radius:12px;background:#F4F3F8'); });
  const CL = [0, 1, 2, 3, 4, 5].map(i => bx(E, 164 + i * 135, TY[0] + 6, 129, 68, `border-radius:10px;background:${['#B9B0F5', '#A8D8F0', '#C6E9D2'][i % 3]}`));
  const TRN = [1, 2, 3, 4, 5].map(i => { const d = bx(E, 164 + i * 135 - 20, TY[0] + 20, 40, 40, 'background:#0F1020;transform:rotate(45deg);border-radius:6px'); return d; });
  const FXC = [[180, 'Zoom'], [430, 'Glisse'], [690, 'Halo']].map(([x, n]) => ui(E, n, x, TY[1] + 8, 200, 64, 'justify-content:center;border-radius:10px;background:#6C5CE7;font:800 26px/1 var(--font);color:#fff;white-space:nowrap'));
  const WD = ['Il', 'faut', 'du', 'fond,', 'sinon', 'on', 'décroche.'], WW = [50, 86, 64, 96, 110, 60, 160]; let wx = 166;
  const TXW = WD.map((w, i) => { const e = ui(E, w, wx, TY[2] + 10, WW[i], 60, 'justify-content:center;border-radius:8px;background:#FFE7A8;font:700 24px/1 var(--font);white-space:nowrap'); wx += WW[i] + 8; return e; });
  const WV = bx(E, 164, TY[3] + 10, 808, 60, ''); WV.innerHTML = '<svg viewBox="0 0 808 60" width="100%" height="100%">' + Array.from({ length: 101 }, (_, i) => { const a = 6 + 24 * Math.abs(Math.sin(i * .7) * Math.cos(i * .23)); return `<rect x="${i * 8}" y="${30 - a}" width="5" height="${2 * a}" rx="2" fill="#9A93C9"/>`; }).join('') + '</svg>';
  const head = bx(E, 164, TY[0] - 14, 4, 408, 'background:#E5383B');
  const dragX = 1240, tDr = tEf + .1;
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 820 }, { t: tDe - .35, x: 560, y: 820 }, { t: tDe + .25, x: 560, y: 260 }, { t: tFo, x: 700, y: 700 }, { t: tDr - .1, x: 230 + 310 + 160, y: 1100 + 96 + 132 }, { t: tDr + .7, x: 260, y: 1100 + TY[1] + 40 }, { t: tTr, x: 400, y: 1100 + TY[0] + 40 }, { t: tEc, x: 300, y: 1100 + TY[2] + 40 }, { t: m.end, x: 800, y: 1100 + TY[2] + 40 }]);
  const clk = makeClicks(W, cur, [tDr - .05, tDr + .7]);
  const tTX = TXW.map((_, i) => tEc + .15 + i * .14);
  ev('whoosh', tDe, { dur: .45 }); ev('whoosh', tFo, { dur: .7 }); ev('pop', tDr, { amp: .4 }); FXC.forEach((_, i) => ev('pop', tDr + .7 + i * .2, { amp: .35 })); TRN.forEach((_, i) => ev('tick', tTr + .1 + i * .16, { f: 2600, amp: .3 })); tTX.forEach(a => ev('tick', a, { f: 2900, amp: .25 })); ev('ding', tTX[6] + .2, { f: 1568 });
  return t => { hd(t); A.upd(t); B.upd(t, tDe); const sw = io(P(t, tDe, .45)); A.b.style.transform = `translateY(${(-960 * sw).toFixed(1)}px)`; B.b.style.transform = `translateY(${(-960 * sw).toFixed(1)}px)`;
    PV.upd(t, tFo); FXC.forEach((e, i) => glisse(e, t, tDr + .7 + i * .2, 0, -60, .3)); FX[2].style.borderColor = t >= tDr - .05 && t < tDr + .7 ? '#6C5CE7' : '#E4E2EE';
    TRN.forEach((d, i) => { const p = P(t, tTr + .1 + i * .16, .25); d.style.opacity = cl(p * 3); d.style.transform = `rotate(45deg) scale(${(.3 + .7 * eoBack(p)).toFixed(3)})`; });
    TXW.forEach((e, i) => q9show(e, t, tTX[i])); head.style.transform = `translateX(${(cl((t - tFo) / (m.end - tFo)) * 780).toFixed(1)}px)`;
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1 }, { t: tFo - .1, x: 540, y: 500, z: 1 }, { t: tFo + .6, x: 540, y: 1600, z: 1 }, { t: tEf - .1, x: 540, y: 1600, z: 1 }, { t: tEf + .4, x: 600, y: 1610, z: 1.15 }, { t: tTr - .1, x: 600, y: 1610, z: 1.15 },
      { t: tTr + .4, x: 560, y: 1100 + TY[0] + 40, z: 1.7 }, { t: tEc - .1, x: 560, y: 1100 + TY[0] + 40, z: 1.7 }, { t: tEc + .4, x: 500, y: 1100 + TY[2] + 40, z: 1.9 }, { t: m.end, x: 520, y: 1100 + TY[2] + 40, z: 1.95 }]);
    cur.upd(t, (t > tDe - .5 && t < tDe + .5) || t > tFo + .4 ? 1 : 0); clk(t); };
});

/* ----- 2 — Claude fait tout le reste : quatre postes, la caméra passe de l'un à l'autre (espace reconstitué, contenus réels) ----- */
const Q9L = ['Je ne monte plus mes reels :', 'c\'est Claude qui le fait.', 'Les reels accrochent le plus,', 'mais en faire un, c\'est', 'un casse-tête.'];
scene('claude', ['Claude écrit le script', 'Il choisit les images', 'Il place les effets', 'Il cale la voix'], (root, m) => {
  const s5 = S(m, 's5'), tSc = wt(s5, 'script') - .35, tIm = wt(s5, 'images') - .4, tEf = wt(s5, 'effets') - .35, tVo = wt(s5, 'voix') - .35;
  const hd = titres(root, [[kc('Claude') + ' écrit le script', s5.start - .1], ['Il choisit ' + kc('les images'), tIm], ['Il place ' + kc('les effets'), tEf], ['Il cale ' + kc('la voix'), tVo]]);
  const PL = plateau(root), W = PL.w;
  const T = [[40, 0], [550, 0], [40, 510], [550, 510]].map(([x, y]) => carte(W, x, y, 490, 490, 'overflow:hidden'));
  ['Script', 'Images', 'Effets', 'Voix'].forEach((n, i) => ui(T[i], n, 24, 16, 300, 50, 'font:900 30px/1 var(--font);white-space:nowrap'));
  recon(W, 820, 1010);
  const SL = Q9L.map((l, i) => ui(T[0], '', 24, 84 + i * 72, 450, 60, `font:600 25px/1.2 ${Q9M};color:#3D3D52;white-space:nowrap`));
  const IM = ['pin1', 'oc1', 'rf2'].map((k, i) => { const c = capture(T[1], `assets/shots/${k}.jpg`, 20 + i * 152, 90, 140, 1080, k === 'pin1' ? 1620 : 1350); const b = tickBadge(T[1], 20 + i * 152 + 96, 84 + (k === 'pin1' ? 210 : 175) - 50, 48); return { c, b }; });
  const FV = q9clip(T[2], 8, 24, 80, 220, 'box-shadow:none;border:2px solid #E4E2EE;border-radius:14px');
  const FC = ['glisse', 'halo', 'sticker', 'pastille'].map((n, i) => ui(T[2], n, 270, 90 + i * 92, 196, 72, `justify-content:center;border-radius:14px;background:#6C5CE7;font:800 27px/1 ${Q9M};color:#fff;white-space:nowrap`));
  const WV = bx(T[3], 24, 150, 442, 180, ''); WV.innerHTML = '<svg viewBox="0 0 442 180" width="100%" height="100%">' + Array.from({ length: 55 }, (_, i) => { const a = 10 + 70 * Math.abs(Math.sin(i * .9) * Math.cos(i * .31)); return `<rect x="${i * 8}" y="${90 - a}" width="5" height="${2 * a}" rx="2" fill="#6C5CE7"/>`; }).join('') + '</svg>';
  const WM = bx(T[3], 24, 150, 442, 180, 'background:#fff;transform-origin:100% 50%');
  ui(T[3], 'Une seule prise', 24, 380, 440, 60, 'font:800 30px/1 var(--font);color:#6A6B80;white-space:nowrap');
  const LG = bx(W, 470, 430, 140, 140, 'border-radius:50%;background:#fff;box-shadow:0 14px 40px rgba(20,15,50,.2)'); logoAt(LG, 'claude', 25, 25, 90);
  const tL = Q9L.map((_, i) => tSc - .3 + i * .22), tB = IM.map((_, i) => tIm + .25 + i * .2), tF = FC.map((_, i) => tEf + .2 + i * .14);
  ev('whoosh', tSc - .4, { dur: .5 }); ticks(tL[0], 10, 2600); ev('whoosh', tIm - .1, { dur: .45 }); tB.forEach(a => ev('pop', a, { amp: .35 })); ev('whoosh', tEf - .1, { dur: .45 }); tF.forEach(a => ev('pop', a, { amp: .3 })); ev('whoosh', tVo - .1, { dur: .45 }); ev('ding', tVo + .6, { f: 1568 });
  return t => { hd(t); SL.forEach((e, i) => typeIn(e, Q9L[i], t, tL[i], tL[i] + .2)); IM.forEach(({ b }, i) => { const p = P(t, tB[i], .25); b.style.opacity = cl(p * 3); b.style.transform = `scale(${(.5 + .5 * eoBack(p)).toFixed(3)})`; });
    FV.upd(t, tEf); FC.forEach((e, i) => glisse(e, t, tF[i], 60, 0, .3)); WM.style.transform = `scaleX(${(1 - io(P(t, tVo, 1.0))).toFixed(3)})`;
    LG.style.transform = `rotate(${(t * 40).toFixed(1)}deg)`; LG.style.opacity = 1 - P(t, tSc - .5, .2);
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1 }, { t: tSc - .45, x: 540, y: 500, z: 1 }, { t: tSc + .05, x: 285, y: 245, z: 1.9 }, { t: tIm - .15, x: 285, y: 245, z: 1.9 }, { t: tIm + .25, x: 795, y: 245, z: 1.9 },
      { t: tEf - .15, x: 795, y: 245, z: 1.9 }, { t: tEf + .25, x: 285, y: 755, z: 1.9 }, { t: tVo - .15, x: 285, y: 755, z: 1.9 }, { t: tVo + .25, x: 795, y: 755, z: 1.9 }, { t: m.end - .3, x: 795, y: 755, z: 1.9 }, { t: m.end, x: 700, y: 650, z: 1.5 }]); };
});

/* ----- 3 — toi, tu valides le texte (document reconstitué, texte réel de ce reel) ----- */
const Q9T = ['Je ne monte plus mes reels : c\'est Claude qui le fait.', 'Les reels accrochent le plus, mais en faire un, c\'est un casse-tête.', 'Il faut du fond, sinon on décroche.', 'Et de la forme : des effets, une transition toutes les quelques secondes…', 'Claude écrit le script, choisit les images, place les effets et cale la voix.'];
scene('valide', ['Tu valides le texte', 'C\'est tout', 'Valider', 'Validé ✓'], (root, m) => {
  const s6 = S(m, 's6'), tVa = wt(s6, 'valides') - .2, tCl = wt(s6, 'texte'), tTo = wt(s6, 'tout') - .15;
  const hd = titres(root, [['Tu ' + kc('valides') + ' le texte', s6.start - .1], [kc('C\'est tout'), tTo]]);
  const PL = plateau(root), W = PL.w;
  const D = carte(W, 40, 0, 1000, 1000); ui(D, 'Texte du reel', 36, 26, 600, 64, 'font:900 40px/1 var(--font);white-space:nowrap'); recon(D, 740, 40);
  Q9T.forEach((l, i) => ui(D, l, 36, 120 + i * 150, 928, 130, `align-items:flex-start;display:block;font:400 36px/1.4 'Bitstream Charter','Charter','Caladea',Georgia,serif;color:#141413;white-space:normal`));
  const btn = ui(D, 'Valider', 640, 880, 330, 92, 'justify-content:center;border-radius:46px;background:#0F1020;font:800 38px/1 var(--font);color:#fff;white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 600, y: 500 }, { t: tCl - .15, x: 845, y: 926 }, { t: m.end, x: 845, y: 926 }]); const clk = makeClicks(W, cur, [tCl]);
  ev('whoosh', m.start + .05, { dur: .4 }); ev('pop', tCl, { amp: .5 }); ev('thump', tTo + .1, { amp: .45 });
  return t => { hd(t); const ok = t >= tCl; btn.textContent = ok ? 'Validé ✓' : 'Valider'; btn.style.background = ok ? Q9G : '#0F1020'; btn.style.transform = `scale(${(1 - .07 * Math.sin(Math.PI * P(t, tCl - .05, .2))).toFixed(3)})`;
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1 }, { t: tVa, x: 540, y: 500, z: 1 }, { t: tCl + .1, x: 560, y: 560, z: 1.1 }, { t: m.end, x: 562, y: 565, z: 1.11 }]); cur.upd(t, 1); clk(t); };
});

/* ----- 4 — tu le dis, il refait : la vraie demande de Hari, puis deux vrais avant/après du n°8 ----- */
scene('refait', ['Ça ne te plaît pas ?', 'Tu le dis', 'Il refait', 'Fond trop sombre', 'Titre illisible', 'Une phrase, corrigé', 'Avant', 'Après'], (root, m) => {
  const s7 = S(m, 's7'), s8 = S(m, 's8'), tDi = wt(s7, 'dis') - .4, tRe = wt(s7, 'refait') - .15, tSo = s8.start, tTi = wt(s8, 'titre') - .15, tPh = wt(s8, 'phrase') - .2, tCo = wt(s8, 'corrige') - .1;
  const hd = titres(root, [['Ça ne te ' + kc('plaît pas') + ' ?', s7.start - .1], [kc('Tu le dis'), tDi], ['Il ' + kc('refait'), tRe], ['Fond ' + kc('trop sombre'), tSo - .1], ['Titre ' + kc('illisible'), tTi], ['Une phrase, ' + kc('corrigé'), tPh]]);
  const PL = plateau(root), W = PL.w;
  const C = carte(W, 40, 0, 1000, 900, 'background:#FAF9F5'); logoAt(C, 'claude', 30, 26, 52); ui(C, 'Claude', 96, 24, 300, 56, 'font:800 36px/1 var(--font);white-space:nowrap'); recon(C, 740, 36);
  const MSG = 'Refais la couverture, qu\'on voie bien le titre';
  const u = q9bubble(C, '', 160, 180, 800, 220), r = q9bubble(C, 'C\'est refait.', 40, 470, 420, 110, false); logoAt(C, 'claude', 40, 610, 52);
  q9tag(C, 'Vraie demande', 160, 140, 240);
  const PA = [['fond', 40], ['cover', 560]].map(([k, x]) => { const av = q9still(W, `assets/ba/${k}-avant.jpg`, x, 1060, 480), ap = q9still(W, `assets/ba/${k}-apres.jpg`, x, 1060, 480); ap.b.style.boxShadow = 'none'; const lb = pastille(W, 'Avant', x + 140, 1000, 200, '#0F1020', 30); return { av, ap, lb }; });
  const tW = [tPh + .1, tCo - .05];
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 700 }, { t: tDi - .2, x: 900, y: 760 }, { t: tRe + .2, x: 900, y: 760 }, { t: m.end, x: 900, y: 760 }]);
  ticks(tDi, 10, 2500); ev('pop', tRe, { amp: .45 }); ev('whoosh', tSo - .2, { dur: .6 }); ev('whoosh', tTi - .1, { dur: .45 }); tW.forEach(a => ev('whoosh', a, { dur: .5, amp: .4 })); ev('ding', tCo + .3, { f: 1568 });
  return t => { hd(t); typeIn(u, MSG, t, tDi, tDi + .7); u.style.visibility = t < tDi - .05 ? 'hidden' : 'visible'; q9show(r, t, tRe);
    PA.forEach(({ ap, lb }, i) => { const s = io(P(t, tW[i], .6)); ap.b.style.clipPath = `inset(0 ${(100 - 100 * s).toFixed(1)}% 0 0)`; lb.textContent = t >= tW[i] + .3 ? 'Après' : 'Avant'; lb.style.background = t >= tW[i] + .3 ? Q9G : '#0F1020'; pastilleUpd(lb, t, i ? tTi : tSo); });
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1 }, { t: tSo - .3, x: 540, y: 450, z: 1 }, { t: tSo + .3, x: 300, y: 1440, z: 1.05 }, { t: tTi - .1, x: 300, y: 1440, z: 1.05 }, { t: tTi + .3, x: 780, y: 1440, z: 1.05 }, { t: tPh - .2, x: 780, y: 1440, z: 1.05 }, { t: tPh + .4, x: 540, y: 1450, z: .98 }, { t: m.end, x: 540, y: 1450, z: .99 }]);
    cur.upd(t, t < tSo - .2 ? 1 : 0); };
});

/* ----- 5 — un système réglé une fois : charte, ton, effets (contenus réels du système, cadenas) ----- */
scene('systeme', ['C\'est un système', 'Réglé une seule fois', 'Ta charte', 'Ton ton', 'Tes effets préférés'], (root, m) => {
  const s9 = S(m, 's9'), tRe = wt(s9, 'regles') - .2, tCh = wt(s9, 'charte') - .25, tTo = wt(s9, 'ton', 1) - .2, tEf = wt(s9, 'effets') - .2;
  const hd = titres(root, [["C'est un " + kc('système'), s9.start - .1], ['Réglé ' + kc('une seule fois'), tRe], [kc('Ta charte'), tCh], ['Ton ' + kc('ton'), tTo], ['Tes ' + kc('effets préférés'), tEf]]);
  const PL = plateau(root), W = PL.w;
  const LOCK = o => `<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M15 22v-6a9 9 0 0 1 18 0${o ? '' : 'v6'}" fill="none" stroke="#0F1020" stroke-width="4.5" stroke-linecap="round" transform="${o ? 'translate(9 -4)' : ''}"/><rect x="10" y="22" width="28" height="22" rx="5" fill="#0F1020"/></svg>`;
  const K = [['Ta charte', 40], ['Ton ton', 375], ['Tes effets', 710]].map(([n, x]) => { const c = carte(W, x, 60, 330, 880); ui(c, n, 24, 26, 290, 60, 'font:900 38px/1 var(--font);white-space:nowrap'); const lk = bx(c, 250, 24, 56, 56, ''); lk.innerHTML = LOCK(true); return { c, lk }; });
  ['#6C5CE7', '#3B8BD4', '#19A974', '#0F1020'].forEach((col, i) => bx(K[0].c, 24 + (i % 2) * 145, 120 + Math.floor(i / 2) * 145, 130, 130, `border-radius:20px;background:${col}`));
  ui(K[0].c, 'Aa', 24, 430, 280, 140, 'font:900 120px/1 var(--font);white-space:nowrap'); ui(K[0].c, 'Couverture', 24, 600, 280, 50, 'font:700 30px/1 var(--font);color:#6A6B80;white-space:nowrap');
  ['Ton copain', 'Tutoiement', 'Voix Zubenelgenubi'].forEach((n, i) => ui(K[1].c, n, 24, 120 + i * 110, 282, 90, 'justify-content:center;border-radius:16px;background:#F4F3F8;font:700 29px/1 var(--font);white-space:nowrap'));
  ['glisse', 'halo', 'sticker', 'pastille', 'titres'].forEach((n, i) => ui(K[2].c, n, 24, 120 + i * 104, 282, 86, `justify-content:center;border-radius:16px;background:#6C5CE7;font:800 30px/1 ${Q9M};color:#fff;white-space:nowrap`));
  [['STYLE_CAMERA.md', 0], ['story.json', 1], ['camera.js', 2]].forEach(([f, i]) => ui(K[i].c, f, 24, 790, 282, 56, `justify-content:center;border-radius:12px;border:2px dashed #C9C5DD;font:700 22px/1 ${Q9M};color:#6A6B80;white-space:nowrap`));
  const tL = [0, 1, 2].map(i => tRe + .3 + i * .15);
  K.forEach((_, i) => ev('pop', s9.start + .15 + i * .18, { amp: .3 })); tL.forEach(a => ev('tick', a, { f: 1900, amp: .5 })); ev('thump', tL[2] + .1, { amp: .4 }); ev('whoosh', tCh - .1, { dur: .4 }); ev('whoosh', tTo - .1, { dur: .4 }); ev('whoosh', tEf - .1, { dur: .4 });
  return t => { hd(t); K.forEach(({ c, lk }, i) => { glisse(c, t, s9.start + .15 + i * .18, 0, 120); const sh = t >= tL[i]; if (lk.dataset.s !== String(sh)) { lk.innerHTML = LOCK(!sh); lk.dataset.s = String(sh); } lk.style.transform = `scale(${(1 + .35 * Math.sin(Math.PI * P(t, tL[i], .25))).toFixed(3)})`; });
    PL.cam(t, [{ t: m.start, x: 540, y: 500, z: 1 }, { t: tCh - .2, x: 540, y: 500, z: 1 }, { t: tCh + .25, x: 205, y: 470, z: 1.45 }, { t: tTo - .15, x: 205, y: 470, z: 1.45 }, { t: tTo + .25, x: 540, y: 470, z: 1.45 }, { t: tEf - .15, x: 540, y: 470, z: 1.45 }, { t: tEf + .25, x: 875, y: 470, z: 1.45 }, { t: m.end, x: 875, y: 480, z: 1.46 }]); };
});

/* ----- 6 — tu demandes une nouvelle vidéo, elle sort (conversation reconstituée, vrai reel n°2) ----- */
scene('nouvelle', ['Tu demandes', 'Une nouvelle vidéo', 'Sortie en 20 minutes', '20 min · hors retouches'], (root, m) => {
  const s11 = S(m, 's11'), tDe = wt(s11, 'demandes') - .2, tFa = wt(s11, 'fais') - .15, tSe = wt(s11, 'video') + .1, tSo = wt(s11, 'elle') - .15;
  const hd = titres(root, [['Tu ' + kc('demandes'), s11.start - .1], [kc('Une nouvelle vidéo'), tFa], ['Sortie en ' + kc('20 minutes'), tSo]]);
  const PL = plateau(root), W = PL.w;
  const C = carte(W, 40, 0, 1000, 900, 'background:#FAF9F5'); logoAt(C, 'claude', 30, 26, 52); ui(C, 'Claude', 96, 24, 300, 56, 'font:800 36px/1 var(--font);white-space:nowrap'); recon(C, 740, 36);
  const inp = bx(C, 30, 690, 940, 170, 'border-radius:26px;border:2px solid #E5E2D8;background:#fff'), itx = ui(inp, '', 30, 0, 760, 170, 'font:600 42px/1.3 var(--font);color:#141413;white-space:normal');
  const send = bx(inp, 820, 45, 90, 80, 'border-radius:20px;background:#D97757');
  const u = q9bubble(C, '', 260, 150, 700, 120); const MSG = 'Fais-moi une nouvelle vidéo';
  const bar = bx(C, 40, 330, 900, 26, 'border-radius:13px;background:#ECEAF3'), fill = bx(bar, 0, 0, 900, 26, 'border-radius:13px;background:#6C5CE7;transform-origin:0 50%');
  const R = q9clip(W, 2, 300, 1020, 480);
  const stk = sticker(W, '20 min · hors retouches', 250, 1820, 580, 40);
  const cur = makeCursor(W, [{ t: m.start, x: 600, y: 600 }, { t: tFa - .2, x: 400, y: 775 }, { t: tSe - .2, x: 400, y: 775 }, { t: tSe, x: 905, y: 775 }, { t: m.end, x: 905, y: 775 }]); const clk = makeClicks(W, cur, [tFa - .15, tSe]);
  ticks(tFa, 9, 2500); ev('pop', tSe, { amp: .45 }); ev('whoosh', tSo, { dur: .6 }); ev('thump', tSo + .5, { amp: .45 });
  return t => { hd(t); typeIn(itx, MSG, t, tFa, tSe - .05); if (t >= tSe) itx.textContent = ''; typeIn(u, MSG, t, tSe, tSe + .01); u.style.visibility = t < tSe ? 'hidden' : 'visible';
    fill.style.transform = `scaleX(${io(P(t, tSe + .15, tSo - tSe + .2)).toFixed(3)})`; bar.style.opacity = t < tSe + .1 ? 0 : 1; R.upd(t, tSo); stickerUpd(stk, t, tSo + .5);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1 }, { t: tSo - .1, x: 540, y: 450, z: 1 }, { t: tSo + .5, x: 540, y: 1440, z: 1 }, { t: m.end, x: 540, y: 1450, z: 1.02 }]); cur.upd(t, t < tSo ? 1 : 0); clk(t); };
});

/* ----- 7 — toutes ces vidéos : les vrais reels n°1 à 8, qui tournent ----- */
scene('montage', ['Toutes ces vidéos', 'Sorties comme ça'], (root, m) => {
  const s12 = S(m, 's12'), tCo = wt(s12, 'comme') - .2;
  const hd = titres(root, [[kc('Toutes ces vidéos'), s12.start - .1], ['Sorties ' + kc('comme ça'), tCo]]);
  const PL = plateau(root), W = PL.w;
  const G = [1, 2, 3, 4, 5, 6, 7, 8].map((k, i) => q9clip(W, k, 40 + (i % 4) * 252, 60 + Math.floor(i / 4) * 444, 244));
  q9tag(W, 'Reels publiés', 400, 960, 280);
  ev('whoosh', s12.start, { dur: .7 }); G.forEach((_, i) => ev('pop', s12.start + .3 + i * .08, { amp: .2 })); ev('ding', tCo + .3, { f: 1568 });
  return t => { hd(t); G.forEach((g, i) => g.upd(t, m.start - i * .4));
    PL.cam(t, [{ t: m.start, x: 162, y: 277, z: 2.2 }, { t: s12.start + .1, x: 162, y: 277, z: 2.2 }, { t: s12.start + 1.0, x: 540, y: 500, z: 1 }, { t: m.end, x: 540, y: 500, z: 1.06 }]); };
});

/* ----- 8 — appel : on tape « reel » dans les commentaires (Instagram, reconstitution) ----- */
scene('cta', ['Tu veux le même système ?', 'Commente « reel »', 'Publier'], (root, m) => {
  const k1 = S(m, 'k1'), tF = wt(k1, 'commente') - .2, tTy = tF + .3, tPub = tTy + .9;
  const hd = titres(root, [['Tu veux ' + kc('le même système') + ' ?', k1.start - .1], ['Commente ' + kc('« reel »'), tF]]);
  const PL = plateau(root), W = PL.w;
  const post = carte(W, 40, 0, 1000, 900); bx(post, 24, 18, 60, 60, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(post, 'reflexia', 100, 14, 300, 68, 'font:800 32px/1 var(--font);white-space:nowrap'); logoAt(post, 'instagram', 920, 22, 56); recon(post, 640, 30);
  const cov = bx(post, 24, 100, 420, 747, 'border-radius:12px;overflow:hidden'); const ci = img(cov, 'out/couverture.png'); ci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ui(post, 'Commentaires', 470, 100, 500, 56, 'font:800 32px/1 var(--font);white-space:nowrap');
  const mine = bx(post, 470, 660, 506, 84, 'border-radius:18px;background:#F4F3F8'); bx(mine, 14, 14, 56, 56, 'border-radius:50%;background:#6C5CE7'); ui(mine, '<b>toi</b>&nbsp; reel', 84, 0, 400, 84, 'font:600 32px/1 var(--font);white-space:nowrap');
  const field = bx(post, 470, 770, 506, 76, 'border-radius:38px;border:2px solid #DBDBDB'), ftx = ui(field, '', 26, 0, 300, 76, 'font:600 32px/1 var(--font);white-space:nowrap'), pub = ui(field, 'Publier', 350, 0, 140, 76, 'justify-content:center;font:800 30px/1 var(--font);color:#0095F6;white-space:nowrap');
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 600 }, { t: tF, x: 640, y: 808 }, { t: tTy + .5, x: 640, y: 808 }, { t: tPub, x: 930, y: 808 }, { t: m.end, x: 880, y: 640 }]);
  const clk = makeClicks(W, cur, [tF, tPub]); ev('whoosh', m.start + .1, { dur: .5 }); ev('pop', tF, { amp: .4 }); ticks(tTy, 4, 2500); ev('pop', tPub, { amp: .5 }); ev('ding', tPub + .15, { f: 1568 });
  return t => { hd(t); typeIn(ftx, 'reel', t, tTy, tTy + .5); if (t >= tPub + .1) ftx.textContent = ''; field.style.borderColor = t >= tF && t < tPub + .1 ? '#0095F6' : '#DBDBDB'; glisse(mine, t, tPub + .1, 0, 40);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.0 }, { t: tF - .2, x: 545, y: 450, z: 1.0 }, { t: tF + .4, x: 590, y: 500, z: 1.1 }, { t: m.end, x: 592, y: 498, z: 1.11 }]); cur.upd(t, 1); clk(t); };
});
