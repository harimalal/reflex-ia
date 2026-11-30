/* ===== reel n°19 v3 « Ton CV est trié par un robot ? » — fil conducteur : un vrai CV (photo, titre, expériences), exemple fictif.
   Pile de CV → scanner du logiciel de tri → match ou pas match (taux d'exemple : rouge sous 75 %, vert « retenu » au-dessus de 80 %) →
   l'astuce : les mots de l'annonce pour ce que tu as vraiment fait → Claude réédite le CV et le rend en PDF → relire, envoyer.
   Capture réelle : une annonce publique Hellowork (« Chef de Projet H/F », 30/11/2026). Fenêtres claude.ai : reconstitutions. ===== */
OUV.pillY = 2150;
Object.assign(ORIG, {
  probleme: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'], match: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'],
  astuce: ['#FFF8E1', 'rgba(255,193,7,.18)', 'rgba(59,139,212,.08)'], claude: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'],
  edition: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'], resultat: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'],
  relire: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'] });
const GREEN = '#0E7A50', ORANGE = '#D97757', KW = '#FFD93B', RED = '#E5383B', OK_G = '#19A974';
const CROSS = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M13 13l22 22M35 13L13 35" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></svg>';
const DOC = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>';
const PDFI = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M10 4h20l10 10v30H10z" fill="#E5383B"/><path d="M30 4v10h10" fill="#F59A9C"/><text x="25" y="35" text-anchor="middle" font-family="Arial" font-weight="900" font-size="11" fill="#fff">PDF</text></svg>';
const MAIL = '<svg viewBox="0 0 48 48" width="100%" height="100%"><rect x="5" y="10" width="38" height="28" rx="5" fill="#fff" stroke="#6A6B80" stroke-width="3.5"/><path d="M7 13l17 13 17-13" fill="none" stroke="#6A6B80" stroke-width="3.5" stroke-linejoin="round"/></svg>';
const OFFRE = 'assets/shots/hellowork-offre.jpg';
const chip = (parent, x, y, w, h, text, kind = 'ok', fs = 30) => { const r = mk(parent, 'abs', null); r.dataset.deco = ''; place(r, x, y, w, h);
  const bad = kind === 'bad'; r.style.cssText += `;border-radius:${h / 2.6}px;background:${bad ? '#FFF1E6' : '#fff'};border:3px solid ${bad ? ORANGE : '#E4E2EE'};box-shadow:0 12px 30px rgba(20,15,50,.14)`;
  ui(r, text, 28, 0, w - 56, h, `font:900 ${fs}px/1.05 var(--font);white-space:nowrap`); return r; };
const tickBadge = (parent, x, y, d = 52, bad = false) => { const e = mk(parent, 'abs', bad ? CROSS : ICON.check()); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${bad ? ORANGE : OK_G};padding:${d * (bad ? .24 : .16)}px`; return e; };
const cWin = (root, y = 460, h = 960) => { const W = win(root, 84, y, 846, h, ['claude.ai'], 'Reconstitution'); logoAt(W.view, 'claude', 30, 22, 52); ui(W.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)'); return W; };
const show = (e, t, a) => { e.style.visibility = t < a - .05 ? 'hidden' : 'visible'; };

/* ---------- le CV d'exemple (fil conducteur) : vraie mise en page, photo réelle (Unsplash UZmSn5GaSWY), texte fictif ---------- */
const CVW = 760, CVH = 1075;
const BV = ['Lien entre l\'équipe et les clients, gestion des projets du service', 'Installation des produits chez les clients'];
const BA = [[['Gestion de projet', 1], [' : ', 0], ['coordination des acteurs internes et externes', 1]], [['Déploiement des produits', 1], [' chez les clients', 0]]];
const BALEN = BA.map(p => p.reduce((a, [s]) => a + s.length, 0));
const hlS = (s, on, col = KW) => `<span style="background:${on ? col : 'transparent'};border-radius:5px;padding:0 3px;margin:0 -3px">${s}</span>`;
const baHtml = (k, n, on) => { let left = n, out = ''; BA[k].forEach(([s, hl]) => { if (left <= 0) return; const part = s.slice(0, left); left -= s.length; out += hl ? hlS(part, on) : part; }); return out; };
const CVH_ = t => `<div style="font:900 16px/1 var(--font);letter-spacing:.12em;color:#2F6FB0;margin:24px 0 10px">${t}</div>`;
const CV_TPL = `
<div style="position:absolute;left:0;top:0;width:262px;height:${CVH}px;background:#1F3A5F"></div>
<div style="position:absolute;left:30px;top:336px;width:208px;color:#fff;font:600 19px/1.5 var(--font)">
  <div style="font:900 16px/1 var(--font);letter-spacing:.12em;color:#9CC3EE;margin-bottom:10px">CONTACT</div>Rouen<br>Permis B
  <div style="font:900 16px/1 var(--font);letter-spacing:.12em;color:#9CC3EE;margin:26px 0 10px">COMPÉTENCES</div>Gestion de budget<br>Relation client<br>Planification<br>Pack Office
  <div style="font:900 16px/1 var(--font);letter-spacing:.12em;color:#9CC3EE;margin:26px 0 10px">LANGUES</div>Anglais : courant
</div>
<div style="position:absolute;left:292px;top:40px;width:440px;color:#16202E;font-family:var(--font)">
  <div style="font:900 44px/1 var(--font);letter-spacing:-.02em">Camille DURAND</div>
  <div style="font:800 27px/1 var(--font);color:#2F6FB0;margin-top:12px">Chargée de projet</div>
  <div style="height:4px;background:#2F6FB0;width:80px;margin:20px 0 0"></div>
  ${CVH_('PROFIL')}<div style="font:500 19px/1.45 var(--font)">Six ans en suivi de projets et en relation client, dans l'industrie.</div>
  ${CVH_('EXPÉRIENCE PROFESSIONNELLE')}
  <div style="font:800 21px/1.25 var(--font)">Chargée de projet · Atelier Normand</div><div style="font:600 17px/1.4 var(--font);color:#6B7280">2021 – 2025 · Rouen</div>
  <ul style="margin:8px 0 0 22px;padding:0;font:500 19px/1.42 var(--font)"><li data-k="b0"></li><li data-k="b1"></li><li>Suivi du budget et des plannings</li></ul>
  <div style="font:800 21px/1.25 var(--font);margin-top:16px">Assistante commerciale · Bati Services</div><div style="font:600 17px/1.4 var(--font);color:#6B7280">2018 – 2021 · Rouen</div>
  <ul style="margin:8px 0 0 22px;padding:0;font:500 19px/1.42 var(--font)"><li>Suivi des commandes et des devis</li><li>Accueil et relation client</li></ul>
  ${CVH_('FORMATION')}<div style="font:700 19px/1.4 var(--font)">Master Management de projet · 2018</div>
</div>
<div style="position:absolute;right:18px;bottom:16px;padding:6px 14px;border-radius:999px;background:#FFE9A8;font:800 16px/1 var(--font);color:#0F1020">Exemple</div>`;
function makeCV(parent, x, y, s, after = false) {
  const box = mk(parent, 'abs', null); box.dataset.deco = ''; place(box, x, y, CVW * s, CVH * s); box.style.cssText += ';overflow:hidden;border-radius:10px;background:#fff;box-shadow:0 22px 60px rgba(20,15,50,.30)';
  const inner = mk(box, 'abs', CV_TPL); inner.dataset.deco = ''; place(inner, 0, 0, CVW, CVH); inner.style.transformOrigin = '0 0'; inner.style.transform = `scale(${s})`;
  const ph = img(inner, 'assets/photos/cv-portrait.jpg'); ph.style.cssText += ';position:absolute;left:13px;top:22px;width:236px;height:282px;object-fit:cover;object-position:50% 22%;border-radius:10px;border:4px solid #fff';
  const b = [0, 1].map(k => inner.querySelector(`[data-k="b${k}"]`));
  const cv = { box, inner, b, s, set(k, n, on) { b[k].innerHTML = baHtml(k, n, on); }, before(k) { b[k].textContent = BV[k]; }, mark(k, col) { b[k].innerHTML = hlS(BV[k], !!col, col); } };
  [0, 1].forEach(k => after ? cv.set(k, BALEN[k], false) : cv.before(k));
  return cv;
}
/* jauge de match (exemple) : rouge sous 75 %, vert « retenu » au-dessus de 80 % */
function gauge(parent, x, y, w, h) {
  const g = mk(parent, 'abs', null); g.dataset.deco = ''; place(g, x, y, w, h); g.style.cssText += ';border-radius:34px;background:#fff;box-shadow:0 18px 48px rgba(20,15,50,.18)';
  ui(g, 'Match avec l\'annonce', 28, 18, w - 200, 50, `font:900 28px/1 var(--font);color:${MUTED}`); exTag(g, w - 28 - 150, 20);
  const pc = ui(g, '', 28, 74, w - 56, 110, 'font:900 104px/1 var(--font);letter-spacing:-.04em');
  const tr = mk(g, 'abs', null); tr.dataset.deco = ''; place(tr, 28, 200, w - 56, 30); tr.style.cssText += `;border-radius:15px;background:linear-gradient(90deg,#FBD5D5 0 75%,#FDE7C4 75% 80%,#CDEFD9 80%)`;
  const fl = mk(tr, 'abs', null); fl.dataset.deco = ''; place(fl, 0, 0, w - 56, 30); fl.style.cssText += ';border-radius:15px;transform-origin:0 50%';
  const tw = w - 56; [[75, '75 %'], [80, '80 %']].forEach(([v, l], i) => { const k = mk(tr, 'abs', null); k.dataset.deco = ''; place(k, tw * v / 100 - 2, -8, 4, 46); k.style.background = '#0F1020';
    ui(g, l, 28 + tw * v / 100 - (i ? 0 : 90), 244, 90, 34, `justify-content:${i ? 'flex-start' : 'flex-end'};font:800 24px/1 var(--font);color:${MUTED}`); });
  const vd = pill(g, '', 28, h - 96, w - 56, 76, RED, 38); vd.style.color = '#fff';
  return { g, upd(t, a, v) { const p = eo(P(t, a, .9)), cur = v * p, col = cur < 75 ? RED : cur < 80 ? '#E5A800' : OK_G;
    fl.style.transform = `scaleX(${cur / 100})`; fl.style.background = col; pc.textContent = p > .98 ? v + ' %' : ''; pc.style.color = col;
    vd.textContent = v >= 80 ? 'Retenu' : 'Pas retenu'; vd.style.background = v >= 80 ? OK_G : RED; const q = P(t, a + .9, .35); vd.style.opacity = cl(q * 3); vd.style.transform = `scale(${.8 + .2 * eoBack(q)})`; } };
}

/* ----- 0 — ouverture : la couverture en calques, puis les CV qui s'empilent, et « 0 réponse » ----- */
scene('intro', ['0 réponse'], (root, m) => {
  const f = introCover(root, m), s1 = S(m, 's1');
  const pile = mk(root, 'abs', null); pile.dataset.deco = ''; pile.dataset.bleed = ''; place(pile, 0, 0, 1080, 1920); pile.style.zIndex = 20;
  const N = 7, tP = wt(s1, 'centaines') - .1, tR = wt(s1, 'repond') - .3;
  const cards = [...Array(N)].map(() => { const c = makeCV(pile, 350, 830, .5, false); c.box.style.transformOrigin = '50% 50%'; return c; });
  const rot = [-8, 6, -3, 9, -6, 4, -1], dx = [-40, 30, -15, 45, -30, 20, 0];
  const nr = mk(root, 'abs', null); nr.dataset.deco = ''; nr.dataset.bleed = ''; place(nr, 300, 1360, 480, 110); nr.style.cssText += ';z-index:21;border-radius:999px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.4)';
  const mi = mk(nr, 'abs', MAIL); mi.dataset.deco = ''; place(mi, 24, 20, 70, 70); ui(nr, '0 réponse', 110, 0, 350, 110, `font:900 50px/1 var(--font);color:${RED}`);
  cards.forEach((_, i) => { ev('whoosh', tP + i * .2, { dur: .25, amp: .3 }); ev('thump', tP + i * .2 + .2, { amp: .35 }); }); ev('pop', tR + .1, { amp: .6 }); ev('thump', tR + .2, { amp: .5 });
  return t => { f(t); const pu = P(t, m.end - .42, .42), out = 1 - pu * pu;
    cards.forEach((c, i) => { const a = tP + i * .2, p = P(t, a, .32); c.box.style.visibility = p <= 0 ? 'hidden' : 'visible';
      c.box.style.transform = `translate(${dx[i] + (1 - eo(p)) * (i % 2 ? 600 : -600)}px,${(1 - eo(p)) * 1000 - i * 8}px) rotate(${rot[i] * eo(p) + (1 - p) * 40}deg) scale(${1 + .15 * (1 - p)})`; c.box.style.opacity = out; });
    const q = P(t, tR, .4); nr.style.visibility = q <= 0 ? 'hidden' : 'visible'; nr.style.transform = `scale(${.5 + .5 * eoBack(q)}) rotate(${(1 - eo(q)) * -8}deg)`; nr.style.opacity = cl(q * 3) * out; };
});

/* ----- 1 — le problème : le CV en grand, zoom lent, le scan passe dessus en direct, puis la recherche des mots-clés de l'annonce ----- */
const KEYS = ['Gestion de projet', 'Coordonner les acteurs', 'Déploiement des produits', 'Normes qualité et sécurité'];
scene('probleme', ['Le premier tri', 'Recherche :', 'Mot-clé absent', ...KEYS.map(k => k + ' ?')], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Le premier tri', a: s2.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const S0 = .84, X0 = 221, Y0 = 430;
  const cam = mk(root, 'abs', null); cam.dataset.deco = ''; place(cam, 0, 0, 1080, 1920); cam.style.transformOrigin = '540px 430px';
  const cv = makeCV(cam, X0, Y0, S0, false);
  const lines = [...cv.inner.querySelectorAll('li, div[style*="font:800 21px"], div[style*="font:500 19px"], div[style*="font:700 19px"]')];
  const H = CVH * S0;
  const veil = mk(cam, 'abs', null); veil.dataset.deco = ''; place(veil, X0, Y0, CVW * S0, 0); veil.style.cssText += ';background:linear-gradient(rgba(43,227,139,0),rgba(43,227,139,.14));pointer-events:none';
  const laser = mk(cam, 'abs', null); laser.dataset.deco = ''; place(laser, X0 - 16, Y0, CVW * S0 + 32, 8); laser.style.cssText += ';background:#2BE38B;box-shadow:0 0 34px 12px rgba(43,227,139,.6);border-radius:4px';
  const bar = mk(root, 'abs', null); bar.dataset.deco = ''; place(bar, 84, 1422, 846, 110); bar.style.cssText += ';z-index:29;border-radius:34px;background:#fff;box-shadow:0 18px 44px rgba(20,15,50,.22)';
  ui(bar, 'Recherche :', 30, 0, 230, 110, `font:800 30px/1 var(--font);color:${MUTED}`);
  const kws = KEYS.map(k => ui(bar, k + ' ?', 250, 0, 480, 110, 'font:900 34px/1 var(--font);white-space:nowrap'));
  const x = tickBadge(bar, 846 - 30 - 64, 23, 64, true); x.style.background = RED;
  const tS = Math.min(wt(s2, 'scanne') - .6, s2.start + 2.0), dS = 3.3, tK = wt(s2, 'mots') - .35, DK = Math.max(.35, (m.end - .3 - tK) / KEYS.length);
  ev('whoosh', s2.start, { dur: .4 }); ev('whoosh', tS, { dur: dS, amp: .35 }); for (let k = 0; k < 14; k++) ev('tick', tS + k * dS / 14, { f: 1800 + (k % 5) * 120, amp: .22 });
  ev('pop', tK, { amp: .5 }); KEYS.forEach((_, i) => { ev('tick', tK + i * DK, { f: 2400, amp: .3 }); ev('thump', tK + i * DK + DK * .55, { amp: .35 }); });
  return t => { lab(t);
    pop(cv.box, t, s2.start, 100);
    const z = io(P(t, s2.start, m.end - s2.start)); cam.style.transform = `scale(${1 + .08 * z})`;
    const p = P(t, tS, dS), on = p > 0 && p < 1, yy = Y0 + H * p;
    laser.style.top = yy + 'px'; laser.style.opacity = on ? 1 : 0; veil.style.height = (H * p) + 'px'; veil.style.opacity = on ? 1 : (p >= 1 ? .5 : 0);
    lines.forEach((e, i) => { const fr = (i + .5) / lines.length, d = p - fr; e.style.background = on && d > 0 && d < .08 ? 'rgba(43,227,139,.25)' : 'transparent'; });
    const q = P(t, tK, .35); bar.style.visibility = q <= 0 ? 'hidden' : 'visible'; put(bar, { y: (1 - eoBack(q)) * 60, op: cl(q * 3) });
    const k = Math.min(KEYS.length - 1, Math.max(0, Math.floor((t - tK) / DK)));
    kws.forEach((e, i) => { const a = tK + i * DK, pk = P(t, a, .2); e.style.opacity = i === k ? cl(pk * 3) : 0; e.style.transform = `translateY(${i === k ? (1 - eo(pk)) * 30 : 0}px)`; });
    const px = P(t, tK + k * DK + DK * .55, .2); x.style.opacity = t >= tK ? cl(px * 3) : 0; x.style.transform = `scale(${.6 + .4 * eoBack(px)})`; };
});

/* ----- 2 — match ou pas match : les mots de la vraie annonce ; le CV d'origine n'en reprend presque aucun (exemple : 42 %) ----- */
scene('match', ['Match ou pas match ?', 'Match avec l\'annonce', 'Exemple', '75 %', '80 %', '42 %', 'Pas retenu', 'Retenu'], (root, m) => {
  const s3 = S(m, 's3');
  const lab = swap(root, 'lbl', [{ html: 'Match ou pas match ?', a: s3.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const W = win(root, 84, 460, 846, 560, ['hellowork.com']); const sh = shot(W.view, OFFRE, 1280, 3425);
  const MS = [825, 851, 877, 903].map(y => mark(sh.inner, 296, y - 4, 640, 28));
  const cv = makeCV(root, 84, 1060, .4, false);
  const gg = gauge(root, 410, 1060, 520, 430);
  const tM = wt(s3, 'compare') - .3, tG = wt(s3, 'classes') - .9;
  ev('whoosh', s3.start, { dur: .4 }); MS.forEach((_, i) => ev('pop', tM + i * .18, { amp: .35 })); ev('whoosh', tG, { dur: .6 }); ev('thump', tG + .95, { amp: .6 });
  return t => { lab(t); winIn(W.wd, t, s3.start - .05);
    sh.upd(t, s3.start, [{ t: s3.start, x: 260, y: 360, z: .9 }, { t: tM - .1, x: 280, y: 700, z: 1.25 }, { t: m.end, x: 285, y: 710, z: 1.27 }]); MS.forEach((e, i) => markUpd(e, t, tM + i * .18));
    pop(cv.box, t, s3.start + .3, 80); pop(gg.g, t, s3.start + .45, 80); gg.upd(t, tG, 42);
    [0, 1].forEach(k => cv.mark(k, t >= tM + .2 && t < tG + .6 ? '#FBD5D5' : null)); };
});

/* ----- 3 — l'astuce : les mots de l'annonce pour ce que tu as vraiment fait, dit autrement ----- */
scene('astuce', ['L\'astuce', 'Pas fait : on ne l\'ajoute pas'], (root, m) => {
  const s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'L\'astuce', a: s4.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const W = win(root, 84, 460, 846, 430, ['hellowork.com']); const sh = shot(W.view, OFFRE, 1280, 3425);
  const MA = mark(sh.inner, 296, 873, 385, 28, '#3B8BD4'), MB = mark(sh.inner, 296, 821, 285, 28), MC = mark(sh.inner, 296, 899, 290, 28, ORANGE);
  MA.style.background = 'rgba(59,139,212,.2)'; MC.style.background = 'rgba(217,119,87,.18)';
  const crop = mk(root, 'abs', null); crop.dataset.deco = ''; place(crop, 84, 920, 846, 480); crop.style.cssText += ';overflow:hidden;border-radius:30px;background:#fff;box-shadow:0 22px 60px rgba(20,15,50,.22)';
  const cv = makeCV(crop, 0, 0, 1.6, false); cv.box.style.boxShadow = 'none'; cv.box.style.borderRadius = '0';
  const nope = chip(root, 84, 1414, 846, 96, 'Pas fait : on ne l\'ajoute pas', 'bad', 34);
  const tA = wt(s4, 'mots') - .3, tB = wt(s4, 'vraiment') - .5, tC = wt(s4, 'autrement') - .4;
  ev('whoosh', s4.start, { dur: .4 }); ev('ding', tA + .3, { f: 1175 }); ev('ding', tB + .3, { f: 1397 }); ev('ding', tC + .3, { f: 1568 }); ev('thump', tC + .9, { amp: .45 });
  return t => { lab(t); winIn(W.wd, t, s4.start - .05);
    sh.upd(t, s4.start, [{ t: s4.start, x: 285, y: 760, z: 1.3 }, { t: m.end, x: 288, y: 765, z: 1.32 }]);
    markUpd(MA, t, tA); markUpd(MB, t, tB); markUpd(MC, t, tC + .5);
    pop(crop, t, s4.start + .25, 80); cv.box.style.transform = 'translate(-440px,-470px)';
    cv.mark(0, t >= tA + .2 ? 'rgba(59,139,212,.28)' : null); cv.mark(1, t >= tB + .2 ? KW : null);
    pop(nope, t, tC + .8, 50); show(nope, t, tC + .8); };
});

/* ----- 4 — dans Claude : joins ton CV, colle l'annonce, puis le prompt (reconstitution) ----- */
const PROMPT = 'Adapte mon CV à cette annonce. Reprends ses mots-clés seulement là où c\'est vrai, n\'invente rien, garde ma photo et ma mise en page, et rends-moi le CV en PDF.';
scene('claude', ['Dans Claude', 'CV_Camille_Durand.docx', 'Annonce (texte collé)'], (root, m) => {
  const s5 = S(m, 's5');
  const lab = swap(root, 'lbl', [{ html: 'Dans Claude', a: s5.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = cWin(root, 460, 1000);
  const f1 = chip(C.view, 30, 110, 786, 96, 'CV_Camille_Durand.docx', 'ok', 30); const d1 = mk(f1, 'abs', DOC); d1.dataset.deco = ''; place(d1, 786 - 90, 18, 60, 60);
  const an = mk(C.view, 'abs', null); an.dataset.deco = ''; place(an, 30, 226, 786, 300); an.style.cssText += ';border-radius:26px;background:#F2F1F7;border:3px solid #E4E2EE;overflow:hidden';
  ui(an, 'Annonce (texte collé)', 24, 12, 600, 50, `font:800 26px/1 var(--font);color:${MUTED}`);
  const ac = mk(an, 'abs', null); ac.dataset.deco = ''; place(ac, 24, 66, 738, 216); ac.style.cssText += ';overflow:hidden;border-radius:14px';
  const ai = img(ac, OFFRE); ai.style.cssText += ';position:absolute;left:-300px;top:-700px;width:1280px;height:3425px';
  const box = mk(C.view, 'abs', null); box.dataset.deco = ''; place(box, 30, 546, 786, 300); box.style.cssText += ';border-radius:26px;background:#fff;border:3px solid #D97757';
  const tx = ui(box, '', 26, 20, 734, 260, 'align-items:flex-start;display:block;font:800 33px/1.3 var(--font)');
  const snd = mk(C.view, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 30 - 110, 862, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const tJ = wt(s5, 'joins') - .2, tA = wt(s5, 'colle') - .2, tP = wt(s5, 'prompt') - .5, tS = m.end - .35;
  const cur = claudeCursor(root, [{ t: tJ - .3, x: 820, y: 1300 }, { t: tS - .3, x: 820, y: 1380 }, { t: tS, x: 840, y: 1385 }]); const clk = makeClicks(root, cur.cur, [tS]);
  ev('whoosh', s5.start, { dur: .4 }); ev('pop', tJ + .1, { amp: .5 }); ev('pop', tA + .1, { amp: .5 }); ticks(tP, 14, 2300); ev('pop', tS, { amp: .5 }); ev('ding', tS + .1, { f: 1174 });
  return t => { lab(t); winIn(C.wd, t, s5.start - .05);
    pop(f1, t, tJ, 50); show(f1, t, tJ); pop(an, t, tA, 50); show(an, t, tA);
    const n = Math.round(PROMPT.length * cl((t - tP) / Math.max(.8, tS - tP - .25))); tx.textContent = PROMPT.slice(0, n); box.style.opacity = t >= tP - .1 ? 1 : 0;
    cur.upd(t, t >= tJ - .3 ? 1 : 0); clk(t); const sp = P(t, tS, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; };
});

/* ----- 5 — Claude réédite le CV et le rend en PDF (reconstitution) ----- */
scene('edition', ['Claude réédite ton CV', 'Mots-clés repérés', 'Phrases réécrites', 'Non ajouté : normes qualité et sécurité', 'CV_Camille_Durand.pdf', 'Télécharger', 'Téléchargé'], (root, m) => {
  const s6 = S(m, 's6');
  const lab = swap(root, 'lbl', [{ html: 'Claude réédite ton CV', a: s6.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = cWin(root, 460, 1000);
  const steps = [['Mots-clés repérés', wt(s6, 'repere') - .3, 'ok'], ['Phrases réécrites', wt(s6, 'reecrit') - .3, 'ok'], ['Non ajouté : normes qualité et sécurité', wt(s6, 'concernees') - .2, 'bad']];
  const rows = steps.map(([txt, a, k], i) => { const r = mk(C.view, 'abs', null); r.dataset.deco = ''; place(r, 30, 110 + i * 118, 786, 100); r.style.cssText += `;border-radius:26px;background:${k === 'bad' ? '#FFF1E6' : '#F7F5FB'};border:3px solid ${k === 'bad' ? ORANGE : '#E4E2EE'}`;
    const sp = mk(r, 'abs', SPIN); sp.dataset.deco = ''; place(sp, 22, 26, 48, 48); const ok = tickBadge(r, 22, 24, 52, k === 'bad');
    ui(r, txt, 92, 0, 680, 100, `font:900 ${k === 'bad' ? 26 : 31}px/1.1 var(--font)`); return { r, sp, ok, a }; });
  const fc = mk(C.view, 'abs', null); fc.dataset.deco = ''; place(fc, 30, 490, 786, 170); fc.style.cssText += ';border-radius:28px;background:#fff;border:3px solid #E4E2EE;box-shadow:0 14px 34px rgba(20,15,50,.14)';
  const pi = mk(fc, 'abs', PDFI); pi.dataset.deco = ''; place(pi, 26, 26, 118, 118); ui(fc, 'CV_Camille_Durand.pdf', 166, 24, 600, 60, 'font:900 34px/1 var(--font);white-space:nowrap');
  const dl = pill(fc, 'Télécharger', 166, 96, 260, 56, '#6C5CE7', 28); dl.style.color = '#fff';
  const mini = makeCV(C.view, 300, 690, .22, true); [0, 1].forEach(k => mini.set(k, BALEN[k], true));
  const tF = wt(s6, 'pdf') - .6, tD = tF + .8;
  const cur = makeCursor(root, [{ t: tF, x: 800, y: 1380 }, { t: tD, x: 420, y: 1150 }]); const clk = makeClicks(root, cur, [tD]);
  ev('whoosh', s6.start, { dur: .4 }); rows.forEach(r => { ev('tick', r.a, { f: 2400, amp: .3 }); ev('pop', r.a + .45, { amp: .45 }); }); ev('whoosh', tF, { dur: .4 }); ev('ding', tF + .3, { f: 1568 }); ev('pop', tD); ev('ding', tD + .1, { f: 1760 });
  return t => { lab(t); winIn(C.wd, t, s6.start - .05);
    rows.forEach(({ r, sp, ok, a }) => { const p = P(t, a, .35); put(r, { x: (1 - eoBack(p)) * 100, op: cl(p * 3) }); r.style.visibility = p <= 0 ? 'hidden' : 'visible'; const run = t >= a && t < a + .45; sp.style.opacity = run ? 1 : 0; sp.style.transform = `rotate(${t * 420}deg)`; ok.style.opacity = t >= a + .45 ? 1 : 0; });
    pop(fc, t, tF, 60); show(fc, t, tF); pop(mini.box, t, tF + .2, 60); show(mini.box, t, tF + .2);
    cur.upd(t, t >= tF ? 1 : 0); clk(t); dl.style.background = t >= tD + .15 ? OK_G : '#6C5CE7'; dl.textContent = t >= tD + .15 ? 'Téléchargé' : 'Télécharger'; };
});

/* ----- 6 — le résultat : même photo, même mise en page, seuls les mots ont changé ; et cette fois, ça matche (exemple : 86 %) ----- */
scene('resultat', ['Ton CV corrigé', 'Même photo', 'Même mise en page', 'Match avec l\'annonce', 'Exemple', '75 %', '80 %', '86 %', 'Retenu', 'Pas retenu'], (root, m) => {
  const s7 = S(m, 's7');
  const lab = swap(root, 'lbl', [{ html: 'Ton CV corrigé', a: s7.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const cv = makeCV(root, 84, 450, .7, true);
  const t1 = chip(root, 640, 470, 290, 84, 'Même photo', 'ok', 28), t2 = chip(root, 640, 566, 290, 84, 'Même mise en page', 'ok', 22);
  [t1, t2].forEach(e => { e.style.zIndex = 20; });
  const gg = gauge(root, 84, 1060, 846, 430); gg.g.style.zIndex = 22;
  const tP = wt(s7, 'photo') - .3, tL = wt(s7, 'mise') - .3, tW = wt(s7, 'mots') - .3, tM = wt(s7, 'match') - 1.1;
  ev('whoosh', s7.start, { dur: .4 }); ev('pop', tP + .2, { amp: .5 }); ev('pop', tL + .2, { amp: .5 }); ev('ding', tW + .2, { f: 1318 }); ev('whoosh', tM, { dur: .6 }); ev('ding', tM + .95, { f: 1760 }); ev('pop', tM + 1);
  return t => { lab(t); pop(cv.box, t, s7.start, 120);
    [0, 1].forEach(k => cv.set(k, BALEN[k], (t >= tW && Math.floor((t - tW) * 4) % 2 === 0) || t >= tW + 1));
    pop(t1, t, tP + .2, 40); show(t1, t, tP + .2); pop(t2, t, tL + .2, 40); show(t2, t, tL + .2);
    pop(gg.g, t, tM - .2, 120); show(gg.g, t, tM - .2); gg.upd(t, tM, 86); };
});

/* ----- 7 — relire, puis envoyer ----- */
scene('relire', ['Relire, puis envoyer', 'Relire', 'Envoyer', 'Seulement ce que tu as vraiment fait'], (root, m) => {
  const s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'Relire, puis envoyer', a: s8.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const cv = makeCV(root, 157, 420, .86, true); const gh = makeCV(root, 157, 420, .86, true); gh.box.style.zIndex = 16;
  const scanY = mk(root, 'abs', null); scanY.dataset.deco = ''; place(scanY, 157, 420, CVW * .86, 70); scanY.style.cssText += ';z-index:15;background:rgba(108,92,231,.16);border-top:4px solid #6C5CE7;border-bottom:4px solid #6C5CE7';
  const c1 = chip(root, 84, 1290, 410, 96, 'Relire', 'ok', 38), c2 = chip(root, 520, 1290, 410, 96, 'Envoyer', 'ok', 38);
  [c1, c2].forEach(e => { e.style.zIndex = 20; tickBadge(e, 410 - 26 - 56, 18, 56); });
  const hn = chip(root, 84, 1400, 846, 96, 'Seulement ce que tu as vraiment fait', 'ok', 34); hn.style.zIndex = 20; hn.style.borderColor = OK_G;
  const tR = wt(s8, 'relire') - .3, tE = wt(s8, 'envoyer') - .3, tH = wt(s8, 'tricher') - .4;
  ev('whoosh', s8.start, { dur: .4 }); ev('ding', tR + .3, { f: 1318 }); ev('whoosh', tE + .1, { dur: .6, up: true }); ev('ding', tE + .5, { f: 1760 }); ev('pop', tH + .3, { amp: .5 });
  return t => { lab(t);
    const fly = P(t, tE + .1, .7); gh.box.style.transform = `translate(${eo(fly) * 700}px,${-eo(fly) * 500}px) rotate(${eo(fly) * 20}deg) scale(${1 - .7 * eo(fly)})`; gh.box.style.opacity = fly > 0 ? 1 - P(t, tE + .55, .25) : 0; cv.box.style.filter = fly > 0 ? 'saturate(.7)' : 'none';
    const sr = P(t, tR - .2, 1.2); scanY.style.top = (420 + sr * (CVH * .86 - 70)) + 'px'; scanY.style.opacity = sr > 0 && sr < 1 && fly <= 0 ? 1 : 0;
    pop(c1, t, tR + .3, 50); show(c1, t, tR + .3); pop(c2, t, tE + .3, 50); show(c2, t, tE + .3); pop(hn, t, tH + .3, 50); show(hn, t, tH + .3); };
});

/* ----- 8 — appel : l'envoi à plusieurs annonces, c'est un autre système ; commente « CV » ----- */
scene('cta', ['Commente « CV »', 'CV', 'Je t\'envoie le système'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">CV</span> »', a: wt(k1, 'commente') - .3 }], 84, LAB_Y, 846, LAB_H);
  const fan = [...Array(5)].map(() => { const c = makeCV(root, 426, 470, .3, true); c.box.style.zIndex = 5; return c; });
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 960, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 520, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 92px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1210, 846, 230); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', DOC); di.dataset.deco = ''; place(di, 40, 40, 150, 150);
  const dt = txt(doc, 'mname', 'Je t\'envoie le système', 220, 25, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const tF = wt(k1, 'plusieurs') - .3, tC = wt(k1, 'commente') - .2, WORD = 'CV', typeAt = tC + .35, ST = .12, tSend = typeAt + WORD.length * ST + .2, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', tF, { dur: .5 }); fan.forEach((_, i) => ev('pop', tF + .1 + i * .12, { amp: .35 })); ev('pop', tC); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    fan.forEach((c, i) => { const p = P(t, tF + .1 + i * .12, .5), a = (i - 2) * 22; c.box.style.visibility = p <= 0 ? 'hidden' : 'visible'; c.box.style.transformOrigin = '50% 110%'; c.box.style.transform = `rotate(${a * eo(p)}deg) translateY(${(1 - eoBack(p)) * 200}px)`; c.box.style.opacity = cl(p * 3); });
    const pc = P(t, tC, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) }); cm.style.visibility = pc <= 0 ? 'hidden' : 'visible';
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
