/* ===== scènes propres au reel n°19 v2 « Ton CV est trié par un robot ? » (collées après le module commun et les briques par assemble.cjs) =====
   Le problème d'abord, puis un tutoriel simple dans Claude : ton CV + le texte de l'annonce, le prompt complet, les phrases à changer, collées dans TON CV (photo et mise en page inchangées), export en PDF texte, sans tricher.
   Captures réelles du 30/11/2026 : Hellowork (article « optimiser son CV pour les ATS » et une vraie annonce publique « Chef de Projet »), France Travail (conseils de format). Fenêtres claude.ai et CV : reconstitutions / exemples signalés. */
OUV.pillY = 2150;   /* la pastille de la couverture sort par le bas : la place est prise par les sous-titres */
Object.assign(ORIG, {
  probleme: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'], resultat: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'],
  besoin: ['#EAF1FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'], prompt: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'],
  rendu: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'], moncv: ['#E6F6F6', 'rgba(9,177,186,.16)', 'rgba(108,92,231,.07)'],
  pdf: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], tricher: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'] });
const GREEN = '#0E7A50', ORANGE = '#D97757', KW = '#FFD93B';
const SPINNER = '<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="15" fill="none" stroke="#E4E2EE" stroke-width="6"/><path d="M20 5a15 15 0 0 1 15 15" fill="none" stroke="#6C5CE7" stroke-width="6" stroke-linecap="round"/></svg>';
const CROSS = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M13 13l22 22M35 13L13 35" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></svg>';
const DOC = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>';
/* CV d'exemple (fictif, marqué « Exemple ») : deux phrases avant / après, mêmes faits ; seuls les mots de l'offre changent.
   Les mots de l'offre viennent de la vraie annonce capturée (Hellowork, « Chef de Projet », Momenti, Dieppe). */
const AVS = ['Je faisais le lien entre l\'équipe et les clients, et je gérais les projets du service.', 'J\'installais les produits chez les clients.'];
const APS = [[['Gestion de projet', 1], [' : ', 0], ['coordination des acteurs internes et externes', 1], [' du service.', 0]], [['Déploiement des produits', 1], [' chez les clients.', 0]]];
const APLEN = APS.map(p => p.reduce((a, [s]) => a + s.length, 0));
const hlSpan = (s, on) => `<span style="background:${on ? KW : 'transparent'};border-radius:8px;padding:0 6px;margin:0 -6px">${s}</span>`;
/* texte « après » : n caractères affichés, mots de l'offre surlignés si on */
const apHtml = (k, n, on) => { let left = n, out = ''; APS[k].forEach(([s, hl]) => { if (left <= 0) return; const part = s.slice(0, left); left -= s.length; out += hl ? hlSpan(part, on) : part; }); return out; };
function realWin(root, domain, src, W, H, h = 900) { const w = win(root, 84, 460, 846, h, [domain]); return { w, sh: shot(w.view, src, W, H) }; }
const FT = 'assets/shots/francetravail-full.jpg', HW = 'assets/shots/hellowork-full.jpg', OFFRE = 'assets/shots/hellowork-offre.jpg';
const chip = (parent, x, y, w, h, text, ok, fs = 30) => { const r = mk(parent, 'abs', null); r.dataset.deco = ''; place(r, x, y, w, h); r.style.cssText += `;border-radius:${h / 2.6}px;background:${ok === 'bad' ? '#FFF1E6' : '#fff'};border:3px solid ${ok === 'bad' ? ORANGE : '#E4E2EE'};box-shadow:0 12px 30px rgba(20,15,50,.14)`;
  ui(r, text, 28, 0, w - 56, h, `font:900 ${fs}px/1.05 var(--font);white-space:nowrap`); return r; };
const tickBadge = (parent, x, y, d = 52, bad = false) => { const e = mk(parent, 'abs', bad ? CROSS : ICON.check()); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${bad ? ORANGE : '#19A974'};padding:${d * (bad ? .24 : .16)}px`; return e; };
const cWin = (root, y = 460, h = 960) => { const W = win(root, 84, y, 846, h, ['claude.ai'], 'Reconstitution'); logoAt(W.view, 'claude', 30, 22, 52); ui(W.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)'); return W; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : personne ne répond ; les logiciels de tri de candidatures (vraie page Hellowork) ----- */
scene('probleme', ['Le problème', 'CV mauvais ?', 'Filtres de tri ?'], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Le problème', a: s2.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'hellowork.com', HW, 1280, 7827, 800);
  const MK = mark(sh.inner, 196, 196, 860, 112);
  const p1 = chip(root, 84, 1290, 846, 92, 'CV mauvais ?', 'bad', 38), x1 = tickBadge(p1, 846 - 28 - 60, 16, 60, true);
  const p2 = chip(root, 84, 1396, 846, 92, 'Filtres de tri ?', 'ok', 38); p2.style.background = '#FFF6CC'; p2.style.borderColor = '#E5A800';
  const tA = wt(s2, 'mauvais') - .45, tB = wt(s2, 'filtres') - .45, tM = wt(s2, 'logiciels') - .4;
  ev('whoosh', s2.start, { dur: .4 }); ev('pop', tA + .3, { amp: .5 }); ev('thump', tA + .5, { amp: .4 }); ev('pop', tB + .3, { amp: .5 }); ev('ding', tM + .3, { f: 1318 });
  return t => { lab(t); winIn(W.wd, t, s2.start - .05);
    sh.upd(t, s2.start, [{ t: s2.start, x: 0, y: 120, z: .66 }, { t: tM - .5, x: 0, y: 120, z: .66 }, { t: tM + .2, x: 180, y: 150, z: .95 }, { t: m.end, x: 185, y: 160, z: .97 }]);
    markUpd(MK, t, tM); pop(p1, t, tA + .3, 60); p1.style.visibility = t < tA + .25 ? 'hidden' : 'visible'; pop(p2, t, tB + .3, 60); p2.style.visibility = t < tB + .25 ? 'hidden' : 'visible'; };
});

/* ----- 2 — le résultat : le même CV, avec les mots de l'offre (exemple) ----- */
function cvCard(root, x, y, kind) {
  const c = card(root, x, y, 413, 640); const after = kind === 'apres';
  pill(c, after ? 'Après' : 'Avant', 20, 20, 130, 46, after ? '#CFF3E0' : '#E6E4EE', 26); exTag(c, 413 - 20 - 150, 20);
  ui(c, 'Camille Durand', 24, 88, 365, 50, 'font:900 36px/1 var(--font)'); ui(c, 'Chargée de projet', 24, 150, 365, 40, `font:700 26px/1 var(--font);color:${MUTED}`);
  ui(c, 'EXPÉRIENCE PROFESSIONNELLE', 24, 222, 365, 34, `font:800 20px/1 var(--font);color:${MUTED};letter-spacing:.04em`);
  const b1 = ui(c, '', 24, 270, 365, 190, 'display:block;font:700 29px/1.28 var(--font)'), b2 = ui(c, '', 24, 470, 365, 140, 'display:block;font:700 29px/1.28 var(--font)');
  if (!after) { b1.textContent = AVS[0]; b2.textContent = AVS[1]; }
  return { c, b1, b2 };
}
scene('resultat', ['Avant / Après', 'Adapté par Claude'], (root, m) => {
  const s3 = S(m, 's3');
  const lab = swap(root, 'lbl', [{ html: 'Avant / Après', a: s3.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const A = cvCard(root, 84, 470, 'avant'), B = cvCard(root, 517, 470, 'apres');
  const by = mk(root, 'abs', null); by.dataset.deco = ''; place(by, 290, 1190, 500, 110); by.style.cssText += ';border-radius:999px;background:#fff;box-shadow:0 18px 40px rgba(20,15,50,.2)';
  logoAt(by, 'claude', 26, 23, 64); ui(by, 'Adapté par Claude', 104, 0, 380, 110, 'font:900 40px/1 var(--font)');
  const tA = s3.start + .05, tB = tA + .3, tC = wt(s3, 'claude') - .1, tH = wt(s3, 'mots') - .1;
  ev('whoosh', tA, { dur: .45 }); ev('pop', tA + .1); ev('pop', tB + .1); ev('thump', tC, { amp: .5 }); for (let k = 0; k < 3; k++) ev('ding', tH + k * .2, { f: 1046 + k * 130, amp: .4 });
  return t => { lab(t);
    [[A, tA, -1], [B, tB, 1]].forEach(([o, a, sg]) => { const p = P(t, a, .5); put(o.c, { y: (1 - eoBack(p)) * 300 + Math.sin(t * 1.5 + sg) * 6 * p, r: sg * 2 * eo(p), s: (.8 + .2 * eoBack(p)) * (1 + .03 * io(P(t, tA, 3.4))), op: cl(p * 3) }); });
    const n0 = cl((t - tB - .3) / .9); [B.b1, B.b2].forEach((e, k) => { e.innerHTML = apHtml(k, Math.round(APLEN[k] * n0), t >= tH + k * .25); });
    pop(by, t, tC, 60); by.style.visibility = t < tC - .05 ? 'hidden' : 'visible'; };
});

/* ----- 3 — ce qu'il te faut : ton CV (texte) + le texte de l'annonce, copié-collé (vraie annonce publique Hellowork) ----- */
scene('besoin', ['Ce qu\'il te faut', 'Ton CV (texte)', 'L\'annonce (texte)', 'Copier'], (root, m) => {
  const s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'Ce qu\'il te faut', a: s4.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'hellowork.com', OFFRE, 1280, 3425, 700);
  const SEL = mark(sh.inner, 286, 765, 672, 160, '#3B8BD4'); SEL.style.background = 'rgba(59,139,212,.22)';
  const c1 = chip(root, 84, 1230, 846, 96, 'Ton CV (texte)', 'ok', 38), c2 = chip(root, 84, 1342, 846, 96, 'L\'annonce (texte)', 'ok', 38);
  const k1 = tickBadge(c1, 846 - 28 - 56, 20, 56), k2 = tickBadge(c2, 846 - 28 - 56, 20, 56);
  const cp = pill(root, 'Copier', 614, 1180, 190, 64, '#fff', 30); cp.style.boxShadow = '0 10px 26px rgba(20,15,50,.22)'; cp.style.border = '3px solid #3B8BD4'; cp.style.zIndex = 31;
  const tC = wt(s4, 'cv') - .35, tA = wt(s4, 'annonce') - .5, tK = wt(s4, 'copie') - .3;
  ev('whoosh', s4.start, { dur: .4 }); ev('pop', tC + .3, { amp: .5 }); ev('ding', tC + .35, { f: 1318 }); ev('pop', tA + .3, { amp: .5 }); ev('ding', tA + .35, { f: 1568 }); ev('tick', tK, { f: 2400 });
  return t => { lab(t); winIn(W.wd, t, s4.start - .05);
    sh.upd(t, s4.start, [{ t: s4.start, x: 120, y: 330, z: .9 }, { t: s4.start + 1.1, x: 270, y: 700, z: 1.28 }, { t: m.end, x: 275, y: 710, z: 1.3 }]); markUpd(SEL, t, tA - .1);
    pop(c1, t, tC + .3, 60); c1.style.visibility = t < tC + .25 ? 'hidden' : 'visible'; k1.style.opacity = t >= tC + .5 ? 1 : 0;
    pop(c2, t, tA + .3, 60); c2.style.visibility = t < tA + .25 ? 'hidden' : 'visible'; k2.style.opacity = t >= tA + .5 ? 1 : 0;
    pop(cp, t, tA - .1, 40); cp.style.visibility = t < tA - .15 || t > tA + 1.1 ? 'hidden' : 'visible'; };
});

/* ----- 4 — le prompt complet : à l'écran, tapé dans Claude (reconstitution) ----- */
const PROMPT = ['Voici mon CV et une offre d\'emploi.', '1. Repère les mots-clés de l\'offre.', '2. Propose-moi seulement les phrases de mon CV à modifier, avec ces mots, si c\'est vrai.', '3. N\'invente rien.', '4. Donne chaque changement en deux lignes : AVANT, APRÈS.', '5. Dis-moi ce qui manque, sans l\'ajouter.'];
const PROMPT_FULL = PROMPT.join('\n');
scene('prompt', ['Le prompt', 'Envoyer'], (root, m) => {
  const s5 = S(m, 's5');
  const lab = swap(root, 'lbl', [{ html: 'Le prompt', a: s5.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = cWin(root, 460, 1000);
  const at1 = chip(C.view, 30, 110, 366, 78, 'Mon CV', 'ok', 30), at2 = chip(C.view, 414, 110, 402, 78, 'L\'annonce', 'ok', 30);
  const box = mk(C.view, 'abs', null); box.dataset.deco = ''; place(box, 30, 210, 786, 600); box.style.cssText += `;border-radius:30px;background:${SOFT};border:3px solid #E4E2EE`;
  const tx = ui(box, '', 30, 24, 726, 550, 'align-items:flex-start;font:800 38px/1.3 var(--font);white-space:normal');
  const snd = mk(C.view, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 30 - 110, 830, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const cur = claudeCursor(root, [{ t: s5.start + .2, x: 700, y: 1300 }, { t: m.end - .75, x: 820, y: 1340 }, { t: m.end - .45, x: 840, y: 1344 }]); const tS = m.end - .45; const clk = makeClicks(root, cur.cur, [tS]);
  const tT = s5.start + .2, dT = Math.max(1.9, (s5.end - s5.start) - 1.5);
  ev('whoosh', s5.start, { dur: .4 }); ticks(tT, 22, 2300); ev('pop', tS, { amp: .5 }); ev('ding', tS + .1, { f: 1174 });
  return t => { lab(t); winIn(C.wd, t, s5.start - .05);
    pop(at1, t, s5.start + .1, 40); pop(at2, t, s5.start + .2, 40);
    const n = Math.round(PROMPT_FULL.length * cl((t - tT) / dT)); tx.innerHTML = PROMPT_FULL.slice(0, n).replace(/\n/g, '<br>');
    cur.upd(t, t >= s5.start + .2 ? 1 : 0); clk(t); const sp = P(t, tS, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7'; };
});

/* ----- 5 — ce que Claude te rend : seulement les phrases à changer + ce qui manque (reconstitution) ----- */
scene('rendu', ['Les phrases à changer', 'Avant', 'Après', 'Ce qui manque', 'Absent de ton CV : normes qualité et sécurité', 'Je ne l\'ajoute pas'], (root, m) => {
  const s6 = S(m, 's6');
  const lab = swap(root, 'lbl', [{ html: 'Les phrases à changer', a: s6.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = cWin(root, 460, 1010); exTag(C.view, 846 - 30 - 150, 20);
  const pair = (y, k) => { const r = mk(C.view, 'abs', null); r.dataset.deco = ''; place(r, 24, y, 798, 270); r.style.cssText += ';border-radius:26px;background:#fff;border:3px solid #E4E2EE;box-shadow:0 10px 26px rgba(20,15,50,.10)';
    pill(r, 'Avant', 18, 14, 104, 38, '#E6E4EE', 22); ui(r, AVS[k], 18, 58, 760, 76, `align-items:flex-start;font:700 28px/1.25 var(--font);color:${MUTED}`);
    pill(r, 'Après', 18, 138, 104, 38, '#CFF3E0', 22); const ap = ui(r, '', 18, 182, 760, 84, 'align-items:flex-start;display:block;font:900 33px/1.22 var(--font)'); return { r, ap }; };
  const P1 = pair(112, 0), P2 = pair(402, 1); P2.r.style.height = '250px';
  const ms = mk(C.view, 'abs', null); ms.dataset.deco = ''; place(ms, 24, 680, 798, 220); ms.style.cssText += `;border-radius:26px;background:#FFF1E6;border:3px solid ${ORANGE}`;
  tickBadge(ms, 22, 22, 52, true); ui(ms, 'Absent de ton CV : normes qualité et sécurité', 90, 14, 690, 90, 'font:900 30px/1.15 var(--font)'); ui(ms, 'Je ne l\'ajoute pas.', 90, 112, 690, 80, `font:800 30px/1.15 var(--font);color:${GREEN}`);
  const tR = s6.start + .3, tH = wt(s6, 'offre') - .2, tM = wt(s6, 'manque') - .5;
  ev('whoosh', s6.start, { dur: .4 }); ev('pop', tR, { amp: .45 }); ev('pop', tR + .35, { amp: .45 }); ticks(tR, 8, 2500); for (let k = 0; k < 2; k++) ev('ding', tH + k * .25, { f: 1175 + k * 200, amp: .4 }); ev('thump', tM + .2, { amp: .55 });
  return t => { lab(t); winIn(C.wd, t, s6.start - .05);
    [P1, P2].forEach((o, k) => { const a = tR + k * .35, p = P(t, a, .4); put(o.r, { y: (1 - eoBack(p)) * 90, op: cl(p * 3) }); o.r.style.visibility = p <= 0 ? 'hidden' : 'visible'; o.ap.innerHTML = apHtml(k, Math.round(APLEN[k] * cl((t - a - .3) / .8)), t >= tH + k * .25); });
    const pm = P(t, tM + .2, .4); put(ms, { y: (1 - eoBack(pm)) * 90, op: cl(pm * 3) }); ms.style.visibility = pm <= 0 ? 'hidden' : 'visible'; };
});

/* ----- 6 — dans ton CV : tu colles les phrases, la photo et la mise en page ne bougent pas (reconstitution) ----- */
scene('moncv', ['Dans ton CV', 'Photo : inchangée', 'Mise en page : inchangée'], (root, m) => {
  const s7 = S(m, 's7');
  const lab = swap(root, 'lbl', [{ html: 'Dans ton CV', a: s7.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const D = win(root, 84, 460, 846, 880, ['Mon CV.docx'], 'Reconstitution'); const V = D.view;
  const page = mk(V, 'abs', null); page.dataset.deco = ''; place(page, 30, 24, 786, 770); page.style.cssText += ';background:#fff;border:3px solid #E4E2EE;border-radius:12px;box-shadow:0 10px 26px rgba(20,15,50,.10)';
  const ph = picture(page, 'assets/photos/cv-portrait.jpg', 30, 30, 210, 252, 16); ph.querySelector('img').style.objectPosition = '50% 25%';
  ui(page, 'Camille Durand', 270, 40, 480, 60, 'font:900 46px/1 var(--font)'); ui(page, 'Chargée de projet', 270, 108, 480, 46, `font:700 32px/1 var(--font);color:${MUTED}`); exTag(page, 786 - 30 - 150, 190);
  ui(page, 'EXPÉRIENCE PROFESSIONNELLE', 30, 320, 726, 40, `font:800 24px/1 var(--font);color:${MUTED};letter-spacing:.04em`);
  const e1 = ui(page, '', 30, 376, 726, 150, 'align-items:flex-start;display:block;font:700 34px/1.3 var(--font)'), e2 = ui(page, '', 30, 546, 726, 150, 'align-items:flex-start;display:block;font:700 34px/1.3 var(--font)');
  e1.textContent = AVS[0]; e2.textContent = AVS[1];
  const t1 = chip(root, 84, 1368, 410, 84, 'Photo : inchangée', 'ok', 26), t2 = chip(root, 520, 1368, 410, 84, 'Mise en page : inchangée', 'ok', 24);
  const tP = wt(s7, 'colles') - .2, tK = wt(s7, 'photo') - .3, tL = wt(s7, 'mise') - .35;
  const cur = makeCursor(root, [{ t: tP - .5, x: 800, y: 1250 }, { t: tP, x: 400, y: 840 }, { t: tP + 1, x: 400, y: 1010 }]);
  ev('whoosh', s7.start, { dur: .4 }); ticks(tP, 10, 2400); ev('pop', tK + .3, { amp: .5 }); ev('ding', tK + .35, { f: 1318 }); ev('pop', tL + .3, { amp: .5 }); ev('ding', tL + .35, { f: 1568 });
  return t => { lab(t); winIn(D.wd, t, s7.start - .05);
    [e1, e2].forEach((e, k) => { const a = tP + k * .5, p = cl((t - a) / .6); if (p <= 0) { e.textContent = AVS[k]; return; } e.innerHTML = apHtml(k, Math.round(APLEN[k] * p), true); });
    cur.upd(t, t >= tP - .5 && t < tP + 1.3 ? 1 : 0);
    pop(t1, t, tK + .3, 50); t1.style.visibility = t < tK + .25 ? 'hidden' : 'visible'; pop(t2, t, tL + .3, 50); t2.style.visibility = t < tL + .25 ? 'hidden' : 'visible'; };
});

/* ----- 7 — le PDF : texte sélectionnable, pas de tableaux (vraie page France Travail) ----- */
scene('pdf', ['Le PDF', 'Exporter en PDF', 'Texte sélectionnable', 'Sans tableau'], (root, m) => {
  const s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'Le PDF', a: s8.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'francetravail.fr', FT, 1280, 7603, 720);
  const M1 = mark(sh.inner, 100, 3086, 720, 90), M2 = mark(sh.inner, 90, 3604, 700, 30);
  const ex = pill(root, 'Exporter en PDF', 214, 1210, 586, 100, '#6C5CE7', 44); ex.style.color = '#fff'; ex.style.zIndex = 31;
  const c1 = chip(root, 84, 1330, 410, 92, 'Texte sélectionnable', 'ok', 26), c2 = chip(root, 520, 1330, 410, 92, 'Sans tableau', 'ok', 30);
  const tE = wt(s8, 'exporter') - .35, tT = wt(s8, 'texte') - .45, tB = wt(s8, 'tableau') - .5;
  ev('whoosh', s8.start, { dur: .4 }); ev('pop', tE + .3, { amp: .5 }); ev('ding', tE + .35, { f: 1175 }); ev('pop', tT + .3, { amp: .5 }); ev('ding', tT + .35, { f: 1318 }); ev('pop', tB + .3, { amp: .5 }); ev('ding', tB + .35, { f: 1568 });
  return t => { lab(t); winIn(W.wd, t, s8.start - .05);
    sh.upd(t, s8.start, [{ t: s8.start, x: 85, y: 3010, z: 1.15 }, { t: tT + .5, x: 85, y: 3030, z: 1.15 }, { t: tB + .1, x: 75, y: 3540, z: 1.15 }, { t: m.end, x: 75, y: 3545, z: 1.15 }]);
    markUpd(M1, t, tT); markUpd(M2, t, tB);
    pop(ex, t, tE + .3, 50); ex.style.visibility = t < tE + .25 ? 'hidden' : 'visible'; pop(c1, t, tT + .3, 50); c1.style.visibility = t < tT + .25 ? 'hidden' : 'visible'; pop(c2, t, tB + .3, 50); c2.style.visibility = t < tB + .25 ? 'hidden' : 'visible'; };
});

/* ----- 8 — sans tricher : un CV n'est pas là pour tromper l'outil (vraie page Hellowork) ----- */
scene('tricher', ['Sans tricher', 'Seulement ce que tu as fait', 'Relis toujours', '« Un CV n\'est pas là pour tromper l\'outil. »', 'Hellowork'], (root, m) => {
  const s9 = S(m, 's9');
  const lab = swap(root, 'lbl', [{ html: 'Sans tricher', a: s9.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const { w: W, sh } = realWin(root, 'hellowork.com', HW, 1280, 7827, 740);
  const MK = mark(sh.inner, 286, 4668, 700, 92, 'var(--green)'); MK.style.background = 'rgba(25,169,116,.16)';
  const qc = mk(root, 'abs', null); qc.dataset.deco = ''; place(qc, 84, 900, 846, 230); qc.style.cssText += ';z-index:31;border-radius:34px;background:#fff;box-shadow:0 22px 54px rgba(20,15,50,.26);border-left:14px solid #19A974';
  ui(qc, '« Un CV n\'est pas là pour tromper l\'outil. »', 36, 18, 780, 140, 'font:900 44px/1.12 var(--font)'); ui(qc, 'Hellowork', 36, 158, 500, 50, `font:800 28px/1 var(--font);color:${MUTED}`);
  const p1 = chip(root, 84, 1250, 846, 92, 'Seulement ce que tu as fait', 'ok', 36), p2 = chip(root, 84, 1358, 846, 92, 'Relis toujours', 'ok', 36);
  const tH = wt(s9, 'honnete') - .3, tF = wt(s9, 'fait') - .6, tR = wt(s9, 'relis') - .5;
  ev('whoosh', s9.start, { dur: .4 }); ev('ding', tH + .3, { f: 1318 }); ev('pop', tF + .3, { amp: .5 }); ev('pop', tR + .3, { amp: .5 });
  return t => { lab(t); winIn(W.wd, t, s9.start - .05);
    sh.upd(t, s9.start, [{ t: s9.start, x: 270, y: 4560, z: 1.18 }, { t: m.end, x: 275, y: 4600, z: 1.2 }]); markUpd(MK, t, tH); pop(qc, t, tH + .35, 70); qc.style.visibility = t < tH + .3 ? 'hidden' : 'visible';
    pop(p1, t, tF + .3, 50); p1.style.visibility = t < tF + .25 ? 'hidden' : 'visible'; pop(p2, t, tR + .3, 50); p2.style.visibility = t < tR + .25 ? 'hidden' : 'visible'; };
});

/* ----- 9 — appel : commente « CV » ----- */
scene('cta', ['Commente « CV »', 'CV', 'Je t\'envoie le prompt'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">CV</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 520, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 92px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', DOC); di.dataset.deco = ''; place(di, 40, 50, 160, 160);
  const dt = txt(doc, 'mname', 'Je t\'envoie le prompt', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 56px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'CV', typeAt = k1.start + .55, ST = .12, tSend = typeAt + WORD.length * ST + .2, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('whoosh', tDoc, { dur: .4 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .5, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
