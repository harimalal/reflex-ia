/* ===== reel n°20 « 10 façons d'utiliser Claude » : temps, charge mentale, argent (liste de Hari, 30/11/2026).
   Vraies images : pages officielles claude.com (création de fichiers, connecteurs Gmail et Google Agenda, recherche web, artifacts) capturées le 30/11/2026,
   site reflex-ia.com (capture du 28/11), carrousels Reflex IA, photo de Lisbonne (Unsplash WXN9I67zIcc).
   Fenêtres claude.ai, relevé, lettre, tableau, applis : reconstitutions / exemples signalés. ===== */
OUV.pillY = 2150;
const C10 = { u1: '#6C5CE7', u2: '#3B8BD4', u3: '#19A974', u4: '#E5383B', u5: '#E5A800', u6: '#E84393', u7: '#0B8F8C', u8: '#6C5CE7', u9: '#D97757', u10: '#3B8BD4' };
Object.assign(ORIG, {
  u1: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'], u2: ['#EAF1FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'],
  u3: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], u4: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'],
  u5: ['#FFF8E1', 'rgba(229,168,0,.16)', 'rgba(59,139,212,.08)'], u6: ['#FCEFF6', 'rgba(232,67,147,.13)', 'rgba(108,92,231,.07)'],
  u7: ['#E6F6F6', 'rgba(11,143,140,.15)', 'rgba(108,92,231,.07)'], u8: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'],
  u9: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'], u10: ['#EAF1FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'] });
const OK_G = '#19A974', RED = '#E5383B', ORANGE = '#D97757', KW = '#FFD93B';
const CROSS = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M13 13l22 22M35 13L13 35" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></svg>';
const PDFI = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M10 4h20l10 10v30H10z" fill="#E5383B"/><path d="M30 4v10h10" fill="#F59A9C"/><text x="25" y="35" text-anchor="middle" font-family="Arial" font-weight="900" font-size="11" fill="#fff">PDF</text></svg>';
const LAW = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 6v34M12 40h24M10 14h28M10 14l-6 14h12zM38 14l-6 14h12z" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const chip = (parent, x, y, w, h, text, fs = 30, bg = '#fff', bd = '#E4E2EE') => { const r = mk(parent, 'abs', null); r.dataset.deco = ''; place(r, x, y, w, h);
  r.style.cssText += `;border-radius:${h / 2.6}px;background:${bg};border:3px solid ${bd};box-shadow:0 12px 30px rgba(20,15,50,.14)`;
  ui(r, text, 26, 0, w - 52, h, `font:900 ${fs}px/1.05 var(--font);white-space:nowrap`); return r; };
const tickBadge = (parent, x, y, d = 52, bad = false) => { const e = mk(parent, 'abs', bad ? CROSS : ICON.check()); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${bad ? RED : OK_G};padding:${d * (bad ? .24 : .16)}px`; return e; };
const cWin = (root, y, h) => { const W = win(root, 84, y, 846, h, ['claude.ai'], 'Reconstitution'); logoAt(W.view, 'claude', 30, 22, 52); ui(W.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)'); return W; };
const show = (e, t, a) => { e.style.visibility = t < a - .05 ? 'hidden' : 'visible'; };
const realWin = (root, dom, src, y, h, W = 1280, H = 2400) => { const w = win(root, 84, y, 846, h, [dom]); return { w, sh: shot(w.view, src, W, H) }; };
/* étiquette numérotée + frise des 10 points */
function head(root, k, text, s, color) {
  const lab = swap(root, 'lbl', [{ html: text, a: s.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const row = mk(root, 'abs', null); row.dataset.deco = ''; place(row, 315, 424, 450, 20);
  const dts = [...Array(10)].map((_, i) => { const d = mk(row, 'abs', null); d.dataset.deco = ''; place(d, i * 46, 0, i + 1 === k ? 40 : 18, 18); d.style.cssText += `;border-radius:9px;background:${i + 1 < k ? color : i + 1 === k ? color : 'rgba(15,16,32,.14)'};opacity:${i + 1 < k ? .45 : 1}`; return d; });
  return t => { lab(t); const p = P(t, s.start - .1, .4); dts[k - 1].style.transform = `scaleX(${.45 + .55 * eoBack(p)})`; dts[k - 1].style.transformOrigin = '0 50%'; };
}
/* document (PDF) d'exemple : titre + lignes */
function docCard(parent, x, y, w, h, title, col) {
  const d = mk(parent, 'abs', null); d.dataset.deco = ''; place(d, x, y, w, h); d.style.cssText += ';border-radius:16px;background:#fff;box-shadow:0 18px 40px rgba(20,15,50,.22);overflow:hidden';
  const band = mk(d, 'abs', null); band.dataset.deco = ''; place(band, 0, 0, w, 14); band.style.background = col;
  ui(d, title, 18, 26, w - 36, 64, 'align-items:flex-start;font:900 27px/1.08 var(--font)');
  for (let i = 0; i < 7; i++) { const l = mk(d, 'abs', null); l.dataset.deco = ''; place(l, 18, 106 + i * 24, (w - 36) * (i % 3 === 2 ? .6 : .92), 10); l.style.cssText += ';border-radius:5px;background:#E6E4EE'; }
  const pi = mk(d, 'abs', PDFI); pi.dataset.deco = ''; place(pi, w - 70, h - 74, 54, 58);
  return d;
}

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — des PDF professionnels (vraie page claude.com « créer et modifier des fichiers ») ----- */
scene('u1', ['1 · Des PDF pro', 'Contrat', 'Conditions de vente', 'Revue de presse', 'Livre blanc', 'Prêts à envoyer'], (root, m) => {
  const s = S(m, 's1'), hd = head(root, 1, '1 · Des PDF pro', s, C10.u1);
  const { w: W, sh } = realWin(root, 'claude.com', 'assets/shots/files.jpg', 470, 520);
  const MK = mark(sh.inner, 346, 456, 590, 196);
  const D = [['Contrat', '#3B8BD4', 'contrat'], ['Conditions de vente', '#19A974', 'conditions'], ['Revue de presse', '#E84393', 'revue'], ['Livre blanc', '#6C5CE7', 'livre']].map(([tt, c, w], i) => ({ e: docCard(root, 84 + i * 214, 1030, 200, 290, tt, c), a: wt(s, w) - .25 }));
  const rd = pill(root, 'Prêts à envoyer', 214, 1350, 586, 96, OK_G, 44); rd.style.color = '#fff';
  const tE = wt(s, 'envoyer') - .4;
  ev('whoosh', s.start, { dur: .4 }); ev('ding', s.start + .5, { f: 1318 }); D.forEach(d => { ev('pop', d.a, { amp: .5 }); ev('tick', d.a + .1, { f: 2500, amp: .3 }); }); ev('ding', tE + .2, { f: 1760 });
  return t => { hd(t); winIn(W.wd, t, s.start - .05); sh.upd(t, s.start, [{ t: s.start, x: 300, y: 380, z: 1.25 }, { t: m.end, x: 310, y: 400, z: 1.3 }]); markUpd(MK, t, s.start + .5);
    D.forEach((d, i) => { const p = P(t, d.a, .45); put(d.e, { y: (1 - eoBack(p)) * 220, r: (1 - eo(p)) * 14 * (i % 2 ? 1 : -1) + Math.sin(t * 1.3 + i) * 1.2 * p, op: cl(p * 3) }); show(d.e, t, d.a); });
    pop(rd, t, tE, 60); show(rd, t, tE); };
});

/* ----- 2 — mails et agenda (vraies pages des connecteurs Gmail et Google Agenda) ----- */
scene('u2', ['2 · Mails et agenda', 'Trié', 'Réponse prête', 'Mardi 10 h · Rendez-vous calé'], (root, m) => {
  const s = S(m, 's2'), hd = head(root, 2, '2 · Mails et agenda', s, C10.u2);
  const A = realWin(root, 'claude.com', 'assets/shots/gmail.jpg', 470, 520), B = realWin(root, 'claude.com', 'assets/shots/gcal.jpg', 470, 520);
  const MA = mark(A.sh.inner, 346, 336, 640, 150), MB = mark(B.sh.inner, 346, 336, 640, 150);
  const tA = wt(s, 'agenda') - .3, tT = wt(s, 'trie') - .3, tR = wt(s, 'reponses') - .4, tC = wt(s, 'rendez') - .4;
  const box = mk(root, 'abs', null); box.dataset.deco = ''; place(box, 84, 1010, 846, 310); box.style.cssText += ';border-radius:30px;background:#fff;box-shadow:0 18px 44px rgba(20,15,50,.16);overflow:hidden';
  logoAt(box, 'gmail', 26, 22, 52); ui(box, 'Boîte de réception', 92, 16, 500, 64, 'font:900 32px/1 var(--font)'); exTag(box, 846 - 26 - 150, 26);
  const rows = [['Devis cuisine · Martin', 'Trié'], ['Facture de novembre', 'Trié'], ['Question client · Léa', 'Réponse prête']].map(([n, tag], i) => { const r = mk(box, 'abs', null); r.dataset.deco = ''; place(r, 20, 84 + i * 72, 806, 64); r.style.cssText += ';border-radius:18px;background:#F7F5FB';
    ui(r, n, 22, 0, 480, 64, 'font:800 28px/1 var(--font);white-space:nowrap'); const tg = pill(r, tag, 806 - 22 - 250, 9, 250, 46, i === 2 ? OK_G : '#DCE9F8', 24); if (i === 2) tg.style.color = '#fff'; return { r, tg }; });
  const ev2 = chip(root, 84, 1340, 846, 100, 'Mardi 10 h · Rendez-vous calé', 34, '#fff', C10.u2); logoAt(ev2, 'gcal', 846 - 26 - 60, 20, 56); ev2.style.zIndex = 20;
  ev('whoosh', s.start, { dur: .4 }); ev('whoosh', tA, { dur: .35 }); rows.forEach((_, i) => ev('pop', tT + i * .2, { amp: .4 })); ev('ding', tR + .1, { f: 1568 }); ev('pop', tC, { amp: .55 }); ev('ding', tC + .1, { f: 1760 });
  return t => { hd(t); const sw = t >= tA; winIn(A.w.wd, t, s.start - .05, tA - .2); winIn(B.w.wd, t, tA - .1);
    A.sh.upd(t, s.start, [{ t: s.start, x: 320, y: 300, z: 1.3 }, { t: m.end, x: 325, y: 310, z: 1.32 }]); B.sh.upd(t, tA - .1, [{ t: tA, x: 320, y: 300, z: 1.3 }, { t: m.end, x: 325, y: 310, z: 1.32 }]);
    markUpd(MA, t, s.start + .5); markUpd(MB, t, tA + .4);
    pop(box, t, tT - .3, 60); show(box, t, tT - .3);
    rows.forEach(({ r, tg }, i) => { const a = i === 2 ? tR : tT + i * .2, p = P(t, a, .3); tg.style.opacity = cl(p * 3); tg.style.transform = `scale(${.6 + .4 * eoBack(p)})`; });
    pop(ev2, t, tC, 60); show(ev2, t, tC); };
});

/* ----- 3 — les abonnements oubliés dans le relevé, puis le mail pour renégocier (reconstitution, exemple) ----- */
const RELEVE = [['Courses · supermarché', '-62,40 €', 0], ['Streaming vidéo', '-13,99 €', 1], ['Loyer', '-720,00 €', 0], ['Salle de sport', '-29,90 €', 1], ['Restaurant', '-34,50 €', 0], ['Appli photo', '-2,99 €', 1]];
scene('u3', ['3 · Abonnements oubliés', 'Relevé de compte', 'Oublié ?', 'Abonnements oubliés', '-46,88 € par mois', 'Objet : renégocier mon contrat'], (root, m) => {
  const s = S(m, 's3'), hd = head(root, 3, '3 · Abonnements oubliés', s, C10.u3);
  const W = cWin(root, 470, 640); exTag(W.view, 846 - 30 - 150, 20);
  ui(W.view, 'Relevé de compte', 30, 96, 500, 44, `font:800 26px/1 var(--font);color:${MUTED}`);
  const rows = RELEVE.map(([n, v, sub], i) => { const r = mk(W.view, 'abs', null); r.dataset.deco = ''; place(r, 24, 146 + i * 70, 798, 62); r.style.cssText += ';border-radius:14px';
    ui(r, n, 18, 0, 470, 62, 'font:800 27px/1 var(--font)'); ui(r, v, 798 - 18 - 200, 0, 200, 62, 'justify-content:flex-end;font:900 27px/1 var(--font)');
    const tg = pill(r, 'Oublié ?', 470, 11, 140, 40, RED, 22); tg.style.color = '#fff'; tg.style.opacity = 0; return { r, sub, tg }; });
  const tot = chip(root, 84, 1140, 846, 92, 'Abonnements oubliés · -46,88 € par mois', 30, '#FFF1F1', RED); tot.style.zIndex = 20;
  const mail = mk(root, 'abs', null); mail.dataset.deco = ''; place(mail, 84, 1252, 846, 220); mail.style.cssText += ';z-index:21;border-radius:28px;background:#fff;box-shadow:0 18px 44px rgba(20,15,50,.2)';
  logoAt(mail, 'gmail', 24, 22, 48); const subj = ui(mail, '', 88, 16, 730, 60, 'font:900 30px/1 var(--font);white-space:nowrap');
  const body = ui(mail, '', 24, 90, 798, 120, `align-items:flex-start;display:block;font:700 26px/1.35 var(--font);color:${MUTED}`);
  const SUBJ = 'Objet : renégocier mon contrat', BODY = 'Bonjour, client depuis plusieurs années, je souhaite revoir les conditions de mon contrat. Pouvez-vous me proposer une offre plus avantageuse ?';
  const tR = wt(s, 'repere') - .2, tM = wt(s, 'mail') - .4;
  ev('whoosh', s.start, { dur: .4 }); rows.forEach((o, i) => { if (o.sub) { ev('pop', tR + i * .14, { amp: .45 }); ev('thump', tR + i * .14 + .05, { amp: .3 }); } }); ev('ding', tR + 1, { f: 1318 }); ticks(tM, 12, 2400);
  return t => { hd(t); winIn(W.wd, t, s.start - .05);
    rows.forEach(({ r, sub, tg }, i) => { const p = P(t, s.start + .1 + i * .08, .3); r.style.opacity = cl(p * 3);
      const q = sub ? P(t, tR + i * .14, .3) : 0; r.style.background = q > 0 ? 'rgba(229,56,59,.10)' : 'transparent'; tg.style.opacity = cl(q * 3); tg.style.transform = `scale(${.6 + .4 * eoBack(q)})`; });
    pop(tot, t, tR + .95, 50); show(tot, t, tR + .95);
    pop(mail, t, tM - .2, 70); show(mail, t, tM - .2); typeIn(subj, SUBJ, t, tM, tM + .6); typeIn(body, BODY, t, tM + .5, m.end - .4); };
});

/* ----- 4 — la réclamation, avec les articles de loi en ta faveur (reconstitution, exemple) ----- */
scene('u4', ['4 · Ta réclamation', 'Objet : réclamation', 'Madame, Monsieur, le produit acheté le 12 novembre ne fonctionne plus. Je vous demande sa réparation ou son remplacement, au titre de la garantie légale de conformité :', 'Article L. 217-3 du Code de la consommation', 'Prête à envoyer'], (root, m) => {
  const s = S(m, 's4'), hd = head(root, 4, '4 · Ta réclamation', s, C10.u4);
  const L = mk(root, 'abs', null); L.dataset.deco = ''; place(L, 134, 470, 746, 930); L.style.cssText += ';border-radius:14px;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.22)';
  exTag(L, 746 - 30 - 150, 26); ui(L, 'Objet : réclamation', 36, 26, 500, 60, 'font:900 34px/1 var(--font)');
  const LET = 'Madame, Monsieur, le produit acheté le 12 novembre ne fonctionne plus. Je vous demande sa réparation ou son remplacement, au titre de la garantie légale de conformité :';
  const body = ui(L, '', 36, 110, 674, 360, 'align-items:flex-start;display:block;font:700 30px/1.4 var(--font)');
  const lines = [];
  const law = mk(L, 'abs', null); law.dataset.deco = ''; place(law, 26, 500, 694, 150); law.style.cssText += `;border-radius:22px;background:#FFF1F1;border:4px solid ${RED}`;
  const ic = mk(law, 'abs', LAW); ic.dataset.deco = ''; place(ic, 20, 37, 76, 76); ic.style.cssText += `;border-radius:50%;background:${RED};padding:12px`;
  ui(law, 'Article L. 217-3 du Code de la consommation', 116, 0, 560, 150, 'font:900 32px/1.15 var(--font)');
  const after = [...Array(4)].map((_, i) => { const l = mk(L, 'abs', null); l.dataset.deco = ''; place(l, 36, 690 + i * 40, 600 * ([1, .9, .8, .5][i]), 14); l.style.cssText += ';border-radius:7px;background:#E6E4EE;transform-origin:0 50%'; return l; });
  const ok = pill(root, 'Prête à envoyer', 214, 1420, 586, 92, OK_G, 42); ok.style.color = '#fff';
  const tL = wt(s, 'articles') - .35, tF = wt(s, 'faveur') - .2;
  ev('whoosh', s.start, { dur: .4 }); ticks(s.start + .3, 10, 2300); ev('thump', tL + .1, { amp: .6 }); ev('ding', tL + .2, { f: 1175 }); ev('ding', tF + .4, { f: 1760 });
  return t => { hd(t); pop(L, t, s.start, 120);
    typeIn(body, LET, t, s.start + .3, tL - .1);
    const pl = P(t, tL, .4); law.style.opacity = cl(pl * 3); law.style.transform = `scale(${1.2 - .2 * eoBack(pl)})`;
    after.forEach((l, i) => { l.style.transform = `scaleX(${eo(P(t, tL + .4 + i * .1, .25))})`; });
    pop(ok, t, tF + .4, 50); show(ok, t, tF + .4); };
});

/* ----- 5 — comparer plusieurs offres (vraie page « Claude can now search the web » + tableau d'exemple) ----- */
scene('u5', ['5 · Comparer les offres', 'Offre A', 'Offre B', 'Offre C', 'Prix', 'Services', 'Garantie', 'Avis clients', 'Meilleur choix'], (root, m) => {
  const s = S(m, 's5'), hd = head(root, 5, '5 · Comparer les offres', s, C10.u5);
  const { w: W, sh } = realWin(root, 'claude.com', 'assets/shots/websearch.jpg', 470, 420);
  const MK = mark(sh.inner, 346, 456, 590, 136);
  const T = mk(root, 'abs', null); T.dataset.deco = ''; place(T, 84, 910, 846, 540); T.style.cssText += ';border-radius:30px;background:#fff;box-shadow:0 18px 44px rgba(20,15,50,.18);overflow:hidden';
  exTag(T, 846 - 24 - 150, 18);
  const cols = ['Offre A', 'Offre B', 'Offre C'], rowsN = [['Prix', 'prix'], ['Services', 'service'], ['Garantie', 'garantie'], ['Avis clients', 'avis']];
  const vals = [['€€€', '€€', '€€'], ['★★★', '★★', '★★★'], ['1 an', '6 mois', '2 ans'], ['★★★★', '★★★', '★★★★★']];
  cols.forEach((c, j) => ui(T, c, 280 + j * 186, 74, 170, 56, 'justify-content:center;font:900 28px/1 var(--font)'));
  const best = mk(T, 'abs', null); best.dataset.deco = ''; place(best, 280 + 2 * 186 - 6, 68, 182, 460); best.style.cssText += `;border-radius:22px;border:5px solid ${OK_G};background:rgba(25,169,116,.08)`;
  const R = rowsN.map(([n, w], i) => { const y = 140 + i * 92; const lab = ui(T, n, 24, y, 250, 80, `font:800 27px/1 var(--font);color:${MUTED}`);
    const cs = vals[i].map((v, j) => ui(T, v, 280 + j * 186, y, 170, 80, `justify-content:center;font:900 ${v.includes('★') ? 26 : 28}px/1 var(--font);color:${v.includes('★') ? '#E5A800' : '#0F1020'}`)); return { lab, cs, a: wt(s, w) - .3 }; });
  const bc = pill(root, 'Meilleur choix', 600, 1395, 330, 70, OK_G, 30); bc.style.color = '#fff'; bc.style.zIndex = 20;
  const tB = R[3].a + .9;
  ev('whoosh', s.start, { dur: .4 }); ev('ding', s.start + .5, { f: 1318 }); R.forEach(r => ev('pop', r.a, { amp: .4 })); ev('ding', tB, { f: 1760 }); ev('pop', tB + .05);
  return t => { hd(t); winIn(W.wd, t, s.start - .05); sh.upd(t, s.start, [{ t: s.start, x: 300, y: 380, z: 1.25 }, { t: m.end, x: 310, y: 395, z: 1.28 }]); markUpd(MK, t, s.start + .5);
    pop(T, t, R[0].a - .3, 60); show(T, t, R[0].a - .3);
    R.forEach(({ lab, cs, a }) => { const p = P(t, a, .3); lab.style.opacity = cl(p * 3); cs.forEach((c, j) => { const q = P(t, a + j * .08, .3); c.style.opacity = cl(q * 3); c.style.transform = `translateY(${(1 - eo(q)) * 18}px)`; }); });
    const pb = P(t, tB, .4); best.style.opacity = cl(pb * 3); best.style.transform = `scale(${1.08 - .08 * eoBack(pb)})`; pop(bc, t, tB + .1, 40); show(bc, t, tB + .1); };
});

/* ----- 6 — tes posts et tes carrousels, sans logiciel de montage (vrais carrousels Reflex IA) ----- */
scene('u6', ['6 · Tes posts et carrousels', 'Carrousels Reflex IA', 'Sans logiciel de montage'], (root, m) => {
  const s = S(m, 's6'), hd = head(root, 6, '6 · Tes posts et carrousels', s, C10.u6);
  const ph = mk(root, 'abs', null); ph.dataset.deco = ''; place(ph, 250, 470, 580, 830); ph.style.cssText += ';border-radius:56px;background:#0F1020;box-shadow:0 30px 70px rgba(20,15,50,.35)';
  const scr = mk(ph, 'abs', null); scr.dataset.deco = ''; place(scr, 20, 20, 540, 790); scr.style.cssText += ';border-radius:40px;overflow:hidden;background:#fff';
  const top = ui(scr, 'reflexia', 24, 14, 300, 50, 'font:900 26px/1 var(--font)');
  const strip = mk(scr, 'abs', null); strip.dataset.deco = ''; place(strip, 0, 78, 540 * 6, 675);
  const pics = [1, 2, 3, 4, 5, 6].map((k, i) => { const d = picture(strip, `assets/photos/car${k}.jpg`, i * 540, 0, 540, 675, 0); d.style.boxShadow = 'none'; return d; });
  const dts = mk(scr, 'abs', null); dts.dataset.deco = ''; place(dts, 0, 762, 540, 16); const dd = [...Array(6)].map((_, i) => { const d = mk(dts, 'abs', null); d.dataset.deco = ''; place(d, 205 + i * 22, 0, 12, 12); d.style.cssText += ';border-radius:50%;background:#C9C7D6'; return d; });
  const lb = chip(root, 84, 1320, 846, 88, 'Carrousels Reflex IA', 32); const nl = chip(root, 84, 1420, 846, 88, 'Sans logiciel de montage', 32, '#FFF1F6', C10.u6);
  const tP = wt(s, 'carrousels') - .3, tN = wt(s, 'logiciel') - .4, swipes = [0, 1, 2, 3, 4].map(i => tP + .2 + i * .55);
  ev('whoosh', s.start, { dur: .4 }); swipes.forEach(a => ev('whoosh', a, { dur: .25, amp: .3 })); ev('pop', tN + .2, { amp: .5 }); ev('ding', tN + .3, { f: 1568 });
  return t => { hd(t); pop(ph, t, s.start, 140);
    let x = 0; swipes.forEach(a => { x += io(P(t, a, .4)); }); strip.style.transform = `translateX(${-x * 540}px)`;
    dd.forEach((d, i) => d.style.background = Math.round(x) === i ? C10.u6 : '#C9C7D6');
    pop(lb, t, tP, 40); show(lb, t, tP); pop(nl, t, tN + .2, 40); show(nl, t, tN + .2); };
});

/* ----- 7 — ton site professionnel (vrai site reflex-ia.com, fait avec Claude) ----- */
scene('u7', ['7 · Ton site pro', 'Présentation', 'Offres', 'Produits', 'Blog', 'Fait avec Claude'], (root, m) => {
  const s = S(m, 's7'), hd = head(root, 7, '7 · Ton site pro', s, C10.u7);
  const { w: W, sh } = realWin(root, 'reflex-ia.com', 'assets/shots/site-accueil.jpg', 470, 820, 1080, 2246);
  const parts = [['Présentation', 'presentation'], ['Offres', 'offre'], ['Produits', 'produit'], ['Blog', 'blog']];
  const tags = parts.map(([n, w], i) => { const c = chip(root, 84 + i * 214, 1310, 200, 76, n, 26, '#fff', C10.u7); return { c, a: wt(s, w) - .3 }; });
  const fc = mk(root, 'abs', null); fc.dataset.deco = ''; place(fc, 214, 1400, 586, 96); fc.style.cssText += ';z-index:20;border-radius:999px;background:#0F1020;box-shadow:0 18px 40px rgba(20,15,50,.3)';
  logoAt(fc, 'claude', 26, 18, 60); ui(fc, 'Fait avec Claude', 100, 0, 460, 96, 'font:900 40px/1 var(--font);color:#fff');
  const tC = wt(s, 'claude') - .4, ys = [0, 700, 1350, 1700];
  ev('whoosh', s.start, { dur: .4 }); tags.forEach(o => { ev('pop', o.a, { amp: .4 }); ev('whoosh', o.a + .05, { dur: .3, amp: .25 }); }); ev('ding', tC + .2, { f: 1760 }); ev('pop', tC + .25);
  return t => { hd(t); winIn(W.wd, t, s.start - .05);
    const keys = [{ t: s.start, x: 0, y: 0, z: .79 }]; tags.forEach((o, i) => keys.push({ t: o.a + .35, x: 0, y: ys[i], z: .79 })); keys.push({ t: tC, x: 0, y: 0, z: .79 }); keys.push({ t: m.end, x: 0, y: 30, z: .8 }); sh.upd(t, s.start, keys);
    tags.forEach(o => { pop(o.c, t, o.a, 40); show(o.c, t, o.a); });
    pop(fc, t, tC + .2, 50); show(fc, t, tC + .2); };
});

/* ----- 8 — ta propre application (vraie page claude.com sur les artifacts + appli d'exemple) ----- */
scene('u8', ['8 · Ton application', 'Ma semaine', 'Courses', 'Sport', 'Factures', 'Rendez-vous', 'Pour ton entreprise : devis, clients, stock'], (root, m) => {
  const s = S(m, 's8'), hd = head(root, 8, '8 · Ton application', s, C10.u8);
  const { w: W, sh } = realWin(root, 'claude.com', 'assets/shots/artifacts.jpg', 470, 400);
  const MK = mark(sh.inner, 346, 456, 590, 136);
  const app = mk(root, 'abs', null); app.dataset.deco = ''; place(app, 184, 890, 646, 470); app.style.cssText += ';border-radius:36px;background:#fff;box-shadow:0 24px 60px rgba(20,15,50,.24);overflow:hidden';
  const hb = mk(app, 'abs', null); hb.dataset.deco = ''; place(hb, 0, 0, 646, 90); hb.style.background = C10.u8; ui(hb, 'Ma semaine', 30, 0, 400, 90, 'font:900 38px/1 var(--font);color:#fff'); exTag(hb, 646 - 26 - 150, 22);
  const items = ['Courses', 'Sport', 'Factures', 'Rendez-vous'].map((n, i) => { const r = mk(app, 'abs', null); r.dataset.deco = ''; place(r, 26, 110 + i * 84, 594, 72); r.style.cssText += ';border-radius:18px;background:#F7F5FB';
    const bx = mk(r, 'abs', null); bx.dataset.deco = ''; place(bx, 18, 16, 40, 40); bx.style.cssText += ';border-radius:10px;border:4px solid #C9C7D6;background:#fff';
    const ck = tickBadge(r, 18, 16, 40); ck.style.opacity = 0; ui(r, n, 78, 0, 400, 72, 'font:800 30px/1 var(--font)'); return { r, ck }; });
  const pr = mk(app, 'abs', null); pr.dataset.deco = ''; place(pr, 26, 448 - 22, 594, 14); pr.style.cssText += ';border-radius:7px;background:#ECEBF2'; const pf = mk(pr, 'abs', null); pf.dataset.deco = ''; place(pf, 0, 0, 594, 14); pf.style.cssText += `;border-radius:7px;background:${C10.u8};transform-origin:0 50%`;
  const ent = chip(root, 84, 1385, 846, 90, 'Pour ton entreprise : devis, clients, stock', 28, '#F1EFFD', C10.u8);
  const tD = wt(s, 'developpe') - .3, tQ = wt(s, 'quotidien') - .3, tE = wt(s, 'entreprise') - .4;
  const cur = makeCursor(root, [{ t: tQ - .2, x: 800, y: 1300 }, ...items.map((_, i) => ({ t: tQ + .1 + i * .3, x: 250, y: 1036 + i * 84 }))]); const clk = makeClicks(root, cur, items.map((_, i) => tQ + .1 + i * .3));
  ev('whoosh', s.start, { dur: .4 }); ev('ding', s.start + .5, { f: 1318 }); ev('pop', tD, { amp: .5 }); items.forEach((_, i) => { ev('pop', tQ + .1 + i * .3, { amp: .4 }); ev('tick', tQ + .12 + i * .3, { f: 2600, amp: .3 }); }); ev('ding', tE + .2, { f: 1568 });
  return t => { hd(t); winIn(W.wd, t, s.start - .05); sh.upd(t, s.start, [{ t: s.start, x: 300, y: 390, z: 1.25 }, { t: m.end, x: 310, y: 400, z: 1.28 }]); markUpd(MK, t, s.start + .5);
    pop(app, t, tD, 80); show(app, t, tD);
    let n = 0; items.forEach(({ r, ck }, i) => { const a = tQ + .1 + i * .3, p = P(t, a, .25); ck.style.opacity = cl(p * 3); ck.style.transform = `scale(${.5 + .5 * eoBack(p)})`; if (p > 0) n++; r.style.background = p > 0 ? 'rgba(25,169,116,.10)' : '#F7F5FB'; });
    pf.style.transform = `scaleX(${n / 4})`; cur.upd(t, t >= tQ - .2 && t < tE ? 1 : 0); clk(t);
    pop(ent, t, tE + .2, 40); show(ent, t, tE + .2); };
});

/* ----- 9 — tout ton voyage, dans une appli que tu mets à jour en lui parlant (photo réelle de Lisbonne, appli d'exemple) ----- */
scene('u9', ['9 · Ton voyage', 'Lisbonne · 4 jours', 'Billets', 'Hôtel', 'Transports', 'Visites', 'Budget', 'Ajoute une journée à Sintra', 'Jour 5 · Sintra'], (root, m) => {
  const s = S(m, 's9'), hd = head(root, 9, '9 · Ton voyage', s, C10.u9);
  const app = mk(root, 'abs', null); app.dataset.deco = ''; place(app, 134, 470, 746, 860); app.style.cssText += ';border-radius:40px;background:#fff;box-shadow:0 26px 64px rgba(20,15,50,.26);overflow:hidden';
  const pic = picture(app, 'assets/photos/lisbonne.jpg', 0, 0, 746, 300, 0); pic.style.boxShadow = 'none';
  const ttl = ui(app, 'Lisbonne · 4 jours', 30, 222, 500, 64, 'font:900 42px/1 var(--font);color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6)'); exTag(app, 746 - 30 - 150, 24);
  const parts = [['Billets', 'billets'], ['Hôtel', 'hotel'], ['Transports', 'transports'], ['Visites', 'visites'], ['Budget', 'budget']];
  const P5 = parts.map(([n, w], i) => { const r = mk(app, 'abs', null); r.dataset.deco = ''; place(r, 26, 322 + i * 84, 694, 72); r.style.cssText += ';border-radius:18px;background:#F7F5FB';
    ui(r, n, 24, 0, 400, 72, 'font:900 30px/1 var(--font)'); const ck = tickBadge(r, 694 - 22 - 48, 12, 48); return { r, ck, a: wt(s, w) - .3 }; });
  const day = mk(app, 'abs', null); day.dataset.deco = ''; place(day, 26, 322 + 5 * 84, 694, 72); day.style.cssText += `;border-radius:18px;background:#FFF1E6;border:3px solid ${ORANGE}`; ui(day, 'Jour 5 · Sintra', 24, 0, 500, 66, 'font:900 30px/1 var(--font)');
  const bub = mk(root, 'abs', null); bub.dataset.deco = ''; place(bub, 184, 1350, 746, 110); bub.style.cssText += ';z-index:20;border-radius:36px 36px 10px 36px;background:#0F1020;box-shadow:0 18px 40px rgba(20,15,50,.3)';
  const bt = ui(bub, '', 30, 0, 690, 110, 'font:800 33px/1 var(--font);color:#fff;white-space:nowrap');
  const tPa = wt(s, 'mets') - .5, TXT = 'Ajoute une journée à Sintra';
  ev('whoosh', s.start, { dur: .4 }); P5.forEach(o => { ev('pop', o.a, { amp: .4 }); ev('tick', o.a + .1, { f: 2500, amp: .3 }); }); ticks(tPa, 10, 2600); ev('pop', tPa + 1.2, { amp: .55 }); ev('ding', tPa + 1.3, { f: 1760 });
  return t => { hd(t); pop(app, t, s.start, 140); pic.querySelector('img').style.transform = `scale(${1.05 + .08 * io(P(t, s.start, m.end - s.start))})`;
    P5.forEach(({ r, ck, a }) => { const p = P(t, a, .3); ck.style.opacity = cl(p * 3); ck.style.transform = `scale(${.5 + .5 * eoBack(p)})`; r.style.background = p > 0 ? 'rgba(25,169,116,.10)' : '#F7F5FB'; });
    pop(bub, t, tPa, 50); show(bub, t, tPa); typeIn(bt, TXT, t, tPa + .1, tPa + 1);
    const pd = P(t, tPa + 1.2, .4); day.style.opacity = cl(pd * 3); day.style.transform = `translateX(${(1 - eoBack(pd)) * 120}px)`; };
});

/* ----- 10 — ton assistant personnel : contexte, mails, Drive, et il prépare même tes achats (reconstitution) ----- */
scene('u10', ['10 · Ton assistant perso', 'Gmail', 'Drive', 'Agenda', 'Photos', 'Prépare mon week-end', 'Restaurant réservé pour samedi', 'Cadeau trouvé', 'Panier prêt', 'Valider'], (root, m) => {
  const s = S(m, 's10'), hd = head(root, 10, '10 · Ton assistant perso', s, C10.u10);
  const C = cWin(root, 470, 1000);
  const con = [['gmail', 'Gmail', 'mails'], ['gdrive', 'Drive', 'drive'], ['gcal', 'Agenda', 'contexte'], ['gphotos', 'Photos', 'contexte']].map(([lg, n, w], i) => { const c = mk(C.view, 'abs', null); c.dataset.deco = ''; place(c, 30 + i * 196, 100, 182, 120); c.style.cssText += ';border-radius:24px;background:#F7F5FB;border:3px solid #E4E2EE';
    logoAt(c, lg, 63, 12, 56); ui(c, n, 0, 72, 182, 40, 'justify-content:center;font:900 24px/1 var(--font)'); return { c, a: wt(s, w) - .3 + (i === 3 ? .25 : 0) }; });
  const q = ui(C.view, '', 30, 250, 786, 100, `padding:0 28px;border-radius:30px 30px 8px 30px;background:${SOFT};font:800 36px/1 var(--font);white-space:nowrap`);
  const tasks = [['Restaurant réservé pour samedi', 'ok'], ['Cadeau trouvé', 'ok']].map(([n], i) => { const r = mk(C.view, 'abs', null); r.dataset.deco = ''; place(r, 30, 376 + i * 108, 786, 92); r.style.cssText += ';border-radius:24px;background:#F7F5FB';
    const sp = mk(r, 'abs', SPIN); sp.dataset.deco = ''; place(sp, 20, 22, 48, 48); const ck = tickBadge(r, 20, 20, 52); ui(r, n, 92, 0, 680, 92, 'font:900 30px/1 var(--font)'); return { r, sp, ck }; });
  const cart = mk(C.view, 'abs', null); cart.dataset.deco = ''; place(cart, 30, 610, 786, 200); cart.style.cssText += `;border-radius:28px;background:#fff;border:4px solid ${OK_G};box-shadow:0 14px 34px rgba(20,15,50,.14)`;
  ui(cart, 'Panier prêt', 30, 18, 500, 70, 'font:900 40px/1 var(--font)'); const vb = pill(cart, 'Valider', 30, 104, 300, 74, OK_G, 34); vb.style.color = '#fff';
  const tD = wt(s, 'demande') - .2, tA = wt(s, 'achats') - .6, tV = wt(s, 'valider') - .1;
  const ta = [tD + .9, tD + 1.5];
  const cur = makeCursor(root, [{ t: tV - .6, x: 820, y: 1450 }, { t: tV, x: 300, y: 1260 }]); const clk = makeClicks(root, cur, [tV]);
  ev('whoosh', s.start, { dur: .4 }); con.forEach(o => { ev('pop', o.a, { amp: .4 }); ev('ding', o.a + .05, { f: 1046 + Math.round(o.a * 10) % 4 * 130, amp: .3 }); }); ticks(tD, 10, 2400); ta.forEach(a => { ev('tick', a, { f: 2400, amp: .3 }); ev('pop', a + .45, { amp: .4 }); }); ev('whoosh', tA, { dur: .4 }); ev('pop', tV); ev('ding', tV + .1, { f: 1760 });
  return t => { hd(t); winIn(C.wd, t, s.start - .05);
    con.forEach(({ c, a }) => { const p = P(t, a, .35); c.style.borderColor = p > 0 ? OK_G : '#E4E2EE'; c.style.background = p > 0 ? 'rgba(25,169,116,.10)' : '#F7F5FB'; c.style.transform = `scale(${1 + .12 * Math.sin(Math.PI * p)})`; });
    typeBubble(q, 'Prépare mon week-end', t, tD, .7);
    tasks.forEach(({ r, sp, ck }, i) => { const a = ta[i], p = P(t, a, .3); r.style.opacity = cl(p * 3); const run = t >= a && t < a + .45; sp.style.opacity = run ? 1 : 0; sp.style.transform = `rotate(${t * 420}deg)`; ck.style.opacity = t >= a + .45 ? 1 : 0; show(r, t, a); });
    pop(cart, t, tA, 60); show(cart, t, tA); cur.upd(t, t >= tV - .6 ? 1 : 0); clk(t); const pv = P(t, tV, .3); vb.style.transform = `scale(${1 - .08 * Math.sin(Math.PI * pv)})`; vb.textContent = pv >= 1 ? 'Validé' : 'Valider'; };
});

/* ----- 11 — appel : commente « dix » ----- */
scene('cta', ['Commente « 10 »', '10', 'Je t\'envoie les 10 prompts'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">10</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 520, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 92px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'Je t\'envoie les 10 prompts', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = '10', typeAt = k1.start + .45, ST = .12, tSend = typeAt + WORD.length * ST + .15, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
