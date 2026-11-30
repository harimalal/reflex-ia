/* ===== scènes propres au reel n°19 « Ton CV est trié par un robot ? » (collées après le module commun et les briques par assemble.cjs) =====
   Captures réelles du 30/11/2026 : France Travail (logiciels de recrutement ATS) et Hellowork (optimiser son CV pour les ATS). CV, offre et conversation Claude : reconstitutions / exemples signalés. */
OUV.pillY = 2150;   /* la pastille de la couverture sort par le bas : la place est prise par les sous-titres */
Object.assign(ORIG, {
  resultat: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], mythe: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'],
  officiel: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'], archive: ['#EAF1FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'],
  portee: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'], methode: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'],
  mots: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'], manque: ['#FBF1ED', 'rgba(229,56,59,.10)', 'rgba(255,193,7,.12)'],
  exact: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], format: ['#E6F6F6', 'rgba(9,177,186,.16)', 'rgba(108,92,231,.07)'],
  limites: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'] });
const GREEN = '#0E7A50', ORANGE = '#D97757', KW = '#FFD93B';
const SPINNER = '<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="15" fill="none" stroke="#E4E2EE" stroke-width="6"/><path d="M20 5a15 15 0 0 1 15 15" fill="none" stroke="#6C5CE7" stroke-width="6" stroke-linecap="round"/></svg>';
const CROSS = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M13 13l22 22M35 13L13 35" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></svg>';
const DOC = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>';
/* CV d'exemple : le même texte, avant et après (mêmes faits, mots de l'offre en plus) */
const AV = 'Je m\'occupais des projets de l\'équipe en méthodes agiles, je suivais le budget et je faisais des rapports chaque semaine.';
const AP = [['Gestion de projet Agile', 1], [' : ', 0], ['pilotage', 1], [' du ', 0], ['budget', 1], [' et ', 0], ['reporting', 1], [' hebdomadaire de l\'équipe.', 0]];
const apHtml = (n, hlN) => { let left = n, k = 0, out = ''; AP.forEach(([s, hl]) => { if (left <= 0) return; const part = s.slice(0, left); left -= s.length; if (hl) { k++; out += `<span style="background:${k <= hlN ? KW : 'transparent'};border-radius:8px;padding:0 6px;margin:0 -6px">${part}</span>`; } else out += part; }); return out; };
const AP_LEN = AP.reduce((a, [s]) => a + s.length, 0);
const KEYS = ['Gestion de projet Agile', 'Pilotage', 'Budget', 'Reporting'];
/* fenêtre sur une capture réelle */
function realWin(root, domain, src, W, H, h = 900) { const w = win(root, 84, 460, 846, h, [domain]); return { w, sh: shot(w.view, src, W, H) }; }
const FT = 'assets/shots/francetravail-full.jpg', HW = 'assets/shots/hellowork-full.jpg';
const quoteCard = (root, y, h, text) => { const q = mk(root, 'abs', null); q.dataset.deco = ''; place(q, 84, y, 846, h); q.style.cssText += ';border-radius:34px;background:#fff;box-shadow:0 18px 44px rgba(20,15,50,.2);border-left:14px solid #6C5CE7'; ui(q, text, 36, 0, 780, h, 'font:900 42px/1.15 var(--font)'); return q; };
const cardRow = (parent, y, text, ok, w = 786) => { const r = mk(parent, 'abs', null); r.dataset.deco = ''; place(r, 30, y, w, 84); r.style.cssText += `;border-radius:24px;background:${ok ? '#E6F7EE' : '#FFF1E6'};border:3px solid ${ok ? '#19A974' : ORANGE}`;
  const ic = mk(r, 'abs', ok ? ICON.check() : CROSS); ic.dataset.deco = ''; place(ic, 18, 16, 52, 52); ic.style.cssText += `;border-radius:50%;background:${ok ? '#19A974' : ORANGE};padding:${ok ? 8 : 12}px`;
  const tx = ui(r, text, 90, 0, w - 110, 84, 'font:800 29px/1.1 var(--font)'); return r; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le résultat d'abord : le même CV, avant et après (exemple) ----- */
function cvCard(root, x, y, kind) {
  const c = card(root, x, y, 413, 780); const after = kind === 'apres';
  pill(c, after ? 'Après' : 'Avant', 20, 20, 130, 46, after ? '#CFF3E0' : '#E6E4EE', 26); exTag(c, 413 - 20 - 150, 20);
  ui(c, 'Camille Durand', 24, 84, 365, 50, 'font:900 36px/1 var(--font)'); ui(c, 'Chargée de projet', 24, 148, 365, 40, `font:700 26px/1 var(--font);color:${MUTED}`);
  ui(c, 'EXPÉRIENCE PROFESSIONNELLE', 24, 206, 365, 34, `font:800 20px/1 var(--font);color:${MUTED};letter-spacing:.04em`);
  const bul = ui(c, '', 24, 250, 365, 270, 'display:block;font:700 29px/1.28 var(--font)'); if (!after) bul.textContent = AV;
  ui(c, 'COMPÉTENCES', 24, 548, 365, 34, `font:800 20px/1 var(--font);color:${MUTED};letter-spacing:.04em`);
  const sk = ui(c, '', 24, 590, 365, 150, 'display:block;font:800 28px/1.3 var(--font)');
  if (!after) sk.textContent = 'Organisation · Suivi · Rapports';
  return { c, bul, sk, after };
}
scene('resultat', ['Avant / Après', 'Adapté par Claude'], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Avant / Après', a: s2.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const A = cvCard(root, 84, 470, 'avant'), B = cvCard(root, 517, 470, 'apres');
  const by = mk(root, 'abs', null); by.dataset.deco = ''; place(by, 290, 1290, 500, 110); by.style.cssText += ';border-radius:999px;background:#fff;box-shadow:0 18px 40px rgba(20,15,50,.2)';
  logoAt(by, 'claude', 26, 23, 64); ui(by, 'Adapté par Claude', 104, 0, 380, 110, 'font:900 40px/1 var(--font)');
  const tA = s2.start + .05, tB = tA + .3, tH = wt(s2, 'mots') - .1, tY = wt(s2, 'claude') - .1;
  ev('whoosh', tA, { dur: .45 }); ev('pop', tA + .1); ev('pop', tB + .1); ev('thump', tY, { amp: .5 }); for (let k = 0; k < 4; k++) ev('ding', tH + k * .2, { f: 1046 + k * 130, amp: .4 });
  return t => { lab(t);
    [[A, tA, -1], [B, tB, 1]].forEach(([o, a, sg]) => { const p = P(t, a, .5); put(o.c, { y: (1 - eoBack(p)) * 300 + Math.sin(t * 1.5 + sg) * 6 * p, r: sg * 2 * eo(p), s: (.8 + .2 * eoBack(p)) * (1 + .03 * io(P(t, tA, 3.4))), op: cl(p * 3) }); });
    const n = Math.round(AP_LEN * cl((t - tB - .3) / .9)); const hn = Math.max(0, Math.min(4, Math.floor((t - tH) / .2) + 1));
    B.bul.innerHTML = apHtml(n, hn);
    const sk = ['Gestion de projet Agile', 'Budget', 'Reporting']; B.sk.innerHTML = sk.map((s, i) => `<span style="background:${t >= tH + i * .2 ? KW : 'transparent'};border-radius:8px;padding:0 6px;margin:0 -6px">${s}</span>`).join(' · ');
    pop(by, t, tY, 60); by.style.visibility = t < tY - .05 ? 'hidden' : 'visible'; };
});

/* ----- 2 — le mythe : « 75 % des CV rejetés par un robot » (la vraie page France Travail derrière) ----- */
scene('mythe', ['Le mythe du robot', '75 % des CV rejetés par un robot', 'Aucune source solide'], (root, m) => {
  const s3 = S(m, 's3');
  const lab = swap(root, 'lbl', [{ html: 'Le mythe du robot', a: s3.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 900);
  const cl1 = mk(root, 'abs', null); cl1.dataset.deco = ''; place(cl1, 114, 880, 786, 250); cl1.style.cssText += ';z-index:32;border-radius:40px;background:#fff;box-shadow:0 30px 70px rgba(20,15,50,.4)';
  ui(cl1, '« 75 % des CV rejetés par un robot »', 30, 24, 726, 200, 'justify-content:center;text-align:center;font:900 54px/1.12 var(--font)');
  const strike = mk(cl1, 'abs', null); strike.dataset.deco = ''; place(strike, 20, 112, 746, 12); strike.style.cssText += ';background:#E5383B;border-radius:6px;transform-origin:0 50%';
  const st = pill(root, 'Aucune source solide', 214, 1180, 586, 104, '#E5383B', 46); st.style.color = '#fff'; st.style.zIndex = 31;
  const tC = wt(s3, 'soixante') - .25, tS = wt(s3, 'aucune') - .2, tX = wt(s3, 'solide') - .1;
  ev('whoosh', s3.start, { dur: .4 }); ev('pop', tC, { amp: .6 }); ev('whoosh', tS, { dur: .35 }); ev('thump', tS + .3, { amp: .5 }); ev('pop', tX, { amp: .6 });
  return t => { lab(t); winIn(W.wd, t, s3.start - .05);
    sh.upd(t, s3.start, [{ t: s3.start, x: 100, y: 250, z: .78 }, { t: m.end, x: 100, y: 300, z: .8 }]);
    pop(cl1, t, tC, 80); cl1.style.visibility = t < tC - .05 ? 'hidden' : 'visible';
    strike.style.transform = `scaleX(${eo(P(t, tS, .35))}) rotate(-3deg)`;
    pop(st, t, tX, 60); st.style.visibility = t < tX - .05 ? 'hidden' : 'visible'; };
});

/* ----- 3 — ce que dit France Travail : un ATS ne décide pas, il classe ----- */
scene('officiel', ['France Travail', 'Un humain tranche', '« Un ATS ne décide pas de vous embaucher. Jamais. »'], (root, m) => {
  const s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'France Travail', a: s4.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 700);
  const M1 = mark(sh.inner, 96, 489, 1090, 46), M2 = mark(sh.inner, 96, 527, 1090, 46, 'var(--green)'); M2.style.background = 'rgba(25,169,116,.16)';
  const qc = quoteCard(root, 1185, 190, '« Un ATS ne décide pas de vous embaucher. Jamais. »');
  const hp = pill(root, 'Un humain tranche', 214, 1400, 586, 100, 'var(--green)', 48); hp.style.color = '#fff';
  const tD = wt(s4, 'decide') - .45, tH = wt(s4, 'humain') - .45;
  ev('whoosh', s4.start, { dur: .4 }); ev('pop', tD + .3, { amp: .5 }); ev('ding', tH + .3, { f: 1568 }); ev('pop', tH + .6);
  return t => { lab(t); winIn(W.wd, t, s4.start - .05);
    sh.upd(t, s4.start, [{ t: s4.start, x: 100, y: 300, z: .8 }, { t: s4.start + .9, x: 90, y: 420, z: .78 }]);
    markUpd(M1, t, tD); markUpd(M2, t, tH); pop(qc, t, tD + .3, 60); qc.style.visibility = t < tD + .25 ? 'hidden' : 'visible'; pop(hp, t, tH + .5, 60); hp.style.visibility = t < tH + .45 ? 'hidden' : 'visible'; };
});

/* ----- 4 — il ne supprime rien : archivées, pas supprimées ----- */
scene('archive', ['Pas de refus auto', 'Archivée, pas supprimée', '« Un ATS n\'envoie pas de refus, il classe. »'], (root, m) => {
  const s5 = S(m, 's5');
  const lab = swap(root, 'lbl', [{ html: 'Pas de refus auto', a: s5.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 700);
  const MQ = mark(sh.inner, 70, 5470, 700, 56, 'var(--green)'); MQ.style.background = 'rgba(25,169,116,.16)';
  const qc = quoteCard(root, 1185, 190, '« Un ATS n\'envoie pas de refus, il classe. »');
  const ar = pill(root, 'Archivée, pas supprimée', 164, 1400, 686, 100, 'var(--green)', 46); ar.style.color = '#fff';
  const tR = wt(s5, 'refus') - .4, tA = wt(s5, 'archivees') - .45;
  ev('whoosh', s5.start, { dur: .4 }); ev('pop', tR + .3, { amp: .5 }); ev('ding', tA + .3, { f: 1568 }); ev('pop', tA + .6);
  return t => { lab(t); winIn(W.wd, t, s5.start - .05);
    sh.upd(t, s5.start, [{ t: s5.start, x: 50, y: 5230, z: 1.18 }, { t: s5.start + .8, x: 50, y: 5340, z: 1.18 }]);
    markUpd(MQ, t, tR); pop(qc, t, tR + .3, 60); qc.style.visibility = t < tR + .25 ? 'hidden' : 'visible'; pop(ar, t, tA + .5, 60); ar.style.visibility = t < tA + .45 ? 'hidden' : 'visible'; };
});

/* ----- 5 — la portée : 27 % des entreprises françaises (APEC 2025, relayée par France Travail) ----- */
scene('portee', ['27 % des entreprises', 'Étude APEC 2025, relayée par France Travail'], (root, m) => {
  const s6 = S(m, 's6');
  const lab = swap(root, 'lbl', [{ html: '27 % des entreprises', a: s6.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 820);
  const M1 = mark(sh.inner, 556, 1594, 246, 36), M2 = mark(sh.inner, 74, 1616, 450, 36);
  const pc = pill(root, '27 % des entreprises', 214, 1310, 586, 104, 'var(--yellow)', 48);
  const sr = ui(root, 'Étude APEC 2025, relayée par France Travail', 84, 1428, 846, 56, `justify-content:center;font:800 30px/1 var(--font);color:${MUTED}`);
  const tV = wt(s6, 'vingt') - .45, tE = wt(s6, 'entreprises') - .4;
  ev('whoosh', s6.start, { dur: .4 }); ev('pop', tV + .3, { amp: .5 }); ev('ding', tV + .45, { f: 1318 }); ev('pop', tE + .3);
  return t => { lab(t); winIn(W.wd, t, s6.start - .05);
    sh.upd(t, s6.start, [{ t: s6.start, x: 55, y: 1470, z: 1.12 }, { t: s6.start + .8, x: 55, y: 1530, z: 1.12 }]);
    markUpd(M1, t, tV); markUpd(M2, t, tE); pop(pc, t, tV + .45, 60); pc.style.visibility = t < tV + .4 ? 'hidden' : 'visible'; pop(sr, t, tE + .3, 40); sr.style.visibility = t < tE + .25 ? 'hidden' : 'visible'; };
});

/* ----- 6 — la méthode : ces logiciels comparent des mots-clés (Hellowork), alors donne ton CV et l'offre à Claude ----- */
scene('methode', ['La méthode', 'Mon CV', 'Offre d\'emploi'], (root, m) => {
  const s7 = S(m, 's7');
  const lab = swap(root, 'lbl', [{ html: 'La méthode', a: s7.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const tB = wt(s7, 'alors') - .25;
  const { w: W, sh } = realWin(root, 'hellowork.com', HW, 1280, 7827, 900);
  const MK = mark(sh.inner, 292, 3690, 440, 40);
  const C = win(root, 84, 460, 846, 900, ['claude.ai'], 'Reconstitution'); logoAt(C.view, 'claude', 30, 22, 52); ui(C.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)');
  const chip = (txt, x, y, w) => { const e = mk(C.view, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, 96); e.style.cssText += ';border-radius:28px;background:#F7F5FB;border:3px solid #E4E2EE';
    const ic = mk(e, 'abs', DOC); ic.dataset.deco = ''; place(ic, 20, 22, 52, 52); ui(e, txt, 86, 0, w - 100, 96, 'font:800 30px/1.1 var(--font);white-space:nowrap'); return e; };
  const c1 = chip('Mon CV.pdf', 30, 130, 350), c2 = chip('Offre d\'emploi', 400, 130, 416); exTag(C.view, 846 - 30 - 150, 250);
  const qb = ui(C.view, '', 30, 330, 786, 160, `padding:0 28px;border-radius:30px 30px 8px 30px;background:${SOFT};font:800 40px/1.22 var(--font)`);
  const dt = dots(C.view, 30, 540);
  const tC1 = tB + .35, tC2 = tB + .65, tQ = tB + .95;
  ev('whoosh', s7.start, { dur: .4 }); ev('pop', tC2 - .3, { amp: .5 }); ev('ding', tC1 + .05, { f: 1318, amp: .4 }); ev('ding', tC2 + .05, { f: 1568, amp: .4 }); ev('whoosh', tB - .1, { dur: .4 }); ticks(tQ, 8);
  return t => { lab(t); winIn(W.wd, t, s7.start - .05, tB - .3);
    sh.upd(t, s7.start, [{ t: s7.start, x: 270, y: 3560, z: 1.2 }, { t: tB, x: 280, y: 3600, z: 1.2 }]); markUpd(MK, t, wt(s7, 'mots') - .4);
    winZ(C.wd, t, tB + .15);
    pop(c1, t, tC1, 60); pop(c2, t, tC2, 60); typeBubble(qb, 'Adapte mon CV à cette offre. N\'invente rien.', t, tQ, 1.0); dotsUpd(dt, t, tQ + 1.1, 1e9); };
});

/* ----- 7 — les mots de l'offre s'allument, puis les vraies expériences sont reformulées avec ces mots (reconstitution) ----- */
scene('mots', ['Les mots de l\'offre', 'Mots-clés de l\'offre', 'Avant', 'Après', 'Rien d\'inventé'], (root, m) => {
  const s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'Les mots de l\'offre', a: s8.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = win(root, 84, 460, 846, 940, ['claude.ai'], 'Reconstitution'); logoAt(C.view, 'claude', 30, 22, 52); ui(C.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)');
  ui(C.view, 'Mots-clés de l\'offre', 30, 100, 500, 40, `font:800 26px/1 var(--font);color:${MUTED}`); exTag(C.view, 846 - 30 - 150, 96);
  const chips = KEYS.map((k, i) => { const e = pill(C.view, k, 30 + (i % 2) * 400, 152 + Math.floor(i / 2) * 84, i % 2 ? 386 : 370, 68, '#F7F5FB', 28); e.style.border = '3px solid #E4E2EE'; return e; });
  ui(C.view, 'Ton expérience', 30, 334, 500, 40, `font:800 26px/1 var(--font);color:${MUTED}`);
  const av = mk(C.view, 'abs', null); av.dataset.deco = ''; place(av, 30, 384, 786, 206); av.style.cssText += ';border-radius:26px;background:#F2F1F7';
  pill(av, 'Avant', 18, 14, 110, 42, '#E6E4EE', 24); ui(av, AV, 24, 62, 738, 130, `align-items:flex-start;font:700 28px/1.3 var(--font);color:${MUTED}`);
  const ap = mk(C.view, 'abs', null); ap.dataset.deco = ''; place(ap, 30, 608, 786, 230); ap.style.cssText += ';border-radius:26px;background:#E6F7EE;border:3px solid #19A974';
  pill(ap, 'Après', 18, 14, 110, 42, '#CFF3E0', 24); const apt = ui(ap, '', 24, 64, 738, 150, 'display:block;font:800 31px/1.3 var(--font)');
  const ok = pill(root, 'Rien d\'inventé', 214, 1422, 586, 96, 'var(--green)', 44); ok.style.color = '#fff';
  const tK = wt(s8, 'repere') - .1, tR = wt(s8, 'reformule') - .1, tI = wt(s8, 'inventer') - .5;
  const cur = claudeCursor(root, [{ t: tK - .3, x: 760, y: 700 }, ...KEYS.map((_, i) => ({ t: tK + i * .28, x: 160 + (i % 2) * 400, y: 700 + Math.floor(i / 2) * 84 })), { t: tR, x: 700, y: 1200 }, { t: tR + 1.2, x: 300, y: 1260 }]);
  ev('whoosh', s8.start, { dur: .4 }); KEYS.forEach((_, i) => ev('ding', tK + i * .28, { f: 1046 + i * 150, amp: .45 })); ticks(tR, 10, 2500); ev('pop', tI + .1, { amp: .5 }); ev('ding', tI + .2, { f: 1568 });
  return t => { lab(t); winIn(C.wd, t, s8.start - .05);
    chips.forEach((e, i) => { const p = P(t, tK + i * .28, .3); const on = p > 0; e.style.background = on ? KW : '#F7F5FB'; e.style.borderColor = on ? '#E5A800' : '#E4E2EE'; e.style.transform = `scale(${1 + .12 * Math.sin(Math.PI * p)})`; });
    pop(av, t, tR - .3, 50); av.style.opacity = t < tR - .3 ? 0 : 1;
    const n = Math.round(AP_LEN * cl((t - tR) / 1.3)); apt.innerHTML = apHtml(n, 4); ap.style.opacity = t >= tR - .1 ? 1 : 0;
    cur.upd(t, t >= tK - .3 && t < tR + 1.4 ? 1 : 0);
    pop(ok, t, tI + .1, 60); ok.style.visibility = t < tI + .05 ? 'hidden' : 'visible'; };
});

/* ----- 8 — ce qui manque : Claude le dit, il ne l'invente pas (reconstitution) ----- */
scene('manque', ['Ce qui manque', 'Absent de ton CV'], (root, m) => {
  const s9 = S(m, 's9');
  const lab = swap(root, 'lbl', [{ html: 'Ce qui manque', a: s9.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = win(root, 84, 460, 846, 940, ['claude.ai'], 'Reconstitution'); logoAt(C.view, 'claude', 30, 22, 52); ui(C.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)');
  ui(C.view, 'L\'offre et ton CV', 30, 100, 500, 40, `font:800 26px/1 var(--font);color:${MUTED}`); exTag(C.view, 846 - 30 - 150, 96);
  const R = [['Gestion de projet Agile', 1], ['Budget', 1], ['Reporting', 1], ['Jira', 0]].map(([k, ok], i) => cardRow(C.view, 152 + i * 104, ok ? k : 'Jira : absent de ton CV', !!ok));
  const msg = ui(C.view, '', 30, 590, 786, 230, `padding:0 28px;border-radius:30px 30px 30px 8px;background:#FFF1E6;border:3px solid ${ORANGE};font:800 36px/1.25 var(--font)`);
  msg.innerHTML = 'Je ne l\'ajoute pas : tu ne l\'as pas écrit. Ajoute-le si tu t\'en sers vraiment.';
  const tM = wt(s9, 'manque') - .3, tI = wt(s9, 'inventer') - .55;
  ev('whoosh', s9.start, { dur: .4 }); R.forEach((_, i) => ev('pop', s9.start + .15 + i * .22, { amp: .4 })); ev('thump', tM + .1, { amp: .55 }); ev('pop', tI + .1, { amp: .5 });
  return t => { lab(t); winIn(C.wd, t, s9.start - .05);
    R.forEach((r, i) => { const a = s9.start + .15 + i * .22, p = P(t, a, .35); put(r, { x: (1 - eoBack(p)) * 120, op: cl(p * 3) }); if (i === 3) r.style.boxShadow = `0 0 0 ${8 * Math.max(0, Math.sin((t - tM) * 5)) * cl((t - tM + .1) * 3)}px rgba(217,119,87,.45)`; });
    const pm = P(t, tI, .4); put(msg, { y: (1 - eoBack(pm)) * 80, op: cl(pm * 3) }); msg.style.visibility = pm <= 0 ? 'hidden' : 'visible'; };
});

/* ----- 9 — la formulation exacte : « Gestion de projet Agile », pas « méthodes agiles » (vraie page France Travail) ----- */
scene('exact', ['La formulation exacte', 'Gestion de projet Agile', 'méthodes agiles'], (root, m) => {
  const s10 = S(m, 's10');
  const lab = swap(root, 'lbl', [{ html: 'La formulation exacte', a: s10.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 820);
  const MK = mark(sh.inner, 130, 3872, 700, 58);
  const ok = pill(root, 'Gestion de projet Agile', 164, 1310, 686, 90, 'var(--green)', 42); ok.style.color = '#fff';
  const ko = pill(root, 'méthodes agiles', 214, 1412, 586, 90, '#E5383B', 42); ko.style.color = '#fff'; ko.style.textDecoration = 'line-through';
  const tF = wt(s10, 'formulation') - .4, tG = wt(s10, 'agile', 0) - .35, tN = wt(s10, 'methodes') - .35;
  ev('whoosh', s10.start, { dur: .4 }); ev('pop', tF + .3, { amp: .5 }); ev('ding', tG + .3, { f: 1568 }); ev('pop', tN + .3, { amp: .5 });
  return t => { lab(t); winIn(W.wd, t, s10.start - .05);
    sh.upd(t, s10.start, [{ t: s10.start, x: 100, y: 3720, z: 1.15 }, { t: s10.start + .8, x: 100, y: 3800, z: 1.15 }]);
    markUpd(MK, t, tF); pop(ok, t, tG + .35, 60); ok.style.visibility = t < tG + .3 ? 'hidden' : 'visible'; pop(ko, t, tN + .35, 60); ko.style.visibility = t < tN + .3 ? 'hidden' : 'visible'; };
});

/* ----- 10 — le format : titres classiques, PDF texte, pas de tableaux (vraie page France Travail) ----- */
scene('format', ['Le format', 'Titres classiques', 'PDF texte', 'Sans tableaux'], (root, m) => {
  const s11 = S(m, 's11');
  const lab = swap(root, 'lbl', [{ html: 'Le format', a: s11.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 820);
  const M1 = mark(sh.inner, 170, 4006, 560, 28), M2 = mark(sh.inner, 100, 3086, 720, 90), M3 = mark(sh.inner, 90, 3604, 700, 30);
  const tT = wt(s11, 'titres') - .5, tP = wt(s11, 'pdf') - .5, tB = wt(s11, 'tableaux') - .5;
  const labs = ['Titres classiques', 'PDF texte', 'Sans tableaux'], tt = [tT, tP, tB];
  const chips = labs.map((s, i) => { const e = ui(root, s, 84 + i * 286, 1316, 272, 96, `justify-content:center;text-align:center;border-radius:28px;background:#fff;border:3px solid #E4E2EE;box-shadow:0 12px 30px rgba(20,15,50,.14);font:900 28px/1.05 var(--font)`); e.dataset.deco = ''; return e; });
  ev('whoosh', s11.start, { dur: .4 }); tt.forEach(a => { ev('pop', a + .3, { amp: .5 }); ev('ding', a + .35, { f: 1318 }); });
  return t => { lab(t); winIn(W.wd, t, s11.start - .05);
    sh.upd(t, s11.start, [{ t: s11.start, x: 60, y: 3900, z: 1.1 }, { t: tT + .5, x: 60, y: 3900, z: 1.1 }, { t: tP + .45, x: 60, y: 2990, z: 1.1 }, { t: tB + .15, x: 60, y: 3500, z: 1.1 }, { t: m.end, x: 60, y: 3500, z: 1.1 }]);
    markUpd(M1, t, tT); markUpd(M2, t, tP); markUpd(M3, t, tB);
    chips.forEach((e, i) => { const p = P(t, tt[i] + .3, .35); put(e, { y: (1 - eoBack(p)) * 70, op: cl(p * 3) }); e.style.visibility = p <= 0 ? 'hidden' : 'visible'; const on = p >= 1; e.style.background = on ? '#E6F7EE' : '#fff'; e.style.borderColor = on ? '#19A974' : '#E4E2EE'; }); };
});

/* ----- 11 — les limites : l'ATS reste un outil de tri (Hellowork), l'expérience et la relecture restent à toi ----- */
scene('limites', ['Les limites', 'Ton expérience compte', 'Relis toujours'], (root, m) => {
  const s12 = S(m, 's12');
  const lab = swap(root, 'lbl', [{ html: 'Les limites', a: s12.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'hellowork.com', HW, 1280, 7827, 820);
  const MK = mark(sh.inner, 292, 4232, 690, 62, 'var(--green)'); MK.style.background = 'rgba(25,169,116,.16)';
  const p1 = pill(root, 'Ton expérience compte', 84, 1316, 410, 104, '#fff', 32), p2 = pill(root, 'Relis toujours', 520, 1316, 410, 104, '#fff', 36);
  [p1, p2].forEach(p => { p.style.boxShadow = '0 14px 34px rgba(20,15,50,.18)'; p.style.border = '3px solid #E4E2EE'; });
  const tR = wt(s12, 'repere') - .4, tE = wt(s12, 'experience') - .5, tL = wt(s12, 'relecture') - .5;
  ev('whoosh', s12.start, { dur: .4 }); ev('ding', tR + .3, { f: 1318 }); ev('pop', tE + .3, { amp: .5 }); ev('pop', tL + .3, { amp: .5 });
  return t => { lab(t); winIn(W.wd, t, s12.start - .05);
    sh.upd(t, s12.start, [{ t: s12.start, x: 170, y: 4120, z: .95 }, { t: s12.start + .8, x: 180, y: 4150, z: .95 }]);
    markUpd(MK, t, tR); [[p1, tE], [p2, tL]].forEach(([p, a]) => { pop(p, t, a + .3, 60); p.style.visibility = t < a + .25 ? 'hidden' : 'visible'; }); };
});

/* ----- 12 — appel : commente « CV » ----- */
scene('cta', ['Commente « CV »', 'CV', 'Je t\'envoie les prompts'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">CV</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 520, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 92px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', DOC); di.dataset.deco = ''; place(di, 40, 50, 160, 160);
  const dt = txt(doc, 'mname', 'Je t\'envoie les prompts', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 56px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'CV', typeAt = k1.start + .55, ST = .12, tSend = typeAt + WORD.length * ST + .2, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('whoosh', tDoc, { dur: .4 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .5, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
