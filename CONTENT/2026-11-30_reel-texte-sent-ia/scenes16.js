/* ===== reel n°16 — « Ton texte sent l'IA ? » : sujet tendance Instagram + TikTok + YouTube Shorts FR (novembre 2026), tutoriel pas à pas.
   Récit : problème (post d'exemple, 5 tics surlignés) → contexte (liste Wikipédia « Signs of AI writing », étude StoryScope) → méthode
   (ChatGPT : texte collé + 5 règles + Envoyer) → résultat avant/après (exemple) → bonus (règles dans les instructions personnalisées) → « Abonne-toi ».
   Interfaces simplifiées dessinées en HTML ; instants calés sur les mots de la voix (timeline.js). ===== */
const LAYERS = [{"k":"bg","x":0,"y":0,"w":1080,"h":1920},{"k":"brand","x":301,"y":70,"w":478,"h":240,"cx":540,"cy":190},{"k":"ttl","x":0,"y":190,"w":1080,"h":430,"cx":540,"cy":404.625},{"k":"tag","x":40,"y":1000,"w":356,"h":214,"cx":217.6953125,"cy":1107},{"k":"pill","x":166,"y":1640,"w":748,"h":264,"cx":540,"cy":1772},{"k":"it0","x":37,"y":1055,"w":1006,"h":328,"cx":540.0000076293945,"cy":1219},{"k":"it1","x":37,"y":1235,"w":1006,"h":328,"cx":540.0000076293945,"cy":1399},{"k":"it2","x":37,"y":1415,"w":1006,"h":328,"cx":540.0000076293945,"cy":1579}];
/* ===== commun (30/11, retours de Hari) : ouverture jamais figée + sous-titres en bas, sur une ligne, mot surligné de la couleur de la scène ===== */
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
  const LIFT = Math.max(0, low - 1536);
  const tL = t0 + .15, tIt = IT.map((_, i) => t0 + .3 + i * .14), tPl = t0 + .12, tTg = t0 + .9, tEnd = m.end - .42;
  ev('thump', tL, { amp: .6 }); tIt.forEach((a, i) => { ev('pop', a, { amp: .55 }); if (i % 2 === 0) ev('ding', a + .06, { f: 1046 + i * 130, amp: .45 }); });
  ev('whoosh', tPl, { dur: .5 }); ev('pop', tPl + .45); ev('whoosh', tEnd + .05, { dur: .5 });
  return t => {
    const z = io(P(t, tL, Math.max(.5, tEnd - tL))), pu = P(t, tEnd, .42), punch = pu * pu;
    bg.style.transform = `scale(${1 + .2 * z + .35 * punch})`;
    fg.style.transform = `scale(${(1 + .07 * z) * (1 + 1.3 * punch)})`; fg.style.opacity = 1 - punch;
    TT.forEach(e => { const p = P(t, t0 + .22, .5); e.style.transform = `scale(${1 + .07 * Math.sin(Math.PI * p)}) translateY(${Math.sin(t * 1.6) * 5 * cl((t - t0) * 2)}px)`; });
    const lift = -LIFT * eo(P(t, tL, .6)), fl = cl((t - tL) * 2);
    IT.forEach(({ e }, i) => { const p = P(t, tIt[i], .45);
      e.style.transform = `translate(${Math.cos(t * 1.7 + i * 1.3) * 6 * fl}px,${lift + Math.sin(t * 2.1 + i * 1.1) * 10 * fl}px) rotate(${10 * Math.sin(Math.PI * p) * (i % 2 ? -1 : 1) + Math.sin(t * 1.4 + i) * 1.5 * fl}deg) scale(${1 + .2 * Math.sin(Math.PI * p)})`; });
    TG.forEach(({ e }) => { const p = P(t, tTg, .6); e.style.transform = `translateY(${lift}px) rotate(${8 * Math.sin(Math.PI * 2 * p) * (1 - p)}deg) scale(${1 + .1 * Math.sin(Math.PI * p)})`; });
    PL.forEach(({ L, e }) => { const p = eoBack(P(t, tPl, .55)), dy = (800 - (L.cy || 800)) * p; e.style.transform = `translateY(${dy + Math.sin(t * 1.9) * 6 * cl((t - tPl - .5) * 2)}px) scale(${1 + .08 * Math.sin(Math.PI * P(t, tPl + .4, .4))})`; });
  };
}

const PEND = []; window.__wait = () => Promise.all(PEND.splice(0));
const TOOLS = { chatgpt: ['ChatGPT', 'logo'], claude: ['Claude', 'logo'] };
const ORDER = ['chatgpt', 'claude'];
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
/* carte de conversation ChatGPT (exemple) */
function chat(root, q) {
  const c = card(root, 84, 440, 846, 1060);
  logoAt(c, 'chatgpt', 36, 34, 64);
  ui(c, 'ChatGPT', 120, 34, 360, 64, 'font:900 44px/1 var(--font)');
  pill(c, 'Exemple', 846 - 36 - 190, 40, 190, 54);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 126, 846, 3); sep.style.background = LINE;
  const qb = ui(c, q, 206, 160, 604, 262, `padding:28px 34px;border-radius:40px 40px 10px 40px;background:${SOFT};font:800 48px/1.2 var(--font)`);
  const av = mk(c, 'abs', null); av.dataset.deco = ''; place(av, 36, 452, 64, 64); av.style.cssText += ';border-radius:50%;background:#fff;box-shadow:0 0 0 3px ' + LINE;
  logoAt(av, 'chatgpt', 8, 8, 48);
  const dt = dots(c, 124, 458);
  return { c, qb, av, dt };
}

/* ----- 0 — ouverture : la couverture, la voix pose le problème ----- */
scene('intro', [], introCover);   /* ouverture animée en calques (retour de Hari : « ne reste pas sur l'image ») */

/* ----- 1 — le problème : un post qui sent l'IA (exemple), les 5 tics surlignés au mot près ----- */
const TICS = ['Pas seulement', 'tiret', 'De plus', 'Crucial', 'espère'];
const POST = 'Dans le travail, l\'IA n\'est <m>pas seulement</m> un outil<m> — </m>c\'est aussi un vrai partenaire. <m>De plus</m>, elle joue un rôle <m>crucial</m> dans notre efficacité. <m>J\'espère que cela t\'aide&#8239;!</m>';
const POST_TXT = 'Dans le travail, l\'IA n\'est pas seulement un outil — c\'est aussi un vrai partenaire. De plus, elle joue un rôle crucial dans notre efficacité. J\'espère que cela t\'aide !';
scene('avant', ['Le problème', 'Ton post', 'Exemple', POST_TXT, '5 tics d\'IA'], (root, m) => {
  const s2 = S(m, 's2');
  const lab = swap(root, 'lbl', [{ html: 'Le problème', a: m.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 440, 846, 1000);
  const av = mk(c, 'abs', null); av.dataset.deco = ''; place(av, 36, 34, 72, 72); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  ui(c, 'Ton post', 126, 34, 360, 72, 'font:900 44px/1 var(--font)');
  pill(c, 'Exemple', 846 - 36 - 190, 44, 190, 54);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 136, 846, 3); sep.style.background = LINE;
  const body = ui(c, '<span>' + POST.replace(/<m>/g, '<span class="tic">').replace(/<\/m>/g, '</span>') + '</span>', 40, 170, 766, 560, 'align-items:flex-start;font:700 54px/1.42 var(--font)');
  const tics = [...body.querySelectorAll('.tic')]; tics.forEach(e => e.style.cssText = 'border-radius:12px;padding:0 4px;transition:none');
  const cnt = pill(c, '5 tics d\'IA', 223, 790, 400, 110, 'var(--red)', 56); cnt.style.color = '#fff';
  const tT = [wt(s2, 'seulement'), wt(s2, 'tiret'), wt(s2, 'plus'), wt(s2, 'crucial'), wt(s2, 'espere')].map(x => x - .1), tC = wt(s2, 'cinq') - .1;
  ev('whoosh', m.start + .1, { dur: .4 }); tT.forEach((a, i) => { ev('pop', a); ev('tick', a + .05, { f: 1200 + i * 120 }); }); ev('thump', tC, { amp: .7 }); ev('ding', tC + .2, { f: 880 });
  return t => { lab(t); pop(c, t, m.start, 140);
    tics.forEach((e, i) => { const on = t >= tT[i]; e.style.background = on ? 'rgba(229,56,59,.20)' : 'transparent'; e.style.color = on ? '#C62828' : INK; e.style.boxShadow = on ? 'inset 0 -6px 0 rgba(229,56,59,.55)' : 'none'; });
    pop(cnt, t, tC, 60); };
});

/* ----- 2 — contexte : la liste de Wikipédia, l'étude StoryScope, puis « dis-lui quoi éviter » ----- */
scene('contexte', ['Ce n\'est pas qu\'une impression', 'La solution', 'Wikipédia', 'Signs of AI writing', 'La liste des tics d\'IA', 'Université du Maryland', '2026', '61 608 histoires', 'L\'IA explique trop', 'Elle lisse tout', 'Source : étude StoryScope (prépublication)', 'Ne dis pas « fais plus humain »', 'Dis-lui quoi éviter', 'Ne dis pas « fais plus humain » Dis-lui quoi éviter', 'Ne dis pas', '« fais plus humain »'], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const lab = swap(root, 'lbl', [{ html: 'Pas qu\'une impression', a: s3.start }, { html: 'La solution', a: s4.start }], 84, LAB_Y, 846, LAB_H);
  const w = card(root, 84, 440, 846, 300);
  const wl = mk(w, 'abs', null); wl.dataset.deco = ''; place(wl, 36, 40, 96, 96); wl.style.cssText += `;border-radius:50%;background:${SOFT};display:flex;align-items:center;justify-content:center;font:900 60px/1 Georgia,serif;color:${INK}`; wl.textContent = 'W';
  ui(w, 'Wikipédia', 156, 38, 400, 60, 'font:900 50px/1 var(--font)');
  ui(w, 'Signs of AI writing', 156, 100, 600, 46, `font:700 34px/1 var(--font);color:${MUTED}`);
  ui(w, 'La liste des tics d\'IA', 36, 180, 774, 80, 'font:900 50px/1 var(--font)');
  const st = card(root, 84, 780, 846, 720);
  ui(st, 'Université du Maryland', 40, 40, 560, 70, 'font:900 48px/1 var(--font)');
  pill(st, '2026', 846 - 40 - 150, 46, 150, 58, SOFT, 32);
  ui(st, '<span><span class="hl" style="--p:1">61 608 histoires</span></span>', 40, 140, 766, 110, 'font:900 76px/1 var(--font)');
  const rows = ['L\'IA explique trop', 'Elle lisse tout'].map((s, i) => { const r = mk(st, 'abs', null); r.dataset.deco = ''; place(r, 40, 290 + i * 150, 766, 124); r.style.cssText += `;border-radius:30px;background:${SOFT}`;
    const ic = mk(r, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'); ic.dataset.deco = ''; place(ic, 26, 22, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--red);padding:14px';
    ui(r, s, 130, 12, 620, 100, 'font:900 50px/1 var(--font)'); return r; });
  ui(st, 'Source : étude StoryScope (prépublication)', 40, 610, 766, 60, `font:700 30px/1 var(--font);color:${MUTED}`);
  const big = ui(root, '<span>Ne dis pas<br><span style="white-space:nowrap">« fais plus humain »</span><br><span class="hl" style="--p:1">Dis-lui quoi éviter</span></span>', 84, 640, 846, 600, 'justify-content:center;text-align:center;font:900 84px/1.18 var(--font)');
  const tW = s3.start + .1, tS = wt(s3, 'etude') - .1, tR = [wt(s3, 'explique') - .1, wt(s3, 'lisse') - .1], tOut = s4.start - .2;
  ev('whoosh', tW, { dur: .4 }); ev('whoosh', tS, { dur: .4 }); tR.forEach(a => { ev('pop', a); ev('thump', a + .05, { amp: .5 }); }); ev('whoosh', tOut, { dur: .4 }); ev('pop', s4.start + .2); ev('ding', wt(s4, 'quoi'), { f: 1568 });
  return t => { lab(t);
    const out = P(t, tOut, .35);
    [[w, tW], [st, tS]].forEach(([e, a]) => { const p = P(t, a, .45); put(e, { y: (1 - eoBack(p)) * 160 - eo(out) * 260 + Math.sin(t * 1.5 + a) * 6 * p, s: .94 + .06 * eoBack(p), op: cl(p * 3) * (1 - out) }); e.style.visibility = out >= 1 ? 'hidden' : 'visible'; });
    rows.forEach((r, i) => { const p = P(t, tR[i], .4); put(r, { x: (1 - eoBack(p)) * -120 + Math.sin(t * 1.8 + i * 1.7) * 5 * p, op: cl(p * 3) }); });
    const pb = P(t, s4.start + .1, .5); put(big, { y: (1 - eoBack(pb)) * 140 + Math.sin(t * 1.6) * 8 * pb, s: (.9 + .1 * eoBack(pb)) * (1 + .02 * Math.sin(t * 2.2) * pb), op: cl(pb * 3) }); big.style.visibility = t < s4.start ? 'hidden' : 'visible';
  };
});

/* ----- 3 — la méthode, dans ChatGPT : texte collé + 5 règles tapées au mot près + Envoyer ----- */
const RULES = ['Pas de « non seulement… mais aussi »', 'Pas de tirets longs', 'Pas de mots creux', 'Phrases courtes, comme à l\'oral', 'Pas de morale à la fin'];
scene('methode', ['Colle ton texte', 'Ajoute 5 règles', 'Envoie', 'ChatGPT', 'Ton texte', 'collé', 'Réécris ce texte. Règles :', ...RULES, 'Réécris ce texte. Règles : ' + RULES.join(' ')], (root, m) => {
  const s5 = S(m, 's5'), s6 = S(m, 's6');
  const tP = wt(s5, 'colle'), tA = wt(s5, 'ajoute'), tR = [wt(s5, 'pas', 0), wt(s5, 'pas', 1), wt(s5, 'pas', 2), wt(s5, 'phrases'), wt(s5, 'pas', 3)], tE = s6.start + .25;
  const lab = swap(root, 'lbl', [{ html: 'Colle ton texte', a: tP - .1 }, { html: 'Ajoute 5 règles', a: tA - .1 }, { html: 'Envoie', a: s6.start }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 440, 846, 1080);
  logoAt(c, 'chatgpt', 36, 34, 64);
  ui(c, 'ChatGPT', 120, 34, 360, 64, 'font:900 44px/1 var(--font)');
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 126, 846, 3); sep.style.background = LINE;
  const box = mk(c, 'abs', null); box.dataset.deco = ''; place(box, 30, 160, 786, 890); box.style.cssText += `;border-radius:34px;border:4px solid ${LINE};background:#FCFCFE`;
  const chip = mk(c, 'abs', null); chip.dataset.deco = ''; place(chip, 60, 190, 420, 110); chip.style.cssText += `;border-radius:24px;background:${SOFT}`;
  const doc = mk(chip, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>'); doc.dataset.deco = ''; place(doc, 20, 17, 76, 76);
  ui(chip, 'Ton texte', 110, 18, 290, 44, 'font:900 38px/1 var(--font)'); ui(chip, 'collé', 110, 62, 290, 34, `font:700 28px/1 var(--font);color:${MUTED}`);
  const head = ui(c, 'Réécris ce texte. Règles :', 60, 330, 726, 70, 'font:900 46px/1 var(--font)');
  const typed = ui(c, '', 60, 420, 726, 470, 'align-items:flex-start;white-space:pre-line;font:800 44px/1.42 var(--font)');
  const send = mk(c, 'abs', ICON.up ? '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 36V12M13 23l11-11 11 11" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''); send.dataset.deco = '';
  place(send, 846 - 30 - 40 - 110, 920, 110, 110); send.style.cssText += `;border-radius:50%;background:${INK};padding:22px`;
  const cur = makeCursor(root, [{ t: m.start + .3, x: 860, y: 1500 }, { t: tE - .05, x: 84 + 846 - 125, y: 440 + 975 }, { t: tE + 2, x: 84 + 846 - 125, y: 440 + 975 }]);
  const clicks = makeClicks(root, cur, [tE]);
  ev('whoosh', m.start + .1, { dur: .4 }); ev('pop', tP + .1); ev('pop', tA + .05); ev('tick', tE, { f: 2400 }); ev('whoosh', tE + .1, { dur: .4 }); ev('ding', tE + .3, { f: 1568 });
  tR.forEach((a, i) => { const end = i < 4 ? tR[i + 1] - .2 : a + 1.1; const n = Math.max(3, Math.round((end - a) / .09)); for (let k = 0; k < n; k++) ev('tick', a + k * (end - a) / n, { f: 2600 + (k % 5) * 60, amp: .35 }); });
  return t => { lab(t); pop(c, t, m.start, 140);
    const pc = P(t, tP, .4); put(chip, { y: (1 - eoBack(pc)) * 40, s: .9 + .1 * eoBack(pc), op: cl(pc * 3) });
    head.style.opacity = t >= tA ? 1 : 0;
    typed.textContent = RULES.map((r, i) => { const end = i < 4 ? tR[i + 1] - .2 : tR[i] + 1.1; return '• ' + r.slice(0, Math.round(r.length * cl((t - tR[i]) / Math.max(.2, end - tR[i])))); }).filter((x, i) => t >= tR[i]).join('\n');
    box.style.borderColor = t >= tA ? 'var(--violet)' : LINE;
    const sent = t >= tE; send.style.background = sent ? 'var(--green)' : INK; send.style.transform = `scale(${1 - .1 * Math.sin(P(t, tE - .1, .25) * Math.PI)})`;
    cur.upd(t); clicks(t); };
});

/* ----- 4 — le résultat : avant / après (exemple) ----- */
const APRES = 'L\'IA me fait gagner du temps chaque jour. Je lui donne mes mails, elle prépare les réponses. Je relis, j\'envoie.';
scene('apres', ['Le résultat', 'Avant', 'Après', 'Exemple', POST_TXT, APRES], (root, m) => {
  const s7 = S(m, 's7');
  const lab = swap(root, 'lbl', [{ html: 'Le résultat', a: m.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const a = card(root, 84, 440, 846, 420); a.style.opacity = .9;
  pill(a, 'Avant', 36, 32, 170, 56, 'rgba(229,56,59,.16)', 30).style.color = '#C62828';
  pill(a, 'Exemple', 846 - 36 - 190, 32, 190, 56);
  ui(a, POST_TXT, 36, 110, 774, 290, `align-items:flex-start;font:700 38px/1.36 var(--font);color:${MUTED};text-decoration:line-through;text-decoration-color:rgba(229,56,59,.6)`);
  const b = card(root, 84, 900, 846, 600);
  pill(b, 'Après', 36, 32, 170, 56, 'rgba(25,169,116,.18)', 30).style.color = '#0E7A50';
  ui(b, APRES, 36, 116, 774, 450, 'align-items:flex-start;font:900 58px/1.3 var(--font)');
  const tB = wt(s7, 'direct') - .2;
  ev('whoosh', m.start + .1, { dur: .4 }); ev('whoosh', tB, { dur: .4 }); ev('ding', tB + .3, { f: 1568 });
  return t => { lab(t); pop(a, t, m.start, 120); a.style.opacity = .9 * a.style.opacity; pop(b, t, tB, 160); };
});

/* ----- 5 — bonus : les mêmes règles dans les instructions personnalisées ----- */
scene('bonus', ['Bonus : automatique', 'Personnalisation', 'Instructions personnalisées', 'Enregistré', ...RULES, RULES.join(' ')], (root, m) => {
  const s8 = S(m, 's8');
  const lab = swap(root, 'lbl', [{ html: 'Bonus : automatique', a: m.start + .05 }], 84, LAB_Y, 846, LAB_H);
  const c = card(root, 84, 440, 846, 1000);
  ui(c, 'Personnalisation', 36, 34, 520, 70, 'font:900 50px/1 var(--font)');
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 130, 846, 3); sep.style.background = LINE;
  ui(c, 'Instructions personnalisées', 36, 170, 774, 64, 'font:900 42px/1 var(--font)');
  const area = mk(c, 'abs', null); area.dataset.deco = ''; place(area, 36, 250, 774, 560); area.style.cssText += `;border-radius:28px;border:4px solid var(--violet);background:#FCFCFE`;
  const typed = ui(c, '', 66, 280, 714, 500, 'align-items:flex-start;white-space:pre-line;font:800 44px/1.42 var(--font)');
  const btn = ui(c, 'Enregistré', 36, 850, 774, 110, `justify-content:center;border-radius:30px;background:var(--green);color:#fff;font:900 46px/1 var(--font)`);
  const tI = wt(s8, 'colle') - .1, tE = wt(s8, 'personnalisees') + .3;
  ev('whoosh', m.start + .1, { dur: .4 }); ev('ding', tE + .5, { f: 1568 });
  for (let k = 0; k < 14; k++) ev('tick', tI + k * .08, { f: 2600 + (k % 5) * 60, amp: .3 });
  return t => { lab(t); pop(c, t, m.start, 140);
    const p = cl((t - tI) / 1.2), all = RULES.map(r => '• ' + r).join('\n'); typed.textContent = all.slice(0, Math.round(all.length * p));
    pop(btn, t, tE + .4, 40); };
});

/* ----- 6 — appel : abonne-toi ----- */
scene('cta', ['Abonne-toi', 'Reflex IA', 'S\'abonner', 'Abonné', 'Mieux utiliser l\'IA', 'Te faciliter la vie', 'Gagner de l\'argent'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: '<span class="hl" style="margin:0 .08em;--p:1">Abonne-toi</span>', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 540 - 180 - 12 + i * 204, 470, 180));
  const cd = mk(root, 'abs', null); cd.dataset.deco = ''; place(cd, 84, 700, 846, 190); cd.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const avc = mk(cd, 'abs', null); avc.dataset.deco = ''; place(avc, 34, 45, 100, 100); avc.style.cssText += ';border-radius:50%;background:#0F1020;display:flex;align-items:center;justify-content:center';
  const dot = mk(avc, null, null); dot.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--red)';
  const nm = txt(cd, 'mname', 'Reflex IA', 158, 60, 300, 70); nm.style.cssText += ';display:flex;align-items:center;font:900 52px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const btn = txt(cd, 'mname', 'S\'abonner', 476, 45, 336, 100); btn.style.cssText += ';display:flex;align-items:center;justify-content:center;border-radius:999px;font:900 44px/1 var(--font);color:#fff;letter-spacing:-.02em;background:#6C5CE7';
  const B = [['Mieux utiliser l\'IA', 'mieux'], ['Te faciliter la vie', 'faciliter'], ['Gagner de l\'argent', 'gagner']];
  const rows = B.map(([s, w], i) => { const r = mk(root, 'abs', null); r.dataset.deco = ''; place(r, 84, 970 + i * 170, 846, 130); r.style.cssText += ';background:#fff;border-radius:34px;box-shadow:0 18px 44px rgba(0,0,0,.3)';
    const ic = mk(r, 'abs', ICON.check()); ic.dataset.deco = ''; place(ic, 28, 25, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--green);padding:14px';
    const tx = txt(r, 'mname', s, 132, 15, 690, 100); tx.style.cssText += ';display:flex;align-items:center;font:900 54px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
    return { r, at: wt(k1, w) - .08 }; });
  const clickAt = k1.start + .95;
  ev('whoosh', m.start + .3, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .4 + i * .07)); ev('pop', m.start + .45);
  ev('tick', clickAt, { f: 2400 }); ev('ding', clickAt + .1, { f: 1568 });
  rows.forEach(({ at }) => { ev('whoosh', at, { dur: .3 }); ev('ding', at + .25, { f: 1318 }); });
  return t => {
    lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .4 + i * .07, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 6 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const p = P(t, m.start + .25, .5); put(cd, { y: (1 - eoBack(p)) * 260, s: .94 + .06 * eoBack(p), op: cl(p * 3) });
    const done = t >= clickAt, press = Math.sin(P(t, clickAt - .1, .25) * Math.PI);
    btn.textContent = done ? 'Abonné' : 'S\'abonner'; btn.style.background = done ? 'var(--green)' : '#6C5CE7'; btn.style.transform = `scale(${1 - .08 * press})`;
    rows.forEach(({ r, at }) => { const q = P(t, at, .45); put(r, { y: (1 - eoBack(q)) * 140, s: .9 + .1 * eoBack(q), op: cl(q * 3) }); });
  };
});
