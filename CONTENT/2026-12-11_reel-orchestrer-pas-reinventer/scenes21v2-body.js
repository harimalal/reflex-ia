/* ===== reel n°21 v2 « Ne réinvente pas la roue » (11/12/2026, retour de Hari sur la v1).
   Les encarts MONTRENT la difficulté au lieu de recopier la phrase ; Claude au centre en grand (halo) ; flèches qui circulent en continu
   le long des liens ; écrans reconstitués (étiquette « Reconstitution ») ; partie « skills de sources inconnues » (exemples fictifs).
   Intro : vrais Shorts YouTube publics captés le 11/12/2026 (sources/veille-shorts-2026-12-11.json).
   Règles v7 : pas de « Reflex IA » en scène (camera.js), fond pleine page à ronds flous, plan large, titres en gros. Metricool : initiale. ===== */
OUV.pillY = 1692;
Object.assign(TOOLS, { claude: ['Claude', 'logo'], youtube: ['YouTube', 'logo'], metricool: ['Metricool', 'logo'], brevo: ['Brevo', 'logo'], calendly: ['Calendly', 'logo'],
  hubspot: ['HubSpot', 'logo'], googleforms: ['Google Forms', 'logo'], googlesheets: ['Google Sheets', 'logo'] });
const BG21 = ['#F6F5FB', 'rgba(108,92,231,.12)', 'rgba(217,119,87,.10)'];
['vague', 'reve', 'usages', 'orchestre', 'focus'].forEach(k => ORIG[k] = BG21);
ORIG.realite = ['#FBF1ED', 'rgba(229,56,100,.12)', 'rgba(255,193,7,.12)'];
ORIG.skills = ['#F3F1FA', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.10)'];
const R21 = '#E5383B', G21 = '#0E8F5F', VI21 = '#6C5CE7', OR21 = '#D97757', MU21 = '#6A6B80';
const MONO = "'JetBrains Mono','SF Mono',Menlo,Consolas,monospace";
const rise = (e, t, a, dy = 120) => { const p = P(t, a, .45); put(e, { y: (1 - eoBack(p)) * dy, s: .9 + .1 * eoBack(p), op: cl(p * 3) }); e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };
const outL = (e, t, a) => { if (t < a) return; const q = P(t, a, .35); put(e, { x: -1150 * io(q), op: 1 - q }); if (q >= 1) e.style.visibility = 'hidden'; };
const crossIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>';
const checkIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const warnIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 6L44 41H4z" fill="#fff"/><path d="M24 18v11" stroke="#E5383B" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="35" r="3" fill="#E5383B"/></svg>';
const rond = (p, ic, x, y, d, col) => { const e = mk(p, 'abs', ic); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${col};padding:${d * .14}px;box-shadow:0 6px 14px rgba(0,0,0,.18)`; return e; };
const T = (p, html, x, y, w, h, css) => ui(p, html, x, y, w, h, css);   /* texte dans un écran (décor) */
const svgNS = 'http://www.w3.org/2000/svg';
const svgLayer = (root, z = 2) => { const s = mk(root, 'abs', '<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg>'); s.dataset.deco = ''; place(s, 0, 0, 1080, 1920); s.style.zIndex = z; return s.firstChild; };
const sline = (S0, x1, y1, x2, y2, col, w = 8) => { const l = document.createElementNS(svgNS, 'line'); [['x1', x1], ['y1', y1], ['x2', x2], ['y2', y2], ['stroke', col], ['stroke-width', w], ['stroke-linecap', 'round']].forEach(([k, v]) => l.setAttribute(k, v)); S0.appendChild(l); return l; };

/* ----- Claude en grand : halo qui respire, anneau en pointillés qui tourne, disque blanc ----- */
function orbe(root, cx, cy, d) {
  const g = bx(root, cx - d * 1.15, cy - d * 1.15, d * 2.3, d * 2.3, `border-radius:50%;background:radial-gradient(circle,rgba(217,119,87,.55) 0%,rgba(217,119,87,.18) 40%,rgba(217,119,87,0) 68%)`); g.style.zIndex = 1;
  const r = mk(root, 'abs', `<svg viewBox="0 0 200 200" width="100%" height="100%"><circle cx="100" cy="100" r="94" fill="none" stroke="${OR21}" stroke-width="3" stroke-dasharray="7 9" opacity=".8"/></svg>`); r.dataset.deco = ''; place(r, cx - d * .72, cy - d * .72, d * 1.44, d * 1.44); r.style.zIndex = 4;
  const c = bx(root, cx - d / 2, cy - d / 2, d, d, `border-radius:50%;background:#fff;box-shadow:0 0 0 ${d * .06}px rgba(255,255,255,.75),0 ${d * .12}px ${d * .4}px rgba(217,119,87,.45)`); c.style.zIndex = 9;
  logoAt(c, 'claude', d * .18, d * .18, d * .64);
  return { g, r, c, upd(t, a, pulse = 0) { const p = P(t, a, .55), on = eoBack(p); put(c, { s: (.4 + .6 * on) * (1 + .05 * pulse), op: cl(p * 3) }); put(g, { s: (.6 + .4 * on) * (1 + .06 * Math.sin(t * 2.2) + .12 * pulse), op: cl(p * 2) });
    r.style.opacity = cl(p * 2); r.style.transform = `rotate(${(t * 22).toFixed(1)}deg)`; } };
}
/* ----- flèches qui circulent le long d'un lien (sortie violette, retour verte) ----- */
const CHEV = c => `<svg viewBox="0 0 30 30" width="100%" height="100%"><path d="M8 5l13 10-13 10" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function flux(root, x1, y1, x2, y2, n = 3, z = 5) {
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const mkA = c => { const e = mk(root, 'abs', CHEV(c)); e.dataset.deco = ''; place(e, 0, 0, 34, 34); e.style.zIndex = z; return e; };
  const out = [...Array(n)].map(() => mkA(VI21)), back = [...Array(Math.max(1, n - 1))].map(() => mkA(G21));
  return (t, a, speed = .55, on = 1) => { const vis = t >= a ? on : 0;
    out.forEach((e, i) => { const f = ((t - a) * speed + i / n) % 1; const x = lerp(x1, x2, f), y = lerp(y1, y2, f); e.style.opacity = vis * Math.sin(Math.PI * f); e.style.transform = `translate(${x - 17}px,${y - 17}px) rotate(${ang}deg)`; });
    back.forEach((e, i) => { const f = ((t - a) * speed * .8 + i / back.length + .5) % 1; const x = lerp(x2, x1, f), y = lerp(y2, y1, f); e.style.opacity = vis * .85 * Math.sin(Math.PI * f); e.style.transform = `translate(${x - 17}px,${y - 17}px) rotate(${ang + 180}deg) scale(.8)`; }); };
}

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — la vague : 5 vrais Shorts YouTube (titres, vues, dates relevés le 11/12/2026) ----- */
const SH21 = [
  ['nIsSK5iqr9M', 'He Spent 11 Weeks Making a Game With Claude — It Feels Complete', '774 k vues', 'il y a 1 mois'],
  ['gVxN-F22N6o', 'Claude Fable 5 in Antigravity Build insane Portfolio Website', '430 k vues', 'il y a 5 mois'],
  ['fwhcOK_OsRU', 'Build apps with Claude Code plus Google Stitch', '203 k vues', 'il y a 5 mois'],
  ['x3TiPhHP5-g', 'I Built These 3 Apps With Claude Code. Here Is How', '174 k vues', 'il y a 2 mois'],
  ['JscSoSLiAes', 'Here is how you can build and lunch a Full Mobile App using Claude Code', '109 k vues', 'il y a 5 mois']];
scene('vague', ['La vague des tutos', 'Shorts YouTube publics, vues relevées le 11 décembre'], (root, m) => {
  const s2 = S(m, 's2');
  const hd = titres(root, [['La ' + kc('vague') + ' des tutos', s2.start - .1]]);
  /* la plus vue en grand à gauche, les 4 autres en liste à droite */
  const [id0, ti0, vu0, qd0] = SH21[0];
  const H = bx(root, 84, 440, 420, 1040, 'border-radius:30px;background:#fff;box-shadow:0 22px 56px rgba(20,15,50,.20);overflow:hidden');
  const th = img(H, `assets/shorts/${id0}.jpg`); th.style.cssText += ';position:absolute;left:0;top:0;width:420px;height:747px;object-fit:cover';
  const yt = bx(H, 16, 16, 86, 60, 'border-radius:14px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.25)'); logoAt(yt, 'youtube', 15, 2, 56);
  const vb = bx(H, 16, 670, 230, 62, `border-radius:31px;background:${R21};box-shadow:0 8px 20px rgba(229,56,59,.45)`); T(vb, vu0, 0, 0, 230, 62, 'justify-content:center;font:900 34px/1 var(--font);color:#fff;white-space:nowrap');
  T(H, ti0, 22, 762, 376, 186, 'align-items:flex-start;font:900 33px/1.12 var(--font);color:#0F1020;letter-spacing:-.02em');
  T(H, 'YouTube Shorts · ' + qd0, 22, 960, 376, 50, `font:700 26px/1 var(--font);color:${MU21};white-space:nowrap`);
  const L = SH21.slice(1).map(([id, ti, vu, qd], i) => { const y = 440 + i * 266;
    const c = bx(root, 524, y, 406, 246, 'border-radius:26px;background:#fff;box-shadow:0 16px 40px rgba(20,15,50,.16);overflow:hidden');
    const im = img(c, `assets/shorts/${id}.jpg`); im.style.cssText += ';position:absolute;left:0;top:0;width:138px;height:246px;object-fit:cover';
    T(c, ti, 154, 12, 238, 134, 'align-items:flex-start;font:800 22px/1.2 var(--font);color:#0F1020;letter-spacing:-.01em;overflow:hidden');
    const v = bx(c, 154, 150, 150, 44, `border-radius:22px;background:${R21}`); T(v, vu, 0, 0, 150, 44, 'justify-content:center;font:900 24px/1 var(--font);color:#fff;white-space:nowrap');
    T(c, qd, 154, 200, 238, 34, `font:700 22px/1 var(--font);color:${MU21};white-space:nowrap`);
    return { c, a: s2.start + .9 + i * Math.min(.6, (s2.end - s2.start - 1.6) / 4) }; });
  const src = txt(root, 'mlab', 'Shorts YouTube publics, vues relevées le 11 décembre', 84, 1494, 846, 40); src.style.cssText += `;text-align:center;font:700 25px/40px var(--font);color:${MU21}`;
  const cur = makeCursor(root, [{ t: s2.start + .2, x: 820, y: 1300 }, { t: s2.start + 1.1, x: 330, y: 820 }, { t: L[3].a + .6, x: 760, y: 1290 }]);
  const aH = s2.start + .1; ev('whoosh', aH, { dur: .4 }); ev('pop', aH + .1); L.forEach(k => ev('pop', k.a + .05));
  return t => { hd(t); const p = P(t, aH, .5); put(H, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.3) * 5 * p, r: -1.5 * (1 - eo(p)), s: .86 + .14 * eoBack(p), op: cl(p * 3) });
    put(vb, { s: 1 + .08 * Math.max(0, Math.sin((t - aH) * 4)) * cl(t - aH - .6) });
    L.forEach((k, i) => { const q = P(t, k.a, .45); put(k.c, { x: (1 - eoBack(q)) * 420, op: cl(q * 3), y: Math.sin(t * 1.5 + i) * 4 * q }); k.c.style.visibility = q <= 0 ? 'hidden' : 'visible'; });
    put(src, { op: cl(P(t, L[3].a + .3, .4) * 3) }); cur.upd(t, t < s2.end ? 1 : 0); };
});

/* ----- 2 — le rêve : Claude Code construit l'outil (reconstitution), l'aperçu de l'appli apparaît ----- */
scene('reve', ['Le rêve', 'Reconstitution'], (root, m) => {
  const s3 = S(m, 's3');
  const hd = titres(root, [['Le ' + kc('rêve', G21), s3.start - .1]]);
  const W = darkCard(root, 84, 440, 846, 520, 'claude — ~/mon-outil');
  const pr = T(W, '', 40, 96, 770, 54, `font:700 30px/1.2 ${MONO};color:#FFE08A;white-space:nowrap;overflow:hidden`);
  const LN = [G('✓') + ' Projet créé', G('✓') + ' Écran « Programmer un post »', G('✓') + ' Base de données branchée', G('✓') + ' Outil lancé en local'];
  const lines = codeLines(W, LN, 40, 180, 770, 64, 31);
  recon(W, 590, 456);
  const A = win(root, 84, 990, 846, 500, ['mon-outil'], 'Reconstitution');
  T(A.view, 'Programmer un post', 36, 26, 500, 50, 'font:900 36px/1 var(--font)');
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'].map((d, i) => { const c = bx(A.view, 36 + i * 156, 96, 140, 230, 'border-radius:20px;background:#F3F1FA');
    T(c, d, 0, 10, 140, 40, `justify-content:center;font:800 24px/1 var(--font);color:${MU21}`); const post = bx(c, 14, 62, 112, 150, `border-radius:14px;background:${i % 2 ? '#E6F4EE' : '#ECE9FB'};border:3px solid ${i % 2 ? G21 : VI21}`); return post; });
  const go = bx(A.view, 560, 22, 250, 58, `border-radius:29px;background:${G21}`); T(go, 'Publier', 0, 0, 250, 58, 'justify-content:center;font:900 30px/1 var(--font);color:#fff');
  const PROMPT = '> crée-moi un outil pour programmer mes posts';
  const tP = s3.start, tP2 = s3.start + 1.4, tL = LN.map((_, i) => tP2 + .2 + i * .45), tA = wt(s3, 'gratuitement') - 1.2;
  ev('pop', tP); ticks(tP + .1, 10); tL.forEach(x => ev('tick', x, { f: 1900 })); ev('whoosh', tA, { dur: .4 }); ev('ding', tA + .5, { f: 1568 });
  return t => { hd(t); winIn(W, t, s3.start - .25); typeIn(pr, PROMPT, t, tP, tP2); revealLines(lines, t, tL);
    winIn(A.wd, t, tA); days.forEach((d, i) => { const q = P(t, tA + .4 + i * .12, .35); put(d, { s: .5 + .5 * eoBack(q), op: cl(q * 3) }); }); put(go, { s: 1 + .06 * Math.sin(t * 3) }); };
});

/* ----- 3 — la réalité : bugs, clés API, mise en ligne ; tout repose sur toi ; tes semaines partent dans l'outil ----- */
scene('realite', ['La réalité', 'Tout repose sur toi', 'Où part ton temps', 'Toi', 'Reconstitution'], (root, m) => {
  const s4 = S(m, 's4'), s5 = S(m, 's5'), s6 = S(m, 's6');
  const hd = titres(root, [['La ' + kc('réalité', R21), s4.start - .1], ['Tout repose sur ' + kc('toi', R21), s5.start - .1], ['Où part ton ' + kc('temps', R21), s6.start - .1]]);
  /* a) notifications de bugs qui s'empilent */
  const tB = wt(s4, 'bug') - .1;
  const NT = [['Bug signalé', 'Le bouton Publier ne répond plus', 'dimanche, 22 h 47'], ['Bug signalé', 'Les posts partent en double', 'dimanche, 23 h 05'], ['Bug signalé', 'Page blanche après connexion', 'lundi, 7 h 12']];
  const notes = NT.map(([a, b, c], i) => { const e = bx(root, 84, 440 + i * 104, 846, 92, 'border-radius:24px;background:rgba(255,255,255,.96);box-shadow:0 12px 30px rgba(20,15,50,.14)');
    rond(e, warnIc, 18, 14, 64, R21); T(e, a, 100, 10, 260, 36, `font:900 26px/1 var(--font);color:${R21}`); T(e, b, 100, 46, 520, 36, 'font:700 25px/1 var(--font);color:#0F1020;white-space:nowrap');
    T(e, c, 620, 10, 210, 36, `justify-content:flex-end;font:700 21px/1 var(--font);color:${MU21};white-space:nowrap`); return { e, a: Math.min(tB + i * .28, s4.start + .35 + i * .45) }; });
  /* b) réglages : clés API expirées */
  const tK = wt(s4, 'cles') - .15;
  const K = win(root, 84, 770, 846, 330, ['Réglages', 'Clés API'], 'Reconstitution');
  const KR = [['Clé API réseau social', 'expirée'], ['Jeton de connexion', 'à renouveler'], ['Webhook de publication', 'invalide']];
  const krow = KR.map(([l, s], i) => { const r = bx(K.view, 30, 20 + i * 78, 786, 66, 'border-radius:16px;background:#F7F6FB');
    T(r, l, 20, 0, 360, 66, 'font:800 26px/1 var(--font);white-space:nowrap'); T(r, '••••••••••••', 380, 0, 220, 66, `font:700 24px/1 ${MONO};color:${MU21}`);
    const b = bx(r, 600, 12, 170, 42, 'border-radius:21px;background:#FDEDED'); T(b, s, 0, 0, 170, 42, `justify-content:center;font:900 22px/1 var(--font);color:${R21};white-space:nowrap`); return { r, a: tK + .1 + i * .2 }; });
  /* c) mise en ligne qui plante : erreurs rouges qui défilent */
  const tD = wt(s4, 'ligne') - .3;
  const D = darkCard(root, 84, 1120, 846, 380, 'terminal — mise en ligne');
  const ER = [Mu('$ deploy --prod'), '<span style="color:#FF7B7B">✗ Build failed</span>', '<span style="color:#FF7B7B">✗ Error: invalid API key</span>', '<span style="color:#FF7B7B">✗ 502 Bad Gateway</span>', '<span style="color:#FFB86B">! Deployment cancelled</span>'];
  const el = codeLines(D, ER, 36, 86, 780, 56, 29); recon(D, 600, 330);
  const tE = ER.map((_, i) => tD + i * .32);
  ev('thump', tB, { amp: .5 }); notes.forEach(n => ev('pop', n.a)); ev('whoosh', tK - .1, { dur: .35 }); krow.forEach(k => ev('tick', k.a, { f: 1700 })); ev('whoosh', tD - .1, { dur: .35 }); tE.slice(1).forEach(x => ev('thump', x, { amp: .35 }));
  /* d) tout repose sur toi : comptes, mises à jour, sécurité tombent sur « Toi » */
  const ME = bx(root, 395, 1260, 220, 220, `border-radius:50%;background:#fff;border:8px solid ${R21};box-shadow:0 18px 40px rgba(229,56,59,.25)`);
  const me = T(ME, 'Toi', 0, 0, 204, 204, 'justify-content:center;font:900 64px/1 var(--font)');
  const LD = [['Comptes', 'Mot de passe oublié · 4 demandes', 'comptes'], ['Mises à jour', 'Mise à jour requise', 'jour'], ['Sécurité', 'Connexion suspecte détectée', 'securite']];
  const loads = LD.map(([h, b, w], i) => { const e = bx(root, 134, 440 + i * 260, 746, 220, 'border-radius:30px;background:#fff;box-shadow:0 20px 50px rgba(20,15,50,.18)');
    rond(e, i === 2 ? warnIc : crossIc, 30, 60, 100, R21); T(e, h, 160, 40, 560, 70, 'font:900 52px/1 var(--font);letter-spacing:-.02em'); T(e, b, 160, 118, 560, 56, `font:700 28px/1 var(--font);color:${MU21};white-space:nowrap`);
    return { e, a: wt(s5, w) - .1 }; });
  loads[0].e.style.top = '440px'; loads[1].e.style.top = '650px'; loads[2].e.style.top = '860px';
  /* e) le calendrier se remplit de « semaines perdues » */
  const tC = s6.start;
  const C = win(root, 84, 440, 846, 1060, ['Ton mois'], '');
  const WK = ['Débogage', 'Réglages', 'Mise en ligne', 'Correctifs'];
  const weeks = WK.map((lab, i) => { const r = bx(C.view, 30, 30 + i * 230, 786, 200, 'border-radius:22px;background:#F7F6FB');
    T(r, 'Semaine ' + (i + 1), 24, 18, 300, 40, `font:800 26px/1 var(--font);color:${MU21}`);
    const f = bx(r, 24, 70, 738, 108, `border-radius:18px;background:${R21};transform-origin:0 50%`); T(f, lab, 28, 0, 680, 108, 'font:900 44px/1 var(--font);color:#fff;white-space:nowrap');
    return { f, a: tC + .3 + i * Math.min(.55, (s6.end - s6.start - .6) / 4) }; });
  const job = bx(C.view, 600, 30 + 3 * 230 + 140, 200, 40, `border-radius:20px;background:#E6F4EE;border:3px solid ${G21}`); T(job, 'Ton vrai travail', 0, 0, 194, 34, `justify-content:center;font:800 20px/1 var(--font);color:${G21};white-space:nowrap`);
  ev('whoosh', s5.start, { dur: .4 }); loads.forEach(l => ev('thump', l.a + .2, { amp: .55 })); ev('whoosh', tC - .05, { dur: .4 }); weeks.forEach(w => ev('thump', w.a + .1, { amp: .4 }));
  return t => { hd(t);
    notes.forEach(n => { rise(n.e, t, n.a, 60); outL(n.e, t, s5.start - .2); }); winIn(K.wd, t, tK, s5.start - .2); krow.forEach(k => { const q = P(t, k.a, .3); put(k.r, { op: cl(q * 3), x: (1 - eo(q)) * 40 }); });
    winIn(D, t, tD - .1, s5.start - .2); revealLines(el, t, tE);
    put(ME, { s: (.5 + .5 * eoBack(P(t, s5.start, .5))) * (1 - .04 * Math.max(0, Math.sin((t - s5.start) * 5))), op: cl(P(t, s5.start, .4) * 3) * (1 - P(t, tC - .2, .3)), y: 18 * eo(P(t, loads[2].a + .2, .3)) });
    loads.forEach(l => { const q = P(t, l.a, .4); put(l.e, { y: 50 * (1 - eo(q)), s: .8 + .2 * eoBack(q), op: cl(q * 3) * (1 - P(t, tC - .2, .3)), r: (l.a % 2 ? 1.5 : -1.5) * eo(q) }); l.e.style.visibility = q <= 0 || t > tC + .2 ? 'hidden' : 'visible'; });
    ME.style.visibility = t < s5.start - .05 || t > tC + .2 ? 'hidden' : 'visible';
    winIn(C.wd, t, tC); weeks.forEach(w => { w.f.style.transform = `scaleX(${eo(P(t, w.a, .45)).toFixed(3)})`; }); put(job, { s: 1 - .35 * eo(P(t, weeks[3].a + .4, .6)), op: cl(P(t, tC + .2, .3) * 3) }); };
});

/* ----- 4 — skills et plugins de sources inconnues : tentant, puis la fenêtre des permissions ----- */
scene('skills', ['Tentant…', 'Tentant …', 'Qui est derrière ?', 'Exemples fictifs'], (root, m) => {
  const s7 = S(m, 's7'), s8 = S(m, 's8');
  const hd = titres(root, [[kc('Tentant') + '…', s7.start - .1], ['Qui est ' + kc('derrière', R21) + ' ?', s8.start - .1]]);
  const M = win(root, 84, 440, 846, 1060, ['Skills et plugins'], 'Exemples fictifs');
  const SK = [['skill-tout-en-un', 'Automatise tout, sans effort', 'auteur : ?'], ['auto-poster-pro', 'Publie partout, en un clic', 'auteur : ?'], ['super-agent', 'Fait le travail à ta place', 'auteur : ?']];
  const cards = SK.map(([n, d, a], i) => { const c = bx(M.view, 30, 30 + i * 230, 786, 200, 'border-radius:24px;background:#F7F6FB;border:3px solid #E6E3F2');
    const av = bx(c, 24, 46, 108, 108, 'border-radius:28px;background:#DCD9E6'); T(av, '?', 0, 0, 108, 108, `justify-content:center;font:900 70px/1 var(--font);color:${MU21}`);
    T(c, n, 156, 30, 420, 50, `font:900 36px/1 ${MONO};white-space:nowrap`); T(c, d, 156, 86, 420, 44, `font:700 27px/1 var(--font);color:#0F1020;white-space:nowrap`); T(c, a, 156, 138, 300, 36, `font:700 23px/1 var(--font);color:${MU21}`);
    const b = bx(c, 580, 62, 180, 76, `border-radius:38px;background:${VI21};box-shadow:0 10px 26px rgba(108,92,231,.45)`); T(b, 'Installer', 0, 0, 180, 76, 'justify-content:center;font:900 30px/1 var(--font);color:#fff');
    return { c, b, a: s7.start + .2 + i * .35 }; });
  /* fenêtre de permissions (s8) */
  const PM = bx(root, 124, 700, 766, 760, 'border-radius:34px;background:#fff;box-shadow:0 30px 80px rgba(20,15,50,.35);border:4px solid #F3C6C6'); PM.style.zIndex = 20;
  rond(PM, warnIc, 34, 34, 96, R21); T(PM, 'Ce skill demande :', 150, 40, 580, 80, 'font:900 44px/1 var(--font)');
  const PR = [['Lire tous tes fichiers', 'font', 0], ['Accéder à tes mails', 'lisent', 0], ['Exécuter des commandes', 'lisent', .35], ['Auteur : inconnu', 'maintient', -.45], ['Dernière mise à jour : ?', 'maintient', .1]];
  const rows = PR.map(([l, w, dt], i) => { const r = bx(PM, 34, 160 + i * 108, 698, 92, `border-radius:20px;background:${i < 3 ? '#FDEDED' : '#F7F6FB'}`);
    rond(r, i < 3 ? crossIc : '<svg viewBox="0 0 48 48" width="100%" height="100%"><text x="24" y="34" text-anchor="middle" font-size="30" font-weight="900" fill="#fff" font-family="Arial">?</text></svg>', 18, 14, 64, i < 3 ? R21 : MU21);
    T(r, l, 104, 0, 580, 92, 'font:800 32px/1 var(--font);white-space:nowrap'); return { r, a: wt(s8, w) - .1 + dt }; });
  const tI = s7.end - 1.0, tOpen = s8.start - .05;
  const cur = makeCursor(root, [{ t: s7.start + .3, x: 840, y: 1480 }, { t: tI - .4, x: 790, y: 875 }, { t: tI, x: 790, y: 875 }, { t: s8.end, x: 820, y: 1440 }]);
  const clicks = makeClicks(root, cur, [tI]);
  cards.forEach(c => ev('pop', c.a)); ev('tick', tI, { f: 2400 }); ev('whoosh', tOpen, { dur: .4 }); rows.forEach(r => ev('thump', r.a + .1, { amp: .35 }));
  return t => { hd(t); winIn(M.wd, t, s7.start - .3);
    cards.forEach((c, i) => { rise(c.c, t, c.a, 70); const glow = .5 + .5 * Math.sin(t * 5 + i); c.b.style.boxShadow = `0 10px 26px rgba(108,92,231,${(.3 + .4 * glow).toFixed(2)}),0 0 ${Math.round(10 + 20 * glow)}px rgba(108,92,231,.6)`; put(c.b, { s: 1 + .05 * glow }); });
    put(M.wd, { op: 1 - .8 * P(t, tOpen, .4) });
    const p = P(t, tOpen, .5); put(PM, { y: (1 - eoBack(p)) * 300, s: .9 + .1 * eoBack(p), op: cl(p * 3) }); PM.style.visibility = p <= 0 ? 'hidden' : 'visible';
    rows.forEach(r => { const q = P(t, r.a, .35); put(r.r, { op: cl(q * 3), x: (1 - eo(q)) * 50 }); });
    cur.upd(t); clicks(t); };
});

/* ----- moyeu : Claude au centre en grand, 6 outils en orbite, flèches qui circulent sur chaque lien ----- */
const HUB21 = [['Tes posts', 'metricool'], ['Ta newsletter', 'brevo'], ['Tes rendez-vous', 'calendly'], ['Tes clients', 'hubspot'], ['Tes formulaires', 'googleforms'], ['Tes chiffres', 'googlesheets']];
const CX = 507, CY = 965, CD = 250, NW = 250, NH = 270;
const NP = [[84, 440], [680, 440], [84, 830], [680, 830], [84, 1220], [680, 1220]];
function hub21(root) {
  const S0 = svgLayer(root, 2);
  const O = orbe(root, CX, CY, CD);
  const nodes = HUB21.map(([lab, k], i) => { const [x, y] = NP[i];
    const c = bx(root, x, y, NW, NH, 'border-radius:32px;background:#fff;box-shadow:0 18px 44px rgba(20,15,50,.15)'); c.style.zIndex = 6;
    T(c, lab, 10, 14, NW - 20, 56, 'justify-content:center;font:900 30px/1 var(--font);letter-spacing:-.02em;white-space:nowrap');
    const slot = bx(c, (NW - 140) / 2, 80, 140, 140, 'border-radius:36px;border:5px dashed #CFCDE0');
    const lg = badge(c, k, (NW - 140) / 2, 80, 140);
    const nm = T(c, TOOLS[k][0], 6, 226, NW - 12, 36, `justify-content:center;font:900 27px/1 var(--font);color:${G21};white-space:nowrap`);
    const ex = i % 2 ? x : x + NW, ey = y + NH / 2, dx = CX - ex, dy = CY - ey, L = Math.hypot(dx, dy), kx = ex + dx * (1 - (CD * .62) / L), ky = ey + dy * (1 - (CD * .62) / L);
    const ln = sline(S0, ex, ey, kx, ky, 'rgba(108,92,231,.35)', 10); const len = Math.hypot(kx - ex, ky - ey); ln.setAttribute('stroke-dasharray', len); ln.setAttribute('stroke-dashoffset', len);
    const fl = flux(root, kx, ky, ex, ey, 3, 5);
    return { c, slot, lg, nm, ln, len, ex, ey, fl }; });
  const upd = (t, tIn, q, a, pulse = 0, speed = .55) => { O.upd(t, tIn, pulse);
    nodes.forEach((n, i) => { const pq = P(t, q[i], .4), pa = P(t, a[i], .45), on = pa >= 1;
      put(n.c, { y: (1 - eoBack(pq)) * 110 + Math.sin(t * 1.4 + i) * 5 * pq, s: (.88 + .12 * eoBack(pq)) * (1 + .05 * Math.sin(Math.PI * P(t, a[i] + .35, .4))), op: cl(pq * 3) });
      n.lg.style.opacity = cl(pa * 2); n.lg.style.transform = `scale(${(.4 + .6 * eoBack(pa)).toFixed(3)})`; n.slot.style.opacity = on ? 0 : 1; put(n.nm, { op: cl(P(t, a[i] + .2, .3) * 3) });
      n.ln.setAttribute('stroke-dashoffset', (n.len * (1 - eo(P(t, a[i] + .05, .4)))).toFixed(1)); n.fl(t, a[i] + .4, speed); }); };
  return { nodes, O, upd };
}

/* ----- 5 — les outils éprouvés se branchent à Claude quand la voix les nomme ----- */
scene('usages', ['Des outils éprouvés', ...HUB21.map(h => h[0]), ...HUB21.map(h => TOOLS[h[1]][0])], (root, m) => {
  const s9 = S(m, 's9');
  const hd = titres(root, [['Des outils ' + kc('éprouvés', G21), s9.start - .1]]);
  const H = hub21(root);
  const Q = ['posts', 'newsletter', 'rendez', 'clients', 'formulaires', 'chiffres'].map(w => wt(s9, w) - .15);
  const A = ['metricool', 'brevo', 'calendly', 'hubspot', 'forms', 'sheets'].map(w => wt(s9, w) - .05);
  ev('whoosh', s9.start, { dur: .5 }); ev('ding', s9.start + .3, { f: 1174 }); Q.forEach(q => ev('pop', q + .05)); A.forEach(a => { ev('whoosh', a, { dur: .3 }); ev('ding', a + .4, { f: 1568 }); });
  return t => { hd(t); H.upd(t, s9.start - .15, Q, A); };
});

/* ----- 6 — Claude prépare, l'outil exécute (écrans reconstitués), puis le chef d'orchestre ----- */
scene('orchestre', ['Claude prépare, l’outil exécute', 'Claude prépare , l’outil exécute', 'Le chef d’orchestre', 'Le chef d’ orchestre', 'Reconstitution', ...HUB21.map(h => h[0]), ...HUB21.map(h => TOOLS[h[1]][0])], (root, m) => {
  const s10 = S(m, 's10'), s11 = S(m, 's11');
  const hd = titres(root, [['Claude ' + kc('prépare') + '<span style="margin-left:-.22em;margin-right:.25em">,</span>l’outil ' + kc('exécute', G21), s10.start - .1], ['Le chef d’' + kc('orchestre'), s11.start - .1]]);
  /* a) Claude en haut, trois écrans dessous, flèches qui descendent vers chacun */
  const O = orbe(root, 507, 555, 190);
  const SC3 = [['metricool', 'Metricool · Planification', 'posts'], ['brevo', 'Brevo · Newsletter', 'newsletter'], ['googlesheets', 'Google Sheets · Tes chiffres', 'tableur']];
  const scr = SC3.map(([k, tab, w], i) => { const y = 735 + i * 262; const Wn = win(root, 84, y, 846, 245, [tab], 'Reconstitution'); Wn.tabEls[0].style.width = '420px';
    logoAt(Wn.view, k, 26, 30, 110); return { Wn, k, a: wt(s10, w) - .1, y }; });
  /* contenus : posts planifiés / mail rédigé / lignes du tableur */
  const PO = ['Lun · Post carrousel', 'Mer · Post vidéo', 'Ven · Post citation'].map((s, i) => { const b = bx(scr[0].Wn.view, 160 + i * 222, 32, 208, 110, `border-radius:18px;background:#ECE9FB;border:3px solid ${VI21}`); T(b, s, 10, 0, 188, 110, 'justify-content:center;text-align:center;font:800 23px/1.15 var(--font)'); return b; });
  const sub = T(scr[1].Wn.view, '', 160, 26, 650, 50, 'font:900 30px/1 var(--font);white-space:nowrap;overflow:hidden');
  const bl = [0, 1].map(i => bx(scr[1].Wn.view, 160, 92 + i * 34, i ? 420 : 640, 20, 'border-radius:10px;background:#E6E3F2;transform-origin:0 50%'));
  const RW = [['Ventes', 'Mois en cours'], ['Leads', 'Formulaires'], ['Rendez-vous', 'Calendly']].map(([a, b], i) => { const r = bx(scr[2].Wn.view, 160, 22 + i * 44, 650, 40, `background:${i % 2 ? '#F7F6FB' : '#fff'};border-bottom:2px solid #E6E3F2`);
    T(r, a, 12, 0, 280, 40, 'font:800 24px/1 var(--font)'); T(r, b, 330, 0, 300, 40, `font:700 22px/1 var(--font);color:${MU21}`); return r; });
  const FL = scr.map(s => flux(root, 507, 650, 507 + (s.k === 'metricool' ? -250 : s.k === 'brevo' ? 0 : 250), s.y + 30, 3, 12));
  const SUBJ = 'Les 3 nouveautés du mois';
  /* b) chef d'orchestre : le moyeu complet, la roue barrée */
  const H = hub21(root); const z = s11.start - .05, Z = H.nodes.map(() => z);
  /* la roue (icône), barrée en rouge quand la voix dit « roue » */
  const wh = mk(root, 'abs', `<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#0F1020" stroke-width="7"/><circle cx="50" cy="50" r="8" fill="#0F1020"/>${[0, 45, 90, 135].map(a => `<line x1="50" y1="50" x2="${50 + 40 * Math.cos(a * Math.PI / 180)}" y2="${50 + 40 * Math.sin(a * Math.PI / 180)}" stroke="#0F1020" stroke-width="5" transform="rotate(0)"/><line x1="50" y1="50" x2="${50 - 40 * Math.cos(a * Math.PI / 180)}" y2="${50 - 40 * Math.sin(a * Math.PI / 180)}" stroke="#0F1020" stroke-width="5"/>`).join('')}<line class="x" x1="10" y1="90" x2="90" y2="10" stroke="${R21}" stroke-width="10" stroke-linecap="round"/></svg>`); wh.dataset.deco = ''; place(wh, 432, 860, 150, 150); wh.style.zIndex = 15;
  const whx = wh.querySelector('.x'); whx.setAttribute('stroke-dasharray', 114); whx.setAttribute('stroke-dashoffset', 114);
  const tW = wt(s11, 'roue') - .1, tO = wt(s11, 'orchestre') - .15;
  scr.forEach(s => { ev('whoosh', s.a, { dur: .35 }); ev('ding', s.a + .6, { f: 1318 }); }); ev('whoosh', s11.start - .3, { dur: .5 }); ev('thump', tW + .2, { amp: .5 }); ev('ding', tO + .1, { f: 1760 }); ev('ding', tO + .35, { f: 2093 });
  const aGrp = [O.g, O.r, O.c, ...scr.map(s => s.Wn.wd)];
  return t => { hd(t); const outA = P(t, s11.start - .5, .3);
    O.upd(t, s10.start - .2, 0); scr.forEach((s, i) => winIn(s.Wn.wd, t, s10.start + .1 + i * .15));
    FL.forEach((f, i) => f(t, scr[i].a - .3, .9, t < scr[i].a + 1.4 ? 1 : .35));
    PO.forEach((b, i) => { const q = P(t, scr[0].a + .3 + i * .2, .35); put(b, { s: .4 + .6 * eoBack(q), op: cl(q * 3) }); });
    typeIn(sub, SUBJ, t, scr[1].a + .3, scr[1].a + 1.1); bl.forEach((b, i) => { b.style.transform = `scaleX(${eo(P(t, scr[1].a + 1 + i * .2, .4)).toFixed(3)})`; });
    RW.forEach((r, i) => { const q = P(t, scr[2].a + .3 + i * .18, .3); put(r, { op: cl(q * 3), x: (1 - eo(q)) * 40 }); });
    aGrp.forEach(e => { if (t >= s11.start - .5) { e.style.opacity = String((parseFloat(e.style.opacity || 1)) * (1 - outA)); if (outA >= 1) e.style.visibility = 'hidden'; } });
    FL.forEach(f => { if (outA > 0) f(t, -1, .9, 1 - outA); });
    const pulse = t >= tO ? .5 + .5 * Math.sin((t - tO) * 6) : 0;
    if (t >= z) H.upd(t, z, Z, Z, pulse, t >= tO ? 1.1 : .7); else { H.nodes.forEach(n => { n.c.style.visibility = 'hidden'; n.fl(t, 1e9); }); H.O.c.style.opacity = 0; H.O.g.style.opacity = 0; H.O.r.style.opacity = 0; }
    if (t >= z) H.nodes.forEach(n => { n.c.style.visibility = 'visible'; n.ln.setAttribute('stroke', t >= tO ? 'rgba(14,143,95,.55)' : 'rgba(108,92,231,.35)'); });
    /* roue : apparaît sur Claude, se barre, puis s'efface pour laisser Claude au centre */
    const pw = P(t, tW - .5, .35), xw = P(t, tW + .1, .35), gw = P(t, tW + .9, .35); put(wh, { s: .5 + .5 * eoBack(pw), op: cl(pw * 3) * (1 - gw), r: (t - tW) * 40 * (1 - xw) }); wh.style.visibility = pw <= 0 || gw >= 1 ? 'hidden' : 'visible'; whx.setAttribute('stroke-dashoffset', (114 * (1 - eo(xw))).toFixed(1)); };
});

/* ----- 7 — ta valeur : pas le code, ton résultat et ton temps ; reste focus ----- */
scene('focus', ['Ta valeur', 'Reste focus', 'Le code', 'Ton résultat', 'Ton temps'], (root, m) => {
  const s12 = S(m, 's12');
  const tC = wt(s12, 'code') - .1, tR = wt(s12, 'resultat') - .1, tT = wt(s12, 'temps', 0) - .1, tF = wt(s12, 'focus') - .2;
  const hd = titres(root, [['Ta ' + kc('valeur'), s12.start - .1], ['Reste ' + kc('focus', G21), tF - .3]]);
  /* le code, grisé puis barré */
  const CD2 = darkCard(root, 84, 440, 846, 300, 'mon-outil.js');
  const cl2 = codeLines(CD2, [K('function') + ' publier(post) {', '  ' + Mu('// à maintenir… à corriger…'), '}'], 36, 90, 780, 60, 30);
  const strike2 = bx(root, 104, 585, 806, 12, `background:${R21};border-radius:6px;transform-origin:0 50%`); strike2.style.zIndex = 10; strike2.style.transform = 'scaleX(0)';
  /* ton résultat : courbe qui monte */
  const RC = carte(root, 84, 770, 846, 420, `border:6px solid ${G21}`);
  T(RC, 'Ton résultat', 36, 26, 500, 70, 'font:900 58px/1 var(--font);letter-spacing:-.03em');
  const ch = mk(RC, 'abs', `<svg viewBox="0 0 760 260" width="760" height="260"><path d="M10 240 C 160 230, 240 200, 330 160 S 520 90, 750 20" fill="none" stroke="${G21}" stroke-width="12" stroke-linecap="round"/></svg>`); ch.dataset.deco = ''; place(ch, 40, 120, 760, 260);
  const path = ch.querySelector('path'); const PL = 900; path.setAttribute('stroke-dasharray', PL); path.setAttribute('stroke-dashoffset', PL);
  /* ton temps : horloge rendue */
  const TC = carte(root, 84, 1220, 846, 270, `background:#EEF8F3;border:6px solid ${G21}`);
  const clk = mk(TC, 'abs', `<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="44" fill="#fff" stroke="${G21}" stroke-width="7"/><line class="h" x1="50" y1="50" x2="50" y2="22" stroke="#0F1020" stroke-width="7" stroke-linecap="round"/><line class="m" x1="50" y1="50" x2="74" y2="50" stroke="${G21}" stroke-width="5" stroke-linecap="round"/></svg>`); clk.dataset.deco = ''; place(clk, 40, 45, 170, 170);
  T(TC, 'Ton temps', 250, 0, 560, 258, 'font:900 70px/1 var(--font);letter-spacing:-.03em');
  /* cible « focus » */
  const tg = mk(root, 'abs', `<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="46" fill="#fff"/><circle cx="50" cy="50" r="46" fill="none" stroke="${R21}" stroke-width="8"/><circle cx="50" cy="50" r="30" fill="none" stroke="${R21}" stroke-width="8"/><circle cx="50" cy="50" r="12" fill="${R21}"/></svg>`); tg.dataset.deco = ''; place(tg, 760, 1110, 190, 190); tg.style.zIndex = 12;
  ev('pop', s12.start + .05); ev('thump', tC + .35, { amp: .45 }); ev('whoosh', tR, { dur: .35 }); ev('ding', tR + .5, { f: 1568 }); ev('pop', tT); ev('ding', tF + .2, { f: 1760 }); ev('thump', tF + .25, { amp: .5 });
  return t => { hd(t); winIn(CD2, t, s12.start - .1); put(CD2, { op: 1 - .5 * P(t, tC + .3, .4) }); strike2.style.transform = `scaleX(${eo(P(t, tC + .3, .35)).toFixed(3)})`;
    rise(RC, t, tR - .1, 90); path.setAttribute('stroke-dashoffset', (PL * (1 - eo(P(t, tR + .1, 1.1)))).toFixed(1));
    rise(TC, t, tT - .1, 90); const a = (t - tT) * 120; clk.querySelector('.m').setAttribute('transform', `rotate(${(-a).toFixed(1)} 50 50)`); clk.querySelector('.h').setAttribute('transform', `rotate(${(-a / 12).toFixed(1)} 50 50)`);
    const pf = P(t, tF, .45); put(tg, { s: (2.2 - 1.2 * eoBack(pf)) * (1 + .04 * Math.sin((t - tF) * 6) * pf), op: cl(pf * 3), r: 30 * (1 - eo(pf)) }); tg.style.visibility = pf <= 0 ? 'hidden' : 'visible'; };
});

/* ----- 8 — appel : « Commente « outils » » ----- */
scene('cta', ['Commente « outils »', 'outils', 'La liste des outils à brancher à Claude'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">outils</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const row = ['metricool', 'brevo', 'calendly', 'claude', 'hubspot', 'googleforms', 'googlesheets'].map((k, i) => badge(root, k, 84 + i * 122, 530, 104));
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'La liste des outils à brancher à Claude', 220, 30, 590, 200); dt.style.cssText += ';display:flex;align-items:center;font:900 48px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'outils', typeAt = wt(k1, 'commente') + .25, ST = .1, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(tSend + .3, wt(k1, 'liste') - .1);
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    row.forEach((b, i) => { const p = P(t, m.start + .2 + i * .06, .45); put(b, { y: (1 - eoBack(p)) * 80 + Math.sin(t * 1.6 + i) * 5 * p, op: cl(p * 3) }); });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
