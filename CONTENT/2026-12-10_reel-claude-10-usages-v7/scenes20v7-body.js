/* ===== reel n°20 v2 « 10 choses que Claude fait à ta place » (liste de Hari, 30/11/2026 ; retours v2 de Hari).
   Interface claude.ai reconstituée au plus près (fond crème, bulle utilisateur, réponse en police à empattements, champ « Répondre à Claude… »),
   signalée « Reconstitution ». Pour chaque usage : la ligne « À connecter » avec les vrais logos des outils.
   Vraies images : photos Unsplash (matin 0lKTASWm_UQ, notes ftQrm7D1Rw0, carton 4SOWP1p8n0I, smartphones H8-mb0OBx6s, Lisbonne WXN9I67zIcc),
   carrousels Reflex IA, site reflex-ia.com (capture du 28/11). Relevé, lettre, tableau, applis : exemples. ===== */
OUV.pillY = 2150;
const C10 = { u1: '#3B8BD4', u2: '#6C5CE7', u3: '#19A974', u4: '#E5383B', u5: '#E5A800', u6: '#E84393', u7: '#0B8F8C', u8: '#6C5CE7', u9: '#D97757', u10: '#3B8BD4' };
Object.assign(ORIG, {
  u1: ['#EAF1FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'], u2: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'],
  u3: ['#EAF7F1', 'rgba(25,169,116,.14)', 'rgba(59,139,212,.08)'], u4: ['#FBF1ED', 'rgba(229,56,59,.12)', 'rgba(255,193,7,.12)'],
  u5: ['#FFF8E1', 'rgba(229,168,0,.16)', 'rgba(59,139,212,.08)'], u6: ['#FCEFF6', 'rgba(232,67,147,.13)', 'rgba(108,92,231,.07)'],
  u7: ['#E6F6F6', 'rgba(11,143,140,.15)', 'rgba(108,92,231,.07)'], u8: ['#F1EFFD', 'rgba(108,92,231,.14)', 'rgba(229,56,100,.07)'],
  u9: ['#FDF1EA', 'rgba(217,119,87,.16)', 'rgba(255,193,7,.10)'], u10: ['#EAF1FB', 'rgba(59,139,212,.14)', 'rgba(108,92,231,.07)'] });
const OK_G = '#19A974', RED = '#E5383B', ORANGE = '#D97757';
const CROSS = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M13 13l22 22M35 13L13 35" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></svg>';
const PDFI = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M10 4h20l10 10v30H10z" fill="#E5383B"/><path d="M30 4v10h10" fill="#F59A9C"/><text x="25" y="35" text-anchor="middle" font-family="Arial" font-weight="900" font-size="11" fill="#fff">PDF</text></svg>';
const LAW = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 6v34M12 40h24M10 14h28M10 14l-6 14h12zM38 14l-6 14h12z" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const chip = (parent, x, y, w, h, text, fs = 30, bg = '#fff', bd = '#E4E2EE') => { const r = mk(parent, 'abs', null); r.dataset.deco = ''; place(r, x, y, w, h);
  r.style.cssText += `;border-radius:${h / 2.6}px;background:${bg};border:3px solid ${bd};box-shadow:0 12px 30px rgba(20,15,50,.14)`;
  ui(r, text, 26, 0, w - 52, h, `font:900 ${fs}px/1.05 var(--font);white-space:nowrap`); return r; };
const tickBadge = (parent, x, y, d = 52, bad = false) => { const e = mk(parent, 'abs', bad ? CROSS : ICON.check()); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:${bad ? RED : OK_G};padding:${d * (bad ? .24 : .16)}px`; return e; };
const show = (e, t, a) => { e.style.visibility = t < a - .05 ? 'hidden' : 'visible'; };
const app = (e, t, a, dy = 26) => { const p = P(t, a, .3); e.style.opacity = cl(p * 3); e.style.transform = `translateY(${(1 - eo(p)) * dy}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ---------- interface claude.ai (reconstitution fidèle) ---------- */
const SERIF = "'Bitstream Charter','Charter','Caladea',Georgia,serif";
const CA = { bg: '#FAF9F5', user: '#F0EEE6', ink: '#141413', mut: '#73726C', line: '#E5E2D8', acc: '#D97757' };
const IC = {
  side: '<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="none" stroke="#3D3D3A" stroke-width="1.7"/><path d="M9.5 4.5v15" stroke="#3D3D3A" stroke-width="1.7"/></svg>',
  neu: '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 5v14M5 12h14" stroke="#3D3D3A" stroke-width="1.8" stroke-linecap="round"/></svg>',
  tune: '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M4 8h9M17 8h3M4 16h3M11 16h9" stroke="#3D3D3A" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="8" r="2.2" fill="none" stroke="#3D3D3A" stroke-width="1.8"/><circle cx="9" cy="16" r="2.2" fill="none" stroke="#3D3D3A" stroke-width="1.8"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 18.5V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  clock: '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="8.5" fill="none" stroke="#D97757" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="#D97757" stroke-width="2" stroke-linecap="round"/></svg>',
  globe: '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="8.5" fill="none" stroke="#3D3D3A" stroke-width="1.8"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17" fill="none" stroke="#3D3D3A" stroke-width="1.6"/></svg>'
};
const icon = (parent, svg, x, y, d) => { const e = mk(parent, 'abs', svg); e.dataset.deco = ''; place(e, x, y, d, d); return e; };
SAFE.wide = true;
const WY = 452, WH = 940, CW = 1000;   /* v3 (Hari : « plus grand ») : fenêtre pleine largeur x 40 → 1040, de 452 à 1392 ; dessous, la carte « Comment » */
function cai(root, title, noInput = false, wy = WY, wh = WH) {
  const W = win(root, 40, wy, CW, wh, ['claude.ai'], 'Reconstitution'); const v = W.view; v.style.background = CA.bg; const VH = wh - 70;
  icon(v, IC.side, 26, 18, 44); icon(v, IC.neu, CW - 26 - 44, 18, 44);
  ui(v, title, 120, 10, CW - 240, 64, 'justify-content:center;font:600 30px/1 var(--font);color:#3D3D3A;white-space:nowrap');
  const hr = mk(v, 'abs', null); hr.dataset.deco = ''; place(hr, 0, 82, CW, 2); hr.style.background = CA.line;
  const C = { W, v, VH };
  if (noInput) return C;
  const IW = CW - 44, ib = mk(v, 'abs', null); ib.dataset.deco = ''; place(ib, 22, VH - 20 - 128, IW, 128); ib.style.cssText += `;border-radius:28px;background:#fff;border:2px solid ${CA.line};box-shadow:0 8px 22px rgba(60,50,30,.07)`;
  C.inp = ui(ib, '', 26, 8, IW - 52, 58, `font:500 31px/1 var(--font);color:${CA.ink};white-space:nowrap;overflow:hidden`);
  const pb = icon(ib, IC.neu, 20, 70, 44); pb.style.cssText += `;border:2px solid ${CA.line};border-radius:12px;padding:8px`;
  const tb = icon(ib, IC.tune, 76, 70, 44); tb.style.cssText += `;border:2px solid ${CA.line};border-radius:12px;padding:8px`;
  ui(ib, 'Opus 5.5', IW - 22 - 56 - 18 - 170, 70, 170, 44, `justify-content:flex-end;font:500 25px/1 var(--font);color:${CA.mut};white-space:nowrap`);
  C.sb = icon(ib, IC.up, IW - 22 - 56, 64, 56); C.sb.style.cssText += `;border-radius:14px;background:${CA.acc};padding:12px`;
  return C;
}
/* saisie dans le champ : plusieurs messages possibles [[texte, début, fin], …] ; envoyé à fin + 0,2 s */
const PH = 'Répondre à Claude…';
function caType(C, msgs, t) {
  const cur = msgs.find(([, a, b]) => t >= a && t < b + .22);
  if (!cur) { C.inp.textContent = PH; C.inp.style.color = '#9B998F'; }
  else { typeIn(C.inp, cur[0], t, cur[1], cur[2]); if (!C.inp.textContent) { C.inp.textContent = PH; C.inp.style.color = '#9B998F'; } else C.inp.style.color = CA.ink; }
  let s = 1; msgs.forEach(([, , b]) => { const p = P(t, b + .04, .22); s *= 1 - .16 * Math.sin(Math.PI * p); }); C.sb.style.transform = `scale(${s})`; C.sb.style.opacity = cur ? 1 : .45;
}
const sendEv = msgs => msgs.forEach(([, a, b]) => { ticks(a, Math.max(3, Math.min(10, Math.ceil((b - a) / .1))), 2500); ev('pop', b + .12, { amp: .45 }); ev('whoosh', b + .14, { dur: .25, amp: .3 }); });
const uMsg = (C, text, y, w) => ui(C.v, text, CW - 24 - w, y, w, 72, `justify-content:flex-start;padding:0 24px;border-radius:22px;background:${CA.user};font:500 30px/1.2 var(--font);color:${CA.ink};white-space:nowrap`);
const cText = (C, y, h, w = CW - 60, fs = 31) => ui(C.v, '', 30, y, w, h, `align-items:flex-start;display:block;font:400 ${fs}px/1.42 ${SERIF};color:${CA.ink};letter-spacing:0`);
const spark = (C, x, y) => logoAt(C.v, 'claude', x, y, 44);
const sparkUpd = (e, t, a, b) => { e.style.opacity = t >= a - .05 ? 1 : 0; const on = t >= a && t < b; e.style.transform = `rotate(${on ? t * 260 : 0}deg) scale(${on ? 1 + .1 * Math.sin(t * 9) : 1})`; };
function fileCard(parent, x, y, w, title, sub, svg = PDFI, h = 104) {
  const c = mk(parent, 'abs', null); c.dataset.deco = ''; place(c, x, y, w, h); c.style.cssText += `;border-radius:18px;background:#fff;border:2px solid ${CA.line};box-shadow:0 6px 16px rgba(60,50,30,.06)`;
  const d = h - 32, ib = mk(c, 'abs', svg); ib.dataset.deco = ''; place(ib, 16, 16, d, d); ib.style.cssText += `;border-radius:12px;background:${CA.user};padding:${d * .16}px`;
  const tx = 16 + d + 18;
  if (!sub) { ui(c, title, tx, 0, w - tx - 16, h, `font:700 28px/1 var(--font);color:${CA.ink};white-space:nowrap`); return { c }; }
  ui(c, title, tx, h / 2 - 40, w - tx - 16, 44, `font:700 28px/1 var(--font);color:${CA.ink};white-space:nowrap`);
  const s = ui(c, sub, tx, h / 2 + 4, w - tx - 16, 36, `font:500 24px/1 var(--font);color:${CA.mut};white-space:nowrap`); return { c, s };
}
/* carte « Outils » (v3, Hari : gros logos des outils + comment faire, à l'écran) : en bas, au-dessus des sous-titres */
const HOW = {
  u1: [[['gmail', 'Gmail'], ['gcal', 'Agenda']], 'Gmail et Agenda : Claude lit tes mails et tes rendez-vous, pour ne rien rater.'],
  u2: [[['claude', 'Claude']], 'Claude : il lit tes éléments bruts et crée le PDF ou le Word, pour gagner des heures.'],
  u3: [[['claude', 'Claude'], ['gmail', 'Gmail']], 'Claude lit tes relevés, Gmail prépare les mails de résiliation, pour économiser.'],
  u4: [[['claude', 'Claude'], ['gmail', 'Gmail']], 'Claude rédige avec la loi, Gmail envoie la réclamation, pour faire valoir tes droits.'],
  u5: [[['claude', 'Web']], 'Recherche web : Claude compare prix, garanties et avis, pour choisir le meilleur prix.'],
  u6: [[['claude', 'Claude Code']], 'Claude Code : il écrit tes posts et crée les carrousels, pour tenir un mois de contenu.'],
  u7: [[['claude', 'Claude Code'], ['github', 'GitHub'], ['cloudflare', 'Cloudflare']], 'Claude Code crée le site, GitHub le garde, Cloudflare le met en ligne.'],
  u8: [[['claude', 'Claude']], 'Claude : il code l\'appli devant toi et la publie en un lien, pour un outil sur mesure.'],
  u9: [[['claude', 'Web']], 'Recherche web : Claude trouve billets, hôtel et visites, pour un voyage prêt à partir.'],
  u10: [[['gmail', 'Gmail'], ['gdrive', 'Drive'], ['gcal', 'Agenda'], ['chrome', 'Chrome']], 'Claude cherche dans tes outils et prépare : tu valides.'] };
const howCopy = id => ['Outils :', ...HOW[id][0].map(x => x[1]), HOW[id][1]];
/* étiquette = le GAIN (v3, Hari : « commence toujours par le gain ») + frise des 10 points + carte « Outils » */
function head(root, k, text, s, color, id) {
  const lab = swap(root, 'lbl', [{ html: text, a: s.start - .1 }], 40, LAB_Y, 1000, LAB_H);
  const row = mk(root, 'abs', null); row.dataset.deco = ''; place(row, 315, 412, 450, 20);
  const dts = [...Array(10)].map((_, i) => { const d = mk(row, 'abs', null); d.dataset.deco = ''; place(d, i * 46, 0, i + 1 === k ? 40 : 18, 18); d.style.cssText += `;border-radius:9px;background:${i + 1 <= k ? color : 'rgba(15,16,32,.14)'};opacity:${i + 1 < k ? .45 : 1}`; return d; });
  const hc = id ? (() => { const [tools, text2] = HOW[id]; const card = mk(root, 'abs', null); card.dataset.deco = ''; place(card, 40, 1404, 1000, 136);
    card.style.cssText += ';z-index:22;border-radius:30px;background:rgba(255,255,255,.97);box-shadow:0 18px 44px rgba(20,15,50,.18)';
    const tiles = tools.map(([lg, name], i) => { const tl = mk(card, 'abs', null); tl.dataset.deco = ''; place(tl, 18 + i * 104, 10, 96, 116);
      logoAt(tl, lg, 14, 4, 68); ui(tl, name, -6, 80, 108, 30, 'justify-content:center;font:800 19px/1 var(--font);white-space:nowrap'); return tl; });
    const x0 = 18 + tools.length * 104 + 14;
    ui(card, `<span><b style="color:${color}">Outils :</b> ${text2}</span>`, x0, 10, 890 - x0, 116, 'display:flex;align-items:center;font:700 27px/1.25 var(--font);white-space:normal');
    return { card, tiles }; })() : null;
  if (hc) { const a = s.start + .35; ev('pop', a, { amp: .35 }); hc.tiles.forEach((_, i) => ev('pop', a + .15 + i * .1, { amp: .3 })); }
  return t => { lab(t); const p = P(t, s.start - .1, .4); dts[k - 1].style.transform = `scaleX(${.45 + .55 * eoBack(p)})`; dts[k - 1].style.transformOrigin = '0 50%';
    if (hc) { const a = s.start + .35, q = P(t, a, .45); hc.card.style.opacity = cl(q * 3); hc.card.style.transform = `translateY(${(1 - eoBack(q)) * 60}px)`; hc.card.style.visibility = q <= 0 ? 'hidden' : 'visible';
      hc.tiles.forEach((tl, i) => { const r = P(t, a + .15 + i * .1, .4); tl.style.transform = `scale(${.4 + .6 * eoBack(r)}) rotate(${(1 - r) * (i % 2 ? 10 : -10)}deg)`; }); } };
}
/* ----- 0 — ouverture : la couverture en calques ----- */
/* briques de mots-clés : elles sortent de derrière le logo Claude Code, puis défilent de gauche à droite (retour de Hari : pas sur l'image de couverture) */
const KWS = [['Mails', 'Brief du matin', 'Agenda', 'Rapport', 'PDF', 'Contrat', 'Devis', 'Factures'],
  ['Argent', 'Abonnements', 'Budget', 'Réclamation', 'Comparatif', 'Recherche web', 'CV', 'Livre blanc'],
  ['Voyage', 'Liste des tâches', 'Gestion de projet', 'Planning', 'Formation', 'Posts', 'Carrousels'],
  ['Site web', 'Appli', 'Code', 'Tableaux', 'Traduction', 'Résumé', 'Idées', 'Mails clients']];
const KCV = document.createElement('canvas').getContext('2d'); KCV.font = "900 32px 'Inter Display','Inter','Helvetica Neue',Arial,sans-serif";
const KCOL = ['#EA4335', '#6C5CE7', '#19A974', '#D97757', '#3B8BD4', '#E5A800', '#E84393', '#0B8F8C'];
scene('intro', KWS.flat(), (root, m) => {
  const upd = introCover(root, m); const bgEl = root.querySelector('img[src*="layers/bg"]').parentElement;
  const L = LAYERS.find(l => l.k.startsWith('it')), ox = L.cx, oy = L.cy;
  const box = mk(root, 'abs', null); box.dataset.deco = ''; box.dataset.bleed = ''; place(box, 0, 0, 1080, 1920); bgEl.after(box);
  const RY = [1080, 1180, 1280, 1380], SP = [70, -0, 90, 60];
  const rows = KWS.map((ws, r) => { const row = mk(box, 'abs', null); row.dataset.deco = ''; row.dataset.bleed = ''; place(row, 0, RY[r], 4000, 80); row.style.cssText += ';display:flex;gap:16px;align-items:center;width:max-content';
    const els = []; [0, 1].forEach(rep => ws.forEach((w, i) => { const e = document.createElement('div'); e.innerHTML = `<i style="width:18px;height:18px;border-radius:5px;background:${KCOL[(i + r * 3) % 8]};display:block;margin-right:12px;flex:none"></i>${w}`; e.style.cssText = 'display:flex;align-items:center;height:76px;flex:none;padding:0 26px 0 20px;border-radius:20px;background:#fff;color:#0F1020;font:900 32px/1 var(--font);letter-spacing:-.015em;white-space:nowrap;box-shadow:0 12px 28px rgba(0,0,0,.4)'; e.dataset.bleed = ''; e.dataset.deco = ''; row.appendChild(e); els.push(e); }));
    return { row, els, W: 0, a: m.start + .45 + r * .18, r }; });
  rows.forEach(o => { ev('whoosh', o.a, { dur: .35, amp: .3 }); ev('pop', o.a + .1, { amp: .35 }); });
  return t => { upd(t); const pu = P(t, m.end - .42, .42), punch = pu * pu;
    rows.forEach(o => { const p = P(t, o.a, .6), q = eoBack(p); const sp = 120 + 40 * o.r;
      if (!o.W) o.W = (o.row.scrollWidth + 16) / 2; const off = ((t - m.start) * sp) % o.W; o.row.style.left = '0px'; o.row.style.transform = `translateX(${(off - o.W).toFixed(1)}px)`;   /* à t = 0 : la 2e copie commence à x = 0, comme sur la couverture */
      o.row.style.opacity = 1 - punch;   /* présentes dès l'image 0 (comme sur la couverture), elles défilent tout de suite */
      const bl = punch * 10 + 1.2 + 2.5 * Math.abs(Math.sin(Math.PI * P(t, m.start + .15, .35))); o.row.style.filter = `blur(${bl.toFixed(2)}px)`; }); };
});
/* ===== v4 (6/12/2026, retour de Hari : « enregistrement d'écran accéléré », vraies interfaces) =====
   Chaque usage = une fenêtre qui travaille : curseur et clics, saisie accélérée, blocs d'outils qui lisent puis cochent, document qui défile, caméra qui zoome.
   Vraies pages : captures de claude.com (connecteurs, fichiers, recherche web, Claude in Chrome) et de reflex-ia.com. Interface claude.ai, Gmail,
   lecteur de documents, appli : reconstitués au plus près (signalés « Reconstitution »), contenus d'exemple. */
/* v7 : plan large, pas de mouvement de caméra dans les fenêtres (0 = fixe) */
const CAMK = 0;
const camV4 = (k, t) => { if (t <= k[0].t) return k[0]; for (let i = 0; i < k.length - 1; i++) { const a = k[i], b = k[i + 1]; if (t < b.t) { const p = io(P(t, a.t, b.t - a.t)); return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: lerp(a.z, b.z, p) }; } } return k[k.length - 1]; };
const valAt = (k, t) => { if (t <= k[0].t) return k[0].v; for (let i = 0; i < k.length - 1; i++) { const a = k[i], b = k[i + 1]; if (t < b.t) return lerp(a.v, b.v, io(P(t, a.t, b.t - a.t))); } return k[k.length - 1].v; };
/* fenêtre d'application : « stage » = contenu qui zoome (caméra), barre de la fenêtre fixe */
function app4(root, { tab = 'claude.ai', speed = '', bg = CA.bg, wy = WY, wh = WH } = {}) {
  const W = win(root, 40, wy, CW, wh, [tab], 'Reconstitution'); const v = W.view; v.style.background = bg; const VH = wh - 70;
  if (speed) { const sp = pill(W.bar, 'Accéléré ' + speed, CW - 26 - 250 - 230, 14, 218, 44, '#0F1020', 25); sp.style.color = '#fff'; }
  const st = mk(v, 'abs', null); st.dataset.deco = ''; st.dataset.bleed = ''; place(st, 0, 0, CW, VH); st.style.transformOrigin = '0 0';
  return { W, v, st, VH, tab: W.tabEls[0], cam: (t, k) => { const c0 = camV4(k, t), c = { x: c0.x * CAMK, y: c0.y * CAMK, z: 1 + (c0.z - 1) * CAMK }; st.style.transform = `scale(${c.z.toFixed(4)}) translate(${(-c.x).toFixed(1)}px,${(-c.y).toFixed(1)}px)`; return c; } };
}
/* fil de discussion claude.ai : en-tête, zone défilante (feed), champ de saisie ; C.inp / C.sb compatibles caType */
function chat4(A, title) {
  const { st, VH } = A;
  icon(st, IC.side, 26, 18, 44); icon(st, IC.neu, CW - 70, 18, 44);
  ui(st, title, 120, 10, CW - 240, 64, 'justify-content:center;font:600 30px/1 var(--font);color:#3D3D3A;white-space:nowrap');
  const hr = mk(st, 'abs', null); hr.dataset.deco = ''; place(hr, 0, 82, CW, 2); hr.style.background = CA.line;
  const FH = VH - 84 - 156, clip = mk(st, 'abs', null); clip.dataset.deco = ''; place(clip, 0, 84, CW, FH); clip.style.overflow = 'hidden';
  const body = mk(clip, 'abs', null); body.dataset.deco = ''; place(body, 0, 0, CW, 3000); const items = [];
  const item = (y, h) => { const w = mk(body, 'abs', null); w.dataset.deco = ''; place(w, 0, y, CW, h); items.push({ w, y, h }); return w; };
  const feedUpd = sy => { body.style.transform = `translateY(${(-sy).toFixed(1)}px)`; items.forEach(({ w, y, h }) => { const top = y - sy; w.style.display = (top + h < 4 || top > FH - 4) ? 'none' : 'block'; }); };
  const IW = CW - 44, ib = mk(st, 'abs', null); ib.dataset.deco = ''; place(ib, 22, VH - 148, IW, 128); ib.style.cssText += `;border-radius:28px;background:#fff;border:2px solid ${CA.line};box-shadow:0 8px 22px rgba(60,50,30,.07)`;
  const inp = ui(ib, '', 26, 8, IW - 52, 58, `font:500 31px/1 var(--font);color:${CA.ink};white-space:nowrap;overflow:hidden`);
  const pb = icon(ib, IC.neu, 20, 70, 44); pb.style.cssText += `;border:2px solid ${CA.line};border-radius:12px;padding:8px`;
  const tb = icon(ib, IC.tune, 76, 70, 44); tb.style.cssText += `;border:2px solid ${CA.line};border-radius:12px;padding:8px`;
  ui(ib, 'Opus 5.5', IW - 22 - 56 - 18 - 170, 70, 170, 44, `justify-content:flex-end;font:500 25px/1 var(--font);color:${CA.mut};white-space:nowrap`);
  const sb = icon(ib, IC.up, IW - 22 - 56, 64, 56); sb.style.cssText += `;border-radius:14px;background:${CA.acc};padding:12px`;
  return { ib, inp, sb, item, feedUpd, FH, pbPos: { x: 22 + 42, y: VH - 148 + 92 }, sbPos: { x: 22 + IW - 50, y: VH - 148 + 92 } };
}
const bub4 = (it, text, w, y = 0) => ui(it, text, CW - 24 - w, y, w, 72, `justify-content:flex-start;padding:0 24px;border-radius:22px;background:${CA.user};font:500 30px/1.2 var(--font);color:${CA.ink};white-space:nowrap`);
/* bloc d'outil « Claude lit… » : logo, titre, roue puis coche, lignes qui se déroulent */
function tool4(it, lg, title, rows, y = 0, x = 30, w = CW - 60) {
  const h = 62 + (rows.length ? rows.length * 38 + 10 : 0), c = mk(it, 'abs', null); c.dataset.deco = ''; place(c, x, y, w, h);
  c.style.cssText += `;border-radius:18px;background:#fff;border:2px solid ${CA.line};box-shadow:0 6px 16px rgba(60,50,30,.05);overflow:hidden`;
  logoAt(c, lg, 14, 11, 40); ui(c, title, 68, 0, w - 68 - 90, 62, `font:700 27px/1 var(--font);color:${CA.ink};white-space:nowrap`);
  const sp = mk(c, 'abs', SPIN); sp.dataset.deco = ''; place(sp, w - 58, 15, 32, 32); const ck = tick(c, w - 60, 12, 38);
  const rs = rows.map((r, i) => ui(c, r, 68, 66 + i * 38, w - 90, 34, `font:500 25px/1 var(--font);color:${CA.mut};white-space:nowrap`));
  return { c, sp, ck, rs, h };
}
const tool4Upd = (o, t, a, b) => { app(o.c, t, a, 18); const on = t >= a && t < b; o.sp.style.opacity = on ? 1 : 0; o.sp.style.transform = `rotate(${(t * 420) % 360}deg)`; o.ck.style.opacity = t >= b ? 1 : 0; o.ck.style.transform = `scale(${t >= b ? .4 + .6 * eoBack(P(t, b, .3)) : .4})`;
  o.rs.forEach((r, i) => { const p = P(t, a + .25 + i * Math.max(.12, (b - a - .35) / Math.max(1, o.rs.length)), .22); r.style.opacity = cl(p * 3); r.style.transform = `translateX(${(1 - eo(p)) * 24}px)`; }); };
/* texte de Claude (police à empattements) dans un conteneur ; l'étincelle tourne pendant la rédaction */
const say4 = (it, y, h, w = CW - 60, fs = 31) => ui(it, '', 30, y, w, h, `align-items:flex-start;display:block;font:400 ${fs}px/1.42 ${SERIF};color:${CA.ink};letter-spacing:0`);
const spark4 = (it, x, y) => logoAt(it, 'claude', x, y, 40);
/* lecteur de document (PDF / relevé) : barre d'outils + pages qui défilent dans un cadre */
function viewer4(parent, x, y, w, h, name, pages) {
  const v = mk(parent, 'abs', null); v.dataset.deco = ''; place(v, x, y, w, h); v.style.cssText += `;border-radius:20px;background:#E9E7F0;border:2px solid ${CA.line};overflow:hidden;box-shadow:0 14px 34px rgba(20,15,50,.18)`;
  const tb = mk(v, 'abs', null); tb.dataset.deco = ''; place(tb, 0, 0, w, 58); tb.style.background = '#3C3B46';
  ui(tb, name, 20, 0, w - 220, 58, 'font:700 24px/1 var(--font);color:#fff;white-space:nowrap');
  const pg = ui(tb, '1 / ' + pages.length, w - 190, 0, 90, 58, 'justify-content:center;font:600 22px/1 var(--font);color:#D7D6E0;white-space:nowrap');
  icon(tb, '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>', w - 62, 11, 36);
  const sc = mk(v, 'abs', null); sc.dataset.deco = ''; place(sc, 0, 58, w, h - 58); sc.style.overflow = 'hidden';
  const roll = mk(sc, 'abs', null); roll.dataset.deco = ''; place(roll, 0, 0, w, 4000);
  pages.forEach((p, i) => { const e = p(roll, (w - 440) / 2, 24 + i * 660); });
  return { v, roll, pg, vh: h - 58, upd: (t, sy) => { roll.style.transform = `translateY(${-sy}px)`; const n = Math.min(pages.length, 1 + Math.floor((sy + 120) / 660)); pg.textContent = n + ' / ' + pages.length; } };
}

/* ----- 1 — zéro mail raté : connecter Gmail (vraie page), tâche planifiée à 7 h, le brief se prépare ----- */
const L1 = '1 · Zéro mail raté';
scene('u1', [L1, ...howCopy('u1')], (root, m) => {
  const s = S(m, 's1'), hd = head(root, 1, L1, s, C10.u1, 'u1');
  const A = app4(root, { tab: 'claude.com' }), T0 = s.start;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.overflow = 'hidden';
  const sh = shot(pgBox, 'assets/shots/gmail.jpg', 1280, 2400);
  const okc = pill(pgBox, 'Gmail connecté', 300, 410, 330, 64, OK_G, 30); okc.style.color = '#fff';
  const cur1 = makeCursor(pgBox, [{ t: T0 + .3, x: 760, y: 700 }, { t: T0 + 1.25, x: 262, y: 336 }]); const clk1 = makeClicks(pgBox, cur1, [T0 + 1.35]);
  const tCh = T0 + 2.9, C = chat4(A, 'Tâche planifiée');
  const tP0 = tCh + .1, tP1 = tP0 + .8, MSG = [['Chaque matin à 7 h, fais-moi mon brief', tP0, tP1]];
  const i1 = C.item(14, 76), u = bub4(i1, 'Chaque matin à 7 h, fais-moi mon brief', 640);
  const i2 = C.item(104, 148), card = mk(i2, 'abs', null); card.dataset.deco = ''; place(card, 30, 0, CW - 60, 140); card.style.cssText += `;border-radius:20px;background:#fff;border:2px solid ${CA.line};box-shadow:0 8px 22px rgba(60,50,30,.07)`;
  icon(card, IC.clock, 24, 24, 52); ui(card, 'Brief du matin', 96, 18, 520, 40, `font:800 30px/1 var(--font);color:${CA.ink}`); ui(card, 'Tous les jours · 7 h 00', 96, 64, 520, 40, `font:500 26px/1 var(--font);color:${CA.mut}`);
  const go = pill(card, 'Planifier', CW - 60 - 24 - 220, 40, 220, 62, CA.acc, 29); go.style.color = '#fff';
  const tCard = tP1 + .35, tGo = tCard + .85;
  const i3 = C.item(264, 130), tg = tool4(i3, 'gmail', 'Gmail · mails des dernières 24 h', ['Facture EDF', 'Devis Martin', 'École · réunion jeudi'], 0);
  const i4 = C.item(462, 100), ta = tool4(i4, 'gcal', 'Agenda · programme du jour', ['10 h · Comptable'], 0);
  const i5 = C.item(592, 480), brief = [['À ne pas rater', RED, 0], ['Facture EDF · à payer avant demain', INK, 1], ['Devis Martin · attend ta réponse', INK, 1], ['École · réunion jeudi 18 h', INK, 1], ['Tes rendez-vous', C10.u1, 0], ['10 h · Comptable', INK, 1], ['Peut attendre', MUTED, 0], ['14 newsletters', INK, 1]];
  const BL = brief.map(([tx, col, ind], i) => { const e = ui(i5, tx, 30 + ind * 24, i * 52 + (i >= 4 ? 10 : 0) + (i >= 6 ? 10 : 0), CW - 100, 46, `font:${ind ? 600 : 800} ${ind ? 29 : 30}px/1 var(--font);color:${col};white-space:nowrap`); return e; });
  const sp = spark4(i5, CW - 80, 0);
  const tB0 = tGo + .35, tBl = tB0 + .8, tU = Math.max(tBl + .35, wt(s, 'urgences') - .5), tV = Math.max(tU + 1.0, wt(s, 'rendez') - .35), tA = Math.max(tV + .7, wt(s, 'attendre') - .35);
  const cur2 = makeCursor(A.st, [{ t: tCard, x: 880, y: 460 }, { t: tGo, x: 1000 - 24 - 110 - 30 + 30, y: 84 + 104 + 70 }]); const clk2 = makeClicks(A.st, cur2, [tGo]);
  ev('ding', T0 + .2, { f: 1568 }); ev('pop', T0 + 1.35, { amp: .45 }); ev('whoosh', tCh, { dur: .35 }); sendEv(MSG); ev('pop', tCard, { amp: .4 }); ev('pop', tGo, { amp: .5 }); ev('ding', tGo + .1, { f: 1318 }); ev('pop', tB0, { amp: .35 }); ev('pop', tBl, { amp: .35 });
  [tU, tU + .2, tU + .4, tV, tA].forEach(a => ev('pop', a, { amp: .4 })); ev('ding', tA + .3, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05);
    const sw = t >= tCh; pgBox.style.display = sw ? 'none' : 'block'; A.st.style.display = sw ? 'block' : 'none'; A.tab.textContent = sw ? 'claude.ai' : 'claude.com';
    sh.upd(t, T0 + .05, [{ t: T0, x: 0, y: 0, z: .78 }, { t: T0 + .3, x: 0, y: 0, z: .78 }, { t: T0 + 1.0, x: 300, y: 250, z: 1.35 }, { t: tCh, x: 300, y: 250, z: 1.35 }]);
    cur1.upd(t, t < tCh ? 1 : 0); clk1(t); pop(okc, t, T0 + 1.45, 20); show(okc, t, T0 + 1.45);
    if (!sw) return;
    caType(C, MSG, t); app(u, t, tP1 + .05); app(card, t, tCard); go.textContent = t >= tGo + .1 ? 'Planifiée' : 'Planifier'; go.style.background = t >= tGo + .1 ? OK_G : CA.acc; go.style.transform = `scale(${1 - .1 * Math.sin(Math.PI * P(t, tGo, .3))})`;
    tool4Upd(tg, t, tB0, tB0 + 1.0); tool4Upd(ta, t, tBl, tBl + .8);
    [[tU, 0], [tU + .2, 1], [tU + .4, 2], [tU + .6, 3], [tV, 4], [tV + .25, 5], [tA, 6], [tA + .25, 7]].forEach(([a, i]) => { const p = P(t, a, .3); BL[i].style.opacity = cl(p * 3); BL[i].style.transform = `translateX(${(1 - eo(p)) * 40}px)`; });
    sparkUpd(sp, t, tU, tA + .4);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tB0, v: 0 }, { t: tU + .2, v: 390 }, { t: tA + .4, v: 520 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tGo - .3, x: 0, y: 0, z: 1 }, { t: tGo + .3, x: 100, y: 60, z: 1.15 }, { t: tU, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]);
    cur2.upd(t, t >= tCard && t < tGo + .8 ? 1 : 0); clk2(t); };
});

/* ----- 2 — des heures de rédaction : éléments bruts → rapport technique mis en forme, PDF ou Word ----- */
const L2 = '2 · Des heures de rédaction';
const WORDI = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M10 4h20l10 10v30H10z" fill="#2B579A"/><path d="M30 4v10h10" fill="#7FA3DA"/><text x="25" y="35" text-anchor="middle" font-family="Arial" font-weight="900" font-size="13" fill="#fff">W</text></svg>';
const TXTI = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M10 4h20l10 10v30H10z" fill="#8C8FA8"/><path d="M30 4v10h10" fill="#C9CBD8"/><path d="M16 24h16M16 30h16M16 36h10" stroke="#fff" stroke-width="3"/></svg>';
const XLSI = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M10 4h20l10 10v30H10z" fill="#1D7A46"/><path d="M30 4v10h10" fill="#7CC49B"/><text x="25" y="35" text-anchor="middle" font-family="Arial" font-weight="900" font-size="13" fill="#fff">X</text></svg>';
/* pages du rapport (exemple) : couverture, sommaire, contenu avec graphique et tableau */
const pageBox = (roll, x, y) => { const p = mk(roll, 'abs', null); p.dataset.deco = ''; place(p, x, y, 440, 620); p.style.cssText += ';background:#fff;box-shadow:0 8px 22px rgba(20,15,50,.22)'; return p; };
const REP = [
  (roll, x, y) => { const p = pageBox(roll, x, y), b = mk(p, 'abs', null); b.dataset.deco = ''; place(b, 0, 0, 440, 250); b.style.background = '#1F4E9C';
    ui(p, 'Rapport technique', 32, 70, 380, 60, 'font:900 40px/1 var(--font);color:#fff;white-space:nowrap'); ui(p, 'Chantier · état des lieux et mesures', 32, 140, 380, 36, 'font:500 22px/1 var(--font);color:#C9D8F2;white-space:nowrap');
    [0, 1, 2, 3].forEach(i => { const l = mk(p, 'abs', null); l.dataset.deco = ''; place(l, 32, 300 + i * 34, 300 - (i % 2) * 70, 12); l.style.cssText += ';border-radius:6px;background:#D6DEEE'; }); return p; },
  (roll, x, y) => { const p = pageBox(roll, x, y); ui(p, 'Sommaire', 32, 28, 300, 44, 'font:900 32px/1 var(--font);color:#1F4E9C');
    ['Contexte', 'Mesures relevées', 'Analyse', 'Recommandations', 'Annexes'].forEach((n, i) => { ui(p, n, 32, 100 + i * 66, 300, 36, 'font:600 24px/1 var(--font);color:#23233A;white-space:nowrap'); ui(p, String(i * 2 + 3), 360, 100 + i * 66, 50, 36, 'justify-content:flex-end;font:600 24px/1 var(--font);color:#1F4E9C');
      const l = mk(p, 'abs', null); l.dataset.deco = ''; place(l, 32, 140 + i * 66, 376, 2); l.style.background = '#E4E8F2'; }); return p; },
  (roll, x, y) => { const p = pageBox(roll, x, y); ui(p, '2. Mesures relevées', 32, 28, 380, 44, 'font:900 28px/1 var(--font);color:#1F4E9C;white-space:nowrap');
    [0, 1, 2].forEach(i => { const l = mk(p, 'abs', null); l.dataset.deco = ''; place(l, 32, 92 + i * 26, 376 - (i === 2 ? 120 : 0), 10); l.style.cssText += ';border-radius:5px;background:#E1E6F0'; });
    const ch = mk(p, 'abs', null); ch.dataset.deco = ''; place(ch, 32, 190, 376, 190); ch.style.cssText += ';border-radius:12px;background:#EEF3FB';
    [70, 120, 92, 150, 110].forEach((h, i) => { const bb = mk(ch, 'abs', null); bb.dataset.deco = ''; place(bb, 28 + i * 66, 170 - h, 42, h); bb.style.cssText += ';border-radius:5px;background:#2E6BD6'; });
    [0, 1, 2, 3].forEach(r => [0, 1, 2].forEach(c => { const cell = mk(p, 'abs', null); cell.dataset.deco = ''; place(cell, 32 + c * 126, 404 + r * 46, 122, 42); cell.style.cssText += `;background:${r ? '#fff' : '#1F4E9C'};border:1px solid #D6DEEE`; })); return p; }];
scene('u2', [L2, ...howCopy('u2')], (root, m) => {
  const s = S(m, 's2'), hd = head(root, 2, L2, s, C10.u2, 'u2');
  const A = app4(root, { tab: 'claude.com' }), T0 = s.start;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.overflow = 'hidden';
  const sh = shot(pgBox, 'assets/shots/files.jpg', 1280, 2400);
  const tCh = T0 + 3.6, C = chat4(A, 'Rapport technique');
  const tF = tCh + .2, tA = Math.max(tF + 1.0, wt(s, 'type') - .2), tRd = Math.max(tA + 1.5, wt(s, 'redige') - .2);
  const MSG = [['Rédige le rapport technique, style sobre et bleu', tA, tRd - .25]], tS = MSG[0][2] + .25;
  const i0 = C.item(10, 90), f1 = fileCard(i0, CW - 24 - 330, 0, 330, 'notes-chantier.txt', 'TXT', TXTI, 82), f2 = fileCard(i0, CW - 24 - 330 - 346, 0, 330, 'mesures.xlsx', 'XLSX', XLSI, 82);
  const i1 = C.item(112, 76), u = bub4(i1, 'Rédige le rapport technique, style sobre et bleu', 760);
  const i2 = C.item(200, 130), tg = tool4(i2, 'claude', 'Claude · lecture des 2 fichiers', ['notes-chantier.txt', 'mesures.xlsx'], 0);
  const i3 = C.item(346, 100), tw = tool4(i3, 'claude', 'Claude · rédaction et mise en page', ['Sommaire, graphiques, annexes'], 0);
  const i4 = C.item(466, 700), vw = viewer4(i4, 30, 0, CW - 60, 620, 'Rapport technique.pdf', REP);
  const tT = tS + .2, tT1 = tT + 1.0, tV = tT1 + .2, tP = Math.max(tV + 1.8, wt(s, 'pdf') - .25), tW = Math.max(tP + .5, wt(s, 'word') - .25), tY = Math.max(tW + .5, wt(s, 'style') - .3);
  const i5 = C.item(1100, 90), b1 = fileCard(i5, 30, 0, 460, 'Rapport technique', 'PDF · Télécharger', PDFI, 84), b2 = fileCard(i5, 510, 0, 460, 'Rapport technique', 'Word · Télécharger', WORDI, 84);
  const cur = makeCursor(A.st, [{ t: tF - .3, x: 900, y: 300 }, { t: tF + .3, x: 820, y: 650 }, { t: tA - .4, x: 700, y: 760 }, { t: tP - .2, x: 280, y: 520 }, { t: tP, x: 260, y: 500 }]); const clk = makeClicks(A.st, cur, [tF + .3, tP]);
  ev('whoosh', T0 + .3, { dur: .4 }); ev('whoosh', tCh, { dur: .3 }); ev('pop', tF, { amp: .4 }); ev('pop', tF + .25, { amp: .4 }); sendEv(MSG); ev('ding', tT1, { f: 1318 }); ev('whoosh', tV, { dur: .4 }); ev('pop', tP, { amp: .5 }); ev('pop', tW, { amp: .45 }); ev('ding', tY + .2, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05);
    const sw = t >= tCh; pgBox.style.display = sw ? 'none' : 'block'; A.st.style.display = sw ? 'block' : 'none'; A.tab.textContent = sw ? 'claude.ai' : 'claude.com';
    sh.upd(t, T0 + .05, [{ t: T0, x: 0, y: 0, z: .78 }, { t: T0 + .3, x: 0, y: 0, z: .78 }, { t: T0 + 1.4, x: 250, y: 300, z: 1.25 }, { t: tCh, x: 250, y: 420, z: 1.3 }]);
    if (!sw) return;
    caType(C, MSG, t); [f1.c, f2.c].forEach((c, i) => { const p = P(t, tF + i * .25, .45); c.style.opacity = cl(p * 3); c.style.transform = `translateX(${(1 - eoBack(p)) * 420}px)`; c.style.visibility = p <= 0 ? 'hidden' : 'visible'; });
    app(u, t, tS + .05); tool4Upd(tg, t, tT, tT + .9); tool4Upd(tw, t, tT + .5, tT1); app(vw.v, t, tV);
    vw.upd(t, valAt([{ t: 0, v: 0 }, { t: tV + .2, v: 0 }, { t: tV + 1.7, v: 1320 }, { t: m.end, v: 1320 }], t));
    app(b1.c, t, tP); app(b2.c, t, tW);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tT, v: 0 }, { t: tV + .4, v: 300 }, { t: tP, v: 440 }, { t: tW + .3, v: 560 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tV, x: 0, y: 0, z: 1 }, { t: tV + .7, x: 150, y: 150, z: 1.45 }, { t: tP - .3, x: 150, y: 150, z: 1.45 }, { t: tP + .3, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]);
    cur.upd(t, t >= tF - .3 && t < tP + .9 ? 1 : 0); clk(t); };
});

/* ----- 3 — gagne de l'argent : relevés lus, abonnements surlignés, total, brouillons de résiliation ----- */
const L3 = '3 · Gagne de l\'argent';
const STM = (roll, x, y) => { const p = pageBox(roll, x, y); ui(p, 'Relevé · compte courant', 28, 20, 380, 36, 'font:800 24px/1 var(--font);color:#23233A;white-space:nowrap');
  const rows = [['02/01', 'Supermarché', '54,20'], ['04/01', 'Streaming vidéo', '13,99'], ['05/01', 'Carburant', '61,40'], ['08/01', 'Salle de sport', '29,90'], ['09/01', 'Boulangerie', '6,80'], ['12/01', 'Appli photo', '2,99'], ['14/01', 'Restaurant', '38,50'], ['16/01', 'Streaming vidéo', '13,99'], ['18/01', 'Pharmacie', '12,30'], ['20/01', 'Salle de sport', '29,90'], ['22/01', 'Appli photo', '2,99']];
  rows.forEach(([d, n, a], i) => { const yy = 78 + i * 48; const hot = /Streaming|Salle|Appli/.test(n); ui(p, d, 24, yy, 80, 40, 'font:500 21px/1 var(--font);color:#8A8AA0'); ui(p, n, 108, yy, 220, 40, `font:${hot ? 800 : 600} 23px/1 var(--font);color:#23233A;white-space:nowrap`); ui(p, a, 330, yy, 90, 40, 'justify-content:flex-end;font:700 23px/1 var(--font);color:#23233A;white-space:nowrap'); }); return p; };
scene('u3', [L3, ...howCopy('u3')], (root, m) => {
  const s = S(m, 's3'), hd = head(root, 3, L3, s, C10.u3, 'u3');
  const A = app4(root), T0 = s.start, C = chat4(A, 'Mes abonnements');
  const tA = T0 + .2, tB = Math.max(T0 + 1.2, wt(s, 'repere') - .1), MSG = [['Trouve mes abonnements oubliés', tA, tB]], tS = tB + .25;
  const i0 = C.item(10, 90), fc = fileCard(i0, CW - 24 - 400, 0, 400, 'releves-2026.pdf', 'PDF', PDFI, 82);
  const i1 = C.item(112, 76), u = bub4(i1, 'Trouve mes abonnements oubliés', 520);
  const i2 = C.item(200, 100), tg = tool4(i2, 'claude', 'Claude · lecture des 12 relevés', [], 0);
  const i3 = C.item(300, 700), vw = viewer4(i3, 30, 0, CW - 60, 560, 'releves-2026.pdf', [STM]);
  const hits = [1, 3, 5].map(k => { const hl = mk(vw.roll, 'abs', null); hl.dataset.deco = ''; place(hl, (CW - 60 - 440) / 2 + 12, 24 + 78 + k * 48 - 2, 416, 44); hl.style.cssText += ';border-radius:8px;background:rgba(255,217,59,.55);transform-origin:0 50%'; return hl; });
  const tT = Math.max(tS + .2, wt(s, 'resilies') - .35), tR = [tT, tT + .3, tT + .6], tC = Math.max(tT + 1.4, wt(s, 'chiffre') - .25), tM = Math.max(tC + .6, wt(s, 'prepare') - .25);
  const i4 = C.item(880, 260), RS = [['Streaming vidéo', '13,99 € / mois'], ['Salle de sport', '29,90 € / mois'], ['Appli photo', '2,99 € / mois']].map(([n, pr], i) => { const r = mk(i4, 'abs', null); r.dataset.deco = ''; place(r, 30, i * 62, CW - 60, 54); r.style.cssText += ';border-radius:14px;background:rgba(229,56,59,.08)';
    ui(r, n, 20, 0, 440, 54, 'font:700 29px/1 var(--font);white-space:nowrap'); ui(r, pr, CW - 60 - 20 - 320, 0, 320, 54, `justify-content:flex-end;font:800 29px/1 var(--font);color:${RED};white-space:nowrap`); return r; });
  const tot = pill(i4, '562,56 € par an', 30, 196, 450, 64, RED, 36); tot.style.color = '#fff';
  const i5 = C.item(1160, 160), tm = tool4(i5, 'gmail', 'Gmail · 3 brouillons de résiliation', ['Streaming vidéo', 'Salle de sport'], 0);
  const cur = makeCursor(A.st, [{ t: tT - .3, x: 840, y: 520 }, { t: tT + .6, x: 280, y: 720 }, { t: tM, x: 820, y: 700 }]);
  sendEv(MSG); ev('whoosh', tS + .1, { dur: .4 }); tR.forEach(a => ev('pop', a, { amp: .45 })); ev('thump', tC, { amp: .6 }); ev('ding', tC + .05, { f: 1175 }); ev('pop', tM, { amp: .45 }); ev('ding', tM + .9, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05); caType(C, MSG, t);
    app(fc.c, t, tA - .3); app(u, t, tS + .05); tool4Upd(tg, t, tS + .2, tS + 1.1); app(vw.v, t, tS + .9);
    vw.upd(t, valAt([{ t: 0, v: 0 }, { t: tS + 1.0, v: 0 }, { t: tT + 1.2, v: 60 }], t));
    hits.forEach((h, i) => { const p = P(t, tR[i], .35); h.style.opacity = cl(p * 3); h.style.transform = `scaleX(${eo(p)})`; });
    RS.forEach((r, i) => app(r, t, tR[i] + .25, 22)); const pc = P(t, tC, .35); tot.style.opacity = cl(pc * 3); tot.style.transform = `scale(${1.25 - .25 * eoBack(pc)})`; show(tot, t, tC); tool4Upd(tm, t, tM, tM + .9);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tS + .3, v: 0 }, { t: tR[0], v: 200 }, { t: tC, v: 500 }, { t: tM + .5, v: 640 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tR[0] - .2, x: 0, y: 0, z: 1 }, { t: tR[0] + .5, x: 30, y: 150, z: 1.2 }, { t: tC - .3, x: 30, y: 150, z: 1.2 }, { t: tC + .3, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]);
    cur.upd(t, t >= tT - .3 && t < tM + .8 ? 1 : 0); };
});

/* ----- 4 — fais valoir tes droits : photo du colis, brouillon Gmail avec l'article de loi surligné ----- */
const L4 = '4 · Fais valoir tes droits';
scene('u4', [L4, ...howCopy('u4')], (root, m) => {
  const s = S(m, 's4'), hd = head(root, 4, L4, s, C10.u4, 'u4');
  const A = app4(root), T0 = s.start, C = chat4(A, 'Colis abîmé');
  const tA = T0 + .2, tB = Math.max(T0 + 1.0, wt(s, 'photo') + .1), MSG = [['Mon colis est arrivé abîmé', tA, tB]], tS = tB + .25;
  const i0 = C.item(10, 250), ph = picture(i0, 'assets/photos/carton.jpg', CW - 24 - 340, 0, 340, 240, 16); ph.style.boxShadow = 'none';
  const i1 = C.item(270, 76), u = bub4(i1, 'Mon colis est arrivé abîmé', 460);
  const tRd = Math.max(tS + .2, wt(s, 'redige') - .3), tLoi = Math.max(tRd + 1.1, wt(s, 'loi') - .3), tF = wt(s, 'faveur') + .1;
  const i2 = C.item(360, 110), tg = tool4(i2, 'claude', 'Claude · lecture de la photo', ['Carton écrasé, coin ouvert'], 0);
  const i3 = C.item(488, 560), g = mk(i3, 'abs', null); g.dataset.deco = ''; place(g, 30, 0, CW - 60, 490); g.style.cssText += `;border-radius:18px;background:#fff;border:2px solid ${CA.line};box-shadow:0 12px 30px rgba(60,50,30,.12);overflow:hidden`;
  const gh = mk(g, 'abs', null); gh.dataset.deco = ''; place(gh, 0, 0, CW - 60, 56); gh.style.background = '#404040'; ui(gh, 'Nouveau message', 22, 0, 400, 56, 'font:600 25px/1 var(--font);color:#fff'); logoAt(gh, 'gmail', CW - 60 - 60, 8, 40);
  [['À', 'service-client@vendeur.fr'], ['Objet', 'Réclamation : colis livré endommagé']].forEach(([k, v], i) => { ui(g, k, 22, 66 + i * 52, 90, 46, `font:600 24px/1 var(--font);color:${CA.mut}`); ui(g, v, 120, 66 + i * 52, 780, 46, 'font:600 26px/1 var(--font);white-space:nowrap'); const l = mk(g, 'abs', null); l.dataset.deco = ''; place(l, 22, 112 + i * 52, CW - 104, 2); l.style.background = '#ECEAF0'; });
  const LT = ['Bonjour,', 'Mon colis est arrivé abîmé le jour de la livraison.', 'Le vendeur est responsable jusqu\'à la livraison :', 'article L. 216-4 du Code de la consommation.', 'Je demande un remboursement sous 15 jours.'];
  const LL = LT.map((l, i) => ui(g, l, 22, 180 + i * 46, CW - 104, 42, `font:500 27px/1 var(--font);white-space:nowrap`));
  const mk4 = mk(g, 'abs', null); mk4.dataset.deco = ''; place(mk4, 14, 180 + 3 * 46 - 2, 660, 46); mk4.style.cssText += ';border-radius:8px;background:rgba(255,217,59,.6);transform-origin:0 50%';
  const snd = pill(g, 'Envoyer', 22, 416, 180, 54, '#0B57D0', 26); snd.style.color = '#fff';
  const ok = pill(i3, 'Brouillon prêt à envoyer', 30 + 220, 500, 420, 58, OK_G, 27); ok.style.color = '#fff';
  const cur = makeCursor(A.st, [{ t: tLoi - .3, x: 860, y: 380 }, { t: tLoi + .2, x: 330, y: 84 + 488 - 340 + 180 + 3 * 46 + 22 }, { t: tF - .2, x: 260, y: 84 + 488 - 340 + 416 + 27 }]); const clk = makeClicks(A.st, cur, [tF]);
  sendEv(MSG); ev('whoosh', tS + .1, { dur: .4 }); ev('whoosh', tRd, { dur: .4 }); ticks(tRd + .2, 8, 2700); ev('thump', tLoi + .1, { amp: .6 }); ev('ding', tLoi + .2, { f: 1175 }); ev('pop', tF, { amp: .5 }); ev('ding', tF + .1, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05); caType(C, MSG, t);
    app(ph, t, tA - .1); app(u, t, tS + .05); tool4Upd(tg, t, tS + .2, tS + .9); app(g, t, tRd - .1);
    LL.forEach((l, i) => typeIn(l, LT[i], t, tRd + i * .26, tRd + i * .26 + .4)); const pm = P(t, tLoi, .35); mk4.style.opacity = cl(pm * 3); mk4.style.transform = `scaleX(${eo(pm)})`;
    snd.style.transform = `scale(${1 - .1 * Math.sin(Math.PI * P(t, tF, .3))})`; pop(ok, t, tF + .1, 20); show(ok, t, tF + .1);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tS + .3, v: 0 }, { t: tRd + .3, v: 340 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tRd, x: 0, y: 0, z: 1 }, { t: tRd + .6, x: 0, y: 160, z: 1.3 }, { t: tF - .2, x: 0, y: 260, z: 1.3 }, { t: tF + .5, x: 0, y: 0, z: 1 }, { t: m.end, x: 0, y: 0, z: 1 }]);
    cur.upd(t, t >= tLoi - .3 && t < tF + .8 ? 1 : 0); clk(t); };
});

/* ----- 5 — au meilleur prix : vraie annonce « Claude peut chercher sur le web », puis la recherche et le tableau ----- */
const L5 = '5 · Au meilleur prix';
scene('u5', [L5, ...howCopy('u5')], (root, m) => {
  const s = S(m, 's5'), hd = head(root, 5, L5, s, C10.u5, 'u5');
  const A = app4(root, { tab: 'claude.com' }), T0 = s.start;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.overflow = 'hidden';
  const sh = shot(pgBox, 'assets/shots/websearch.jpg', 1280, 2400);
  const tCh = T0 + 2.5, C = chat4(A, 'Quel smartphone ?');
  const tA = tCh + .1, MSG = [['Lequel prendre ?', tA, tA + .7]], tS = MSG[0][2] + .25;
  const i0 = C.item(10, 76), u = bub4(i0, 'Lequel prendre ?', 330);
  const tE = Math.max(tS + .15, wt(s, 'epluche') - .1), tB = wt(s, 'laquelle') - .2;
  const i1 = C.item(100, 330), srcs = ['Comparatif des smartphones', 'Fiche technique · offre A', 'Fiche technique · offre B', 'Fiche technique · offre C', 'Avis clients récents', 'Conditions de garantie'];
  const tg = tool4(i1, 'claude', 'Recherche sur le web · 24 sources', srcs, 0);
  const i2 = C.item(470, 300), T = mk(i2, 'abs', null); T.dataset.deco = ''; place(T, 30, 0, CW - 60, 270); T.style.cssText += `;border-radius:18px;background:#fff;border:2px solid ${CA.line};overflow:hidden`;
  const X0 = 270, CWD = 200; ['Offre A', 'Offre B', 'Offre C'].forEach((c, j) => ui(T, c, X0 + j * CWD, 8, CWD - 10, 52, 'justify-content:center;font:900 29px/1 var(--font)'));
  const best = mk(T, 'abs', null); best.dataset.deco = ''; place(best, X0 + 2 * CWD - 4, 4, CWD - 2, 262); best.style.cssText += `;border-radius:16px;border:4px solid ${OK_G};background:rgba(25,169,116,.08)`;
  const rowsN = [['Prix', 'prix', 1], ['Garantie', 'garanties', 0], ['Avis clients', 'avis', 0]], vals = [['€€€', '€€', '€€'], ['1 an', '6 mois', '2 ans'], ['★★★★', '★★★', '★★★★★']];
  const R = rowsN.map(([n, w, k], i) => { const y = 72 + i * 62; const lab = ui(T, n, 20, y, 240, 56, `font:800 28px/1 var(--font);color:${MUTED}`);
    const cs = vals[i].map((v, j) => ui(T, v, X0 + j * CWD, y, CWD - 10, 56, `justify-content:center;font:900 ${v.includes('★') ? 27 : 29}px/1 var(--font);color:${v.includes('★') ? '#E5A800' : '#0F1020'}`)); return { lab, cs, a: wt(s, w, k) - .3 }; });
  const bc = pill(i2, 'Mon conseil : offre C', 30 + 380, 282, 520, 62, OK_G, 29); bc.style.color = '#fff';
  const cur = makeCursor(pgBox, [{ t: T0 + .3, x: 800, y: 600 }, { t: T0 + 1.2, x: 420, y: 330 }]);
  sendEv(MSG); ev('whoosh', tE, { dur: .4 }); ticks(tE + .1, 10, 2700); R.forEach(r => ev('pop', r.a, { amp: .4 })); ev('ding', tB, { f: 1760 }); ev('pop', tB + .05);
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05);
    const sw = t >= tCh; pgBox.style.display = sw ? 'none' : 'block'; A.st.style.display = sw ? 'block' : 'none'; A.tab.textContent = sw ? 'claude.ai' : 'claude.com';
    sh.upd(t, T0 + .05, [{ t: T0, x: 0, y: 0, z: .78 }, { t: T0 + .3, x: 0, y: 0, z: .78 }, { t: T0 + 1.3, x: 330, y: 280, z: 1.3 }, { t: tCh, x: 330, y: 300, z: 1.32 }]); cur.upd(t, t < tCh ? 1 : 0);
    if (!sw) return; caType(C, MSG, t); app(u, t, tS + .05); tool4Upd(tg, t, tE, tE + 2.0);
    app(T, t, R[0].a - .3); R.forEach(({ lab, cs, a }) => { const p = P(t, a, .3); lab.style.opacity = cl(p * 3); cs.forEach((c, j) => { const q = P(t, a + j * .08, .3); c.style.opacity = cl(q * 3); c.style.transform = `translateY(${(1 - eo(q)) * 14}px)`; }); });
    const pb = P(t, tB, .4); best.style.opacity = cl(pb * 3); best.style.transform = `scale(${1.06 - .06 * eoBack(pb)})`; pop(bc, t, tB + .1, 20); show(bc, t, tB + .1);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tE + 1.0, v: 0 }, { t: R[0].a, v: 240 }, { t: tB + .3, v: 330 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tE, x: 0, y: 0, z: 1 }, { t: tE + .7, x: 0, y: 40, z: 1.25 }, { t: R[0].a, x: 0, y: 40, z: 1.25 }, { t: tB, x: 0, y: 250, z: 1.3 }, { t: m.end, x: 0, y: 0, z: 1.05 }]); };
});

/* ----- 6 — un mois de contenu : le planning de décembre se remplit de vrais carrousels Reflex IA ----- */
const L6 = '6 · Un mois de contenu';
scene('u6', [L6, ...howCopy('u6')], (root, m) => {
  const s = S(m, 's6'), hd = head(root, 6, L6, s, C10.u6, 'u6');
  const A = app4(root), T0 = s.start, C = chat4(A, 'Posts de décembre');
  const tA = T0 + .15, tB = Math.max(T0 + 1.2, wt(s, 'posts') - .1), MSG = [['Prépare mes posts de décembre', tA, tB]], tS = tB + .25;
  const i0 = C.item(12, 76), u = bub4(i0, 'Prépare mes posts de décembre', 520);
  const i1 = C.item(102, 100), tg = tool4(i1, 'claude', 'Claude Code · textes et carrousels', [], 0);
  const i2 = C.item(190, 640), g = mk(i2, 'abs', null); g.dataset.deco = ''; place(g, 30, 0, CW - 60, 620); g.style.cssText += `;border-radius:20px;background:#fff;border:2px solid ${CA.line};overflow:hidden`;
  const gh = mk(g, 'abs', null); gh.dataset.deco = ''; place(gh, 0, 0, CW - 60, 66); gh.style.background = C10.u6; ui(gh, 'Décembre', 24, 0, 300, 66, 'font:900 34px/1 var(--font);color:#fff');
  const cnt = ui(gh, '0 posts prêts', CW - 60 - 24 - 330, 0, 330, 66, 'justify-content:flex-end;font:800 28px/1 var(--font);color:#fff;white-space:nowrap');
  const CWc = (CW - 60) / 7, CH = 108, cells = [];
  for (let d = 0; d < 30; d++) { const cx = (d % 7) * CWc, cy = 78 + Math.floor(d / 7) * (CH + 4); const c = mk(g, 'abs', null); c.dataset.deco = ''; place(c, cx + 4, cy, CWc - 8, CH); c.style.cssText += ';border-radius:12px;background:#F7F5FB;overflow:hidden';
    const im = picture(c, `assets/photos/car${(d % 6) + 1}.jpg`, 0, 0, CWc - 8, CH, 0); im.style.boxShadow = 'none'; ui(c, String(d + 1), 8, 4, 50, 30, 'font:900 21px/1 var(--font);color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.7)'); cells.push({ c, im }); }
  const tG = tS + .5, step = .07, tAll = tG + 30 * step;
  const cur = makeCursor(A.st, [{ t: tG, x: 860, y: 500 }, { t: tAll, x: 220, y: 560 }]);
  sendEv(MSG); ev('whoosh', tG, { dur: .4 }); cells.forEach((_, i) => { if (i % 3 === 0) ev('pop', tG + i * step, { amp: .3 }); }); ev('ding', tAll, { f: 1568 }); ev('pop', tAll + .1);
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05); caType(C, MSG, t);
    app(u, t, tS + .05); tool4Upd(tg, t, tS + .15, tAll); app(g, t, tG - .1);
    let n = 0; cells.forEach(({ c, im }, i) => { const p = P(t, tG + i * step, .25); c.style.transform = `scale(${.6 + .4 * eoBack(p)})`; c.style.opacity = p > 0 ? 1 : .35; im.style.opacity = cl(p * 2); if (p >= 1) n++; });
    cnt.textContent = n + ' posts prêts';
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tS + .3, v: 0 }, { t: tG + .4, v: 120 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tG - .1, x: 0, y: 0, z: 1 }, { t: tG + .5, x: 80, y: 200, z: 1.2 }, { t: tAll, x: 320, y: 420, z: 1.5 }, { t: m.end, x: 0, y: 100, z: 1.05 }]);
    cur.upd(t, t >= tG && t < tAll + .3 ? 1 : 0); };
});

/* ----- 7 — ton site pro, sans agence : Claude Code crée, GitHub garde, Cloudflare met en ligne, puis le vrai site ----- */
const L7 = '7 · Ton site, sans agence';
scene('u7', [L7, ...howCopy('u7')], (root, m) => {
  const s = S(m, 's7'), hd = head(root, 7, L7, s, C10.u7, 'u7');
  const A = app4(root), T0 = s.start, C = chat4(A, 'Mon site');
  const tA = T0 + .15, tB = T0 + 1.3, MSG = [['Fais-moi le site de mon activité', tA, tB]], tS = tB + .25;
  const i0 = C.item(12, 76), u = bub4(i0, 'Fais-moi le site de mon activité', 560);
  const i1 = C.item(102, 150), t1 = tool4(i1, 'claude', 'Claude Code · création des pages', ['Accueil, offres, contact'], 0);
  const i2 = C.item(274, 100), t2 = tool4(i2, 'github', 'GitHub · code enregistré', [], 0);
  const i3 = C.item(380, 100), t3 = tool4(i3, 'cloudflare', 'Cloudflare · mise en ligne', [], 0);
  const tC1 = tS + .05, tC2 = tC1 + .7, tC3 = tC2 + .6, tW = tC3 + .75, tC = wt(s, 'claude') - .4;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.cssText += ';overflow:hidden;background:#fff';
  const bar = mk(pgBox, 'abs', null); bar.dataset.deco = ''; place(bar, 0, 0, CW, 70); bar.style.background = '#F3F2F7';
  const url = mk(bar, 'abs', null); url.dataset.deco = ''; place(url, 26, 12, CW - 52 - 280, 46); url.style.cssText += ';border-radius:23px;background:#fff;border:2px solid #E4E2EE'; const ut = ui(url, '', 24, 0, 500, 46, 'font:600 25px/1 var(--font);color:#23233A;white-space:nowrap');
  const fm = pill(bar, 'Fait avec Claude', CW - 26 - 250, 12, 250, 46, '#0F1020', 22); fm.style.color = '#fff';
  const body = mk(pgBox, 'abs', null); body.dataset.deco = ''; place(body, 0, 70, CW, A.VH - 70); body.style.overflow = 'hidden';
  const sh = shot(body, 'assets/shots/site-accueil.jpg', 1080, 2246);
  const cur = makeCursor(pgBox, [{ t: tW + .2, x: 820, y: 460 }, { t: tW + 1.6, x: 540, y: 600 }]);
  sendEv(MSG); [tC1, tC2, tC3].forEach((a, i) => { ev('ding', a + .85, { f: 1175 + i * 200, amp: .35 }); ev('pop', a, { amp: .4 }); }); ev('whoosh', tW, { dur: .45 }); ev('whoosh', tW + 1, { dur: .5, amp: .3 }); ev('ding', tC + .2, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05);
    const sw = t >= tW; pgBox.style.display = sw ? 'block' : 'none'; A.st.style.display = sw ? 'none' : 'block'; A.tab.textContent = sw ? 'reflex-ia.com' : 'claude.ai';
    if (sw) { typeIn(ut, 'reflex-ia.com', t, tW, tW + .5); sh.upd(t, tW + .1, [{ t: tW, x: 0, y: 0, z: .926 }, { t: tW + .9, x: 0, y: 0, z: .926 }, { t: Math.max(tW + 1, tC - .1), x: 0, y: 1450, z: .926 }, { t: Math.max(tW + 1.1, m.end), x: 0, y: 1500, z: .93 }]); cur.upd(t, 1); pop(fm, t, tC + .2, 20); show(fm, t, tC + .2); return; }
    caType(C, MSG, t); app(u, t, tS + .05); tool4Upd(t1, t, tC1, tC1 + .8); tool4Upd(t2, t, tC2, tC2 + .7); tool4Upd(t3, t, tC3, tC3 + .8);
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tC1, x: 0, y: 0, z: 1 }, { t: tC1 + .6, x: 0, y: 40, z: 1.2 }, { t: tW, x: 0, y: 200, z: 1.25 }]); };
});

/* ----- 8 — ton outil sur mesure : l'appli se code, s'utilise (clics), puis « Publier » donne un lien ----- */
const CODE8 = ['const devis = [', "  { client: 'Martin', statut: 'Accepté' },", "  { client: 'Léa', statut: 'Envoyé' },", '];', 'function Devis() {'];
const L8 = '8 · Ton outil sur mesure';
scene('u8', [L8, ...howCopy('u8')], (root, m) => {
  const s = S(m, 's8'), hd = head(root, 8, L8, s, C10.u8, 'u8');
  const A = app4(root, { tab: 'claude.com' }), T0 = s.start;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.overflow = 'hidden';
  const sh = shot(pgBox, 'assets/shots/artifacts.jpg', 1280, 2400);
  const tCh = T0 + 2.5, C = chat4(A, 'Mon appli de devis');
  const tA = tCh + .1, tB = tA + 1.1, MSG = [['Fais-moi une appli pour suivre mes devis', tA, tB]], tS = tB + .25;
  const i0 = C.item(12, 76), u = bub4(i0, 'Fais-moi une appli pour suivre mes devis', 700);
  const i1 = C.item(102, 220), cd = mk(i1, 'abs', null); cd.dataset.deco = ''; place(cd, 30, 0, CW - 60, 212); cd.style.cssText += ';border-radius:18px;background:#1F1E1D;overflow:hidden';
  const CL = CODE8.map((l, i) => ui(cd, l, 22, 14 + i * 38, CW - 100, 38, 'font:600 25px/1 var(--mono);color:#E6E6F0;white-space:pre'));
  const i2 = C.item(102, 500), Ap = mk(i2, 'abs', null); Ap.dataset.deco = ''; place(Ap, 30, 0, CW - 60, 480); Ap.style.cssText += `;border-radius:22px;background:#fff;border:2px solid ${CA.line};overflow:hidden;box-shadow:0 14px 34px rgba(20,15,50,.14)`;
  const AW = CW - 60, hb = mk(Ap, 'abs', null); hb.dataset.deco = ''; place(hb, 0, 0, AW, 80); hb.style.background = C10.u8; ui(hb, 'Mes devis', 26, 0, 400, 80, 'font:900 38px/1 var(--font);color:#fff');
  const ST = ['Envoyé', 'Accepté', 'Payé'], SC8 = { 'Envoyé': '#DCE9F8', 'Accepté': '#FFE9A8', 'Payé': '#BDEBD7' };
  const rows = [['Martin · Cuisine', 1], ['Léa · Salle de bain', 0], ['Hugo · Terrasse', 2]].map(([n, k], i) => { const r = mk(Ap, 'abs', null); r.dataset.deco = ''; place(r, 20, 100 + i * 82, AW - 40, 70); r.style.cssText += ';border-radius:16px;background:#F7F5FB';
    ui(r, n, 22, 0, 500, 70, 'font:800 30px/1 var(--font);white-space:nowrap'); const tg = pill(r, ST[k], AW - 40 - 20 - 210, 11, 210, 48, SC8[ST[k]], 26); return { r, tg, k }; });
  const pub = pill(Ap, 'Publier', 20, 372, 240, 70, CA.acc, 31); pub.style.color = '#fff'; const lk = pill(Ap, 'Lien copié', 280, 372, 300, 70, OK_G, 31); lk.style.color = '#fff';
  const tCd = tS + .1, tApp = Math.max(tCd + 1.0, wt(s, 'devant') - .2), tClk = tApp + .7, tP = Math.max(tClk + .8, wt(s, 'partages') - .1), tL = Math.max(tP + .4, wt(s, 'lien') - .1);
  const cur = makeCursor(A.st, [{ t: tApp + .2, x: 880, y: 560 }, { t: tClk, x: 30 + AW - 20 - 105 - 10 + 10, y: 84 + 102 + 100 + 82 + 35 }, { t: tP, x: 30 + 20 + 120, y: 84 + 102 + 372 + 35 }]); const clk = makeClicks(A.st, cur, [tClk, tP + .1]);
  const cur0 = makeCursor(pgBox, [{ t: T0 + .3, x: 800, y: 620 }, { t: T0 + 1.2, x: 400, y: 360 }]);
  sendEv(MSG); ticks(tCd, 12, 2800); ev('whoosh', tApp, { dur: .45 }); ev('pop', tClk, { amp: .45 }); ev('pop', tP + .1, { amp: .5 }); ev('ding', tL + .1, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05);
    const sw = t >= tCh; pgBox.style.display = sw ? 'none' : 'block'; A.st.style.display = sw ? 'block' : 'none'; A.tab.textContent = sw ? 'claude.ai' : 'claude.com';
    sh.upd(t, T0 + .05, [{ t: T0, x: 0, y: 0, z: .78 }, { t: T0 + .3, x: 0, y: 0, z: .78 }, { t: T0 + 1.2, x: 250, y: 200, z: 1.2 }, { t: tCh, x: 250, y: 220, z: 1.22 }]); cur0.upd(t, t < tCh ? 1 : 0);
    if (!sw) return; caType(C, MSG, t); app(u, t, tS + .05);
    app(cd, t, tCd); CL.forEach((l, i) => { l.style.opacity = t >= tCd + i * .16 ? 1 : 0; }); cd.style.display = t >= tApp ? 'none' : 'block';
    const pa = P(t, tApp, .4); Ap.style.opacity = cl(pa * 3); Ap.style.transform = `scale(${.92 + .08 * eoBack(pa)})`; show(Ap, t, tApp);
    const on = t >= tClk, tg = rows[1].tg; tg.textContent = on ? 'Accepté' : 'Envoyé'; tg.style.background = on ? SC8['Accepté'] : SC8['Envoyé']; tg.style.transform = `scale(${1 + .15 * Math.sin(Math.PI * P(t, tClk, .3))})`;
    pub.style.transform = `scale(${1 - .1 * Math.sin(Math.PI * P(t, tP + .1, .3))})`; pop(lk, t, tL, 20); show(lk, t, tL);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tApp, v: 0 }, { t: tApp + .5, v: 90 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tApp - .2, x: 0, y: 0, z: 1 }, { t: tApp + .5, x: 20, y: 100, z: 1.14 }, { t: tL + .3, x: 20, y: 150, z: 1.14 }, { t: m.end, x: 0, y: 60, z: 1 }]);
    cur.upd(t, t >= tApp + .2 && t < tL + .4 ? 1 : 0); clk(t); };
});

/* ----- 9 — un voyage sans prise de tête : recherche, appli de voyage qui se coche, puis « Ajoute une journée à Sintra » ----- */
const L9 = '9 · Voyage sans prise de tête';
scene('u9', [L9, ...howCopy('u9')], (root, m) => {
  const s = S(m, 's9'), hd = head(root, 9, L9, s, C10.u9, 'u9');
  const A = app4(root), T0 = s.start, C = chat4(A, 'Lisbonne · 4 jours');
  const tA = T0 + .1, tB = T0 + 1.2, MSG0 = ['Organise-moi 4 jours à Lisbonne', tA, tB], tS = tB + .25;
  const i0 = C.item(12, 76), u = bub4(i0, 'Organise-moi 4 jours à Lisbonne', 640);
  const i1 = C.item(102, 190), tg = tool4(i1, 'claude', 'Recherche sur le web', ['Vols pour Lisbonne', 'Hôtels du centre', 'Visites et horaires'], 0);
  const i2 = C.item(310, 590), ap = mk(i2, 'abs', null); ap.dataset.deco = ''; place(ap, 30, 0, CW - 60, 570); ap.style.cssText += `;border-radius:24px;background:#fff;border:2px solid ${CA.line};overflow:hidden;box-shadow:0 14px 34px rgba(20,15,50,.14)`;
  const pic = picture(ap, 'assets/photos/lisbonne.jpg', 0, 0, CW - 60, 220, 0); pic.style.boxShadow = 'none';
  ui(ap, 'Lisbonne · 4 jours', 24, 150, 600, 56, 'font:900 40px/1 var(--font);color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6)');
  const parts = [['Billets', 'billets'], ['Hôtel', 'hotel'], ['Visites', 'visites'], ['Budget', 'budget']];
  const P5 = parts.map(([n, w], i) => { const r = mk(ap, 'abs', null); r.dataset.deco = ''; place(r, 20, 234 + i * 64, CW - 100, 56); r.style.cssText += ';border-radius:16px;background:#F7F5FB';
    ui(r, n, 22, 0, 500, 56, 'font:900 30px/1 var(--font)'); const ck = tickBadge(r, CW - 100 - 18 - 42, 7, 42); return { r, ck, a: wt(s, w) - .3 }; });
  const day = mk(ap, 'abs', null); day.dataset.deco = ''; place(day, 20, 234 + 4 * 64, CW - 100, 56); day.style.cssText += `;border-radius:16px;background:#FFF1E6;border:3px solid ${ORANGE}`; ui(day, 'Jour 5 · Sintra', 22, 0, 500, 50, 'font:900 30px/1 var(--font)');
  const tPa = wt(s, 'modifies') - .5, TXT = 'Ajoute une journée à Sintra', tSd = tPa + 1;
  const MSG2 = [[TXT, tPa, tSd]];
  const cur = makeCursor(A.st, [{ t: T0 + 2.0, x: 880, y: 380 }, { t: tPa - .2, x: 900, y: 790 }, { t: tSd + .05, x: 960, y: 790 }]); const clk = makeClicks(A.st, cur, [tSd + .05]);
  sendEv([MSG0]); ev('whoosh', tS + .1, { dur: .4 }); P5.forEach(o => { ev('pop', o.a, { amp: .4 }); ev('tick', o.a + .1, { f: 2500, amp: .3 }); }); ticks(tPa, 10, 2600); ev('pop', tSd + .1, { amp: .45 }); ev('pop', tSd + .3, { amp: .55 }); ev('ding', tSd + .4, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05); caType(C, t < tPa - .3 ? [MSG0] : MSG2, t);
    app(u, t, tS + .05); tool4Upd(tg, t, tS + .1, tS + 1.3); app(ap, t, tS + .9);
    pic.querySelector('img').style.transform = `scale(${1.05 + .1 * io(P(t, T0, m.end - T0))})`;
    P5.forEach(({ r, ck, a }) => { const p = P(t, a, .3); ck.style.opacity = cl(p * 3); ck.style.transform = `scale(${.5 + .5 * eoBack(p)})`; r.style.background = p > 0 ? 'rgba(25,169,116,.10)' : '#F7F5FB'; });
    const pd = P(t, tSd + .3, .4); day.style.opacity = cl(pd * 3); day.style.transform = `translateX(${(1 - eoBack(pd)) * 120}px)`; show(day, t, tSd + .3);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: tS + .5, v: 0 }, { t: P5[0].a, v: 210 }, { t: tSd + .3, v: 300 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tS + .8, x: 0, y: 0, z: 1 }, { t: P5[0].a, x: 20, y: 120, z: 1.12 }, { t: tPa - .3, x: 20, y: 150, z: 1.12 }, { t: tSd + .5, x: 0, y: 200, z: 1.0 }, { t: m.end, x: 0, y: 200, z: 1 }]);
    cur.upd(t, t >= T0 + 2.0 && t < tSd + .8 && t >= tPa - .5 ? 1 : 0); clk(t); };
});

/* ----- 10 — un vrai assistant : connexions (vraie page Claude in Chrome), Drive, achats préparés, « Valider » ----- */
const L10 = '10 · Un vrai assistant';
scene('u10', [L10, ...howCopy('u10')], (root, m) => {
  const s = S(m, 's10'), hd = head(root, 10, L10, s, C10.u10, 'u10');
  const A = app4(root, { tab: 'claude.com' }), T0 = s.start;
  const pgBox = mk(A.v, 'abs', null); pgBox.dataset.deco = ''; place(pgBox, 0, 0, CW, A.VH); pgBox.style.overflow = 'hidden';
  const sh = shot(pgBox, 'assets/shots/chrome.jpg', 1280, 2400);
  const tCh = T0 + 3.0, C = chat4(A, 'Mon assistant');
  const t1a = Math.max(tCh + .3, wt(s, 'retrouve') - .5), t1b = t1a + .9, t2a = t1b + 1.2, t2b = Math.max(t2a + .8, wt(s, 'achats') - .2);
  const MSG = [['Retrouve la facture de ma chaudière', t1a, t1b], ["Commande les filtres pour l'entretien", t2a, t2b]];
  const i0 = C.item(10, 80), con = [['gmail', 'mails'], ['gdrive', 'drive'], ['gcal', 'agenda'], ['chrome', 'chrome']].map(([lg, w], i) => { const c = mk(i0, 'abs', null); c.dataset.deco = ''; place(c, 30 + i * 84, 0, 72, 72); c.style.cssText += `;border-radius:18px;background:#fff;border:3px solid ${CA.line}`; logoAt(c, lg, 12, 12, 44); return { c, a: wt(s, w) - .3 }; });
  ui(i0, 'Outils connectés', 30 + 4 * 84 + 10, 0, 420, 72, `font:700 26px/1 var(--font);color:${CA.mut};white-space:nowrap`);
  const i1 = C.item(100, 76), u1 = bub4(i1, 'Retrouve la facture de ma chaudière', 620);
  const i2 = C.item(190, 150), td = tool4(i2, 'gdrive', 'Google Drive · recherche', ['« facture chaudière »'], 0);
  const i3 = C.item(310, 100), fd = fileCard(i3, 30, 0, 640, 'Facture chaudière · mars 2025', 'PDF · Drive', PDFI, 92);
  const i4 = C.item(420, 76), u2 = bub4(i4, "Commande les filtres pour l'entretien", 700);
  const i5 = C.item(510, 150), tc = tool4(i5, 'chrome', 'Claude dans Chrome · panier', ['Ouvre le site, ajoute les filtres'], 0);
  const i6 = C.item(670, 200), cart = mk(i6, 'abs', null); cart.dataset.deco = ''; place(cart, 30, 0, CW - 60, 186); cart.style.cssText += `;border-radius:24px;background:#fff;border:4px solid ${OK_G};box-shadow:0 14px 34px rgba(20,15,50,.10)`;
  logoAt(cart, 'chrome', 26, 20, 56); ui(cart, 'Panier prêt', 98, 18, 500, 60, 'font:900 40px/1 var(--font)'); const vb = pill(cart, 'Valider', 26, 96, 300, 72, OK_G, 34); vb.style.color = '#fff';
  const tF = t1b + .4, tC = t2b + .4, tV = Math.max(tC + .9, wt(s, 'valider') - .05);
  const cur = makeCursor(A.st, [{ t: tV - .8, x: 900, y: 600 }, { t: tV, x: 30 + 26 + 150, y: 84 + 670 + 132 - 300 }]); const clk = makeClicks(A.st, cur, [tV]);
  const cur0 = makeCursor(pgBox, [{ t: T0 + .3, x: 820, y: 640 }, { t: T0 + 1.3, x: 380, y: 380 }]);
  con.forEach(o => { ev('pop', o.a, { amp: .4 }); ev('ding', o.a + .05, { f: 1175, amp: .3 }); }); sendEv(MSG); ev('ding', tF + .1, { f: 1318 }); ev('whoosh', tC - .3, { dur: .4 }); ev('pop', tV); ev('ding', tV + .1, { f: 1760 });
  return t => { hd(t); winIn(A.W.wd, t, s.start - .05);
    const sw = t >= tCh; pgBox.style.display = sw ? 'none' : 'block'; A.st.style.display = sw ? 'block' : 'none'; A.tab.textContent = sw ? 'claude.ai' : 'claude.com';
    sh.upd(t, T0 + .05, [{ t: T0, x: 0, y: 0, z: .78 }, { t: T0 + .3, x: 0, y: 0, z: .78 }, { t: T0 + 1.3, x: 250, y: 250, z: 1.25 }, { t: tCh, x: 250, y: 270, z: 1.28 }]); cur0.upd(t, t < tCh ? 1 : 0);
    if (!sw) return; caType(C, MSG, t);
    con.forEach(({ c, a }) => { const p = P(t, a, .35); c.style.borderColor = p > 0 ? OK_G : CA.line; c.style.transform = `scale(${1 + .2 * Math.sin(Math.PI * p)})`; });
    app(u1, t, t1b + .22); tool4Upd(td, t, t1b + .3, t1b + 1.1); app(fd.c, t, tF + .7); app(u2, t, t2b + .22); tool4Upd(tc, t, tC - .3, tC + .8); pop(cart, t, tC + .7, 40); show(cart, t, tC + .7);
    C.feedUpd(valAt([{ t: 0, v: 0 }, { t: t1b, v: 0 }, { t: t2b + .3, v: 300 }, { t: tC + .8, v: 520 }], t));
    A.cam(t, [{ t: 0, x: 0, y: 0, z: 1 }, { t: tV - .6, x: 0, y: 0, z: 1 }, { t: tV - .1, x: 0, y: 200, z: 1.1 }, { t: m.end, x: 0, y: 200, z: 1.1 }]);
    cur.upd(t, t >= tV - .8 ? 1 : 0); clk(t); const pv = P(t, tV, .3); vb.style.transform = `scale(${1 - .08 * Math.sin(Math.PI * pv)})`; vb.textContent = pv >= 1 ? 'Validé' : 'Valider'; };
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

/* v7 : plus de « REFLEX·IA » persistant dans les scènes (couverture et intro animée gardent la marque) */
if (typeof brand !== 'undefined') brand.style.display = 'none';
