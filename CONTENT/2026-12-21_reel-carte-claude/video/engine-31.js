/* Reel n°31 « Tout Claude en une carte » — remix de la mécanique « carte fixe + projecteur » (modèle : « All of SEO in One Map »).
   Carte fixe : hub Claude → 5 branches → 5 éléments chacune. La carte entière est nette, puis tout se grise sauf la branche active ;
   dans la branche active, les éléments s'illuminent UN PAR UN (surlignage qui glisse) ; branche suivante ; tag (GRATUIT / PRO) ; retour à la carte entière.
   Ajouts « premium » : caméra qui plonge vers la branche active, impulsions lumineuses le long des liens, hub 3D, flou de profondeur, compteur n/5. */
const TL = window.TIMELINE; const SE = {}; TL.scenes.forEach(sc => sc.sent.forEach(s => SE[s.id] = s));
const nrm = w => w.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}']/gu, '');
const wt = (id, w, occ = 0) => { let c = 0; for (const x of SE[id].words) if (nrm(x.w) === nrm(w)) { if (c++ === occ) return x.t0; } console.warn('mot absent', id, w); return SE[id].start; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const ios = x => -(Math.cos(Math.PI * x) - 1) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const ei = x => x * x * x;
const back = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const CAM0 = { s: 1, x: 0, y: 0, ry: 0, rz: 0 };
function camAt(keys, t, ease = ios) {
  if (t <= keys[0][0]) return Object.assign({}, CAM0, keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) { const [ta, ca] = keys[i], [tb, cb] = keys[i + 1];
    if (t <= tb) { const k = ease(cl((t - ta) / Math.max(1e-3, tb - ta))); const A = Object.assign({}, CAM0, ca), B = Object.assign({}, CAM0, cb); const o = {};
      for (const p in CAM0) o[p] = lerp(A[p], B[p], k); return o; } }
  return Object.assign({}, CAM0, keys[keys.length - 1][1]);
}
const Z = (px, py, s, yc = 960, dx = 0, extra = {}) => Object.assign({ s, x: dx - (px - 540) * s, y: yc - 960 - (py - 960) * s }, extra);

/* ---------- la carte (contenu : fonctionnalités RÉELLES de Claude, vérifiées sur claude.com/pricing et les pages d'aide, 21/12/2026) ---------- */
const HX = 120, HY = 1054;   // hub
const PX = 282;              // pastilles
const IX = 628;              // listes
const BR = [
  { sid: 's2', name: 'Mémoire', col: '#E5765F', c2: '#F9C7BB', hl: '#F7B3A3', sh: 'rgba(200,90,70,.55)', y: 590, ends: 's2', tag: 'free',
    items: [['Se souvient de toi', 'souvient'], ['Tes préférences', 'conversations'], ['Projets (5 gratuits)', 'garde'], ['Fichiers du projet', 'fichiers'], ['Mode incognito', null, .5]] },
  { sid: 's3', name: 'Connecteurs', col: '#5B93E8', c2: '#BFD4F6', hl: '#A9C6F5', sh: 'rgba(60,110,200,.55)', y: 822, ends: 's3', tag: 'free',
    items: [['Gmail', 'messagerie', 0, 'gmail'], ['Agenda', 'agenda', 0, 'gcal'], ['Drive', 'Drive', 0, 'gdrive'], ['Notion', null, .42, 'notion'], ["Et bien d'autres", null, .84]] },
  { sid: 's4', name: 'Skills', col: '#8B6BEB', c2: '#D3C7F8', hl: '#C9B8F7', sh: 'rgba(110,80,200,.55)', y: 1054, ends: 's4', tag: 'free',
    items: [['Ta méthode, en paquet', 'méthode'], ['Un fichier SKILL.md', 'expliquée'], ['Utilisé au bon moment', 'fois'], ['Ou lancé par /nom', 'réutilise', -.15], ['Pour ce que tu répètes', null, .5]] },
  { sid: 's5', name: 'Créer', col: '#2FAF84', c2: '#B8EAD6', hl: '#9FE0C5', sh: 'rgba(30,140,100,.55)', y: 1286, ends: 's5', tag: 'free',
    items: [['Artefacts (mini-outils)', 'créer'], ['Documents', 'documents'], ['Tableurs', 'tableurs'], ['Présentations', 'présentations'], ['Designs, tableaux blancs', null, .62]] },
  { sid: 's7', name: 'Déléguer', col: '#DE5C8A', c2: '#F6C0D3', hl: '#F4A9C3', sh: 'rgba(200,70,120,.55)', y: 1518, ends: 's8', tag: 'pro',
    items: [['Confier une tâche', 'confies'], ['La planifier', 'planifies'], ['Des sous-agents (experts)', null, .5], ['Claude Code', 's8', .05], ['Claude dans Chrome', 's8', .8]] },
];
/* instants : début/fin de chaque élément + fenêtre active de chaque branche */
BR.forEach((b, k) => {
  const S = SE[b.sid], E = SE[b.ends];
  let prev = S.start + .35; b.it = [];
  b.items.forEach((it, i) => {
    let t;
    if (it[1] && /^s\d$/.test(it[1])) t = SE[it[1]].start + (it[2] || 0);
    else if (it[1]) t = wt(b.sid, it[1]) + (it[2] || 0);
    else t = prev + (it[2] || .45);
    t = Math.max(t, prev + .22); b.it.push(t); prev = t;
  });
  b.a0 = S.start - .12; b.a1 = E.end + .22; b.i0 = k;
  b.it.forEach((t, i) => { b.it[i] = { t0: t, t1: i < b.it.length - 1 ? b.it[i + 1] : b.a1 - .1 }; });
});
const tG = SE.s6.start - .05, tGend = SE.s6.end + .5;      // « jusqu'ici, tout est gratuit »
const tPro = wt('s8', 'Pro');
const t9 = SE.s9.start;
const act = (b, t) => ios(P(t, b.a0 - .32, .36)) * (1 - ios(P(t, b.a1 - .02, .34)));
const focus = t => Math.max(0, ...BR.map(b => act(b, t)));

/* ---------- pièces ---------- */
const MK = (txt, c = '') => `<span class="mk ${c}">${txt}</span>`;
const HUB = t => { const fl = Math.sin(t * 1.6) * 5;
  return `<div class="hub" style="left:${HX - 105}px;top:${HY - 105 + fl}px"><img src="${L.claude}"></div><div class="hublab" style="left:${HX - 105}px;top:${HY + 118 + fl}px">Claude</div>`; };
const LINKS = t => { const f = focus(t);
  const base = BR.map(b => { const a = act(b, t); const x0 = HX + 105, x1 = PX - 4, y = b.y;
    const d = `M${x0} ${HY} C ${x0 + 62} ${HY} ${x1 - 62} ${y} ${x1} ${y}`;
    const dim = f * (1 - a);
    return `<path d="${d}" fill="none" stroke="${a > .02 ? b.col : '#CBD1E4'}" stroke-opacity="${(.9 - .55 * dim).toFixed(2)}" stroke-width="${(7 + 5 * a).toFixed(1)}" stroke-linecap="round"/>` +
      (a > .02 ? `<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="46 380" stroke-dashoffset="${(-((t * 520) % 426)).toFixed(1)}" opacity="${(.95 * a).toFixed(2)}"/>` : ''); }).join('');
  return `<svg style="position:absolute;left:0;top:0;z-index:5" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <g filter="url(#gl)" opacity=".35">${base}</g>${base}</svg>`; };
const BRANCH = (b, k, t) => {
  const a = act(b, t), f = focus(t), dim = f * (1 - a);
  const inT = t >= b.a0 && t <= b.a1;
  const pop = back(P(t, b.a0 - .1, .4));
  const gray = dim, filt = `grayscale(${(gray * .95).toFixed(2)}) blur(${(dim * 2.6).toFixed(1)}px)`;
  const items = b.items.map(([txt, , , logo], i) => {
    const w = b.it[i]; const on = t >= w.t0 && t < w.t1; const u = P(t, w.t0, .3);
    const fill = on ? eo(u) : 0; const sc = on ? 1 + .07 * back(P(t, w.t0, .3)) - .07 : 1;
    const bg = on ? `background-image:linear-gradient(${b.hl},${b.hl});background-size:${(fill * 100).toFixed(0)}% 100%;` : '';
    return `<div class="it ${on ? 'on' : ''}" style="top:${i * 44}px;transform:scale(${(1 + (on ? .06 * ios(P(t, w.t0, .25)) : 0)).toFixed(3)});--cc:${b.col};--cc2:${b.hl}">${logo ? `<img src="${L[logo]}">` : '<i></i>'}<span style="${bg}">${txt}</span></div>`; }).join('');
  const tagT = b.tag === 'free' ? tG + .15 + k * .22 : tPro;
  const tg = t >= tagT - .02 ? (() => { const u = back(P(t, tagT, .35)); return `<div class="tagb ${b.tag}" style="left:${PX + 4}px;top:${b.y + 52}px;transform:scale(${u.toFixed(3)});transform-origin:0 0">${b.tag === 'free' ? '✓ GRATUIT' : '★ PRO'}</div>`; })() : '';
  return `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:${(1 - .5 * dim).toFixed(2)};filter:${dim > .02 ? filt : 'none'}">
    <div class="pill" style="left:${PX}px;top:${b.y - 42}px;background:linear-gradient(150deg,${b.c2} -40%,${b.col} 60%);--cc:${b.col};--sh:${b.sh};transform:scale(${(1 + .1 * a).toFixed(3)});transform-origin:0 50%;
      ${t < b.a0 - 2 ? '' : ''}"><b>${k + 1}</b>${b.name}</div>${tg}
    <div style="position:absolute;left:${IX}px;top:${b.y - 110}px">${items}</div></div>`; };
const MAP = t => {
  const tp = ios(P(t, 0, 1.0));
  const ttl = `<div class="ttl2" style="top:84px;opacity:${((.15 + .85 * tp) * Math.pow(1 - focus(t), 2)).toFixed(2)};transform:translateY(${((1 - tp) * -24).toFixed(0)}px)">Tout ${MK('Claude')}<br>en une carte</div>
    <div class="sub2" style="top:344px;opacity:${(tp * Math.pow(1 - focus(t), 2)).toFixed(2)}">Les <b>5 parties</b> · gratuit ou Pro</div>`;
  return ttl + LINKS(t) + HUB(t) + BR.map((b, k) => BRANCH(b, k, t)).join(''); };

/* ---------- caméra ---------- */
const dive = (b, ry = 0) => Z(650, b.y, 1.38, 880, 0, { ry });
const keys = [];
keys.push([0, Z(540, 1000, 1, 1000)]);
keys.push([SE.s1.end + .35, Z(500, 1030, 1.05, 1010)]);
const ryBy = [-2.2, 1.6, -1.6, 1.8, -1.2];
BR.forEach((b, k) => { keys.push([b.a0 + .3, dive(b, ryBy[k])]); keys.push([b.a1 - .22, dive(b, ryBy[k] * .6)]); });
// entre « créer » et « déléguer » : on recule pour montrer la carte et les tags GRATUIT
{ const i5 = keys.findIndex(k => Math.abs(k[0] - (BR[3].a1 - .22)) < 1e-6); keys.splice(i5 + 1, 0, [tG + .5, Z(540, 1000, .97, 1000)], [tGend + .1, Z(540, 1010, .97, 1010)]); }
keys.push([SE.s8.end + .55, Z(540, 1000, .98, 1000)]);
keys.push([SE.s9.end + 1.5, Z(520, 1040, 1.08, 1040)]);
keys.sort((a, b) => a[0] - b[0]);
const CAMF = t => camAt(keys, t);

/* ---------- HUD ---------- */
const CHIPS = ['La mémoire', 'Les connecteurs', 'Les skills', 'Créer', 'Déléguer'];
const HUDF = t => {
  const f = focus(t); let h = `<div class="wm">REFLEX<i>·</i>IA</div>`;
  const bi = BR.findIndex(b => act(b, t) > .5);
  if (bi >= 0 && f > .35) { const b = BR[bi], u = cl((f - .35) / .4);
    h += `<div class="chip3" style="opacity:${u.toFixed(2)};transform:translate(-50%,${((1 - eo(u)) * -30).toFixed(0)}px)"><b style="background:${b.col}">${bi + 1}/5</b>${CHIPS[bi]}</div>`; }
  /* « jusqu'ici, tout est gratuit » */
  if (t >= tG && t < tGend + .25) { const u = back(P(t, tG + .1, .4)), o = 1 - P(t, tGend - .1, .3);
    h += `<div class="stampG" style="left:50%;margin-left:-410px;opacity:${(cl(u) * o).toFixed(2)};transform:rotate(-7deg) scale(${(.5 + .5 * u).toFixed(3)});top:1040px">4 PARTIES GRATUITES</div>`; }
  /* appel à l'action + retour à la carte entière */
  const c9 = ios(P(t, t9 - .15, .6));
  if (c9 > .01) h += `<div class="spot" style="opacity:${(.97 * c9).toFixed(2)}"></div>
    <div class="cta3" style="top:520px;opacity:${c9.toFixed(2)};transform:translateY(${((1 - c9) * 40).toFixed(0)}px)">Tu en utilises<br>${MK('combien', '')}&#8239;?</div>
    <div class="gold" style="top:1180px;--sh:${(20 + 70 * P(t, t9 + .5, .9)).toFixed(0)}%;opacity:${c9.toFixed(2)};transform:scale(${(back(P(t, t9 + .2, .45)) * c9).toFixed(3)})">🔖 Enregistre la carte</div>`;
  return h; };

/* ---------- transitions : coupe nette (le projecteur est la transition) ---------- */
const SHOTS = [{ a: 0, b: TL.total + 1, out: 'cut', inn: 'cut' }];

/* ---------- sous-titres karaoké (identiques aux reels précédents) ---------- */
const subIn2 = document.querySelector('#sub .in'), subBox2 = document.getElementById('sub');
const GRP = (() => {
  const Wd = []; TL.scenes.forEach(sc => sc.sent.forEach(s => s.words.forEach(w => Wd.push({ w: w.w, t0: w.t0, t1: w.t1, se: s.id }))));
  const cv = document.createElement('canvas').getContext('2d'); cv.font = '900 54px Inter';
  const width = ws => cv.measureText(ws.map(x => x.w).join(' ')).width + ws.length * 14;
  const G = []; let cur = [];
  const GLUE = new Set(['le', 'la', 'les', 'un', 'une', 'des', 'du', 'de', 'à', 'au', 'en', 'il', 'je', 'tu', 'ton', 'tes', 'ta', 'ce', 'mes', 'avec', 'sur', 'par', 'dans', 'et', 'ne', 'que', 'qui', 'quand', 'y', "s'il", "qu'un", "n'y"]);
  const flush = () => { while (cur.length) { let n = cur.length; while (n > 1 && (n > 5 || width(cur.slice(0, n)) > 900)) n--;
      while (n > 1 && n < cur.length && GLUE.has(cur[n - 1].w.toLowerCase())) n--; G.push(cur.slice(0, n)); cur = cur.slice(n); } };
  Wd.forEach(x => { const pv = cur[cur.length - 1]; if (pv && (pv.se !== x.se || x.t0 - pv.t1 > .45)) flush(); cur.push(x); if (/[.,:;!?…]$/.test(x.w)) flush(); });
  flush();
  return G.map((ws, i) => { const nx = G[i + 1]; const last = ws[ws.length - 1]; return { ws, t0: ws[0].t0 - .06, end: nx ? Math.min(nx[0].t0 - .06, last.t1 + .6) : last.t1 + .8 }; });
})();
let shown = -2, spans = [];
function subs(t) {
  const k = GRP.findIndex(g => t >= g.t0 && t < g.end);
  if (k !== shown) { shown = k; subIn2.innerHTML = ''; spans = k < 0 ? [] : GRP[k].ws.map(x => { const s = document.createElement('span'); s.textContent = x.w.replace(/([^\s])([?:!])$/, '$1\u202F$2'); subIn2.appendChild(s); return s; }); }
  if (k < 0) { subBox2.style.display = 'none'; return; }
  subBox2.style.display = 'flex'; const g = GRP[k], p = P(t, g.t0, .14); subBox2.style.opacity = cl(p * 2.5); subBox2.style.transform = `translateY(${(1 - eo(p)) * 22}px)`;
  g.ws.forEach((x, i) => { const nx = g.ws[i + 1]; const on = t >= x.t0 - .03 && (nx ? t < nx.t0 - .03 : t < g.end); spans[i].className = on ? 'on' : ''; });
}

/* ---------- rendu ---------- */
const HALOS = [...document.querySelectorAll('#bg .halo')];
window.__setTime = t => {
  HALOS.forEach((h, i) => h.style.transform = `translate(${(Math.sin(t * .23 + i * 1.7) * 40).toFixed(1)}px,${(Math.cos(t * .19 + i) * 34).toFixed(1)}px)`);
  const c = Object.assign({}, CAM0, CAMF(t)); const p = Object.assign({}, CAM0, CAMF(Math.max(0, t - 1 / 30)));
  const v = Math.hypot(c.x - p.x, c.y - p.y) + Math.abs(c.s - p.s) * 540 + Math.abs(c.ry - p.ry) * 20;
  const blur = cl((v - 42) / 12, 0, 8);
  const c9 = ios(P(t, t9 - .15, .6));
  W.innerHTML = MAP(t);
  W.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) scale(${c.s.toFixed(4)}) rotateY(${c.ry.toFixed(2)}deg) rotate(${c.rz.toFixed(2)}deg)`;
  W.style.filter = (blur + c9 * 4) > .3 ? `blur(${(blur + c9 * 4).toFixed(1)}px)` : 'none'; W.style.opacity = (1 - .7 * c9).toFixed(3);
  STR.style.display = blur > 6 ? 'block' : 'none'; STR.style.opacity = cl((blur - 6) / 4).toFixed(2);
  HUD.innerHTML = HUDF(t); HUD.style.opacity = '1';
  subs(t);
};
window.REEL = { total: TL.total };
window.SHOTS = SHOTS;

/* ---------- événements sonores : un son par geste ---------- */
window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .08, { amp: .55 }); ev('riser', SE.s0.start, { dur: SE.s0.end - SE.s0.start + .2 }); ev('swipe', SE.s1.start + .1); ev('pop', SE.s1.start + .9);
  BR.forEach((b, k) => {
    ev('whoosh', b.a0 - .1, { dur: .42 }); ev('pop', b.a0 + .25);
    b.it.forEach((w, i) => { ev('tick', w.t0, { f: 1700 + 140 * i + 60 * k }); });
  });
  ev('thunk', tG + .1, { amp: .8 }); BR.slice(0, 4).forEach((b, k) => ev('ding', tG + .15 + k * .22, { f: 1046 + 160 * k }));
  ev('whoosh', tG - .3, { dur: .5, up: true });
  ev('thump', tPro, { amp: .85, big: true }); ev('ding', tPro + .05, { f: 1568 });
  ev('whoosh', t9 - .2, { dur: .5, up: true }); ev('thump', t9 + .15, { amp: .75, big: true }); ev('ding', t9 + .5, { f: 1568 }); ev('ding', t9 + .75, { f: 2093 });
})();
window.__setTime(0);
