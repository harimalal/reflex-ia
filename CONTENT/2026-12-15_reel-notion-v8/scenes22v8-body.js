/* ===== reel n°22 « Notion + Claude, ton second cerveau » (11/12/2026).
   Style du n°21 v3 (validé par Hari) : grandes fenêtres, main au clic (main d'homme noir, ongle de l'index jaune), aucun disclaimer.
   Pour chaque usage : la commande s'écrit dans le champ de Claude (en grand), puis la page Notion se construit en direct. ===== */
/* ===== reel n°22 v8 « Notion + Claude, ton second cerveau » (15/12/2026) — CHARTE C (verre bleu/lavande, planche 30).
   Fond #F3F6FB + halos, verre dépoli, surlignage pastel #CFE3FB, AUCUN jaune (sauf le curseur pixel), aucune ombre colorée.
   Hook : le résumé du matin d'abord. Pour chaque usage : la commande s'écrit dans le champ de Claude, puis la page Notion se construit en direct. ===== */
OUV.pillY = 1560;
Object.assign(TOOLS, { claude: ['Claude', 'logo'], notion: ['Notion', 'logo'], googledrive: ['Google Drive', 'logo'], gmail: ['Gmail', 'logo'], googlecalendar: ['Google Agenda', 'logo'] });
const BG22 = ['#F3F6FB', 'rgba(127,178,245,.24)', 'rgba(200,170,235,.20)'];
['intro', 'hook', 'matin', 'tout', 'notion', 'connexion', 'cerveau', 'cta'].forEach(k => ORIG[k] = BG22);
/* verre dépoli : plaque posée derrière les fenêtres (plan arrière) */
const GLASS = 'background:rgba(255,255,255,.58);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:3px solid #fff;box-shadow:0 60px 80px -30px rgba(40,38,34,.30),0 10px 24px -8px rgba(40,38,34,.14)';
const plaque = (root, x = 12, y = 418, w = 1056, h = 1120) => { const e = bx(root, x, y, w, h, 'border-radius:60px;z-index:2;' + GLASS); e.dataset.bleed = ''; return e; };
const NI = '#37352F', NM = '#787774', NL = '#E9E9E7', NS = '#F7F7F5', OR22 = '#D97757', G22 = '#2E9E72', VI22 = '#6FA3EC', R22 = '#E5383B';
const NFONT = "ui-sans-serif,-apple-system,'Segoe UI','Inter',Helvetica,Arial,sans-serif";
/* étiquettes de couleur Notion (fond, texte) */
const TAG = { gris: ['#E3E2E0', '#32302C'], brun: ['#EEE0DA', '#442A1E'], orange: ['#FADEC9', '#49290E'], jaune: ['#F9E3D2', '#49290E'], vert: ['#DBEDDB', '#1C3829'], bleu: ['#D3E5EF', '#183347'], violet: ['#E8DEEE', '#412454'], rose: ['#F5E0E9', '#4C2337'], rouge: ['#FFE2DD', '#5D1715'] };
const EJN = {'@people':'people','@cal':'cal','@check':'check','@chart':'chart','@memo':'memo','@bulb':'bulb','@home':'home','@search':'search','@inbox':'inbox','@date':'date','@film':'film','@pen':'pen','@puzzle':'puzzle','@cap':'cap','@mail':'mail','@mic':'mic'};
const EM = e => `<img src="assets/emoji/${EJN[e] || 'memo'}.png" style="width:1em;height:1em;vertical-align:-.14em;display:inline-block">`;
Object.values(EJN).forEach(k => { const i = img(document.body, `assets/emoji/${k}.png`); i.style.cssText += ';position:absolute;left:-9999px;width:1px;height:1px'; });
const T = (p, html, x, y, w, h, css) => ui(p, String(html).replace(/@(people|cal|check|chart|memo|bulb|home|search|inbox|date|film|pen|puzzle|cap|mail|mic)\b/g, m => EM(m)), x, y, w, h, css);
const tag = (p, s, c, x, y, fs = 22) => { const [bg, fg] = TAG[c]; const e = T(p, s, x, y, 10, fs + 14, `width:auto;padding:0 ${fs * .4}px;border-radius:5px;background:${bg};color:${fg};font:600 ${fs}px/1 ${NFONT};white-space:nowrap`); e.style.width = 'auto'; return e; };
const rise = (e, t, a, dy = 60, d = .4) => { const p = P(t, a, d); put(e, { y: (1 - eoBack(p)) * dy, s: .92 + .08 * eoBack(p), op: cl(p * 3) }); e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };
const svgNS = 'http://www.w3.org/2000/svg';
const svgLayer = (root, z = 2) => { const s = mk(root, 'abs', '<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg>'); s.dataset.deco = ''; place(s, 0, 0, 1080, 1920); s.style.zIndex = z; return s.firstChild; };
const sline = (S0, x1, y1, x2, y2, col, w = 8) => { const l = document.createElementNS(svgNS, 'line'); [['x1', x1], ['y1', y1], ['x2', x2], ['y2', y2], ['stroke', col], ['stroke-width', w], ['stroke-linecap', 'round']].forEach(([k, v]) => l.setAttribute(k, v)); S0.appendChild(l); return l; };
/* Claude en grand : halo, anneau qui tourne, disque blanc */
function orbe(root, cx, cy, d) {
  const g = bx(root, cx - d * 1.15, cy - d * 1.15, d * 2.3, d * 2.3, 'border-radius:50%;background:radial-gradient(circle,rgba(127,178,245,.45) 0%,rgba(127,178,245,.16) 40%,rgba(127,178,245,0) 68%)'); g.style.zIndex = 1;
  const r = mk(root, 'abs', `<svg viewBox="0 0 200 200" width="100%" height="100%"><circle cx="100" cy="100" r="94" fill="none" stroke="${VI22}" stroke-width="3" stroke-dasharray="7 9" opacity=".8"/></svg>`); r.dataset.deco = ''; place(r, cx - d * .72, cy - d * .72, d * 1.44, d * 1.44); r.style.zIndex = 4;
  const c = bx(root, cx - d / 2, cy - d / 2, d, d, `border-radius:50%;background:#fff;box-shadow:0 0 0 ${d * .06}px rgba(255,255,255,.75),0 ${d * .12}px ${d * .4}px rgba(40,38,34,.28)`); c.style.zIndex = 9;
  logoAt(c, 'claude', d * .18, d * .18, d * .64);
  return { g, r, c, upd(t, a, pulse = 0) { const p = P(t, a, .55), on = eoBack(p); put(c, { s: (.4 + .6 * on) * (1 + .05 * pulse), op: cl(p * 3) }); put(g, { s: (.6 + .4 * on) * (1 + .06 * Math.sin(t * 2.2) + .12 * pulse), op: cl(p * 2) });
    r.style.opacity = cl(p * 2); r.style.transform = `rotate(${(t * 22).toFixed(1)}deg)`; } };
}
/* flèches qui circulent sur un lien (aller violet, retour vert) */
const CHEV = c => `<svg viewBox="0 0 30 30" width="100%" height="100%"><path d="M8 5l13 10-13 10" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function flux(root, x1, y1, x2, y2, n = 3, z = 5) {
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const mkA = c => { const e = mk(root, 'abs', CHEV(c)); e.dataset.deco = ''; place(e, 0, 0, 34, 34); e.style.zIndex = z; return e; };
  const out = [...Array(n)].map(() => mkA(VI22)), back = [...Array(Math.max(1, n - 1))].map(() => mkA(G22));
  return (t, a, speed = .55, on = 1) => { const vis = t >= a ? on : 0;
    out.forEach((e, i) => { const f = ((t - a) * speed + i / n) % 1; e.style.opacity = vis * Math.sin(Math.PI * f); e.style.transform = `translate(${lerp(x1, x2, f) - 17}px,${lerp(y1, y2, f) - 17}px) rotate(${ang}deg)`; });
    back.forEach((e, i) => { const f = ((t - a) * speed * .8 + i / back.length + .5) % 1; e.style.opacity = vis * .85 * Math.sin(Math.PI * f); e.style.transform = `translate(${lerp(x2, x1, f) - 17}px,${lerp(y2, y1, f) - 17}px) rotate(${ang + 180}deg) scale(.8)`; }); };
}
const sendIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 36V13M13 23l11-11 11 11" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const xlsxIc = '<svg viewBox="0 0 48 48" width="100%" height="100%"><rect x="4" y="4" width="40" height="40" rx="8" fill="#107C41"/><path d="M15 14l18 20M33 14L15 34" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';

/* ----- champ de Claude, en grand : la commande s'écrit, puis on l'envoie ----- */
function claudeBar(root, x, y, w, h) {
  const c = bx(root, x, y, w, h, 'border-radius:34px;background:#fff;box-shadow:0 22px 56px rgba(40,38,34,.18);border:3px solid #EDE7E1'); c.style.zIndex = 20; c.style.transformOrigin = '50% 50%';
  logoAt(c, 'claude', 26, 24, 54);
  const tx = T(c, '', 98, 14, w - 98 - 140, h - 28, `align-items:flex-start;padding-top:12px;font:700 36px/1.22 ${NFONT};color:#1F1E1D;white-space:normal;overflow:hidden`);
  const att = bx(c, 98, h - 66, 250, 50, 'border-radius:12px;background:#F4F2EE;border:2px solid #E4DFD8'); const ai = mk(att, 'abs', xlsxIc); ai.dataset.deco = ''; place(ai, 8, 7, 36, 36);
  T(att, 'clients.xlsx', 52, 0, 190, 46, `font:700 24px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`); att.style.visibility = 'hidden';
  const sb = bx(c, w - 116, (h - 92) / 2, 92, 92, `border-radius:26px;background:${OR22};box-shadow:0 8px 20px rgba(40,38,34,.28)`); const si = mk(sb, 'abs', sendIc); si.dataset.deco = ''; place(si, 18, 18, 56, 56);
  const glow = bx(root, x - 10, y - 10, w + 20, h + 20, 'border-radius:42px;border:6px solid #7FB2F5;box-shadow:0 0 30px rgba(127,178,245,.6)'); glow.style.zIndex = 19;
  return { c, tx, att, sb, glow, sendXY: [x + w - 70, y + h / 2] };
}

/* ----- fenêtre Notion : barre de titre, barre latérale (pages qui se créent), page principale ----- */
const NWX = 40, NWW = 1000, SBW = 250;
function notionWin(root, y, h, pages) {
  plaque(root, NWX - 26, y - 24, NWW + 52, h + 48);
  const wd = bx(root, NWX, y, NWW, h, 'background:#fff;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); wd.dataset.bleed = '';
  const top = bx(wd, 0, 0, NWW, 64, `background:#fff;border-bottom:2px solid ${NL}`);
  const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });
  const crumb = T(top, '', 300, 0, 520, 64, `font:500 24px/1 ${NFONT};color:${NM};white-space:nowrap;overflow:hidden`);
  T(top, 'Partager', NWW - 140, 0, 120, 64, `justify-content:flex-end;font:500 24px/1 ${NFONT};color:${NI}`);
  const side = bx(wd, 0, 64, SBW, h - 64, `background:${NS};border-right:2px solid ${NL}`);
  const ws = bx(side, 14, 14, SBW - 28, 50, ''); const av = bx(ws, 4, 9, 32, 32, `border-radius:6px;background:${NI}`); T(av, 'M', 0, 0, 32, 32, `justify-content:center;font:700 20px/1 ${NFONT};color:#fff`);
  T(ws, 'Mon espace', 46, 0, 170, 50, `font:600 25px/1 ${NFONT};color:${NI};white-space:nowrap`);
  [['@search', 'Rechercher'], ['@home', 'Accueil'], ['@inbox', 'Boîte de réception']].forEach(([e, n], i) => T(side, `<span style="margin-right:12px">${e}</span>${n}`, 22, 76 + i * 46, SBW - 30, 44, `font:500 23px/1 ${NFONT};color:${NM};white-space:nowrap`));
  T(side, 'Privé', 22, 226, 200, 40, `font:600 19px/1 ${NFONT};color:#A19F9A`);
  const items = pages.map(([e, n], i) => { const it = bx(side, 10, 270 + i * 54, SBW - 20, 48, 'border-radius:8px'); T(it, `<span style="margin-right:12px">${e}</span>${n}`, 12, 0, SBW - 40, 48, `font:500 23px/1 ${NFONT};color:${NI};white-space:nowrap;overflow:hidden`);
    it.style.visibility = 'hidden'; return { it, cx: NWX + 10 + (SBW - 20) / 2, cy: y + 64 + 270 + i * 54 + 24 }; });
  const MX = SBW, MW = NWW - SBW, MH = h - 64;
  const mains = pages.map(([e, n]) => { const m = bx(wd, MX, 64, MW, MH, 'background:#fff;overflow:hidden'); m.style.visibility = 'hidden';
    const em = T(m, e, 46, 20, 80, 80, 'font:400 72px/1 "Noto Color Emoji",sans-serif;justify-content:center');
    const ti = T(m, n, 52, 100, MW - 90, 64, `font:700 48px/1.1 ${NFONT};color:${NI};letter-spacing:-.02em;white-space:nowrap`);
    return { m, em, ti }; });
  const busy = bx(wd, NWW - 300, 82, 270, 52, 'border-radius:26px;background:#FBF1EC;border:2px solid #F2D9CC'); logoAt(busy, 'claude', 12, 9, 32);
  const bt = T(busy, 'Claude écrit…', 52, 0, 210, 48, `font:700 22px/1 ${NFONT};color:${OR22};white-space:nowrap`); busy.style.zIndex = 5;
  return { wd, crumb, items, mains, busy, MW, MH, X: NWX + MX, Y: y + 64,
    upd(t, created, shown, building) {
      items.forEach((o, i) => { const q = P(t, created[i], .35); o.it.style.visibility = q > 0 ? 'visible' : 'hidden'; put(o.it, { x: (1 - eo(q)) * -60, op: cl(q * 3) }); o.it.style.background = i === shown ? '#EFEFED' : 'transparent'; });
      mains.forEach((o, i) => { const on = i === shown; o.m.style.visibility = on ? 'visible' : 'hidden'; if (on) { const q = P(t, created[i], .4); put(o.m, { op: cl(q * 3), x: (1 - eo(q)) * 60 }); put(o.em, { s: .3 + .7 * eoBack(q) }); } });
      crumb.innerHTML = shown >= 0 ? `Mon espace&nbsp;&nbsp;/&nbsp;&nbsp;<span style="color:${NI}">${pages[shown][1]}</span>` : 'Mon espace';
      busy.style.opacity = building ? (.75 + .25 * Math.sin(t * 8)).toFixed(2) : 0; } };
}
/* tableau Notion : en-têtes + lignes qui apparaissent */
function nTable(m, x, y, cols, rows, rh = 86) {
  const W = cols.reduce((s, c) => s + c[1], 0);
  const vt = T(m, '<span style="margin-right:10px">▦</span>Tableau', x, y - 58, 220, 46, `font:600 26px/1 ${NFONT};color:${NI};border-bottom:3px solid ${NI}`);
  let cx = x; cols.forEach(([n, w]) => { T(m, n, cx + 10, y, w - 14, 52, `font:500 25px/1 ${NFONT};color:${NM};white-space:nowrap`); cx += w; });
  bx(m, x, y + 52, W, 2, `background:${NL}`);
  const R = rows.map((r, i) => { const row = bx(m, x, y + 56 + i * rh, W, rh, `border-bottom:2px solid ${NL}`); let rx = 0;
    r.forEach((cell, j) => { const w = cols[j][1]; if (Array.isArray(cell)) tag(row, cell[0], cell[1], rx + 10, (rh - 40) / 2, 25); else T(row, cell, rx + 10, 0, w - 14, rh, `font:${j ? 400 : 600} 29px/1 ${NFONT};color:${NI};white-space:nowrap;overflow:hidden`); rx += w; });
    return row; });
  return { vt, R };
}

/* ----- 0 — ouverture ----- */
scene('intro', [], introCover);

/* ----- 1 — hook : le résumé du matin D'ABORD ; Notion barrée sur « jamais » ; grand zoom collé à la phrase ----- */
scene('hook', ['Ton matin sans Notion'], (root, m) => {
  const s = S(m, 's0'); const tJ = wt(s, 'jamais'), tM = wt(s, 'matin');
  const hd = titres(root, [['Ton matin sans ' + kc('Notion'), m.start + .05]]);
  /* plan arrière : l'espace Notion, complexe, en cartes de verre inclinées */
  const BK = [['@people', 'CRM clients', -60, 520, -9, 'assets/shots/notion-hero.jpg'], ['@cal', 'Calendrier', 720, 500, 8, 'assets/shots/claude-connector.jpg'], ['@check', 'Projets', -90, 1170, 7, ''], ['@chart', 'Suivi d’activité', 790, 1150, -7, '']];
  const bk = BK.map(([e, n, x, y, r, im], i) => { const real = !!im, w = real ? 420 : 360, h = real ? 250 : 320;
    const c = bx(root, x, y, w, h, `border-radius:40px;z-index:3;transform-origin:50% 50%;overflow:hidden;${GLASS}`); c.dataset.bleed = '';
    if (real) { const g = img(c, im); g.style.cssText += `;position:absolute;left:14px;top:14px;width:${w - 28}px;height:${h - 28}px;object-fit:cover;object-position:0 0;border-radius:28px`; }
    else { const ic = img(c, `assets/emoji/${EJN[e]}.png`); ic.style.cssText += ';position:absolute;left:26px;top:24px;width:46px;height:46px'; bx(c, 86, 36, 170 - i * 10, 22, 'border-radius:11px;background:rgba(27,26,24,.78)');
      [0, 1, 2, 3].forEach(k => bx(c, 26, 104 + k * 52, [300, 250, 280, 200][k], 30, 'border-radius:10px;background:rgba(255,255,255,.9)')); }
    return { c, r, a: m.start + .05 + i * .08 }; });
  /* plan central : la fenêtre de Claude avec le résumé */
  const stage = bx(root, 0, 0, 1080, 1920, 'z-index:6'); stage.dataset.bleed = '';
  const W = bx(stage, 40, 520, 1000, 900, 'z-index:6;background:#FAF9F5;border-radius:30px;box-shadow:0 40px 80px -24px rgba(40,38,34,.34),0 10px 24px -8px rgba(40,38,34,.16);overflow:hidden'); W.dataset.bleed = '';
  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });
  logoAt(top, 'claude', 130, 14, 36); T(top, 'Claude', 176, 0, 200, 64, `font:700 26px/1 ${NFONT};color:#1F1E1D`);
  const ub = bx(W, 360, 100, 610, 90, 'border-radius:26px;background:#EFE9E1'); T(ub, 'Qu’est-ce que j’ai à faire aujourd’hui ?', 24, 0, 570, 90, `font:600 28px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`);
  const ans = bx(W, 30, 230, 940, 620, 'border-radius:24px;background:#fff;box-shadow:0 10px 30px -10px rgba(40,38,34,.18)');
  logoAt(ans, 'claude', 26, 24, 50); T(ans, 'Bonjour ! Voici ta journée :', 92, 20, 800, 60, `font:700 34px/1 ${NFONT};color:#1F1E1D`);
  const LI = [['@check', '3 tâches à finir dans tes projets'], ['@people', 'Relancer Café des Arts'], ['@cal', 'Publier le reel Notion à 18 h'], ['@memo', 'Envoyer le devis à Studio Lumen']];
  const li = LI.map(([e, t], i) => { const r = bx(ans, 30, 112 + i * 118, 880, 100, `border-radius:16px;background:${i % 2 ? '#fff' : '#F5F8FD'}`);
    T(r, e, 14, 0, 60, 100, 'justify-content:center;font:400 38px/1 "Noto Color Emoji",sans-serif'); T(r, t, 90, 0, 780, 100, `font:600 32px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`); return r; });
  /* plan avant : la tuile Notion, qui se barre sur « jamais » */
  const nt = bx(root, 70, 420, 250, 250, 'border-radius:60px;background:#fff;z-index:12;box-shadow:0 40px 60px -20px rgba(40,38,34,.32),0 8px 18px -6px rgba(40,38,34,.16)'); nt.dataset.bleed = ''; logoAt(nt, 'notion', 50, 50, 150);
  const nx = mk(root, 'abs', `<svg viewBox="0 0 100 100" width="100%" height="100%"><line x1="14" y1="86" x2="86" y2="14" stroke="${R22}" stroke-width="9" stroke-linecap="round"/></svg>`); nx.dataset.deco = ''; nx.dataset.bleed = ''; place(nx, 70, 420, 250, 250); nx.style.zIndex = 13;
  const xl = nx.querySelector('line'); xl.setAttribute('stroke-dasharray', 104); xl.setAttribute('stroke-dashoffset', 104);
  ev('thump', m.start + .05, { amp: .7 }); ev('whoosh', m.start + .1, { dur: .5 }); li.forEach((_, i) => ev('pop', m.start + .35 + i * .22, { amp: .4 })); ev('ding', m.start + .35, { f: 1568 }); ev('thump', tJ, { amp: .8 });
  return t => { hd(t);
    bk.forEach(k => { const q = P(t, k.a, .5); put(k.c, { s: .8 + .2 * eoBack(q), op: cl(q * 3), r: k.r + Math.sin(t * 1.3 + k.r) * 1.2, y: (1 - eo(q)) * 70 + Math.sin(t * 1.1 + k.r) * 8 }); });
    /* grand zoom collé à la phrase : la caméra entre dans le résumé */
    const z = 1 + .16 * io(P(t, m.start + .1, Math.max(.8, s.end - m.start - .1))); stage.style.transformOrigin = '540px 880px'; stage.style.transform = `scale(${z.toFixed(4)})`;
    const pw = P(t, m.start - .05, .45); put(W, { y: (1 - eoBack(pw)) * 140, op: cl(pw * 3) });
    li.forEach((r, i) => { const q = P(t, m.start + .35 + i * .22, .3); put(r, { x: (1 - eo(q)) * 60, op: cl(q * 3) }); });
    const pn = P(t, m.start + .05, .45); put(nt, { s: .5 + .5 * eoBack(pn), r: -6 + 2 * Math.sin(t * 2), op: cl(pn * 3) }); put(nx, { s: .5 + .5 * eoBack(pn), r: -6 + 2 * Math.sin(t * 2), op: cl(pn * 3) });
    xl.setAttribute('stroke-dashoffset', (104 * (1 - eo(P(t, tJ - .1, .35)))).toFixed(1)); };
});

/* ----- 4 — le matin : tu demandes à Claude, il lit ton Notion et te résume ta journée ----- */
scene('matin', ['Tu demandes à Claude', 'Ton résumé du matin'], (root, m) => {
  const s1 = S(m, 's1');
  const tD = wt(s1, 'demandes') - .1, tR = wt(s1, 'resume') - .3;
  const hd = titres(root, [['Plus besoin d’ouvrir ' + kc('Notion'), s1.start - .1], ['Ton résumé du ' + kc('matin'), tD - .1]]);
  const W = bx(root, 40, 440, 1000, 1070, 'z-index:6;background:#FAF9F5;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); W.dataset.bleed = '';
  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });
  logoAt(top, 'claude', 130, 14, 36); T(top, 'Claude', 176, 0, 200, 64, `font:700 26px/1 ${NFONT};color:#1F1E1D`);
  /* Notion fermé : icône barrée au départ */
  const off = bx(root, 390, 800, 300, 300, 'border-radius:64px;background:#fff;box-shadow:0 20px 50px rgba(40,38,34,.18)'); logoAt(off, 'notion', 60, 60, 180); off.style.zIndex = 12; off.style.display = 'none';
  const offx = mk(root, 'abs', `<svg viewBox="0 0 100 100" width="100%" height="100%"><line x1="12" y1="88" x2="88" y2="12" stroke="${R22}" stroke-width="10" stroke-linecap="round"/></svg>`); offx.dataset.deco = ''; place(offx, 390, 800, 300, 300); offx.style.zIndex = 13; offx.style.display = 'none';
  const xl = offx.querySelector('line'); xl.setAttribute('stroke-dasharray', 108); xl.setAttribute('stroke-dashoffset', 108);
  /* champ de saisie */
  const inp = bx(W, 30, 930, 940, 110, 'border-radius:26px;background:#fff;border:3px solid #E4DFD8;box-shadow:0 8px 24px rgba(0,0,0,.06)');
  const it = T(inp, '', 30, 0, 760, 104, `font:600 32px/1 ${NFONT};color:#1F1E1D;white-space:nowrap;overflow:hidden`);
  const sb = bx(inp, 846, 14, 76, 76, `border-radius:22px;background:${OR22}`); const si = mk(sb, 'abs', sendIc); si.dataset.deco = ''; place(si, 14, 14, 48, 48);
  const Q = 'Qu’est-ce que j’ai à faire aujourd’hui ?';
  const ub = bx(W, 360, 100, 610, 90, 'border-radius:26px;background:#EFE9E1'); T(ub, Q, 24, 0, 570, 90, `font:600 28px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`);
  const rd = bx(W, 30, 220, 640, 64, 'border-radius:32px;background:#fff;border:2px solid #E9E9E7'); logoAt(rd, 'notion', 16, 12, 40); const rdt = T(rd, 'Lecture de ton Notion…', 70, 0, 560, 60, `font:600 26px/1 ${NFONT};color:${NM};white-space:nowrap`);
  const SRC = [['@people', 'CRM clients'], ['@check', 'Projets'], ['@cal', 'Calendrier'], ['@memo', 'Réunions']];
  const src = SRC.map(([e, n], i) => { const c = bx(W, 30 + i * 238, 300, 226, 54, `border-radius:12px;background:${NS};border:2px solid ${NL}`); T(c, `<span style="margin-right:8px">${e}</span>${n}`, 12, 0, 210, 54, `font:500 22px/1 ${NFONT};color:${NI};white-space:nowrap`); return c; });
  const ans = bx(W, 30, 380, 940, 520, 'border-radius:24px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.08)');
  logoAt(ans, 'claude', 26, 24, 50); T(ans, 'Bonjour ! Voici ta journée :', 92, 20, 800, 60, `font:700 34px/1 ${NFONT};color:#1F1E1D`);
  const LI = [['@check', '3 tâches à finir dans tes projets'], ['@people', 'Relancer Café des Arts'], ['@cal', 'Publier le reel Notion à 18 h'], ['@memo', 'Envoyer le devis à Studio Lumen']];
  const li = LI.map(([e, s], i) => { const r = bx(ans, 30, 110 + i * 98, 880, 86, `border-radius:16px;background:${i % 2 ? '#fff' : '#FAF9F5'}`);
    T(r, e, 14, 0, 60, 86, 'justify-content:center;font:400 36px/1 "Noto Color Emoji",sans-serif'); T(r, s, 90, 0, 780, 86, `font:600 30px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`); return r; });
  const tW = s1.start - .3, tX = s1.start + .1, tT0 = tD, tT1 = tD + 1.1, tS = tT1 + .2, tRd = tS + .3;
  const H = makePixelCursor(root, handPath({ t: tD - .6, x: 900, y: 1450 }, [{ t: tS, x: 40 + 30 + 846 + 38, y: 440 + 930 + 52 }], { t: s1.end, x: 900, y: 1450 }), [tS]);
  ticks(tT0, 11); ev('tick', tS, { f: 2400 }); ev('whoosh', tS + .05, { dur: .35 }); src.forEach((_, i) => ev('pop', tRd + .3 + i * .2, { amp: .35 })); li.forEach((_, i) => ev('pop', tR + .3 + i * .3)); ev('ding', tR + .3, { f: 1568 });
  return t => { hd(t);
    winIn(W, t, tD - .45);
    typeIn(it, t < tS + .1 ? Q : '', t, tT0, tT1); put(sb, { s: 1 - .12 * Math.sin(Math.PI * P(t, tS, .3)) });
    rise(ub, t, tS + .05, 40, .3); const pr = P(t, tRd, .3); rd.style.opacity = cl(pr * 3) * (t < tR + .3 ? 1 : .55); rdt.textContent = t < tR ? 'Lecture de ton Notion…' : 'Ton Notion · lu';
    src.forEach((c, i) => { const q = P(t, tRd + .3 + i * .2, .3); put(c, { s: .6 + .4 * eoBack(q), op: cl(q * 3) * (t > tR + .2 ? .7 : 1) }); c.style.borderColor = t >= tRd + .3 + i * .2 && t < tR ? OR22 : NL; });
    const pa = P(t, tR, .45); put(ans, { y: (1 - eoBack(pa)) * 120, op: cl(pa * 3) }); ans.style.visibility = pa <= 0 ? 'hidden' : 'visible';
    li.forEach((r, i) => { const q = P(t, tR + .3 + i * Math.min(.35, (s1.end - tR - .6) / 4), .3); put(r, { x: (1 - eo(q)) * 60, op: cl(q * 3) }); });
    H.upd(t); };
});

/* ----- 1 — tout gérer dans Notion, et Claude le remplit ----- */
scene('tout', ['Notion à remplir', 'Claude le remplit'], (root, m) => {
  const s2 = S(m, 's2');
  const tC = wt(s2, 'claude') - .15;
  plaque(root);
  const hd = titres(root, [[kc('Notion') + ' à remplir', s2.start - .1], [kc('Claude') + ' le remplit', tC - .1]]);
  const O = orbe(root, 540, 560, 170);
  const W = notionWin(root, 700, 540, [['@home', 'Accueil']]); W.wd.style.zIndex = 6;
  const M = W.mains[0].m;
  const TL = [['@people', 'Clients'], ['@cal', 'Contenus'], ['@check', 'Projets'], ['@chart', 'Chiffres'], ['@memo', 'Réunions'], ['@bulb', 'Idées']];
  const tiles = TL.map(([e, n], i) => { const c = bx(M, 40 + (i % 3) * 232, 172 + Math.floor(i / 3) * 150, 214, 130, `border-radius:16px;background:#fff;border:2px solid ${NL};box-shadow:0 4px 12px rgba(15,15,15,.06)`);
    T(c, e, 18, 10, 60, 56, 'font:400 40px/1 "Noto Color Emoji",sans-serif'); T(c, n, 18, 58, 190, 36, `font:600 28px/1 ${NFONT};color:${NI};white-space:nowrap`);
    const ls = [0, 1].map(k => bx(c, 18, 100 + k * 16, [170, 120][k], 10, 'border-radius:6px;background:#ECEBE8;transform-origin:0 50%')); return { c, ls, a: s2.start + .3 + i * .18 }; });
  const FL = [-140, 0, 140].map(dx => flux(root, 540 + dx * .4, 650, 540 + dx, 700, 3, 12));
  const rc = bx(root, 240, 1262, 600, 255, `border-radius:26px;overflow:hidden;z-index:12;border:3px solid #fff;box-shadow:0 40px 60px -22px rgba(40,38,34,.34),0 8px 18px -6px rgba(40,38,34,.16)`); rc.dataset.bleed = ''; const rci = img(rc, 'assets/shots/claude-desc.jpg'); rci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ev('whoosh', s2.start - .2, { dur: .5 }); tiles.forEach(k => ev('pop', k.a)); ev('pop', tC + .3, { amp: .5 }); ev('ding', tC + .1, { f: 1318 });
  return t => { hd(t); O.upd(t, s2.start - .2, t >= tC ? .5 + .5 * Math.sin((t - tC) * 6) : 0); winIn(W.wd, t, s2.start - .15); W.upd(t, [s2.start - .2], 0, t >= tC);
    tiles.forEach((k, i) => { rise(k.c, t, k.a, 50); k.ls.forEach((l, j) => { l.style.transform = `scaleX(${eo(P(t, tC + .2 + i * .12 + j * .1, .35)).toFixed(3)})`; }); });
    FL.forEach(f => f(t, tC - .1, .9)); const pr = P(t, tC + .3, .5); put(rc, { y: (1 - eoBack(pr)) * 200, s: .92 + .08 * eoBack(pr), r: -2 * eo(pr), op: cl(pr * 3) }); rc.style.visibility = pr <= 0 ? 'hidden' : 'visible'; };
});

/* ----- 2 — six usages : la commande dans Claude, puis la page Notion qui se construit ----- */
const PG = [['@people', 'CRM clients'], ['@cal', 'Calendrier éditorial'], ['@check', 'Projets'], ['@chart', 'Suivi d’activité'], ['@memo', 'Réunion d’équipe'], ['@bulb', 'Banque d’idées']];
const CMD = ['Crée-moi, à partir de mon fichier Excel, ma base de données CRM.', 'Fais-moi un calendrier éditorial pour mes posts de la semaine.', 'Organise mes projets en tableau : à faire, en cours, terminé.',
  'Crée le suivi de mon activité : ventes, devis, chiffres du mois.', 'Résume ma réunion et ajoute les actions à faire.', 'Range toutes mes idées dans une banque d’idées.'];
scene('notion', ['Ton CRM clients', 'Ton calendrier éditorial', 'Tes projets', 'Ton activité', 'Tes réunions', 'Tes idées'], (root, m) => {
  const SS = ['s3', 's4', 's5', 's6', 's7', 's8'].map(id => S(m, id));
  const hd = titres(root, [['Ton ' + kc('CRM') + ' clients', SS[0].start - .1], ['Ton calendrier ' + kc('éditorial'), SS[1].start - .1], ['Tes ' + kc('projets'), SS[2].start - .1],
    ['Ton ' + kc('activité'), SS[3].start - .1], ['Tes ' + kc('réunions'), SS[4].start - .1], ['Tes ' + kc('idées'), SS[5].start - .1]]);
  const CB = claudeBar(root, 40, 430, 1000, 176);
  const W = notionWin(root, 636, 874, PG); W.wd.style.zIndex = 6;
  /* minutage : la commande s'écrit au début de la phrase, envoi, puis la page se crée et se remplit */
  const TM = SS.map((s, i) => { const d = s.end - s.start, ty = Math.min(1.25, Math.max(.7, d * .34)); const a = s.start - (i ? .05 : .15); return { a, ty: a + ty, send: a + ty + .15, cr: a + ty + .35, end: s.end }; });
  const M = W.mains.map(o => o.m), MW = W.MW;
  /* a) CRM clients */
  const crm = nTable(M[0], 24, 236, [['Nom', 228], ['Statut', 160], ['Dernier contact', 206], ['Montant', 130]], [
    ['Studio Lumen', ['Client', 'vert'], 'Aujourd’hui', '1 200 €'], ['Café des Arts', ['À relancer', 'rouge'], '28 nov.', '850 €'], ['Cabinet Roy', ['Prospect', 'bleu'], 'Lundi', '—'],
    ['Boutique Lina', ['En cours', 'jaune'], 'Hier', '2 400 €'], ['Agence Nova', ['Client', 'vert'], '3 déc.', '600 €'], ['Maison Céleste', ['Prospect', 'bleu'], 'Vendredi', '—']], 86);
  /* b) calendrier éditorial : vue semaine */
  T(M[1], '<span style="margin-right:10px">@date</span>Semaine du 15 décembre', 30, 178, 600, 46, `font:600 26px/1 ${NFONT};color:${NI};border-bottom:3px solid ${NI}`);
  const DJ = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'], CW = 138;
  DJ.forEach((d, i) => { const c = bx(M[1], 24 + i * (CW + 7), 240, CW, 550, `border-radius:10px;background:${NS};border:2px solid ${NL}`); T(c, d + ' ' + (15 + i), 12, 8, CW - 20, 40, `font:600 25px/1 ${NFONT};color:${NM}`); });
  const POSTS = [[0, 0, 'Carrousel : outils IA', 'LinkedIn', 'bleu'], [1, 0, 'Reel Notion', 'Instagram', 'rose'], [1, 1, 'Story sondage', 'Instagram', 'rose'], [2, 0, 'Tuto Claude', 'TikTok', 'gris'],
    [3, 0, 'Newsletter', 'E-mail', 'jaune'], [3, 1, 'Étude de cas', 'LinkedIn', 'bleu'], [4, 0, 'Coulisses', 'Instagram', 'rose']];
  const cal = POSTS.map(([d, k, ti, rs, c]) => { const e = bx(M[1], 24 + d * (CW + 7) + 7, 296 + k * 246, CW - 14, 232, 'border-radius:10px;background:#fff;box-shadow:0 3px 10px rgba(15,15,15,.12);border:1px solid #E3E2E0');
    T(e, ti, 10, 10, CW - 30, 140, `align-items:flex-start;font:600 25px/1.2 ${NFONT};color:${NI};white-space:normal`); tag(e, rs, c, 10, 172, 19); return e; });
  /* c) projets : kanban */
  T(M[2], '<span style="margin-right:10px">▤</span>Tableau', 30, 178, 220, 46, `font:600 26px/1 ${NFONT};color:${NI};border-bottom:3px solid ${NI}`);
  const KC = [['À faire', 'gris'], ['En cours', 'bleu'], ['Terminé', 'vert']], KW = 226;
  KC.forEach(([n, c], i) => { bx(M[2], 24 + i * (KW + 14), 240, KW, 550, `border-radius:12px;background:${NS}`); tag(M[2], n, c, 36 + i * (KW + 14), 254, 25); });
  const KB = [[0, 0, 'Refonte du site'], [0, 1, 'Devis Studio Lumen'], [0, 2, 'Photos produits'], [1, 0, 'Lancement newsletter'], [1, 1, 'Formation Claude'], [2, 0, 'Logo validé'], [2, 1, 'Site en ligne']];
  const kan = KB.map(([c, k, ti]) => { const e = bx(M[2], 24 + c * (KW + 14) + 10, 312 + k * 156, KW - 20, 140, 'border-radius:10px;background:#fff;box-shadow:0 3px 10px rgba(15,15,15,.12)');
    T(e, ti, 14, 0, KW - 40, 140, `font:600 27px/1.2 ${NFONT};color:${NI};white-space:normal`); return e; });
  /* d) suivi d'activité : chiffres du mois + barres */
  const KP = [['Ventes', '12', G22], ['Devis envoyés', '8', VI22], ['Chiffre du mois', '4 800 €', OR22]];
  const kpi = KP.map(([n, v, c], i) => { const e = bx(M[3], 24 + i * 236, 190, 222, 180, `border-radius:14px;background:#fff;border:2px solid ${NL};box-shadow:0 4px 12px rgba(15,15,15,.06)`);
    T(e, n, 18, 16, 200, 36, `font:500 25px/1 ${NFONT};color:${NM};white-space:nowrap`); const vv = T(e, v, 18, 62, 190, 80, `font:700 ${v.length > 4 ? 44 : 64}px/1 ${NFONT};color:${c};white-space:nowrap`); return e; });
  T(M[3], 'Ventes par semaine', 30, 410, 500, 44, `font:600 30px/1 ${NFONT};color:${NI}`);
  const BV = [2, 3, 4, 3], bars = BV.map((v, i) => { const b = bx(M[3], 60 + i * 170, 740 - v * 70, 120, v * 70, `border-radius:10px 10px 0 0;background:${i === 2 ? G22 : '#BFE3CF'};transform-origin:50% 100%`);
    T(M[3], 'S' + (i + 1), 60 + i * 170, 752, 120, 40, `justify-content:center;font:600 26px/1 ${NFONT};color:${NM}`); return b; });
  /* e) notes de réunion : résumé + actions qui se cochent */
  T(M[4], 'Lundi · 4 participants', 52, 172, 500, 36, `font:500 25px/1 ${NFONT};color:${NM}`);
  T(M[4], 'Résumé', 52, 226, 400, 50, `font:700 38px/1 ${NFONT};color:${NI}`);
  const RS = ['Le lancement de la newsletter est validé.', 'Deux devis à finaliser cette semaine.', 'Le reel Notion part vendredi.'];
  const res = RS.map((s, i) => T(M[4], '•&nbsp;&nbsp;' + s, 56, 290 + i * 64, MW - 80, 58, `font:400 29px/1 ${NFONT};color:${NI};white-space:nowrap;overflow:hidden`));
  T(M[4], 'Actions', 52, 500, 400, 50, `font:700 38px/1 ${NFONT};color:${NI}`);
  const AC = [['Envoyer le devis', 'Sarah', 'violet'], ['Préparer le post', 'Tom', 'orange'], ['Relancer Café des Arts', 'Moi', 'bleu']];
  const act = AC.map(([s, p, c], i) => { const r = bx(M[4], 52, 566 + i * 76, MW - 80, 66, '');
    const bxc = bx(r, 0, 14, 34, 34, `border-radius:6px;border:3px solid ${NI};background:#fff`); const ck = mk(bxc, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'); ck.dataset.deco = ''; place(ck, -3, -3, 34, 34);
    const lb = T(r, s, 52, 0, 440, 66, `font:400 29px/1 ${NFONT};color:${NI};white-space:nowrap`); tag(r, '@' + p, c, 520, 14, 24); return { r, bxc, ck, lb }; });
  /* f) banque d'idées : galerie */
  T(M[5], '<span style="margin-right:10px">▦</span>Galerie', 30, 178, 220, 46, `font:600 26px/1 ${NFONT};color:${NI};border-bottom:3px solid ${NI}`);
  const ID = [['@film', 'Reel : 3 erreurs avec l’IA', 'Reel', 'rose', '#F5E0E9'], ['@pen', 'Article : Notion ou Trello ?', 'Article', 'bleu', '#D3E5EF'], ['@puzzle', 'Carrousel : mes prompts', 'Carrousel', 'violet', '#E8DEEE'],
    ['@cap', 'Atelier pour les clients', 'Offre', 'vert', '#DBEDDB'], ['@mail', 'Newsletter de janvier', 'E-mail', 'jaune', '#FDECC8'], ['@mic', 'Podcast avec un invité', 'Audio', 'orange', '#FADEC9']];
  const gal = ID.map(([e, s, tg, c, bg], i) => { const g = bx(M[5], 24 + (i % 3) * 236, 240 + Math.floor(i / 3) * 280, 224, 264, `border-radius:12px;background:#fff;border:2px solid ${NL};box-shadow:0 4px 12px rgba(15,15,15,.08);overflow:hidden`);
    const cv = bx(g, 0, 0, 224, 100, `background:${bg}`); T(cv, e, 0, 0, 224, 100, 'justify-content:center;font:400 48px/1 "Noto Color Emoji",sans-serif');
    T(g, s, 14, 110, 200, 96, `align-items:flex-start;font:600 26px/1.2 ${NFONT};color:${NI};white-space:normal`); tag(g, tg, c, 14, 212, 20); return g; });
  /* main : clic sur « envoyer » à chaque commande, puis elle montre la page */
  const SX = CB.sendXY;
  const HP = [{ t: SS[0].start - .2, x: 900, y: 1420 }];
  const POINT = [[W.X + 300, W.Y + 400], [W.X + 380, W.Y + 520], [W.X + 400, W.Y + 450], [W.X + 560, W.Y + 280], [W.X + 80, W.Y + 600], [W.X + 400, W.Y + 380]];
  TM.forEach((k, i) => { HP.push({ t: k.send - .4, x: SX[0], y: SX[1] }); HP.push({ t: k.send + .2, x: SX[0], y: SX[1] }); HP.push({ t: Math.min(k.send + 1.1, k.end - .1), x: POINT[i][0], y: POINT[i][1] }); });
  const hand = makePixelCursor(root, HP, TM.map(k => k.send));
  TM.forEach((k, i) => { ticks(k.a + .05, Math.round((k.ty - k.a) / .1)); ev('tick', k.send, { f: 2400 }); ev('whoosh', k.send + .05, { dur: .35 }); ev('pop', k.cr + .05); });
  crm.R.forEach((r, j) => ev('pop', TM[0].cr + .4 + j * .3, { amp: .3 })); cal.forEach((e, j) => ev('pop', TM[1].cr + .3 + j * .22, { amp: .3 }));
  const created = TM.map(k => k.cr);
  return t => { hd(t); winIn(W.wd, t, SS[0].start - .35); put(CB.c, {});
    let k = -1; TM.forEach((x, i) => { if (t >= x.a) k = i; });
    const cur = TM[Math.max(0, k)];
    /* champ de Claude : en grand pendant la frappe, puis il se pose */
    const pin = P(t, SS[0].start - .35, .45); const zoom = k >= 0 && t < cur.send + .1 ? 1.06 : 1;
    put(CB.c, { y: (1 - eoBack(pin)) * -120, s: zoom * (.9 + .1 * eoBack(pin)), op: cl(pin * 3) });
    const typing = k >= 0 && t >= cur.a && t < cur.send + .1; CB.glow.style.opacity = typing ? (.75 + .25 * Math.sin(t * 9)).toFixed(2) : 0; put(CB.glow, { s: zoom });
    if (k >= 0) typeIn(CB.tx, CMD[k], t, cur.a, cur.ty); CB.att.style.visibility = k === 0 ? 'visible' : 'hidden'; put(CB.att, { op: k === 0 ? cl(P(t, cur.a, .3) * 3) : 0 });
    const sp = k >= 0 ? P(t, cur.send, .3) : 0; put(CB.sb, { s: 1 - .12 * Math.sin(Math.PI * sp) });
    let shown = -1; created.forEach((c, i) => { if (t >= c) shown = i; });
    W.upd(t, created, shown, shown >= 0 && t < TM[shown].cr + 1.6);
    /* contenus qui se construisent */
    const c0 = TM[0].cr; crm.vt.style.opacity = cl(P(t, c0 + .1, .3) * 3); crm.R.forEach((r, j) => rise(r, t, c0 + .4 + j * Math.min(.3, (TM[0].end - c0 - .6) / 6), 30, .3));
    cal.forEach((e, j) => { const q = P(t, TM[1].cr + .3 + j * Math.min(.22, (TM[1].end - TM[1].cr - .5) / 7), .35); put(e, { s: .4 + .6 * eoBack(q), op: cl(q * 3) }); e.style.visibility = q <= 0 ? 'hidden' : 'visible'; });
    const c2 = TM[2].cr, mv = P(t, c2 + 1.2, .6); kan.forEach((e, j) => { rise(e, t, c2 + .2 + j * .15, 40, .3); if (j === 3) put(e, { x: eo(mv) * (KW + 14), y: eo(mv) * 312 + Math.sin(Math.PI * mv) * -60, r: 4 * Math.sin(Math.PI * mv) }); });
    const c3 = TM[3].cr; kpi.forEach((e, j) => rise(e, t, c3 + .2 + j * .2, 50)); bars.forEach((b, j) => { b.style.transform = `scaleY(${eoBack(P(t, c3 + .8 + j * .15, .4)).toFixed(3)})`; });
    const c4 = TM[4].cr; res.forEach((r, j) => { const q = P(t, c4 + .2 + j * .25, .3); r.style.opacity = cl(q * 3); put(r, { x: (1 - eo(q)) * 30 }); });
    act.forEach((a, j) => { const q = P(t, c4 + .9 + j * .2, .3); a.r.style.opacity = cl(q * 3); const d = P(t, TM[4].end - .9 + j * .2, .2); a.bxc.style.background = d > .5 ? G22 : '#fff'; a.bxc.style.borderColor = d > .5 ? G22 : NI; a.ck.style.opacity = d > .5 ? 1 : 0; a.lb.style.textDecoration = d > .5 ? 'line-through' : 'none'; a.lb.style.color = d > .5 ? NM : NI; });
    const c5 = TM[5].cr; gal.forEach((g, j) => { const q = P(t, c5 + .2 + j * .16, .35); put(g, { s: .5 + .5 * eoBack(q), op: cl(q * 3), y: (1 - eo(q)) * 40 }); g.style.visibility = q <= 0 ? 'hidden' : 'visible'; });
    hand.upd(t); };
});

/* ----- 3 — connexion : vraie page du connecteur Notion (Claude Marketplace) › « Ajouter à Claude » › autoriser l'accès ----- */
scene('connexion', ['Connecte Notion', 'Tu autorises l’accès'], (root, m) => {
  const s9 = S(m, 's9');
  const tA = wt(s9, 'connecteur') - .15, tAu = wt(s9, 'autorises') - .2;
  const hd = titres(root, [['Connecte ' + kc('Notion'), s9.start - .1], ['Tu ' + kc('autorises') + ' l’accès', tAu - .1]]);
  plaque(root, 14, 414, 1052, 1122);
  const W = bx(root, 40, 440, 1000, 1070, 'z-index:6;background:#FAF9F5;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); W.dataset.bleed = '';
  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });
  const pg = img(W, 'assets/shots/claude-connector.jpg'); pg.style.cssText += ';position:absolute;left:0;top:64px;width:1000px;height:570px';
  const BTN = [280, 64 + 438, 136, 30];   /* bouton « Ajouter à Claude » dans la capture */
  const okc = bx(W, BTN[0] - 4, BTN[1] - 8, BTN[2] + 90, BTN[3] + 16, `border-radius:12px;background:${G22}`); T(okc, 'Connecté ✓', 0, 0, BTN[2] + 90, BTN[3] + 16, `justify-content:center;font:700 26px/1 ${NFONT};color:#fff`);
  const ST = ['Ajouter à Claude', 'Autoriser l’accès', 'Notion connecté'];
  const st = ST.map((s, i) => { const r = bx(W, 40, 690 + i * 112, 920, 92, `border-radius:20px;background:#fff;border:2px solid #ECE7E0`); const n = bx(r, 22, 20, 52, 52, `border-radius:50%;background:#CFE3FB`); T(n, String(i + 1), 0, 0, 52, 52, `justify-content:center;font:800 28px/1 ${NFONT};color:#1B1A18`);
    T(r, s, 100, 0, 760, 92, `font:700 34px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`); return { r, n }; });
  /* fenêtre d'autorisation */
  const MO = bx(root, 110, 700, 860, 700, 'border-radius:30px;background:#fff;box-shadow:0 30px 90px rgba(40,38,34,.4);border:2px solid #E9E9E7'); MO.style.zIndex = 20;
  const ml = bx(MO, 330, 40, 200, 100, ''); logoAt(ml, 'claude', 0, 10, 80); T(ml, '⇄', 80, 0, 40, 100, `justify-content:center;font:700 36px/1 ${NFONT};color:${NM}`); logoAt(ml, 'notion', 120, 10, 80);
  T(MO, 'Claude souhaite accéder à ton espace Notion', 40, 170, 780, 110, `justify-content:center;text-align:center;font:700 38px/1.2 ${NFONT};color:${NI};white-space:normal`);
  const PR = ['Lire tes pages et tes bases', 'Créer et modifier des pages', 'Rechercher dans ton espace'];
  PR.forEach((s, i) => { const r = bx(MO, 70, 310 + i * 70, 720, 60, ''); const c = bx(r, 0, 12, 36, 36, `border-radius:50%;background:${G22}`); const ck = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'); ck.dataset.deco = ''; place(ck, 2, 2, 32, 32);
    T(r, s, 56, 0, 650, 60, `font:500 28px/1 ${NFONT};color:${NI};white-space:nowrap`); });
  const dim = bx(root, 40, 440, 1000, 1070, 'border-radius:30px;background:rgba(27,26,24,.30)'); dim.style.zIndex = 19;
  const ok = bx(MO, 230, 560, 400, 90, 'border-radius:16px;background:#2383E2;box-shadow:0 10px 26px rgba(40,38,34,.28)'); T(ok, 'Autoriser l’accès', 0, 0, 400, 90, `justify-content:center;font:700 32px/1 ${NFONT};color:#fff`);
  const c1 = Math.max(s9.start + .55, tA + .1), tMo = c1 + .3, c3 = Math.max(tAu + .15, tMo + .85), tOk = c3 + .25;
  const H = makePixelCursor(root, handPath({ t: s9.start, x: 900, y: 1450 }, [{ t: c1, x: 40 + BTN[0] + 68, y: 440 + BTN[1] + 15 }, { t: c3, x: 110 + 430, y: 700 + 605 }], { t: s9.end, x: 860, y: 1440 }), [c1, c3]);
  ev('whoosh', s9.start - .2, { dur: .4 }); [c1, c3].forEach(c => ev('tick', c, { f: 2400 })); ev('whoosh', tMo, { dur: .35 }); ev('ding', tOk + .1, { f: 1568 }); ev('ding', tOk + .35, { f: 2093 });
  return t => { hd(t); winIn(W, t, s9.start - .3);
    rise(st[0].r, t, s9.start + .1, 40, .35); rise(st[1].r, t, c1 + .2, 40, .35); rise(st[2].r, t, tOk, 40, .35);
    st.forEach((o, i) => { const on = (i === 0 && t >= c1) || (i === 1 && t >= c3) || (i === 2 && t >= tOk); o.n.style.background = on ? '#CBEBDC' : '#CFE3FB'; });
    const done = t >= tOk; put(okc, { s: done ? 1 + .06 * Math.sin(Math.PI * P(t, tOk, .4)) : 1 }); okc.style.opacity = cl(P(t, tOk, .25) * 3);
    const pm = P(t, tMo, .45), pc = P(t, tOk, .2); put(MO, { y: (1 - eoBack(pm)) * 260 + eo(pc) * 120, s: (.9 + .1 * eoBack(pm)) * (1 - .1 * eo(pc)), op: cl(pm * 3) * (1 - pc) }); MO.style.visibility = pm <= 0 || pc >= 1 ? 'hidden' : 'visible'; dim.style.opacity = (cl(pm * 2) * (1 - pc)).toFixed(3);
    put(ok, { s: 1 - .1 * Math.sin(Math.PI * P(t, c3, .3)) });
    H.upd(t); };
});

/* ----- 5 — ton second cerveau : Notion au centre, Claude branché, les 6 pages en orbite ; simple, visuel, gratuit ----- */
scene('cerveau', ['Ton second cerveau', 'Simple', 'Visuel', 'Gratuit'], (root, m) => {
  const s11 = S(m, 's11');
  const hd = titres(root, [['Ton second ' + kc('cerveau'), s11.start - .1]]);
  const S0 = svgLayer(root, 2);
  const NX = 540, NY = 900, ND = 230;
  const nt = bx(root, NX - ND / 2, NY - ND / 2, ND, ND, 'border-radius:56px;background:#fff;box-shadow:0 24px 60px rgba(40,38,34,.22)'); logoAt(nt, 'notion', 40, 40, 150); nt.style.zIndex = 9;
  const O = orbe(root, 830, 620, 150);
  const lk = flux(root, 760, 680, 620, 820, 4, 10);
  const OP = [[70, 470], [70, 870], [70, 1250], [690, 1250], [690, 870], [690, 470]].map(([x, y], i) => [x + (i < 3 ? 0 : 0), y]);
  const PGS = [['@people', 'CRM clients'], ['@cal', 'Calendrier'], ['@check', 'Projets'], ['@chart', 'Suivi'], ['@memo', 'Réunions'], ['@bulb', 'Idées']];
  const ch = PGS.map(([e, n], i) => { const [x, y] = [[60, 470], [60, 800], [60, 1120], [700, 1120], [700, 860], [390, 1200]][i];
    const c = bx(root, x, y, 320, 100, 'border-radius:24px;background:#fff;box-shadow:0 14px 34px rgba(40,38,34,.14)'); c.style.zIndex = 6;
    T(c, `<span style="margin-right:14px;font-family:'Noto Color Emoji',sans-serif">${e}</span>${n}`, 24, 0, 290, 100, `font:700 32px/1 ${NFONT};color:${NI};white-space:nowrap`);
    const ex = x + 160, ey = y + 50; const ln = sline(S0, NX, NY, ex, ey, 'rgba(127,178,245,.55)', 8); const L = Math.hypot(ex - NX, ey - NY); ln.setAttribute('stroke-dasharray', L); ln.setAttribute('stroke-dashoffset', L);
    const fl = flux(root, NX + (ex - NX) * .32, NY + (ey - NY) * .32, ex - (ex - NX) * .2, ey - (ey - NY) * .2, 2, 5); return { c, ln, L, fl, a: s11.start + .2 + i * .14 }; });
  const PL = [['Simple', 'simple', '#CFE3FB'], ['Visuel', 'visuel', '#DDD3F5'], ['Gratuit', 'gratuit', '#CBEBDC']];
  const pills = PL.map(([n, w, c], i) => { const p = bx(root, 60 + i * 290, 1370, 270, 100, `border-radius:50px;background:${c};border:3px solid #fff;box-shadow:0 22px 34px -14px rgba(40,38,34,.30)`); p.style.zIndex = 12;
    T(p, '✓&nbsp;&nbsp;' + n, 0, 0, 270, 100, 'justify-content:center;font:900 40px/1 var(--font);color:#1B1A18;white-space:nowrap'); return { p, a: wt(s11, w) - .1 }; });
  const tG = wt(s11, 'gratuit') - .25;
  const hc = bx(root, 150, 820, 780, 427, `border-radius:34px;overflow:hidden;z-index:14;border:3px solid #fff;box-shadow:0 50px 70px -24px rgba(40,38,34,.38),0 10px 22px -8px rgba(40,38,34,.18)`); hc.dataset.bleed = ''; const hci = img(hc, 'assets/shots/notion-hero.jpg'); hci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ev('thump', tG, { amp: .5 }); ev('whoosh', tG, { dur: .4 });
  ev('whoosh', s11.start - .2, { dur: .5 }); ch.forEach(k => ev('pop', k.a)); pills.forEach(p => ev('ding', p.a + .1, { f: 1568 }));
  return t => { hd(t);
    const pn = P(t, s11.start - .25, .5); put(nt, { s: (.4 + .6 * eoBack(pn)) * (1 + .03 * Math.sin(t * 2)), op: cl(pn * 3) });
    O.upd(t, s11.start - .1); lk(t, s11.start + .2, .9);
    ch.forEach((k, i) => { rise(k.c, t, k.a, 70); k.ln.setAttribute('stroke-dashoffset', (k.L * (1 - eo(P(t, k.a, .4)))).toFixed(1)); k.fl(t, k.a + .3, .7); });
    const ph = P(t, tG, .5); put(hc, { y: (1 - eoBack(ph)) * 260, s: .9 + .1 * eoBack(ph), r: 2 * eo(ph), op: cl(ph * 3) }); hc.style.visibility = ph <= 0 ? 'hidden' : 'visible';
    pills.forEach(p => { const q = P(t, p.a, .4); put(p.p, { s: .3 + .7 * eoBack(q), op: cl(q * 3), y: (1 - eo(q)) * 40 }); p.p.style.visibility = q <= 0 ? 'hidden' : 'visible'; }); };
});

/* ----- 7 — appel : « Commente « Notion » » (court, sans promesse de livrable) ----- */
scene('cta', ['Commente « Notion »', 'Notion'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">Notion</span> »', a: k1.start - .1 }], 40, LAB_Y, 1000, LAB_H);
  root.querySelectorAll('.lbl').forEach(e => e.style.setProperty('color', '#1B1A18', 'important'));
  plaque(root, 14, 440, 1052, 760);
  const row = ['notion', 'claude'].map((k, i) => badge(root, k, 380 + i * 200, 520, 130));
  row.forEach(b => { b.style.zIndex = 6; });
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 800, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 40px 60px -24px rgba(40,38,34,.32);z-index:6';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#CFE3FB';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#1B1A18;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#7FB2F5;padding:28px';
  const WORD = 'Notion', typeAt = wt(k1, 'commente') + .25, ST = .1, tSend = typeAt + WORD.length * ST + .15;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 });
  return t => { lab(t);
    row.forEach((b, i) => { const p = P(t, m.start + .2 + i * .1, .45); put(b, { y: (1 - eoBack(p)) * 80 + Math.sin(t * 1.6 + i) * 5 * p, op: cl(p * 3) }); });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#7FB2F5'; };
});
