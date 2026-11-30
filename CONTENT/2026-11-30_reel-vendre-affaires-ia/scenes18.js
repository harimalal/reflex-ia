/* ===== reel n°18 — « Des centaines d'euros dorment chez toi » : Claude rédige tes annonces Vinted (polo Ralph Lauren) et Leboncoin (Peugeot 208 diesel)
   à partir d'une photo ; à la chaîne le soir avec Notion + Claude dans Chrome. Standard Reflex IA : ouverture en calques, captures réelles, écrans qui travaillent, sous-titres.
   Photos réelles Unsplash ; captures réelles : vinted.fr/help/373, claude.com/claude-in-chrome, impots.gouv.fr ; interfaces Vinted, Leboncoin, Notion, claude.ai et Chrome : reconstitutions signalées. ===== */
const LAYERS = [{"k":"bg","x":0,"y":0,"w":1080,"h":1920},{"k":"brand","x":301,"y":70,"w":478,"h":240,"cx":540,"cy":190},{"k":"ttl","x":0,"y":188,"w":1080,"h":564,"cx":540,"cy":469.9375},{"k":"pill","x":151,"y":1560,"w":778,"h":264,"cx":540,"cy":1692},{"k":"it0","x":48,"y":663,"w":534,"h":614,"cx":315,"cy":970},{"k":"it1","x":502,"y":686,"w":526,"h":608,"cx":765,"cy":989.9999694824219},{"k":"it2","x":11,"y":1151,"w":358,"h":358,"cx":190.00000762939453,"cy":1330},{"k":"it3","x":248,"y":1208,"w":344,"h":344,"cx":420,"cy":1380},{"k":"it4","x":488,"y":1208,"w":344,"h":344,"cx":660,"cy":1380},{"k":"it5","x":711,"y":1151,"w":358,"h":358,"cx":890,"cy":1330}];
/* ===== commun (standard Reflex IA, validé par Hari le 30/11/2026) : ouverture jamais figée + sous-titres en bas, sur une ligne, mot surligné de la couleur de la scène =====
   À coller au début de scenesNN.js (après le commentaire d'en-tête), précédé de « const LAYERS = <assets/layers/layers.json>; » (node layers.cjs <dossier>).
   Dans scenesNN.js : scene('intro', [], introCover);  —  dans story.html, __setTime appelle window.__subs(t) (déjà branché dans story.template.html).
   OUV : réglages de l'ouverture. Retour de Hari : « le zoom est pas mal, mais encore plus incisif » → valeurs par défaut renforcées. */
const OUV = { bgZoom: .32, fgZoom: .10, kick: .05, punchFg: 1.8, punchBg: .5, pop: .28, popRot: 12, pillY: 720, subTop: 1536 };
/* --- sous-titres : groupes de mots (une ligne), qui défilent ; le mot dit est surligné de la couleur de la scène --- */
const SUB_Y = 1552, SUB_H = 104, SUB_FS = 62, SUB_W = 780;
const subAccent = id => { const o = ORIG[id] || ORIG.intro; const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(o[1]); return m ? `rgb(${m[1]},${m[2]},${m[3]})` : '#6C5CE7'; };
(function subsInit() {
  const raw = []; TL.scenes.forEach(sc => sc.sent.forEach(s => (s.words || []).forEach(w => raw.push({ w: w.w, t0: w.t0, t1: w.t1, sc: sc.id, se: s.id }))));
  const W = []; let pre = '';
  raw.forEach(x => {
    if (/^[«“(]+$/.test(x.w)) { pre += x.w + ' '; return; }
    if (/^[»”):;!?.,…—–-]+$/.test(x.w)) { if (W.length) W[W.length - 1].w += (/^[»:;!?]/.test(x.w) ? ' ' : '') + x.w; return; }
    W.push(Object.assign({}, x, { w: pre + x.w.replace(/\s*([»:;!?])$/, ' $1') })); pre = '';
  });
  const cv = document.createElement('canvas').getContext('2d'); cv.font = `900 ${SUB_FS}px 'Inter Display','Inter','Helvetica Neue',Arial,sans-serif`;
  const width = ws => cv.measureText(ws.map(x => x.w).join(' ')).width + ws.length * 12;
  const G = []; let cur = [];
  W.forEach((x, i) => {
    const prev = cur[cur.length - 1];
    if (cur.length && (cur.length >= 4 || prev.se !== x.se || x.t0 - prev.t1 > .45 || width([...cur, x]) > SUB_W)) { G.push(cur); cur = []; }
    cur.push(x); if (/[.,:;!?»…]$/.test(x.w) && cur.length >= 2) { G.push(cur); cur = []; }
  });
  if (cur.length) G.push(cur);
  const grp = G.map((ws, i) => { const nx = G[i + 1]; const t0 = ws[0].t0 - .06, last = ws[ws.length - 1]; return { ws, t0, end: nx ? Math.min(nx[0].t0 - .06, last.t1 + .6) : last.t1 + .8 }; });
  const layer = mk(stage, 'abs', null); layer.style.cssText += ';left:0;top:0;width:1080px;height:1920px;z-index:102;pointer-events:none';
  const box = txt(layer, 'sub', '', (1080 - 900) / 2, SUB_Y, 900, SUB_H); box.dataset.deco = ''; box.dataset.bleed = '';
  box.style.cssText += `;display:flex;align-items:center;justify-content:center;white-space:nowrap;font:900 ${SUB_FS}px/1 var(--font);letter-spacing:-.02em;color:#fff`;
  const bar = document.createElement('div'); bar.style.cssText = 'display:flex;align-items:center;gap:0 .14em;padding:14px 20px;border-radius:30px;background:rgba(15,16,32,.86);box-shadow:0 14px 34px rgba(15,16,32,.30)'; box.appendChild(bar);
  let shown = -1, spans = [];
  window.__subs = t => {
    const k = grp.findIndex(g => t >= g.t0 && t < g.end);
    if (k !== shown) { shown = k; bar.innerHTML = ''; spans = k < 0 ? [] : grp[k].ws.map(x => { const s = document.createElement('span'); s.textContent = x.w; s.style.cssText = 'padding:.1em .16em;border-radius:16px'; bar.appendChild(s); return s; }); }
    if (k < 0) { box.style.opacity = 0; return; }
    /* pendant la poussée entre deux scènes, le contenu qui monte traverse la bande : sous-titres masqués le temps de la transition */
    const tr = TL.scenes.slice(1).some(sc => t >= sc.start - .02 && t < sc.start + .47);
    const g = grp[k], p = P(t, Math.max(g.t0, ...TL.scenes.slice(1).filter(sc => sc.start <= t).map(sc => sc.start + .47)), .16); box.style.opacity = tr ? 0 : cl(p * 2.5); box.style.transform = `translateY(${(1 - eo(p)) * 26}px)`;
    g.ws.forEach((x, i) => { const nx = g.ws[i + 1]; const on = t >= x.t0 - .03 && (nx ? t < nx.t0 - .03 : t < g.end); const s = spans[i];
      s.style.background = on ? subAccent(x.sc) : 'transparent'; });
  };
})();

/* --- ouverture : la couverture découpée en calques (image 0 = la couverture), puis tout bouge : zoom avant (fond plus lent),
       logos ou bulles qui rebondissent l'un après l'autre et flottent, la pastille monte au centre, le bloc du bas se lève pour laisser
       la place aux sous-titres, et zoom « punch » vers la scène suivante --- */
function introCover(root, m) {
  const t0 = m.start, E = m.end - m.start;
  const lay = (parent, L) => { const d = mk(parent, 'abs', null); d.dataset.deco = ''; d.dataset.bleed = ''; place(d, L.x, L.y, L.w, L.h); const i = img(d, `assets/layers/${L.k}.png`); i.style.cssText += ';display:block;width:100%;height:100%';
    if (L.cx != null) d.style.transformOrigin = `${L.cx - L.x}px ${L.cy - L.y}px`; return d; };
  const bg = lay(root, LAYERS.find(l => l.k === 'bg')); bg.style.transformOrigin = '50% 40%';
  const fg = mk(root, 'abs', null); fg.dataset.deco = ''; fg.dataset.bleed = ''; place(fg, 0, 0, 1080, 1920); fg.style.transformOrigin = '540px 760px';
  const get = k => LAYERS.filter(l => l.k.startsWith(k));
  const TT = get('ttl').map(L => lay(fg, L)), IT = get('it').map(L => ({ L, e: lay(fg, L) })), TG = get('tag').map(L => ({ L, e: lay(fg, L) })), PL = get('pill').map(L => ({ L, e: lay(fg, L) }));
  const BR = get('brand').map(L => lay(root, L));
  const low = Math.max(...IT.map(o => o.L.y + o.L.h - 80), ...TG.map(o => o.L.y + o.L.h - 80));
  /* le bloc du bas se lève assez pour que, même zoomé (origine y = 760), il reste au-dessus des sous-titres */
  const SMAX = 1 + OUV.fgZoom + OUV.kick * 1.4, LIFT = Math.max(0, low - 760 - (OUV.subTop - 760) / SMAX);
  const tL = t0 + .15, tIt = IT.map((_, i) => t0 + .3 + i * .14), tPl = t0 + .12, tTg = t0 + .9, tEnd = m.end - .42;
  ev('thump', tL, { amp: .6 }); tIt.forEach((a, i) => { ev('pop', a, { amp: .55 }); if (i % 2 === 0) ev('ding', a + .06, { f: 1046 + i * 130, amp: .45 }); });
  ev('whoosh', tPl, { dur: .5 }); ev('pop', tPl + .45); ev('whoosh', tEnd + .05, { dur: .5 });
  return t => {
    const z = io(P(t, tL, Math.max(.5, tEnd - tL))), pu = P(t, tEnd, .42), punch = pu * pu;
    const kk = OUV.kick * Math.sin(Math.PI * P(t, tL, .35));   /* à-coup de zoom au départ */
    bg.style.transform = `scale(${1 + OUV.bgZoom * z + kk + OUV.punchBg * punch})`;
    fg.style.transform = `scale(${(1 + OUV.fgZoom * z + kk * 1.4) * (1 + OUV.punchFg * punch)})`; fg.style.opacity = 1 - punch;
    TT.forEach(e => { const p = P(t, t0 + .22, .5); e.style.transform = `scale(${1 + .07 * Math.sin(Math.PI * p)}) translateY(${Math.sin(t * 1.6) * 5 * cl((t - t0) * 2)}px)`; });
    const lift = -LIFT * eo(P(t, tL, .6)), fl = cl((t - tL) * 2);
    IT.forEach(({ e }, i) => { const p = P(t, tIt[i], .45);
      e.style.transform = `translate(${Math.cos(t * 1.7 + i * 1.3) * 6 * fl}px,${lift + Math.sin(t * 2.1 + i * 1.1) * 10 * fl}px) rotate(${OUV.popRot * Math.sin(Math.PI * p) * (i % 2 ? -1 : 1) + Math.sin(t * 1.4 + i) * 1.5 * fl}deg) scale(${1 + OUV.pop * Math.sin(Math.PI * p)})`; });
    TG.forEach(({ e }) => { const p = P(t, tTg, .6); e.style.transform = `translateY(${lift}px) rotate(${8 * Math.sin(Math.PI * 2 * p) * (1 - p)}deg) scale(${1 + .1 * Math.sin(Math.PI * p)})`; });
    PL.forEach(({ L, e }) => { const p = eoBack(P(t, tPl, .55)), dy = (OUV.pillY - (L.cy || OUV.pillY)) * p; e.style.transform = `translateY(${dy + Math.sin(t * 1.9) * 6 * cl((t - tPl - .5) * 2)}px) scale(${1 + .08 * Math.sin(Math.PI * P(t, tPl + .4, .4))})`; });
  };
}

/* Briques « écrans qui travaillent » (reel n°17, standard Reflex IA du 30/11/2026). Extraites de scenes17.js : à coller dans scenesNN.js, après le module commun. */
const PEND = []; window.__wait = () => Promise.all(PEND.splice(0));
const TOOLS = { claude: ['Claude', 'logo'] };
const ORDER = ['claude'];
const TILE = 96, LAB_Y = 292, LAB_H = 120;
const INK = '#0F1020', MUTED = '#6A6B80', LINE = '#E4E2EE', SOFT = '#F2F1F7';
function badge(parent, k, x, y, d = TILE) {
  const [n, c] = TOOLS[k]; const e = mk(parent, 'abs', null); e.dataset.deco = ''; place(e, x, y, d, d);
  e.style.cssText += `;border-radius:${d * .26}px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 ${d * .1}px ${d * .26}px rgba(20,15,50,.16)`;
  const i = img(e, `assets/logos/${k}.png`); i.style.cssText += `;width:${d * .64}px;height:${d * .64}px;object-fit:contain`;
  return e;
}
/* mot de la voix → instant (début du n-ième mot qui contient `sub`) */
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const wt = (s, sub, n = 0) => { const k = norm(sub); const w = s.words.filter(x => norm(x.w).includes(k))[n]; return w ? w.t0 : s.start; };
/* briques d'interface */
const card = (root, x, y, w, h) => { const c = mk(root, 'abs', null); c.dataset.deco = ''; place(c, x, y, w, h); c.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 18px 48px rgba(20,15,50,.14);overflow:hidden'; return c; };
const ui = (parent, html, x, y, w, h, css = '') => { const e = txt(parent, 'ui', html, x, y, w, h); e.style.cssText += ';display:flex;align-items:center;color:' + INK + ';letter-spacing:-.015em;' + css; return e; };
const pill = (parent, html, x, y, w, h, bg = 'var(--yellow)', fs = 30) => ui(parent, html, x, y, w, h, `justify-content:center;border-radius:999px;background:${bg};font:900 ${fs}px/1 var(--font)`);
const logoAt = (parent, k, x, y, d) => { const i = img(parent, `assets/logos/${k}.png`); i.style.cssText += `;position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;object-fit:contain`; return i; };
const dots = (parent, x, y) => { const e = mk(parent, 'abs', '<i></i><i></i><i></i>'); e.dataset.deco = ''; place(e, x, y, 130, 50); e.style.cssText += ';display:flex;gap:14px;align-items:center';
  [...e.children].forEach(d => d.style.cssText = 'width:22px;height:22px;border-radius:50%;background:#B9B6CC;display:block'); return e; };
const dotsUpd = (e, t, a, b) => { const on = t >= a && t < b; e.style.opacity = on ? 1 : 0; [...e.children].forEach((d, i) => d.style.transform = `translateY(${on ? -8 * Math.max(0, Math.sin(t * 9 - i * .9)) : 0}px)`); };
const pop = (e, t, a, dy = 60) => { const p = P(t, a, .4); put(e, { y: (1 - eoBack(p)) * dy + Math.sin(t * 1.5 + a) * 6 * p, s: (.94 + .06 * eoBack(p)) * (1 + .008 * Math.sin(t * 1.1 + a) * p), op: cl(p * 3) }); };
const typeIn = (e, full, t, a, b) => { const n = Math.round(full.length * cl((t - a) / Math.max(.2, b - a))); e.textContent = full.slice(0, n); };
/* ----- vraie matière : extraits des reels 11 à 16 (15 i/s, 45 images), couvertures 1 à 16, images rendues du n°16, journaux réels du n°16 ----- */
const SHADOW = '0 24px 60px rgba(20,15,50,.30)';
const FR = (k, n) => `assets/clips/${k}/${String(n).padStart(2, '0')}.jpg`;
function vid(parent, key, x, y, w, h, rad = 30) {
  const d = mk(parent, 'abs vid', null); d.dataset.deco = ''; place(d, x, y, w, h);
  d.style.cssText += `;overflow:hidden;border-radius:${rad}px;box-shadow:${SHADOW};background:#0B1230;outline:5px solid #fff;outline-offset:-1px`;
  const i = img(d, FR(key, 1)); i.style.cssText += ';display:block;width:100%;height:100%;object-fit:cover';
  let cur = FR(key, 1);
  const set = (t, t0 = 0) => { const n = 1 + (Math.floor(Math.max(0, t - t0) * 15) % 45); const s = FR(key, n); if (s !== cur) { cur = s; i.src = s; PEND.push(i.decode().catch(() => {})); } };
  return { el: d, set };
}
const picture = (parent, src, x, y, w, h, rad = 22) => { const d = mk(parent, 'abs', null); d.dataset.deco = ''; place(d, x, y, w, h); d.style.cssText += `;overflow:hidden;border-radius:${rad}px;box-shadow:${SHADOW};background:#fff`;
  const i = img(d, src); i.style.cssText += ';display:block;width:100%;height:100%;object-fit:cover'; return d; };
/* carte sombre façon éditeur / terminal : barre de titre + lignes */
function darkCard(root, x, y, w, h, title) {
  const c = mk(root, 'abs', null); c.dataset.deco = ''; place(c, x, y, w, h); c.style.cssText += ';background:#0F1020;border-radius:34px;box-shadow:0 22px 60px rgba(15,16,32,.35);overflow:hidden';
  const bar = mk(c, 'abs', '<i></i><i></i><i></i>'); bar.dataset.deco = ''; place(bar, 30, 28, 120, 28); bar.style.cssText += ';display:flex;gap:14px';
  ['#FF5F57', '#FEBC2E', '#28C840'].forEach((col, i) => bar.children[i].style.cssText = `width:24px;height:24px;border-radius:50%;background:${col};display:block`);
  ui(c, title, 170, 16, w - 200, 52, 'font:700 34px/1 var(--mono);color:#8C8FA8');
  return c;
}
const codeLines = (c, lines, x, y, w, lh, fs = 32) => lines.map((html, i) => ui(c, html, x, y + i * lh, w, lh, `font:600 ${fs}px/1.2 var(--mono);color:#E6E6F0;white-space:pre`));
const K = s => `<span style="color:#9AD1FF">${s}</span>`, Sx = s => `<span style="color:#FFE08A">${s}</span>`, G = s => `<span style="color:#7BE0A8">${s}</span>`, Mu = s => `<span style="color:#8C8FA8">${s}</span>`;
const revealLines = (els, t, times) => els.forEach((e, i) => { const p = P(t, times[i], .25); e.style.opacity = cl(p * 2); e.style.transform = `translateX(${(1 - eo(p)) * 30}px)`; });
/* frise des 5 étapes (pastilles numérotées, sans texte hors des pastilles) */
function stepper(root, k) {
  const W = 5, d = 64, gap = (846 - W * d) / (W - 1);
  const ln = mk(root, 'abs', null); ln.dataset.deco = ''; place(ln, 84 + d / 2, 440 + d / 2 - 3, 846 - d, 6); ln.style.cssText += ';background:rgba(15,16,32,.10);border-radius:3px';
  const fill = mk(root, 'abs', null); fill.dataset.deco = ''; place(fill, 84 + d / 2, 440 + d / 2 - 3, 846 - d, 6); fill.style.cssText += ';background:var(--violet);border-radius:3px;transform-origin:0 50%';
  const dots = [...Array(W)].map((_, i) => { const e = ui(root, String(i + 1), 84 + i * (d + gap), 440, d, d, `justify-content:center;border-radius:50%;font:900 32px/1 var(--font);background:#fff;color:${MUTED};box-shadow:0 6px 16px rgba(20,15,50,.12)`); e.dataset.deco = ''; return e; });
  return (t, a) => { const p = eo(P(t, a, .6)); fill.style.transform = `scaleX(${((k - 1) + p) / (W - 1) * (k > 1 || p > 0 ? 1 : 0)})`; dots.forEach((e, i) => { const on = i < k - 1 || (i === k - 1 && t >= a); e.style.background = on ? 'var(--violet)' : '#fff'; e.style.color = on ? '#fff' : MUTED; e.style.transform = i === k - 1 ? `scale(${1 + .25 * Math.sin(P(t, a, .4) * Math.PI)})` : 'none'; }); };
}

/* ----- panneau Claude Code : la demande en français (bulle tapée), puis la réponse ----- */
function askPanel(root, prompt) {
  const c = card(root, 84, 540, 846, 980);
  logoAt(c, 'claude', 32, 28, 64);
  ui(c, 'Claude Code', 112, 28, 400, 64, 'font:900 44px/1 var(--font)');
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 116, 846, 3); sep.style.background = LINE;
  const qb = ui(c, '', 120, 140, 696, 190, `align-items:flex-start;padding:26px 32px;border-radius:40px 40px 10px 40px;background:${SOFT};font:800 46px/1.25 var(--font)`);
  return { c, qb, full: prompt };
}
const typeBubble = (e, full, t, a, d = 1.1) => { const n = Math.round(full.length * cl((t - a) / d)); e.textContent = n ? full.slice(0, n) : ''; e.style.opacity = t >= a - .05 ? 1 : 0; };
const ansRow = (c, y, h, bg = SOFT) => { const r = mk(c, 'abs', null); r.dataset.deco = ''; place(r, 36, y, 774, h); r.style.cssText += `;border-radius:28px;background:${bg}`; return r; };

/* ===== v3 (retour de Hari : « montre l'outil en train d'opérer ») : chaque étape = la demande en français + l'écran qui travaille.
   Captures réelles du 30/11/2026 : recherche YouTube « claude code video editing », claude.com/pricing. Écrans de script et de montage : reconstitutions, signalées. ===== */
const SPIN = '<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="15" fill="none" stroke="#E4E2EE" stroke-width="6"/><path d="M20 5a15 15 0 0 1 15 15" fill="none" stroke="#6C5CE7" stroke-width="6" stroke-linecap="round"/></svg>';
/* barre Claude Code : la demande tapée + l'état (sablier qui tourne → coche verte) */
function ccBar(root, prompt) {
  prompt = prompt.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
  const c = card(root, 84, 530, 846, 250);
  logoAt(c, 'claude', 30, 24, 60);
  ui(c, 'Claude Code', 104, 22, 330, 64, 'font:900 40px/1 var(--font)');
  const sp = mk(c, 'abs', SPIN); sp.dataset.deco = ''; place(sp, 450, 34, 42, 42);
  const ok = mk(c, 'abs', ICON.check()); ok.dataset.deco = ''; place(ok, 450, 34, 42, 42); ok.style.cssText += ';border-radius:50%;background:var(--green);padding:7px';
  const stx = ui(c, '', 506, 22, 318, 64, `font:800 31px/1 var(--font);color:${MUTED};white-space:nowrap`);
  const qb = ui(c, '', 30, 104, 786, 124, `padding:0 28px;border-radius:30px 30px 8px 30px;background:${SOFT};font:800 38px/1.22 var(--font)`);
  return { c, upd(t, tQ, dQ, steps) {
    typeBubble(qb, prompt, t, tQ, dQ);
    let cur = null; steps.forEach(s => { if (t >= s[0]) cur = s; });
    stx.textContent = cur ? cur[1] : ''; stx.style.color = cur && cur[2] ? '#0E7A50' : MUTED;
    sp.style.opacity = cur && !cur[2] ? 1 : 0; sp.style.transform = `rotate(${t * 420}deg)`;
    const po = cur && cur[2] ? P(t, cur[0], .3) : 0; ok.style.opacity = po > 0 ? 1 : 0; ok.style.transform = `scale(${.4 + .6 * eoBack(po)})`;
  } };
}
/* fenêtre (navigateur ou logiciel) : barre avec onglets, zone d'affichage */
function win(root, x, y, w, h, tabs, tag) {
  const wd = mk(root, 'abs', null); wd.dataset.deco = ''; place(wd, x, y, w, h); wd.style.cssText += ';background:#fff;border-radius:30px;box-shadow:0 22px 60px rgba(20,15,50,.22);overflow:hidden';
  const bar = mk(wd, 'abs', null); bar.dataset.deco = ''; place(bar, 0, 0, w, 70); bar.style.background = '#ECEAF3';
  const dd = mk(bar, 'abs', '<i></i><i></i><i></i>'); dd.dataset.deco = ''; place(dd, 26, 25, 100, 22); dd.style.cssText += ';display:flex;gap:12px';
  ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => dd.children[i].style.cssText = `width:20px;height:20px;border-radius:50%;background:${c};display:block`);
  const tabEls = tabs.map((n, i) => ui(bar, n, 128 + i * 236, 12, 226, 58, `justify-content:center;border-radius:18px 18px 0 0;font:800 26px/1 var(--font);white-space:nowrap;background:${i ? '#DCD9E6' : '#fff'};color:${i ? MUTED : INK}`));
  if (tag) pill(bar, tag, w - 26 - 250, 14, 250, 44, 'var(--yellow)', 25);
  const view = mk(wd, 'abs', null); view.dataset.deco = ''; place(view, 0, 70, w, h - 70); view.style.cssText += ';overflow:hidden;background:#fff';
  return { wd, bar, view, tabEls };
}
/* capture réelle dans la fenêtre : caméra (x, y = coin haut-gauche en pixels de la capture, z = zoom), chargement en squelette */
function shot(view, src, W, H) {
  const sk = mk(view, 'abs', [0, 1, 2, 3].map(i => `<i style="position:absolute;left:30px;top:${40 + i * 150}px;width:300px;height:120px;border-radius:16px;background:#EEEDF3;display:block"></i><i style="position:absolute;left:360px;top:${52 + i * 150}px;width:420px;height:26px;border-radius:13px;background:#EEEDF3;display:block"></i><i style="position:absolute;left:360px;top:${96 + i * 150}px;width:260px;height:22px;border-radius:11px;background:#F2F1F6;display:block"></i>`).join('')); sk.dataset.deco = ''; place(sk, 0, 0, 846, 700);
  const inner = mk(view, 'abs', null); inner.dataset.deco = ''; place(inner, 0, 0, W, H); inner.style.transformOrigin = '0 0';
  const im = img(inner, src); im.style.cssText += `;position:absolute;left:0;top:0;width:${W}px;height:${H}px`;
  const camAt2 = (k, t) => { if (t <= k[0].t) return k[0]; for (let i = 0; i < k.length - 1; i++) { const a = k[i], b = k[i + 1]; if (t < b.t) { const p = io(P(t, a.t, b.t - a.t)); return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: lerp(a.z, b.z, p) }; } } return k[k.length - 1]; };
  return { inner, cam: camAt2, upd(t, tLoad, keys) { const c = camAt2(keys, t); inner.style.transform = `scale(${c.z}) translate(${-c.x}px,${-c.y}px)`; const p = P(t, tLoad, .3); inner.style.opacity = p; sk.style.opacity = 1 - p; return c; } };
}
/* surlignage dans la capture (coordonnées de la capture) */
const mark = (inner, x, y, w, h, col = 'var(--yellow)') => { const e = mk(inner, 'abs', null); e.dataset.deco = ''; place(e, x, y, w, h); e.style.cssText += `;border:7px solid ${col};border-radius:18px;background:rgba(255,217,59,.16);box-shadow:0 0 0 6px rgba(255,255,255,.7)`; return e; };
const markUpd = (e, t, a) => { const p = P(t, a, .35); e.style.opacity = cl(p * 3); e.style.transform = `scale(${1.15 - .15 * eoBack(p)})`; };
const tick = (inner, x, y, d = 52) => { const e = mk(inner, 'abs', ICON.check()); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:var(--green);padding:${d * .16}px;box-shadow:0 6px 16px rgba(25,169,116,.35)`; return e; };
const winIn = (w, t, a, out = 1e9) => { const p = P(t, a, .45), q = P(t, out, .35); put(w, { y: (1 - eoBack(p)) * 200 - 40 * eo(q), s: (.94 + .06 * eoBack(p)) * (1 - .06 * eo(q)), op: cl(p * 3) * (1 - q) }); w.style.visibility = q >= 1 || p <= 0 ? 'hidden' : 'visible'; };
const tabsUpd = (tabEls, t, times) => tabEls.forEach((e, i) => { const p = P(t, times[i], .3); e.style.opacity = cl(p * 3); e.style.transform = `translateY(${(1 - eo(p)) * 40}px)`; });
const ticks = (a, n, f = 2500) => { for (let k = 0; k < n; k++) ev('tick', a + k * .1, { f: f + (k % 4) * 70, amp: .28 }); };


/* ----- n°18 : réglages propres ----- */
OUV.pillY = 2150;   /* la pastille de la couverture sort par le bas (pas de place libre au milieu, laisse la place aux sous-titres) */
const VT = '#007782', VT2 = '#09B1BA', LBC = '#EC5A13';
const exTag = (parent, x, y, w = 150) => pill(parent, 'Exemple', x, y, w, 46, '#FFE9A8', 24);
const lbcLogo = (parent, x, y, fs = 40) => ui(parent, 'leboncoin', x, y, fs * 5.2, fs * 1.4, `font:900 ${fs}px/1 var(--font);color:${LBC};letter-spacing:-.03em;white-space:nowrap`);
const vtLogo = (parent, x, y, fs = 44) => ui(parent, 'Vinted', x, y, fs * 3.6, fs * 1.4, `font:900 ${fs}px/1 var(--font);color:${VT};font-style:italic;letter-spacing:-.04em;white-space:nowrap`);
const fieldRow = (parent, y, label, w = 786, h = 92) => { const r = mk(parent, 'abs', null); r.dataset.deco = ''; place(r, 30, y, w, h); r.style.cssText += ';border-bottom:2px solid #ECEBF2';
  ui(r, label, 0, 0, 250, h, `font:700 30px/1 var(--font);color:${MUTED};white-space:nowrap`); const v = ui(r, '', 250, 0, w - 250, h, 'font:800 33px/1.15 var(--font);white-space:nowrap;overflow:hidden'); return { r, v }; };
const fillAt = (f, txt, t, a, d = .45) => { const n = Math.round(txt.length * cl((t - a) / d)); f.v.textContent = txt.slice(0, n); f.r.style.background = t >= a && t < a + d + .25 ? 'rgba(255,217,59,.18)' : 'transparent'; };
const camIcon = '<svg viewBox="0 0 48 48" width="100%" height="100%"><rect x="6" y="14" width="36" height="26" rx="6" fill="none" stroke="#6A6B80" stroke-width="3.5"/><path d="M17 14l3-5h8l3 5" fill="none" stroke="#6A6B80" stroke-width="3.5" stroke-linejoin="round"/><circle cx="24" cy="27" r="7" fill="none" stroke="#6A6B80" stroke-width="3.5"/></svg>';
const winZ = (w, t, a, out = 1e9) => { const p = P(t, a, .4), q = P(t, out, .3); put(w, { s: (.9 + .1 * eoBack(p)) * (1 - .05 * eo(q)), op: cl(p * 3) * (1 - q) }); w.style.visibility = q >= 1 || p <= 0 ? 'hidden' : 'visible'; };   /* entrée en zoom : ne traverse pas la bande des sous-titres */
/* fenêtre « claude.ai » (reconstitution) : en-tête Claude */
function claudeWin(root, y = 460, h = 1080) { const W = win(root, 84, y, 846, h, ['claude.ai'], 'Reconstitution'); logoAt(W.view, 'claude', 30, 22, 52); ui(W.view, 'Claude', 96, 18, 300, 60, 'font:900 38px/1 var(--font)'); return W; }

/* ----- v2 (retour de Hari) : Claude remplit lui-même les champs (Claude dans Chrome) ; curseur « Claude » ----- */
function claudeCursor(root, pts) {
  const cur = makeCursor(root, pts);
  const tag = mk(root, 'abs', 'Claude'); tag.dataset.deco = ''; tag.style.cssText += ';z-index:51;height:44px;padding:0 18px;border-radius:999px;background:#D97757;color:#fff;font:900 26px/44px var(--font);white-space:nowrap';
  return { cur, upd(t, vis) { cur.upd(t, vis); const q = cur.pos(t); tag.style.opacity = vis ? (t >= pts[0].t - .05 ? 1 : 0) : 0; tag.style.transform = `translate(${q.x + 34}px,${q.y + 46}px)`; } };
}
function fillBadge(view, x, y, w) { const b = mk(view, 'abs', null); b.dataset.deco = ''; place(b, x, y, w, 76); b.style.cssText += ';border-radius:999px;background:#FFF3EC;border:3px solid #D97757';
  logoAt(b, 'claude', 16, 14, 44); const sp = mk(b, 'abs', SPIN); sp.dataset.deco = ''; place(sp, w - 56, 18, 38, 38); const ok = mk(b, 'abs', ICON.check()); ok.dataset.deco = ''; place(ok, w - 56, 18, 38, 38); ok.style.cssText += ';border-radius:50%;background:var(--green);padding:6px';
  const tx = ui(b, '', 70, 0, w - 140, 70, 'font:900 27px/1 var(--font);white-space:nowrap');
  return (t, a, done) => { const fin = t >= done; tx.textContent = fin ? 'Champs remplis' : 'Claude remplit…'; sp.style.opacity = t >= a && !fin ? 1 : 0; sp.style.transform = `rotate(${t * 420}deg)`; ok.style.opacity = fin ? 1 : 0; b.style.opacity = t >= a ? 1 : 0; }; }

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], (root, m) => {   /* couverture en calques + compteur « 320 € » sur « trois cent vingt euros » */
  const f = introCover(root, m), s1 = S(m, 's1');
  const cnt = mk(root, 'abs', null); cnt.dataset.deco = ''; cnt.dataset.bleed = ''; place(cnt, 215, 880, 650, 250); cnt.style.cssText += ';z-index:20;border-radius:48px;background:#FFD93B;box-shadow:0 30px 70px rgba(0,0,0,.55)';
  const v = ui(cnt, '0 €', 0, 14, 650, 160, 'justify-content:center;font:900 128px/1 var(--font);letter-spacing:-.05em');
  ui(cnt, 'par foyer, en moyenne', 0, 192, 650, 46, 'justify-content:center;font:800 36px/1 var(--font)');
  const tC = wt(s1, 'trois') - .2, tO = m.end - .5;
  ev('pop', tC, { amp: .7 }); for (let k = 0; k < 9; k++) ev('tick', tC + .12 + k * .09, { f: 1600 + k * 120, amp: .4 }); ev('ding', tC + 1.0, { f: 1760 });
  return t => { f(t); const p = P(t, tC, .45), q = P(t, tO, .3);
    put(cnt, { s: (.4 + .6 * eoBack(p)) * (1 + .05 * Math.sin(Math.PI * P(t, tC + 1, .4))), r: 0, op: cl(p * 3) * (1 - q) }); cnt.style.visibility = t < tC || q >= 1 ? 'hidden' : 'visible';
    v.textContent = Math.round(320 * eo(P(t, tC + .1, .9))) + ' €'; };
});

/* ----- 1 — le résultat d'abord : les deux annonces finies (vraies photos, annonces d'exemple) ----- */
function listingCard(root, x, y, photo, pos, head, lines, price) {
  const c = card(root, x, y, 413, 860);
  const hd = mk(c, 'abs', null); hd.dataset.deco = ''; place(hd, 0, 0, 413, 86); hd.style.background = '#fff';
  head(hd); exTag(c, 413 - 24 - 150, 20);
  const ph = picture(c, photo, 24, 96, 365, 520, 22); ph.querySelector('img').style.objectPosition = pos;
  if (price) ui(c, price, 24, 636, 365, 76, 'font:900 60px/1 var(--font)');
  lines.forEach((l, i) => ui(c, l, 24, (price ? 724 : 640) + i * 66, 365, 60, `font:${i ? 700 : 800} ${i ? 30 : 33}px/1.1 var(--font);color:${i ? MUTED : INK}`));
  return c;
}
scene('resultat', ['Le résultat', 'Rempli par Claude'], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Le résultat', a: s2.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const A = listingCard(root, 84, 470, 'assets/photos/polo.jpg', '50% 32%', hd => vtLogo(hd, 24, 16), ['Polo Ralph Lauren', 'M · Très bon état'], '25,00 €');
  const B = listingCard(root, 517, 470, 'assets/photos/p208.jpg', '70% 55%', hd => lbcLogo(hd, 24, 20, 38), ['Peugeot 208 diesel', '2021 · 68 000 km', 'Entretien à jour'], null);
  const by = mk(root, 'abs', null); by.dataset.deco = ''; place(by, 290, 1380, 500, 110); by.style.cssText += ';border-radius:999px;background:#fff;box-shadow:0 18px 40px rgba(20,15,50,.2)';
  logoAt(by, 'claude', 26, 23, 64); ui(by, 'Rempli par Claude', 104, 0, 380, 110, 'font:900 42px/1 var(--font)');
  const tA = s2.start + .05, tB = tA + .3, tY = wt(s2, 'remplit') - .1, tF = wt(s2, 'photo') - .05;
  ev('whoosh', tA, { dur: .45 }); ev('pop', tA + .1); ev('pop', tB + .1); ev('ding', tY, { f: 1568 }); ev('thump', tF, { amp: .5 });
  return t => { lab(t);
    [[A, tA, -1], [B, tB, 1]].forEach(([c, a, sg]) => { const p = P(t, a, .5), z = .04 * Math.sin(Math.PI * P(t, tF, .5)); put(c, { y: (1 - eoBack(p)) * 300 + Math.sin(t * 1.5 + sg) * 6 * p, r: sg * 2.5 * eo(p), s: (.8 + .2 * eoBack(p)) * (1 + .03 * io(P(t, tA, 3.4)) + z), op: cl(p * 3) }); });
    pop(by, t, tY, 60); };
});

/* ----- 2 — le problème : le temps (vraie photo d'une pile de vêtements) ; 17 % seulement revendent ----- */
const CH = [['Photos', 'photos'], ['Titre', 'titre'], ['Description', 'description'], ['Prix', 'prix']];
scene('probleme', ['Le problème', 'Photos', 'Titre', 'Description', 'Prix'], (root, m) => {
  const s3 = S(m, 's3');
  const lab = swap(root, 'lbl', [{ html: 'Le problème', a: s3.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const ph = picture(root, 'assets/photos/pile.jpg', 84, 460, 846, 600, 34);
  const chips = CH.map(([n], i) => { const c = card(root, 84 + (i % 2) * 433, 1090 + Math.floor(i / 2) * 220, 413, 196);
    const ic = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><circle cx="24" cy="24" r="17" fill="none" stroke="#E5383B" stroke-width="4"/><path d="M24 14v11l7 4" stroke="#E5383B" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'); ic.dataset.deco = ''; place(ic, 28, 48, 100, 100);
    ui(c, n, 140, 0, 260, 196, 'font:900 46px/1 var(--font)'); return c; });
  const st = card(root, 84, 1090, 846, 420);
  ui(st, '17 %', 0, 24, 846, 180, 'justify-content:center;font:900 168px/1 var(--font);letter-spacing:-.05em;color:#E5383B');
  ui(st, 'revendent régulièrement', 0, 250, 846, 70, 'justify-content:center;font:900 50px/1 var(--font)');
  ui(st, 'Sondage OpinionWay pour Leboncoin, 2025', 0, 330, 846, 50, `justify-content:center;font:700 28px/1 var(--font);color:${MUTED}`);
  const tC = CH.map(c => wt(s3, c[1]) - .1), tR = wt(s3, 'resultat') - .1;
  ev('whoosh', s3.start, { dur: .4 }); tC.forEach((a, i) => { ev('pop', a); ev('tick', a + .05, { f: 2200 + i * 200, amp: .4 }); }); ev('whoosh', tR, { dur: .5 }); ev('thump', tR + .3, { amp: .7 });
  return t => { lab(t); const pp = P(t, s3.start, .5); put(ph, { y: (1 - eoBack(pp)) * 120, s: (.9 + .1 * eoBack(pp)) * (1 + .05 * io(P(t, s3.start, 8))), op: cl(pp * 3) });
    const out = P(t, tR - .1, .3);
    chips.forEach((c, i) => { const p = P(t, tC[i], .4); put(c, { y: (1 - eoBack(p)) * 100 + (t > tC[i] + .4 && t < tR ? Math.sin(t * 22 + i) * 3 : 0), s: (.85 + .15 * eoBack(p)) * (1 - .2 * out), op: cl(p * 3) * (1 - out) }); c.style.visibility = out >= 1 ? 'hidden' : 'visible'; });
    const ps = P(t, tR + .3, .5); put(st, { s: .6 + .4 * eoBack(ps), op: cl(ps * 3) }); st.style.visibility = t < tR + .3 ? 'hidden' : 'visible'; };
});

/* ----- 3 — Vinted : la vraie photo du polo envoyée à Claude, avec la marque et la taille ----- */
const ASK_V = 'Polo Ralph Lauren, taille M, porté quelques fois. Rédige mon annonce Vinted.';
scene('vinted', ['Sur Vinted'], (root, m) => {
  const s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'Sur Vinted', a: s4.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const W = claudeWin(root);
  const ph = picture(W.view, 'assets/photos/polo.jpg', 446, 110, 340, 440, 22); ph.querySelector('img').style.objectPosition = '50% 30%';
  const qb = ui(W.view, '', 126, 580, 690, 220, `align-items:flex-start;padding:24px 30px;border-radius:30px 30px 8px 30px;background:${SOFT};font:800 38px/1.25 var(--font)`);
  const th = dots(W.view, 40, 840);
  const big = picture(root, 'assets/photos/polo.jpg', 230, 620, 620, 800, 30); big.querySelector('img').style.objectPosition = '50% 30%';
  const tPolo = wt(s4, 'polo') - .1, tE = wt(s4, 'envoies') - .1, tQ = wt(s4, 'avec') - .1;
  ev('whoosh', s4.start, { dur: .4 }); ev('pop', tPolo); ev('whoosh', tE, { dur: .5 }); ev('pop', tE + .45); ticks(tQ, 16);
  return t => { lab(t); winIn(W.wd, t, s4.start + .1);
    /* la photo arrive en grand, puis « s'envoie » dans la conversation */
    const pb = P(t, tPolo, .45), go = io(P(t, tE, .5));
    put(big, { x: go * 200, y: (1 - eoBack(pb)) * 200 - go * 560, s: (.8 + .2 * eoBack(pb)) * (1 - .45 * go), r: -3 * (1 - go), op: cl(pb * 3) * (1 - P(t, tE + .4, .15)) }); big.style.visibility = t < tPolo || t > tE + .6 ? 'hidden' : 'visible';
    const pa = P(t, tE + .4, .3); put(ph, { s: .7 + .3 * eoBack(pa), op: cl(pa * 3) }); ph.style.visibility = t < tE + .4 ? 'hidden' : 'visible';
    typeBubble(qb, ASK_V, t, tQ, 1.5); dotsUpd(th, t, tQ + 1.6, m.end + 1); };
});

/* ----- 4 — la vraie réponse de Claude, collée dans le formulaire Vinted (reconstitution), puis la vraie page Vinted : 0 frais ----- */
const REP = [['Titre', 'Polo Ralph Lauren bleu marine – Taille M', 'titre'], ['Description', 'Polo Ralph Lauren bleu marine, manches courtes, col trois boutons. Porté quelques fois, très bon état : ni tache, ni trou.', 'description'],
  ['État', 'Très bon état', 'etat'], ['Prix conseillé', '25 € · à comparer aux annonces similaires', 'prix']];
const VFORM = [['Titre', 'Polo Ralph Lauren bleu marine'], ['Description', 'Manches courtes, col trois boutons…'], ['Catégorie', 'Hommes › Polos'], ['Marque', 'Ralph Lauren'], ['Taille', 'M'], ['État', 'Très bon état'], ['Prix', '25,00 €']];
scene('vintedform', ['Sur Vinted', '0 € de frais vendeur'], (root, m) => {
  const s5 = S(m, 's5');
  const lab = swap(root, 'lbl', [{ html: 'Sur Vinted', a: s5.start - .2 }], 84, LAB_Y, 846, LAB_H);
  /* A — la réponse de Claude */
  const W = claudeWin(root);
  const rows = REP.map(([k, v], i) => { const y = 100 + [0, 150, 420, 560][i]; ui(W.view, k, 30, y, 786, 44, `font:900 30px/1 var(--font);color:var(--violet)`);
    const e = ui(W.view, '', 30, y + 48, 786, i === 1 ? 230 : 90, 'align-items:flex-start;font:800 38px/1.25 var(--font)'); return { e, v }; });
  exTag(W.view, 846 - 30 - 150, 660);
  const tR = REP.map(r => wt(s5, r[2]) - .1);
  /* B — le formulaire Vinted (reconstitution) */
  const V = win(root, 84, 460, 846, 1080, ['vinted.fr'], 'Reconstitution');
  vtLogo(V.view, 30, 14, 46); ui(V.view, 'Vends ton article', 230, 14, 400, 64, 'font:900 36px/1 var(--font)');
  const vp = picture(V.view, 'assets/photos/polo.jpg', 30, 100, 180, 220, 16); vp.querySelector('img').style.objectPosition = '50% 30%';
  const addp = mk(V.view, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 12v24M12 24h24" stroke="#007782" stroke-width="5" stroke-linecap="round"/></svg>'); addp.dataset.deco = ''; place(addp, 230, 100, 180, 220); addp.style.cssText += `;border:4px dashed ${VT2};border-radius:16px;padding:60px`;
  const F = VFORM.map(([k], i) => fieldRow(V.view, 340 + i * 84, k, 786, 84));
  const btn = pill(V.view, 'Ajouter', 30, 940, 786, 50, VT, 32); btn.style.color = '#fff';
  logoAt(V.bar, 'chrome', 846 - 26 - 250 - 64, 15, 40); const vb = fillBadge(V.view, 440, 110, 376);
  const tPaste = wt(s5, 'puis') - .25, tF = VFORM.map((_, i) => tPaste + .55 + i * .2), tBtn = tF[6] + .45;
  const cc = claudeCursor(root, [{ t: tF[0] - .2, x: 820, y: 900 }, ...VFORM.map((_, i) => ({ t: tF[i], x: 620, y: 912 + i * 84 }))]); const cur = cc.cur;
  const clk = makeClicks(root, cur, tF);
  /* C — la vraie page Vinted : pas de frais pour le vendeur */
  const tC = wt(s5, 'pour') - .15, tM = wt(s5, 'sans') - .1;
  const C = win(root, 84, 460, 846, 940, ['vinted.fr']); const sh = shot(C.view, 'assets/shots/vinted-frais.jpg', 1280, 2400);
  const MK = mark(sh.inner, 428, 326, 770, 66), TK = tick(sh.inner, 1150, 270, 56);
  const zero = pill(root, '0 € de frais vendeur', 168, 1420, 680, 110, VT, 52); zero.style.color = '#fff';
  ev('whoosh', s5.start, { dur: .3 }); tR.forEach((a, i) => { ev('pop', a, { amp: .5 }); ticks(a + .05, 5, 2800); }); ev('whoosh', tPaste, { dur: .45 }); tF.forEach(a => ev('tick', a, { f: 2600, amp: .35 })); ev('ding', tF[6] + .35, { f: 1318 });
  ev('whoosh', tC, { dur: .45 }); ev('ding', tM + .1, { f: 1568 }); ev('pop', tM + .35);
  return t => { lab(t);
    winIn(W.wd, t, s5.start - .05, tPaste); rows.forEach(({ e, v }, i) => { e.textContent = v.slice(0, Math.round(v.length * cl((t - tR[i]) / .5))); });
    winZ(V.wd, t, tPaste + .36, tC); F.forEach((f, i) => fillAt(f, VFORM[i][1], t, tF[i], .3)); put(addp, { op: cl(1 - P(t, tF[0], .3)) });
    
    cc.upd(t, t >= tF[0] - .2 && t < tC - .1 ? 1 : 0); clk(t); vb(t, tPaste + .4, tF[6] + .35);
    winIn(C.wd, t, tC + .36); sh.upd(t, tC + .4, [{ t: tC + .1, x: 400, y: 200, z: 1.0 }, { t: tM, x: 420, y: 250, z: 1.08 }]); markUpd(MK, t, tM); { const p = P(t, tM + .2, .3); TK.style.opacity = p > 0 ? 1 : 0; TK.style.transform = `scale(${.3 + .7 * eoBack(p)})`; }
    pop(zero, t, tM + .35, 60); zero.style.visibility = t < tM + .3 ? 'hidden' : 'visible'; };
});

/* ----- 5 — Leboncoin : la vraie photo de la 208 ; Claude dit quelles photos faire ----- */
const SHOTS = ['3/4 avant', '3/4 arrière', 'Intérieur', 'Compteur', 'Coffre', 'Carnet'];
scene('lbc', ['Sur Leboncoin', 'Peugeot 208 diesel'], (root, m) => {
  const s6 = S(m, 's6');
  const lab = swap(root, 'lbl', [{ html: 'Sur Leboncoin', a: s6.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const ph = picture(root, 'assets/photos/p208.jpg', 84, 460, 846, 560, 34); ph.querySelector('img').style.objectPosition = '68% 55%';
  const tag = pill(root, 'Peugeot 208 diesel', 120, 920, 520, 76, '#fff', 40);
  const lg = card(root, 690, 490, 210, 90); lbcLogo(lg, 12, 18, 36);
  const C = card(root, 84, 1050, 846, 490);
  logoAt(C, 'claude', 30, 24, 52); ui(C, 'Fais ces 6 photos :', 96, 18, 700, 64, 'font:900 40px/1 var(--font)');
  const SL = SHOTS.map((n, i) => { const s = mk(C, 'abs', null); s.dataset.deco = ''; place(s, 30 + (i % 3) * 266, 110 + Math.floor(i / 3) * 186, 252, 170); s.style.cssText += `;border-radius:24px;background:${SOFT}`;
    const ic = mk(s, 'abs', camIcon); ic.dataset.deco = ''; place(ic, 20, 22, 70, 70);
    const ok = mk(s, 'abs', ICON.check()); ok.dataset.deco = ''; place(ok, 170, 18, 62, 62); ok.style.cssText += ';border-radius:50%;background:var(--green);padding:12px';
    ui(s, n, 18, 104, 220, 52, 'font:900 32px/1 var(--font);white-space:nowrap'); return { s, ok }; });
  const tV = wt(s6, 'peugeot') - .1, tL = wt(s6, 'leboncoin') - .1, tCl = wt(s6, 'claude') - .1, tS = SHOTS.map((_, i) => tCl + .35 + i * .24);
  ev('whoosh', s6.start, { dur: .4 }); ev('pop', tV); ev('pop', tL); ev('whoosh', tCl, { dur: .4 }); tS.forEach((a, i) => ev('tick', a, { f: 1800 + i * 160, amp: .5 }));
  return t => { lab(t); const pp = P(t, s6.start, .5); put(ph, { y: (1 - eoBack(pp)) * 140, s: (.9 + .1 * eoBack(pp)) * (1 + .06 * io(P(t, s6.start, 5))), op: cl(pp * 3) });
    pop(tag, t, tV, 40); pop(lg, t, tL, 40); pop(C, t, tCl, 0);
    SL.forEach(({ s, ok }, i) => { const p = P(t, tS[i], .3); s.style.background = p > 0 ? 'rgba(25,169,116,.12)' : SOFT; ok.style.opacity = p > 0 ? 1 : 0; ok.style.transform = `scale(${.3 + .7 * eoBack(p)})`; }); };
});

/* ----- 6 — l'annonce Leboncoin se remplit (reconstitution), carte grise ----- */
const LFORM = [['Catégorie', 'Voitures', 'toi'], ['Marque', 'Peugeot', 'directement'], ['Modèle', '208', 'modele'], ['Carburant', 'Diesel', 'modele'], ['Année', '2021', 'annee'], ['Kilométrage', '68 000 km', 'kilometrage']];
const LDESC = 'Peugeot 208 1.5 BlueHDi 100, 2021, 68 000 km. Entretien à jour, carnet suivi. Vendue avec la carte grise.';
scene('lbcform', ['Sur Leboncoin', 'Carte grise obligatoire'], (root, m) => {
  const s7 = S(m, 's7');
  const lab = swap(root, 'lbl', [{ html: 'Sur Leboncoin', a: s7.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const L = win(root, 84, 460, 846, 1080, ['leboncoin.fr'], 'Reconstitution');
  lbcLogo(L.view, 30, 16, 42); ui(L.view, 'Déposer une annonce', 290, 14, 520, 64, 'font:900 36px/1 var(--font)');
  const F = LFORM.map(([k], i) => fieldRow(L.view, 100 + i * 84, k, 786, 84));
  exTag(L.view, 846 - 30 - 150, 120 + 4 * 84);
  ui(L.view, 'Description', 30, 620, 400, 50, `font:700 30px/1 var(--font);color:${MUTED}`);
  const D = ui(L.view, '', 30, 672, 786, 210, `align-items:flex-start;padding:18px 22px;border-radius:18px;border:2px solid #E2E0EA;font:700 33px/1.3 var(--font)`);
  const cg = pill(root, 'Carte grise obligatoire', 134, 1400, 746, 104, LBC, 48); cg.style.color = '#fff';
  logoAt(L.bar, 'chrome', 846 - 26 - 250 - 64, 15, 40); const lb = fillBadge(L.view, 440, 600, 376);
  const tF = LFORM.map((r, i) => Math.max(s7.start + .15 + i * .18, wt(s7, r[2]) - .1 + (i === 3 ? .3 : 0))), tD = wt(s7, 'entretien') - .6, tCG = wt(s7, 'carte') - .15;
  const cc = claudeCursor(root, [{ t: tF[0] - .25, x: 820, y: 700 }, ...LFORM.map((_, i) => ({ t: tF[i], x: 560, y: 672 + i * 84 })), { t: tD, x: 560, y: 1250 }]); const clk = makeClicks(root, cc.cur, [...tF, tD]);
  ev('whoosh', s7.start, { dur: .4 }); tF.forEach(a => ev('tick', a, { f: 2600, amp: .35 })); ticks(tD, 14, 2900); ev('pop', tCG); ev('ding', tCG + .1, { f: 1318 });
  return t => { lab(t); winIn(L.wd, t, s7.start - .05); F.forEach((f, i) => fillAt(f, LFORM[i][1], t, tF[i], .3));
    D.textContent = LDESC.slice(0, Math.round(LDESC.length * cl((t - tD) / 1.4)));
    cc.upd(t, t >= tF[0] - .25 && t < tCG ? 1 : 0); clk(t); lb(t, tF[0] - .3, tD + 1.4);
    pop(cg, t, tCG, 60); cg.style.visibility = t < tCG ? 'hidden' : 'visible'; };
});

/* ----- 7 — à la chaîne : toi, tu fais seulement les photos (la pellicule se remplit de vraies photos) ----- */
const ITEMS = [['Polo Ralph Lauren', 'assets/photos/polo.jpg', '50% 30%', 'Taille M, très bon état', '25 €'], ['Peugeot 208 diesel', 'assets/photos/p208.jpg', '70% 55%', '2021, 68 000 km, entretien à jour', 'selon la cote'],
  ['Pulls en laine', 'assets/photos/etagere.jpg', '30% 25%', 'Lot, bon état', '20 €'], ['Jean et chemises', 'assets/photos/pile.jpg', '50% 50%', 'Lot homme, taille M', '15 €']];
scene('chaine', ['À la chaîne', 'Pellicule'], (root, m) => {
  const s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'À la chaîne', a: s8.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 460, 846, 1080);
  const cam = mk(c, 'abs', camIcon); cam.dataset.deco = ''; place(cam, 30, 26, 64, 64);
  ui(c, 'Pellicule', 108, 20, 400, 76, 'font:900 46px/1 var(--font)'); const n = ui(c, '', 520, 26, 296, 64, `justify-content:flex-end;font:800 34px/1 var(--font);color:${MUTED}`);
  const P4 = ITEMS.map(([, src, pos], i) => { const d = picture(c, src, 30 + (i % 2) * 400, 120 + Math.floor(i / 2) * 470, 386, 450, 22); d.querySelector('img').style.objectPosition = pos; return d; });
  const fl = mk(c, 'abs', null); fl.dataset.deco = ''; place(fl, 0, 0, 846, 1080); fl.style.background = '#fff';
  const tP = ITEMS.map((_, i) => wt(s8, 'chaine') - .1 + i * .45);
  ev('whoosh', s8.start, { dur: .4 }); tP.forEach((a, i) => { ev('thump', a, { amp: .45 }); ev('pop', a + .05, { amp: .5 }); });
  return t => { lab(t); pop(c, t, s8.start, 160);
    let k = 0; P4.forEach((d, i) => { const p = P(t, tP[i], .35); if (p > 0) k = i + 1; put(d, { s: .5 + .5 * eoBack(p), r: (1 - eo(p)) * (i % 2 ? 6 : -6), op: cl(p * 3) }); d.style.visibility = p > 0 ? 'visible' : 'hidden'; });
    n.textContent = k ? k + (k > 1 ? ' photos' : ' photo') : '';
    const fla = Math.max(...tP.map(a => (t >= a && t < a + .18) ? 1 - (t - a) / .18 : 0)); fl.style.opacity = .7 * fla; };
});

/* ----- 8 — Claude construit la base Notion (reconstitution) : titre, description, prix de chaque objet ----- */
scene('notion', ['Ta base dans Notion'], (root, m) => {
  const s9 = S(m, 's9');
  const lab = swap(root, 'lbl', [{ html: 'Ta base dans Notion', a: s9.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const N = win(root, 84, 460, 846, 1080, ['notion.so'], 'Reconstitution');
  logoAt(N.view, 'notion', 30, 26, 64); const ttl = ui(N.view, '', 112, 20, 520, 76, 'font:900 48px/1 var(--font);white-space:nowrap'); exTag(N.view, 846 - 30 - 150, 34);
  ['Photo', 'Objet', 'Prix'].forEach((h, i) => ui(N.view, h, [30, 210, 650][i], 120, 200, 50, `font:700 28px/1 var(--font);color:${MUTED}`));
  const rows = ITEMS.map(([n, src, pos, desc, prix], i) => { const y = 180 + i * 200; const r = mk(N.view, 'abs', null); r.dataset.deco = ''; place(r, 20, y, 806, 186); r.style.cssText += ';border-top:2px solid #ECEBF2';
    const im = picture(r, src, 10, 18, 150, 150, 16); im.querySelector('img').style.objectPosition = pos;
    const ti = ui(r, '', 190, 30, 420, 56, 'font:900 36px/1.05 var(--font);white-space:nowrap');
    const de = ui(r, '', 190, 96, 420, 50, `font:700 27px/1.1 var(--font);color:${MUTED};white-space:nowrap`);
    const pr = ui(r, '', 630, 50, 170, 80, 'font:900 34px/1 var(--font);white-space:nowrap');
    return { r, im, ti, de, pr, n, desc, prix }; });
  const cc = claudeCursor(root, [{ t: wt(s9, 'titre') - .4, x: 800, y: 760 }, ...ITEMS.map((_, i) => ({ t: wt(s9, 'titre') - .1 + i * .12, x: 520, y: 760 + i * 200 })), { t: wt(s9, 'prix') + .6, x: 880, y: 1350 }]);
  const tT = wt(s9, 'construit') - .1, tB = wt(s9, 'base') - .1, tTi = wt(s9, 'titre') - .1, tDe = wt(s9, 'description') - .1, tPr = wt(s9, 'prix') - .1;
  ev('whoosh', s9.start, { dur: .4 }); ticks(tT, 8); ITEMS.forEach((_, i) => ev('pop', tB + i * .12, { amp: .5 })); [tTi, tDe, tPr].forEach((a, k) => ticks(a, 6, 2600 + k * 200));
  return t => { lab(t); winIn(N.wd, t, s9.start - .05); typeIn(ttl, 'Affaires à vendre', t, tT, tT + .7); cc.upd(t, t >= tTi - .4 && t < tPr + .7 ? 1 : 0);
    rows.forEach(({ r, im, ti, de, pr, n, desc, prix }, i) => { const p = P(t, tB + i * .12, .35); put(r, { x: (1 - eoBack(p)) * 120, op: cl(p * 3) });
      const f = (e, v, a) => { e.textContent = v.slice(0, Math.round(v.length * cl((t - a - i * .1) / .35))); };
      f(ti, n, tTi); f(de, desc, tDe); f(pr, prix, tPr); }); };
});

/* ----- 9 — Claude dans Chrome prépare toutes les annonces sur les sites de revente (reconstitution) ; toi, tu valides ----- */
scene('chrome', ['Prêt à publier', 'Publier', 'Validé par toi'], (root, m) => {
  const s9 = S(m, 's9b');
  const lab = swap(root, 'lbl', [{ html: 'Prêt à publier', a: s9.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const C = win(root, 84, 460, 846, 1080, ['Vinted', 'leboncoin'], 'Reconstitution');
  const pg = mk(C.view, 'abs', null); pg.dataset.deco = ''; place(pg, 0, 0, 500, 1010); pg.style.background = '#fff';
  const hv = vtLogo(pg, 24, 14, 38), hl = lbcLogo(pg, 24, 18, 34);
  const pims = ITEMS.map(([, src, pos]) => { const d = picture(pg, src, 24, 90, 452, 360, 18); d.querySelector('img').style.objectPosition = pos; return d; });
  const pf = ['Titre', 'Prix'].map((k, i) => { const r = mk(pg, 'abs', null); r.dataset.deco = ''; place(r, 24, 470 + i * 96, 452, 84); r.style.cssText += ';border-bottom:2px solid #ECEBF2';
    ui(r, k, 0, 0, 110, 84, `font:700 28px/1 var(--font);color:${MUTED}`); const v = ui(r, '', 110, 0, 342, 84, 'font:800 29px/1.1 var(--font);white-space:nowrap;overflow:hidden'); return v; });
  const pub = pill(pg, 'Publier', 24, 700, 452, 96, VT, 40); pub.style.color = '#fff';
  const sp = mk(C.view, 'abs', null); sp.dataset.deco = ''; place(sp, 500, 0, 346, 1010); sp.style.cssText += ';background:#F7F5FB;border-left:2px solid #E4E2EE';
  logoAt(sp, 'claude', 20, 20, 48); ui(sp, 'Claude', 80, 16, 180, 56, 'font:900 34px/1 var(--font)'); logoAt(sp, 'chrome', 280, 24, 42);
  const L = ITEMS.map(([n, , , , , ], i) => { const r = mk(sp, 'abs', null); r.dataset.deco = ''; place(r, 16, 100 + i * 150, 314, 134); r.style.cssText += ';border-radius:20px;background:#fff';
    ui(r, n, 18, 14, 290, 56, 'font:900 27px/1.05 var(--font)'); const s = ui(r, 'En attente', 18, 74, 230, 44, `font:700 25px/1 var(--font);color:${MUTED};white-space:nowrap`);
    const spn = mk(r, 'abs', SPIN); spn.dataset.deco = ''; place(spn, 262, 80, 36, 36); const ok = mk(r, 'abs', ICON.check()); ok.dataset.deco = ''; place(ok, 262, 80, 36, 36); ok.style.cssText += ';border-radius:50%;background:var(--green);padding:5px';
    return { r, s, spn, ok }; });
  const vd = pill(root, 'Validé par toi', 234, 1432, 546, 100, 'var(--green)', 46); vd.style.color = '#fff';
  const tC = wt(s9, 'prepare') - .2, tI = ITEMS.map((_, i) => tC + .1 + i * .45), tV = wt(s9, 'valides') - .3, tClick = tV + .3;
  const cur = makeCursor(root, [{ t: tV - .35, x: 700, y: 1460 }, { t: tClick, x: 360, y: 1210 }]); const clk = makeClicks(root, cur, [tClick]);
  ev('whoosh', s9.start, { dur: .4 }); tI.forEach(a => { ev('tick', a, { f: 2400, amp: .35 }); ev('pop', a + .35, { amp: .5 }); }); ev('pop', tClick); ev('ding', tClick + .1, { f: 1568 });
  return t => { lab(t); winIn(C.wd, t, s9.start - .05);
    let k = 0; tI.forEach((a, i) => { if (t >= a) k = i; });
    pims.forEach((d, i) => d.style.visibility = i === k ? 'visible' : 'hidden'); const lbc = k === 1; hv.style.visibility = lbc ? 'hidden' : 'visible'; hl.style.visibility = lbc ? 'visible' : 'hidden';
    C.tabEls[0].style.background = lbc ? '#DCD9E6' : '#fff'; C.tabEls[1].style.background = lbc ? '#fff' : '#DCD9E6';
    const it = ITEMS[k]; [it[0], it[4]].forEach((v, j) => { pf[j].textContent = v.slice(0, Math.round(v.length * cl((t - tI[k] - j * .1) / .25))); });
    L.forEach(({ r, s, spn, ok }, i) => { const a = tI[i], run = t >= a && t < a + .4, done = t >= a + .4; s.textContent = done ? 'Brouillon prêt' : (run ? 'Remplissage…' : 'En attente'); s.style.color = done ? '#0E7A50' : MUTED;
      spn.style.opacity = run ? 1 : 0; spn.style.transform = `rotate(${t * 420}deg)`; ok.style.opacity = done ? 1 : 0; r.style.boxShadow = run ? '0 0 0 4px rgba(217,119,87,.6)' : 'none'; });
    const pb = P(t, tClick, .3); pub.style.transform = `scale(${1 - .06 * Math.sin(Math.PI * pb)})`; pub.style.background = pb >= 1 ? 'var(--green)' : VT;
    cur.upd(t, t >= tV - .35 ? 1 : 0); clk(t); pop(vd, t, tClick + .2, 60); vd.style.visibility = t < tClick + .15 ? 'hidden' : 'visible'; };
});

/* ----- 9 — les impôts : la vraie page impots.gouv.fr, la phrase « ces sommes ne sont pas imposables » ----- */
scene('impots', ['Et les impôts ?', 'Pas imposable'], (root, m) => {
  const s10 = S(m, 's10');
  const lab = swap(root, 'lbl', [{ html: 'Et les impôts ?', a: s10.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const W = win(root, 84, 460, 846, 900, ['impots.gouv.fr']); const sh = shot(W.view, 'assets/shots/impots.jpg', 1280, 2400);
  const MK = mark(sh.inner, 232, 2342, 800, 42, 'var(--green)'); MK.style.background = 'rgba(25,169,116,.16)';
  const ok = pill(root, 'Pas imposable', 234, 1400, 546, 104, 'var(--green)', 50); ok.style.color = '#fff';
  const tN = wt(s10, 'nouvelle') - .1, tM = wt(s10, 'imposable') - .45;
  ev('whoosh', s10.start, { dur: .4 }); ev('whoosh', tN, { dur: .7 }); ev('ding', tM + .1, { f: 1568 }); ev('pop', tM + .4);
  return t => { lab(t); winIn(W.wd, t, s10.start - .05);
    sh.upd(t, s10.start, [{ t: s10.start, x: 200, y: 0, z: .9 }, { t: tN, x: 200, y: 0, z: .9 }, { t: tM - .2, x: 225, y: 1990, z: 1.05 }]); markUpd(MK, t, tM);
    pop(ok, t, tM + .4, 60); ok.style.visibility = t < tM + .35 ? 'hidden' : 'visible'; };
});

/* ----- 10 — appel : commente « vendre » ----- */
scene('cta', ['Commente « vendre »', 'vendre', 'Je t\'envoie tous les prompts'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">vendre</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = badge(root, 'claude', 440, 470, 200);
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 760, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 520, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 92px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1040, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>'); di.dataset.deco = ''; place(di, 40, 50, 160, 160);
  const dt = txt(doc, 'mname', 'Je t\'envoie tous les prompts', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 56px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'vendre', typeAt = k1.start + .55, ST = .1, tSend = typeAt + WORD.length * ST + .2, tDoc = wt(k1, 'envoie') - .1;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 70 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('whoosh', tDoc, { dur: .4 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    const pl = P(t, m.start + .3, .5); put(lg, { s: .5 + .5 * eoBack(pl), r: Math.sin(t * 1.2) * 4 * pl, op: cl(pl * 3) });
    const pc = P(t, m.start + .5, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, Math.max(tDoc, tSend + .2), .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
