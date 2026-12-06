/* ===== Briques « enregistrement d'écran accéléré » partagées (extraites du reel n°20 v4, 6/12/2026) =====
   Fenêtre d'application avec caméra (app4), discussion claude.ai reconstituée (chat4, bub4, tool4, say4, viewer4), curseur et clics (makeCursor/makeClicks du n°18),
   interface claude.ai (CA, IC), fileCard, pastilles. À inclure avant les scènes du reel (voir assemble.cjs). ===== */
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

/* ===== v4 (6/12/2026, retour de Hari : « enregistrement d'écran accéléré », vraies interfaces) =====
   Chaque usage = une fenêtre qui travaille : curseur et clics, saisie accélérée, blocs d'outils qui lisent puis cochent, document qui défile, caméra qui zoome.
   Vraies pages : captures de claude.com (connecteurs, fichiers, recherche web, Claude in Chrome) et de reflex-ia.com. Interface claude.ai, Gmail,
   lecteur de documents, appli : reconstitués au plus près (signalés « Reconstitution »), contenus d'exemple. */
const camV4 = (k, t) => { if (t <= k[0].t) return k[0]; for (let i = 0; i < k.length - 1; i++) { const a = k[i], b = k[i + 1]; if (t < b.t) { const p = io(P(t, a.t, b.t - a.t)); return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: lerp(a.z, b.z, p) }; } } return k[k.length - 1]; };
const valAt = (k, t) => { if (t <= k[0].t) return k[0].v; for (let i = 0; i < k.length - 1; i++) { const a = k[i], b = k[i + 1]; if (t < b.t) return lerp(a.v, b.v, io(P(t, a.t, b.t - a.t))); } return k[k.length - 1].v; };
/* fenêtre d'application : « stage » = contenu qui zoome (caméra), barre de la fenêtre fixe */
function app4(root, { tab = 'claude.ai', speed = '×8', bg = CA.bg, wy = WY, wh = WH, tag = 'Reconstitution' } = {}) {
  const W = win(root, 40, wy, CW, wh, [tab], tag); const v = W.view; v.style.background = bg; const VH = wh - 70;
  if (speed) { const sp = pill(W.bar, 'Accéléré ' + speed, CW - 26 - 250 - 230, 14, 218, 44, '#0F1020', 25); sp.style.color = '#fff'; }
  const st = mk(v, 'abs', null); st.dataset.deco = ''; st.dataset.bleed = ''; place(st, 0, 0, CW, VH); st.style.transformOrigin = '0 0';
  return { W, v, st, VH, tab: W.tabEls[0], cam: (t, k) => { const c = camV4(k, t); st.style.transform = `scale(${c.z.toFixed(4)}) translate(${(-c.x).toFixed(1)}px,${(-c.y).toFixed(1)}px)`; return c; } };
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


/* v5 (retour de Hari 6/12 : « garde les illustrations entières, ne mets pas tout dans la même fenêtre, c'est trop compact ») :
   deux fenêtres l'une sous l'autre, reliées par une flèche : A = la vraie page (captures ENTIÈRES, jamais rognées ni zoomées), B = l'outil (panneau, blocs d'activité, compteurs).
   Les badges (étiquette en haut, carte « Outils » en bas) restent hors des fenêtres. */
function duo4(root, { tabA = 'youtube.com', tabB = 'Claude in Chrome', tagA = 'Captures réelles', tagB = 'Reconstitution', bgA = '#fff', bgB = CA.bg, ay = 420, ah = 490, by = 950, bh = 440 } = {}) {
  const A = app4(root, { tab: tabA, speed: null, bg: bgA, wy: ay, wh: ah, tag: tagA }), B = app4(root, { tab: tabB, speed: null, bg: bgB, wy: by, wh: bh, tag: tagB });
  const ar = mk(root, 'abs', '<svg viewBox="0 0 60 40" width="100%" height="100%"><path d="M8 8l22 22 22-22" fill="none" stroke="#0F1020" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>'); ar.dataset.deco = ''; place(ar, 500, ay + ah + 1, 80, 46); ar.style.zIndex = 21;
  return { A, B, ar, VHA: ah - 70, VHB: bh - 70 };
}
