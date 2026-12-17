/* Reel n°29 v3 « Tu peux tout brancher à Claude… s'il n'y en avait qu'un : Notion » — moteur temporel (hérité du n°28).
   Contraste : « tout » = profusion, mouvement, bruit (galaxie de 1 311 connecteurs) ; « un seul » = silence, lumière, centre (Notion).
   Puis 3 raisons, chacune = interface Claude ↔ Notion, commande zoomée, workflow ≤ 1,5 s, résultat abouti ; mise en scène différente par raison.
   Données d'exemple FICTIVES (Café des Arts, Studio Lumen, Maison Céleste, Atelier Nova) ; RÉEL : skills reel-factory-reflexia / hook-patterns,
   base « Publications réseaux Reflex IA » (5 carrousels « À valider », 4 pages créées + 1 mise à jour par Claude le 15/12). */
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
const SX = k => SE['s' + k]; const END = k => { const w = SX(k).words; return w[w.length - 1].t1; };
const B = i => SX(i).start - .06;
const pop = (t, a, d = .35) => back(P(t, a, d));
const STP = (t, t0, txt, x, y, c, r) => t < t0 ? '' : `<div class="stamp ${c}" style="left:${x}px;top:${y}px;opacity:${P(t, t0, .08).toFixed(2)};transform:scale(${lerp(1.6, 1, eo(P(t, t0, .18))).toFixed(3)}) rotate(${r}deg)">${txt}</div>`;
const TYPE = (txt, t, a, b) => { const k = cl((t - a) / Math.max(.2, b - a)); return txt.slice(0, Math.round(txt.length * k)); };
const CUR = (x, y) => cursor(x - 6, y - 4);
const TTL = (h, top = 150, c = '') => `<div class="ttl ${c}" style="top:${top}px">${h}</div>`;
let seed = 2912; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

/* ================= la galaxie de connecteurs ================= */
const IMG = k => ({ gmail: L.gmail, gcal: L.gcal, gdrive: L.gdrive, notion: L.notion, slack: L.slack, canva: L.canva }[k] || `assets/conn/${k}.svg`);
const CEN = { x: 540, y: 900 };
/* anneau A : les noms dits dans la voix ; anneau B : d'autres vrais connecteurs du catalogue (Notion noyé parmi eux) */
const RA = ['gmail', 'gcal', 'gdrive', 'slack', 'canva', 'figma', 'asana', 'hubspot'];
const RB = ['linear', 'atlassian', 'salesforce', 'notion', 'zoom', 'box', 'shopify', 'supabase', 'quickbooks', 'm365', 'monday', 'elevenlabs'];
const GTILES = [];
RA.forEach((k, i) => GTILES.push({ k, r: 300, a: -90 + i * 45, s: 150, ring: 0 }));
RB.forEach((k, i) => GTILES.push({ k, r: 540, a: -75 + i * 30, s: 128, ring: 1 }));
[[22, 790, 104], [32, 1050, 88], [44, 1320, 76], [58, 1600, 66]].forEach(([n, r, s], j) => {
  for (let i = 0; i < n; i++) GTILES.push({ k: j === 0 && i === 7 ? 'pubmed' : 'gen', r: r + (rnd() - .5) * 60, a: (360 / n) * i + (rnd() - .5) * 8 + j * 9, s, ring: 2 + j,
    c: ['#F6B49B', '#9EBBF5', '#A6DCC1', '#C9B6F5', '#F4C38A', '#F3A9C4', '#8FD3E8'][Math.floor(rnd() * 7)] });
});
GTILES.forEach(T => { const a = T.a * Math.PI / 180; T.x = CEN.x + T.r * Math.cos(a); T.y = CEN.y + T.r * Math.sin(a); T.fall = .6 + rnd() * .8; T.spin = (rnd() - .5) * 140; T.dl = rnd() * .25; });
const NOTION = GTILES.find(T => T.k === 'notion');
const tileInner = T => T.k === 'gen' ? `<i style="background:${T.c}"></i>` :
  T.k === 'm365' ? `<div class="ms"><b style="background:#F25022"></b><b style="background:#7FBA00"></b><b style="background:#00A4EF"></b><b style="background:#FFB900"></b></div>` :
  T.k === 'monday' ? `<div class="mo"><b style="background:#FF3D57;height:${T.s * .2}px"></b><b style="background:#FFCB00;height:${T.s * .2}px"></b><b style="background:#00CA72;height:${T.s * .2}px"></b></div>` :
  `<img src="${IMG(T.k)}">`;
/* état d'une tuile : arrivée (k ∈ 0..1), chute (f ∈ 0..1), gris (g), mise en avant (hl) */
function tileHTML(T, k, f = 0, g = 0, hl = 0, extra = '') {
  if (k <= 0) return '';
  const fly = 1 - eo(k), dist = 900 * fly;
  const a = T.a * Math.PI / 180;
  const x = T.x + Math.cos(a) * dist, y = T.y + Math.sin(a) * dist + f * f * 2600 * T.fall;
  const s = T.s * (1 + .35 * hl) * (k < 1 ? lerp(.6, 1, eo(k)) : 1);
  const rot = f * T.spin;
  return `<div class="lt ${T.k === 'gen' ? 'gen' : ''}" style="left:${(x - s / 2).toFixed(1)}px;top:${(y - s / 2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;transform:rotate(${rot.toFixed(1)}deg);opacity:${cl(k * 2.5 * (1 - f * .9)).toFixed(2)};filter:grayscale(${g.toFixed(2)}) brightness(${(1 + g * .06).toFixed(2)});z-index:${hl > 0 ? 8 : 4};${extra}">${tileInner(T)}</div>`;
}
function wireHTML(T, k, f = 0) {
  if (k < 1 || f > .02) return '';
  const dx = CEN.x - T.x, dy = CEN.y - T.y, L2 = Math.hypot(dx, dy) - 90, ang = Math.atan2(dy, dx) * 180 / Math.PI;
  const c = T.k === 'gen' ? T.c : '#F2A486';
  return `<div class="wire" style="left:${T.x.toFixed(1)}px;top:${(T.y - 3).toFixed(1)}px;width:${L2.toFixed(1)}px;transform:rotate(${ang.toFixed(2)}deg);background:linear-gradient(90deg,${c}00,${c}cc 60%,#fff)"></div>`;
}
function pulseHTML(T, t, ph) {
  const u = ((t * .9 + ph) % 1); const x = lerp(T.x, CEN.x, u), y = lerp(T.y, CEN.y, u);
  return `<div class="puls" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;opacity:${(Math.sin(u * Math.PI)).toFixed(2)}"></div>`;
}
const CORE = (s = 220, x = CEN.x, y = CEN.y, glow = 1) => `<div class="core" style="left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;opacity:${glow}"><img src="${L.claude}"></div>`;

/* ---------- plans ---------- */
const SHOTS = []; const shot = o => SHOTS.push(o);
const s0 = SX(0), s1 = SX(1), s2 = SX(2), s3 = SX(3);

/* temps d'arrivée de chaque tuile : anneau A pendant le hook, le reste pendant s1, de plus en plus vite */
const tArr = T => {
  if (T.ring === 0) return s0.start + .05 + RA.indexOf(T.k) * (s0.end - s0.start - .2) / 8;
  if (T.ring === 1) return s1.start - .1 + RB.indexOf(T.k) * .11;
  return s1.start + .9 + (T.ring - 2) * .55 + T.dl * 1.4 + (T.a % 360) / 360 * .6;
};
const NAMEW = { gmail: ['s1', 'Gmail,'], gcal: ['s1', 'agenda,'], gdrive: ['s1', 'Drive,'], slack: ['s1', 'Slack,'], canva: ['s1', 'Canva,'], figma: ['s1', 'Figma…'] };
const NAMET = {}; for (const k in NAMEW) NAMET[k] = wt(...NAMEW[k]);
const LBL = { gmail: 'Gmail', gcal: 'Agenda', gdrive: 'Drive', slack: 'Slack', canva: 'Canva', figma: 'Figma' };
const tPlus = wt('s1', 'plus'), tMais = wt('s2', 'Mais'), tSeul = wt('s2', 'seul'), tNot = wt('s3', 'Notion.');

function galaxy(t, mode) {
  let h = `<div class="spot" style="opacity:${mode.spot || 0}"></div>`;
  const fallA = mode.fallAt;
  GTILES.forEach((T, i) => {
    if (T === NOTION && mode.notion) return;
    const k = P(t, tArr(T), .45);
    const f = fallA != null ? cl((t - fallA - T.dl * .5) / 1.7) : 0;
    const hl = NAMET[T.k] != null ? Math.max(0, 1 - Math.abs(t - NAMET[T.k] - .15) / .45) : 0;
    h += wireHTML(T, k, f) + tileHTML(T, k, f, mode.gray || 0, hl);
    if (k >= 1 && f <= 0 && T.ring < 3 && i % 2 === 0 && !mode.noPulse) h += pulseHTML(T, t, i * .37);
    if (hl > .05 && LBL[T.k]) h += `<div class="lbl" style="left:${T.x}px;top:${T.y + T.s * .75}px;opacity:${cl(hl * 2).toFixed(2)};transform:translate(-50%,0) scale(${(.9 + .25 * hl).toFixed(2)})">${LBL[T.k]}</div>`;
  });
  return h;
}

/* 0 · couverture (aussi la 1re image) : la galaxie entière, Notion seul allumé */
const COVER = () => {
  let h = `<div class="spot" style="opacity:.55"></div>`;
  GTILES.filter(T => T.ring <= 3).forEach(T => { const lit = T === NOTION; h += (lit ? '' : wireHTML(T, 1)) + (lit ? '' : tileHTML(T, 1, 0, .45, 0, 'opacity:.55')); });
  const T = NOTION; const d = Math.hypot(T.x - CEN.x, T.y - CEN.y), ang = Math.atan2(T.y - CEN.y, T.x - CEN.x) * 180 / Math.PI;
  h += `<div class="cable" style="left:${CEN.x}px;top:${CEN.y - 13}px;width:${d}px;height:26px;transform-origin:0 50%;transform:rotate(${ang.toFixed(1)}deg);background:linear-gradient(90deg,#D97757,#F6B49B 60%,#fff)"></div>`;
  h += tileHTML(T, 1, 0, 0, 1.6, 'box-shadow:0 0 0 18px rgba(255,255,255,.8),0 0 140px 50px rgba(255,190,150,.9),0 40px 60px -20px rgba(80,40,30,.5)');
  return h + CORE(230);
};
shot({ a: 0, b: s0.start - .02, cam: () => Z(540, 960, .78, 1010),
  scene: COVER,
  hud: () => `<div class="brand" style="left:50%;transform:translateX(-50%);top:300px">REFLEX<i>·</i>IA</div>` + `<div style="position:absolute;left:40px;right:40px;top:380px;height:250px;border-radius:60px;background:radial-gradient(ellipse at 50% 50%,rgba(255,250,247,.95) 40%,rgba(255,250,247,0) 75%);z-index:29"></div>` +
    TTL(`Tu peux tout<br>brancher <span class="mk">à Claude.</span>`, 390) +
    `<div class="kick" style="top:1430px;z-index:31"><span style="background:#fff;border-radius:30px;padding:14px 30px;font-size:46px;box-shadow:0 18px 30px -16px rgba(60,40,40,.35)">Mais <span class="mk b">un seul</span> à retenir…</span></div>` });

/* 1 · hook : Claude seul au centre, les connecteurs affluent et se branchent (traînées lumineuses) */
shot({ a: s0.start - .02, b: s1.start - .1, out: 'cut',
  cam: t => camAt([[s0.start, Z(540, 900, 1.5, 980)], [s1.start, Z(540, 900, 1.22, 980)]], t),
  scene: t => galaxy(t, {}) + CORE(lerp(200, 220, P(t, s0.start, .4))),
  hud: () => TTL(`Tu peux tout<br>brancher <span class="mk">à Claude.</span>`, 150) });

/* 2 · « Gmail, ton agenda… plus de 1 300 connecteurs » : recul de caméra, la galaxie entière, compteur */
shot({ a: s1.start - .1, b: tMais - .05,
  cam: t => camAt([[s1.start - .1, Z(540, 900, 1.22, 980)], [tPlus, Z(540, 900, .82, 1040, 0, { rz: -4 })], [tMais - .05, Z(540, 900, .44, 1080, 0, { rz: -9 })]], t),
  scene: t => galaxy(t, {}) + CORE(230),
  hud: t => { const k = P(t, tPlus, SX(1).end - tPlus + .1); const n = Math.round(1311 * eo(k));
    return t < tPlus - .1 ? TTL(`Tu peux tout<br>brancher <span class="mk">à Claude.</span>`, 150) :
      `<div class="count" style="top:150px;opacity:${P(t, tPlus - .1, .15)}">${n >= 1000 ? Math.floor(n / 1000) + '&#8239;' + String(n % 1000).padStart(3, '0') : n}<small>connecteurs <span class="mk">pour Claude</span></small></div><div class="src" style="top:1520px;opacity:${P(t, tPlus + .3, .3)}">Catalogue claude.com · relevé le 17/12/2026</div>`; } });

/* 3 · bascule : « Mais s'il n'y en avait qu'un seul à retenir… » — tout s'éteint et tombe, un seul reste et monte */
shot({ a: tMais - .05, b: tNot - .05,
  cam: t => camAt([[tMais - .05, Z(540, 900, .44, 1080, 0, { rz: -9 })], [tSeul, Z(540, 900, .62, 1020, 0, { rz: -3 })], [tNot - .05, Z(540, 900, .95, 960)]], t),
  scene: t => { const g = P(t, tMais, .35); const k = ios(P(t, tMais + .3, tNot - tMais - .35));
    const T = NOTION; const x = lerp(T.x, 540, k), y = lerp(T.y, 900, k), s = lerp(T.s, 300, k);
    return galaxy(t, { fallAt: tMais + .1, gray: g, notion: true, spot: g * .9, noPulse: true }) +
      `<div class="core" style="left:${CEN.x - 110}px;top:${CEN.y - 110}px;width:220px;height:220px;opacity:${(1 - P(t, tMais + .1, .5)).toFixed(2)};transform:translateY(${(ei(P(t, tMais + .1, 1.2)) * 1600).toFixed(0)}px)"><img src="${L.claude}"></div>` +
      `<div class="lt" style="left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;filter:grayscale(${(1 - k * .2).toFixed(2)}) blur(${(1.5 * (1 - k)).toFixed(1)}px);z-index:9">${tileInner(T)}</div>`; },
  hud: t => `<div class="ttl" style="top:170px;opacity:${P(t, tMais + .1, .25)}">S'il n'y en avait<br><span class="mk b">qu'un seul…</span></div>` });

/* 4 · « …ce serait Notion. » — la lumière revient sur une seule tuile */
shot({ a: tNot - .05, b: B(4), out: 'zoom',
  cam: t => camAt([[tNot - .05, Z(540, 900, .95, 960)], [B(4), Z(540, 900, 1.25, 960)]], t),
  scene: t => { const k = P(t, tNot - .05, .35); const s = 300 * (1 + .12 * back(P(t, tNot - .05, .45)) - .12);
    const rings = [0, .25, .5].map(d => { const u = P(t, tNot + d, .9); return u > 0 && u < 1 ? `<div class="ring" style="left:${540 - 180 - 320 * u}px;top:${900 - 180 - 320 * u}px;width:${360 + 640 * u}px;height:${360 + 640 * u}px;opacity:${(1 - u).toFixed(2)}"></div>` : ''; }).join('');
    return `<div class="spot" style="opacity:.95"></div>` + rings +
      `<div class="lt" style="left:${540 - s / 2}px;top:${900 - s / 2}px;width:${s}px;height:${s}px;filter:grayscale(${(.8 * (1 - k)).toFixed(2)});box-shadow:0 0 0 ${(20 * k).toFixed(0)}px rgba(255,255,255,.75),0 0 ${(160 * k).toFixed(0)}px ${(50 * k).toFixed(0)}px rgba(255,180,140,.8),0 60px 80px -30px rgba(80,40,30,.5);z-index:9"><img src="${L.notion}"></div>`; },
  hud: t => `<div class="ttl" style="top:1180px;font-size:150px;opacity:${P(t, tNot - .05, .12)};transform:scale(${lerp(1.25, 1, eo(P(t, tNot - .05, .3))).toFixed(3)})"><span class="mk">Notion.</span></div>` });

/* ================= v4 : une PME fictive, Atelier Nova, entièrement dans Notion ================= */
const PAGES = [['people', 'Clients', '24 fiches'], ['inbox', 'Factures', '112 factures'], ['date', 'Contenus', '36 publications'], ['memo', 'Rapports', '51 rapports'], ['chart', 'Tableau de bord', '1 page'], ['bulb', 'Règles & tarifs', '18 règles']];
const NSIDE2 = on => `<div class="sd"><div class="ws"><i style="background:#FADEC9;color:#7A3A1E">A</i>Atelier Nova</div><div class="it">${EM('search')} Rechercher</div><div class="it">${EM('home')} Accueil</div><small>Espace d'équipe</small>${PAGES.map(([e, n], i) => `<div class="it ${i === on ? 'on' : ''}">${EM(e)} ${n}</div>`).join('')}</div>`;
const NT2 = (on, main, side = true) => `<div class="nt">${side ? NSIDE2(on) : ''}<div class="mn">${main}</div></div>`;
const GHOST = (x, y, w, h, op = .5, inner = '') => `<div class="ghost" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${op}"><div class="bw" style="left:0;top:0;width:${w}px;height:${h}px">${inner}</div></div>`;
const SW = (t, a, d = .7) => `--sw:${(-40 + 180 * cl((t - a) / d)).toFixed(1)}%`;
const CNT = (v, k, suf = '') => { const n = Math.round(v * eo(cl(k))); return (n >= 1000 ? Math.floor(n / 1000) + '&#8239;' + String(n % 1000).padStart(3, '0') : n) + suf; };
const tS4 = SX(4).start, tEnt = wt('s4', 'entreprise'), tDed = wt('s4', 'dedans'), tCla4 = wt('s4', 'Claude'), tRem4 = wt('s4', 'remplit');

/* s4 · « toute ton entreprise tient dedans… et c'est Claude qui la remplit » — zoom-through du logo dans l'espace Notion */
const HOME = (t) => `<h1>${EM('home')} Atelier Nova</h1><div class="dsc">Agence web · 10 personnes · tout est ici.</div><div class="pgrid">${PAGES.map(([e, n, c], i) => {
  const a = tEnt - .25 + i * .17; const u = P(t, a, .35); const up = t > tCla4 + .2 + i * .1;
  return `<div class="pcard sweep" style="opacity:${cl(u * 2).toFixed(2)};transform:translateY(${((1 - back(u)) * 120).toFixed(0)}px) scale(${lerp(.85, 1, eo(u)).toFixed(3)});${SW(t, tRem4 + i * .06, .6)}"><span class="e">${EM(e)}</span>${n}<small>${c}</small>${up ? `<span class="upd"><img src="${L.claude}">mis à jour par Claude</span>` : ''}</div>`; }).join('')}</div>`;
shot({ a: B(4), b: B(5), inn: 'zoom', out: 'whip',
  cam: t => camAt([[B(4), Z(540, 640, 1.5, 760)], [tEnt, Z(540, 960, 1.08, 980)], [tCla4, Z(540, 980, 1.06, 990)], [B(5), Z(540, 1020, 1.12, 1000)]], t),
  scene: t => { const k = P(t, tCla4 - .1, .5);
    return GHOST(-380, 520, 700, 900, .35) + GHOST(760, 300, 700, 900, .3) +
      BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova', NT2(-1, HOME(t), false)) +
      (k > 0 ? `<div class="core" style="left:${lerp(1200, 870, eo(k))}px;top:${lerp(200, 250, eo(k))}px;width:170px;height:170px;opacity:${cl(k * 2).toFixed(2)}"><img src="${L.claude}"></div>` +
        `<div class="cable" style="left:944px;top:410px;height:${(70 * eo(P(t, tCla4 + .2, .3))).toFixed(0)}px;width:18px"></div>` : ''); },
  hud: t => t < tCla4 - .1 ? TTL(`Toute ton entreprise<br><span class="mk">dans Notion.</span>`, 140, 's') : TTL(`Et Claude<br><span class="mk b">la remplit.</span>`, 140, 's') });

/* s5 · CLIENTS : un mail → la fiche client se crée */
const tCli = wt('s5', 'clients'), tMail5 = wt('s5', 'mail'), tFic = wt('s5', 'fiche');
const CMD5 = 'Ajoute ce client dans notre CRM';
const tSend5 = tMail5 + .3;
const CRM = [['Boulangerie Dufour', 'Nouveau prospect', 'pu', 'Site de commande'], ['Café des Arts', 'Client', 'gn', 'Site vitrine'], ['Studio Lumen', 'Client', 'gn', 'Identité visuelle'], ['Maison Céleste', 'En négociation', 'or', 'Refonte'], ['Cabinet Marin', 'Prospect', 'bl', 'Site + SEO']];
const CRMDB = (t) => { const u = P(t, tSend5 + .45, .45);
  return `<h1>${EM('people')} Clients</h1><div class="vw"><span class="on">Tableau</span><span>Pipeline</span></div><table class="db"><tr><th>Aa Client</th><th>Statut</th><th>Projet</th></tr>${CRM.map(([a, b, c, d], i) => i === 0 ? (u > 0 ? `<tr style="background:#EEF4FD;opacity:${cl(u * 2).toFixed(2)};transform:translateX(${((1 - eo(u)) * -300).toFixed(0)}px)"><td class="tt">${a}</td><td><span class="tg ${c}">${b}</span></td><td>${d}</td></tr>` : '') : `<tr><td class="tt">${a}</td><td><span class="tg ${c}">${b}</span></td><td>${d}</td></tr>`).join('')}</table>`; };
shot({ a: B(5), b: B(6), inn: 'whip', out: 'cut',
  cam: t => camAt([[B(5), Z(540, 760, 1.12, 820)], [tSend5 - .1, Z(540, 1020, 1.1, 1000)], [tSend5 + .45, Z(540, 760, 1.02, 860)], [tFic - .2, Z(540, 1180, 1.12, 1060)], [B(6), Z(540, 1200, 1.15, 1060)]], t),
  scene: t => { const sent = t > tSend5 + .35; const m = eo(P(t, B(5), .35));
    if (!sent) return BW(30, 360, 1020, 1200, 'c', 'claude.ai/chat', CL(`<div style="height:520px"></div>` + (t > tSend5 ? `<div class="uq">${CMD5}</div>` : ''), 9)) +
      `<div class="mailc sweep" style="left:${lerp(-900, 70, m).toFixed(0)}px;top:470px;width:940px;transform:rotate(${lerp(-8, -1.5, m).toFixed(2)}deg);${SW(t, B(5) + .4, .7)}"><img class="gm" src="${L.gmail}"><div class="hd"><div class="av">J</div><div>Julie Martin<small>Boulangerie Dufour</small></div></div><h4>Demande de devis : site de commande en ligne</h4><p>Bonjour, nous aimerions un site pour prendre les commandes de gâteaux. Budget autour de 4 000 €. Pouvez-vous me rappeler ? Julie</p></div>` +
      (t < tSend5 ? PBAR(40, 1060, 1000, TYPE(CMD5, t, tCli + .15, tSend5 - .12) || ' ') : WF(80, 1180, [`<img src="${L.claude}">Claude`, `<img src="${L.notion}">créer la fiche`], P(t, tSend5, .35) * 2));
    const f = P(t, tFic - .35, .4);
    return GHOST(-420, 400, 700, 1000, .3) + BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova/clients', NT2(0, CRMDB(t))) +
      (f > 0 ? `<div class="fiche" style="left:90px;top:${lerp(1500, 990, back(f)).toFixed(0)}px;width:900px;opacity:${cl(f * 3).toFixed(2)}"><h3>${EM('people')} Boulangerie Dufour</h3><div class="pr"><span>Contact</span><b>Julie Martin</b><span>Besoin</span><b>Site de commande en ligne</b><span>Budget</span><b>≈ 4 000 €</b><span>Statut</span><b><span class="tg pu">Nouveau prospect</span></b></div></div>` : ''); },
  hud: t => `<div class="blk2 c" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px"><b style="width:66px;height:66px;font-size:34px">${EM('people')}</b>Tes clients</div>` + STP(t, tFic, 'FICHE CRÉÉE', 600, 1420, 'st-g', -6) });

/* s6 · FACTURES : les impayées s'allument, la relance est prête */
const tFac = wt('s6', 'factures'), tImp = wt('s6', 'impayées'), tRel = wt('s6', 'relance');
const FAC = [['F-2026-112', 'Café des Arts', '2 400 €', 'Payée', 'gn'], ['F-2026-115', 'Studio Lumen', '1 450 €', 'En retard', 'rd'], ['F-2026-117', 'Cabinet Marin', '980 €', 'En attente', 'or'], ['F-2026-118', 'Maison Céleste', '2 300 €', 'En retard', 'rd'], ['F-2026-120', 'Café des Arts', '1 200 €', 'Payée', 'gn']];
const FACDB = (t) => { const h = P(t, tImp - .1, .3);
  return `<h1>${EM('inbox')} Factures</h1><div class="vw"><span class="on">Toutes</span><span>Par statut</span></div><table class="db"><tr><th>N°</th><th>Client</th><th>Montant</th><th>Statut</th></tr>${FAC.map(([n, c, m, s, k]) => `<tr class="${k === 'rd' && h > 0 ? 'hot' : ''}" style="${k === 'rd' && h > 0 ? `box-shadow:inset 6px 0 0 #E5484D` : (h > 0 ? 'opacity:.45' : '')}"><td class="tt">${n}</td><td>${c}</td><td class="amt">${m}</td><td><span class="tg ${k}" style="${k === 'rd' && h > 0 ? `transform:scale(${(1 + .12 * Math.sin(P(t, tImp, .5) * Math.PI)).toFixed(3)});display:inline-block` : ''}">${s}</span></td></tr>`).join('')}</table>`; };
shot({ a: B(6), b: B(7), inn: 'cut', out: 'whip',
  cam: t => camAt([[B(6), Z(540, 760, 1.0, 860)], [tImp - .2, Z(600, 820, 1.08, 880)], [tImp + .3, Z(620, 860, 1.32, 860)], [tRel - .4, Z(620, 860, 1.32, 860)], [tRel + .1, Z(540, 1150, 1.06, 1060)], [B(7), Z(540, 1170, 1.08, 1060)]], t),
  scene: t => { const r = P(t, tRel - .45, .45);
    return GHOST(-420, 380, 700, 1000, .3) + GHOST(800, 900, 700, 900, .25) + BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova/factures', NT2(1, FACDB(t))) +
      (r > 0 ? `<div class="relc sweep" style="left:110px;top:${lerp(1600, 960, back(r)).toFixed(0)}px;width:860px;opacity:${cl(r * 3).toFixed(2)};${SW(t, tRel + .2, .7)}"><div class="k">Relance prête · F-2026-115</div><h4>Studio Lumen : petit rappel</h4><p>Bonjour Sophie, la facture F-2026-115 (1 450 €) est arrivée à échéance le 5 décembre. Je te la renvoie en pièce jointe. Belle journée, Léa</p><div class="ft"><span class="bt">Envoyer</span><span class="tg gr">Brouillon</span></div></div>` : ''); },
  hud: t => `<div class="blk2" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px;background:#fff"><b style="width:66px;height:66px;font-size:34px;background:linear-gradient(150deg,#F7A9A0,#E5484D)">${EM('inbox')}</b>Tes factures</div>` +
    (t > tFac && t < tImp + .1 ? `<div class="cmdchip" style="top:1430px;opacity:${P(t, tFac, .15)}"><img src="${L.claude}">${TYPE('Quelles factures sont impayées ?', t, tFac + .05, tImp - .25)}<span class="caret"></span></div>` : '') +
    STP(t, tImp + .25, '2 EN RETARD', 640, 250, 'st-c', 7) });

/* s7 · CONTENUS : le calendrier du mois se remplit (travelling latéral) */
const tCont = wt('s7', 'contenus'), tCal7 = wt('s7', 'calendrier'), tRemp = wt('s7', 'rempli');
const EVS = [[0, 'Post LinkedIn', '#D3E5EF'], [1, 'Newsletter', '#FADEC9'], [2, 'Reel Instagram', '#F5E0E9'], [3, 'Article blog', '#DBEDDB'], [4, 'Étude de cas', '#E8DEEE'], [7, 'Post LinkedIn', '#D3E5EF'], [8, 'Reel Instagram', '#F5E0E9'], [9, 'Newsletter', '#FADEC9'], [10, 'Article blog', '#DBEDDB'], [11, 'Témoignage client', '#E8DEEE'], [12, 'Post LinkedIn', '#D3E5EF']];
const CALC = (t) => `<h1>${EM('date')} Contenus · janvier</h1><div class="vw"><span>Tableau</span><span class="on">Calendrier</span></div><div class="calx">${['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'].map(d => `<div class="h">${d}</div>`).join('')}${Array.from({ length: 14 }, (_, i) => {
  const ev = EVS.filter(e => e[0] === i); const idx = EVS.findIndex(e => e[0] === i);
  return `<div>${i + 4}${ev.map(e => { const col = i % 7, dayT = B(7) + .45 + (col / 6) * (tRemp - B(7) - .55) + (i >= 7 ? .12 : 0); const u = P(t, dayT, .35); return u > 0 ? `<span class="ev" style="background:${e[2]};opacity:${cl(u * 3).toFixed(2)};transform:translateY(${((1 - back(u)) * -160).toFixed(0)}px) rotate(${((1 - eo(u)) * -6).toFixed(1)}deg)">${e[1]}</span>` : ''; }).join('')}</div>`; }).join('')}</div>`;
shot({ a: B(7), b: B(8), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(7), Z(520, 820, 1.22, 880)], [B(7) + .35, Z(520, 820, 1.22, 880)], [tRemp - .1, Z(1620, 860, 1.22, 900)], [B(8), Z(1100, 900, .78, 960)]], t),
  scene: t => GHOST(-600, 300, 600, 1200, .25) + BW(30, 380, 2060, 1060, 'n', 'notion.so/atelier-nova/contenus', NT2(2, CALC(t))),
  hud: t => `<div class="blk2 v" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px"><b style="width:66px;height:66px;font-size:34px">${EM('date')}</b>Tes contenus</div>` +
    (t < tCal7 + .2 ? `<div class="cmdchip" style="top:1430px;opacity:${P(t, B(7) + .1, .15)}"><img src="${L.claude}">${TYPE('Planifie nos contenus de janvier', t, B(7) + .15, tCal7 - .1)}<span class="caret"></span></div>` : '') +
    STP(t, tRemp, 'REMPLI PAR CLAUDE', 560, 1420, 'st-b', -6) });

/* s8 · RAPPORT : la page s'écrit et défile, les chiffres comptent */
const tRap = wt('s8', 'rapport'), tEcr = wt('s8', 'Écrit'), tChi = wt('s8', 'chiffré'), tPg = wt('s8', 'page');
const RAP = (t) => { const ln = P(t, tEcr - .1, tPg - tEcr + .4) * 9; const kk = P(t, tChi - .25, .7); const L2 = (i, h) => i < ln ? `<div style="opacity:${cl((ln - i) * 2).toFixed(2)};transform:translateY(${((1 - eo(cl(ln - i))) * 30).toFixed(0)}px)">${h}</div>` : '';
  return `<div class="rp"><h1>${EM('memo')} Rapport · semaine 51</h1><div class="props"><span>Période</span><b>15 → 21 décembre</b><span>Rédigé par</span><b><img src="${L.claude}" style="width:30px;vertical-align:-5px"> Claude</b></div>` +
    L2(0, `<div class="kp"><div>Encaissé<b>${CNT(6850, kk, ' €')}</b></div><div>Nouveaux clients<b>${CNT(2, kk)}</b></div><div>En retard<b style="color:#D2604F">${CNT(3750, kk, ' €')}</b></div></div>`) +
    L2(1, `<h2>Points clés</h2>`) + L2(2, `<li><span class="dot"></span>Boulangerie Dufour : devis à envoyer, rappel jeudi</li>`) + L2(3, `<li><span class="dot"></span>Studio Lumen : relance F-2026-115 prête</li>`) + L2(4, `<li><span class="dot"></span>Café des Arts : site livré ✓</li>`) +
    L2(5, `<h2>À faire</h2>`) + L2(6, `<li><i></i>Devis Boulangerie Dufour</li>`) + L2(7, `<li><i></i>Valider le calendrier de janvier</li>`) + L2(8, `<li><i class="d"></i>Relancer Maison Céleste</li>`) + `</div>`; };
shot({ a: B(8), b: B(9), inn: 'zoom', out: 'cut',
  cam: t => camAt([[B(8), Z(540, 760, 1.04, 860)], [tChi - .2, Z(560, 800, 1.2, 820)], [tChi + .5, Z(560, 800, 1.2, 820)], [B(9), Z(540, 1060, 1.06, 1000)]], t),
  scene: t => GHOST(780, 380, 700, 1000, .3) + BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova/rapports', NT2(3, `<div style="transform:translateY(${(-160 * ios(P(t, tChi + .4, tPg - tChi))).toFixed(0)}px)">${RAP(t)}</div>`)),
  hud: t => `<div class="blk2 g" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px"><b style="width:66px;height:66px;font-size:34px">${EM('memo')}</b>Ton rapport</div>` +
    (t < tEcr ? `<div class="cmdchip" style="top:1430px;opacity:${P(t, B(8) + .05, .15)}"><img src="${L.claude}">${TYPE('Fais le rapport de la semaine', t, B(8) + .1, tEcr - .15)}<span class="caret"></span></div>` : '') });

/* s9 · TABLEAU DE BORD : grue d'un chiffre à l'autre, les barres se dessinent */
const tTb = wt('s9', 'tableau'), tCA = wt('s9', 'chiffre'), tIm9 = wt('s9', 'impayés'), tMar = wt('s9', 'marge');
const MOIS = [['juil.', 11.2], ['août', 8.4], ['sept.', 13.9], ['oct.', 15.1], ['nov.', 16.8], ['déc.', 18.4]];
const DASH = (t) => { const g = P(t, tTb - .2, 1.0);
  return `<h1>${EM('chart')} Tableau de bord · décembre</h1><div class="dsc">Vues graphiques Notion, alimentées par tes bases.</div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:24px">
   <div class="kpi sweep" style="${SW(t, tCA + .1)}"><small>Chiffre d'affaires</small><b>${CNT(18400, P(t, tCA - .1, .8), ' €')}</b><em style="color:#1F8A55">+ 9 % vs nov.</em></div>
   <div class="kpi sweep" style="${SW(t, tIm9 + .1)}"><small>Impayés</small><b style="color:#D2604F">${CNT(3750, P(t, tIm9 - .1, .7), ' €')}</b><em style="color:#D2604F">2 factures</em></div>
   <div class="kpi sweep" style="${SW(t, tMar + .1)}"><small>Marge</small><b>${CNT(38, P(t, tMar - .1, .6), ' %')}</b><em style="color:#787774">sur le trimestre</em></div></div>
  <div class="chart"><h5>Chiffre d'affaires par mois <span>k€</span></h5><div class="bars">${MOIS.map(([m, v], i) => { const u = eo(cl(g * 1.6 - i * .12)); return `<div class="${i === 5 ? 'cur' : ''}" style="height:${(v / 19 * 330 * u).toFixed(0)}px">${u > .9 ? `<span>${String(v).replace('.', ',')}</span>` : ''}</div>`; }).join('')}</div><div class="bl2">${MOIS.map(m => `<span>${m[0]}</span>`).join('')}</div></div>`; };
shot({ a: B(9), b: B(11), inn: 'cut', out: 'zoom',
  cam: t => camAt([[B(9), Z(540, 1000, .98, 980)], [tCA - .15, Z(300, 720, 1.38, 760)], [tIm9 - .15, Z(540, 720, 1.38, 760)], [tMar - .15, Z(780, 720, 1.38, 760)], [tMar + .45, Z(780, 720, 1.38, 760)], [B(11), Z(540, 1000, 1.0, 980)]], t),
  scene: t => GHOST(-420, 420, 700, 1000, .3) + BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova/tableau-de-bord', NT2(4, DASH(t), false)),
  hud: t => `<div class="blk2" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px;background:#fff"><b style="width:66px;height:66px;font-size:34px;background:linear-gradient(150deg,#8FB6F7,#6E8FF0)">${EM('chart')}</b>Ton tableau de bord</div>` +
    `<div class="src" style="top:1545px;opacity:${(P(t, B(9) + .3, .3) * (1 - P(t, tCA - .5, .2)) + P(t, tMar + .5, .3)).toFixed(2)}">Graphiques Notion · offre gratuite : 1 graphique (notion.com/help/charts)</div>` });

/* s11 · « Un seul endroit. Toute ton entreprise. Gratuit pour démarrer. » — bento qui converge vers Notion, puis étiquettes de prix */
const tSeulE = wt('s11', 'seul'), tToute = wt('s11', 'Toute'), tGrat = wt('s11', 'Gratuit');
const MINIS = [[0, 'Clients', t => CRMDB(1e9)], [1, 'Factures', t => FACDB(1e9)], [2, 'Contenus', t => CALC(1e9)], [3, 'Rapport', t => RAP(1e9)], [4, 'Tableau de bord', t => DASH(1e9)]];
const MPOS = [[40, 330], [384, 330], [728, 330], [212, 760], [556, 760]];
shot({ a: B(11), b: B(10), inn: 'zoom', out: 'zoom',
  cam: t => camAt([[B(11), Z(540, 900, 1.12, 960)], [tGrat - .2, Z(540, 940, 1.0, 960)], [B(10), Z(540, 960, 1.02, 960)]], t),
  scene: t => { const g = P(t, tGrat - .15, .3); const sw = (t0, a) => { const u = t - t0; return u < 0 ? 0 : a * Math.exp(-u * 2.2) * Math.cos(u * 9); };
    let h = `<div style="filter:blur(${(14 * g).toFixed(1)}px);opacity:${(1 - .6 * g).toFixed(2)}">`;
    const c = P(t, tToute - .2, .4);
    h += [[193, 690], [537, 690], [881, 690], [365, 1120], [709, 1120]].map(([x, y], i) => c > 0 ? `<div style="position:absolute;left:${x}px;top:${y}px;width:6px;height:${(Math.hypot(540 - x, 1340 - y) * eo(c)).toFixed(0)}px;background:linear-gradient(180deg,#F6B49B,#9EBBF5);border-radius:3px;transform-origin:3px 0;transform:rotate(${(Math.atan2(540 - x, 1340 - y) * -180 / Math.PI).toFixed(1)}deg);opacity:.85"></div>` : '').join('');
    MINIS.forEach(([on, n, f], i) => { const u = P(t, B(11) + .05 + i * .1, .45); const [x, y] = MPOS[i]; const sc = .3;
      h += `<div class="mini" style="left:${lerp(x + (i % 2 ? 700 : -700), x, eo(u)).toFixed(0)}px;top:${y}px;transform:scale(${sc}) rotate(${((1 - eo(u)) * (i % 2 ? 8 : -8)).toFixed(1)}deg);opacity:${cl(u * 2).toFixed(2)}">${BW(0, 0, 1020, 1200, 'n', 'notion.so/atelier-nova', NT2(on, f(t), on !== 4))}</div>`;
      if (u > .8) h += `<div class="lab" style="left:${x + 153}px;top:${y + 370}px">${n}</div>`; });
h += c > 0 ? `<div class="lt" style="left:${540 - 110}px;top:${1340 - 110}px;width:220px;height:220px;transform:scale(${back(c).toFixed(3)});box-shadow:0 0 0 16px rgba(255,255,255,.8),0 0 120px 40px rgba(255,190,150,.85),0 40px 60px -20px rgba(80,40,30,.5);z-index:9"><img src="${L.notion}"></div>` : '';
    h += `</div>`;
    const tag = (x, t0, hh, logos, note) => t < t0 - .05 ? '' : `<div class="ptag" style="left:${x}px;top:${560 + (1 - eo(P(t, t0 - .05, .3))) * -800}px;zoom:1.08;transform:rotate(${sw(t0, 18).toFixed(2)}deg)"><div class="str"></div><div class="lo">${logos}</div><h4>${hh}</h4><span class="fr">GRATUIT</span><small>${note}</small></div>`;
    return h + tag(50, tGrat - .05, 'Notion', `<img src="${L.notion}">`, 'offre Free, usage perso<br>(stockage, fichiers ≤ 5 Mo,<br>1 graphique)') +
      tag(530, tGrat + .25, 'Le connecteur', `<img src="${L.claude}"><img src="${L.notion}">`, 'inclus dans<br>Claude gratuit'); },
  hud: t => (t < tToute - .1 ? TTL(`Un seul <span class="mk">endroit.</span>`, 150) : t < tGrat - .15 ? TTL(`Toute ton <span class="mk b">entreprise.</span>`, 150) : TTL(`Gratuit <span class="mk g">pour démarrer.</span>`, 150, 's')) +
    (t > tGrat ? `<div class="src" style="top:1500px">notion.com/pricing · claude.com/pricing · 17/12/2026</div>` : '') });

/* CTA doré + boucle : retour à la galaxie, Notion allumé et branché */
shot({ a: B(10), b: TL.total + 1, inn: 'zoom',
  cam: t => camAt([[B(10), Z(540, 900, 1.25, 960)], [B(10) + 1.2, Z(540, 960, .7, 1000)]], t),
  scene: () => COVER(),
  hud: t => TTL(`Tu branches quoi<br><span class="mk">en premier ?</span>`, 170, 's') +
    `<div class="gold" style="top:1360px;--sh:${(20 + 70 * P(t, B(10) + .4, .8)).toFixed(0)}%;transform:scale(${pop(t, B(10) + .15, .4).toFixed(3)})">🔖 Enregistre-le</div>` });

/* ---------- transitions ---------- */
const TD = { whip: .2, zoom: .26, cut: 0 };
function trans(sh, t, c) {
  let op = 1; const dOut = TD[sh.out || 'cut'], dIn = TD[sh.inn || 'cut'];
  if (dOut && t > sh.b - dOut) { const e = ei(P(t, sh.b - dOut, dOut));
    if (sh.out === 'whip') c.x -= 900 * e; else if (sh.out === 'zoom') { c.s *= 1 + 1.4 * e; op = 1 - .5 * e; } }
  if (dIn && t < sh.a + dIn) { const e = 1 - eo(P(t, sh.a, dIn));
    if (sh.inn === 'whip') c.x += 900 * e; else if (sh.inn === 'zoom') { c.s *= 1 - .3 * e; op = Math.min(op, 1 - .5 * e); } }
  return op;
}
function camFull(t) { const sh = SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1]; const c = Object.assign({}, CAM0, sh.cam(t)); const op = trans(sh, t, c); return { sh, c, op }; }

/* ---------- sous-titres karaoké (identiques au n°28) ---------- */
const subIn2 = document.querySelector('#sub .in'), subBox2 = document.getElementById('sub');
const GRP = (() => {
  const Wd = []; TL.scenes.forEach(sc => sc.sent.forEach(s => s.words.forEach(w => Wd.push({ w: w.w, t0: w.t0, t1: w.t1, se: s.id }))));
  const cv = document.createElement('canvas').getContext('2d'); cv.font = '900 54px Inter';
  const width = ws => cv.measureText(ws.map(x => x.w).join(' ')).width + ws.length * 14;
  const G = []; let cur = [];
  const GLUE = new Set(['le', 'la', 'les', 'un', 'une', 'des', 'du', 'de', 'à', 'au', 'en', 'il', 'je', 'tu', 'ton', 'tes', 'ta', 'ce', 'mes', 'avec', 'sur', 'par', 'dans', 'et', 'ne', 'que', 'qui', 'quand', 'y', "s'il", "qu'un", 'n\'y']);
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
  const { sh, c, op } = camFull(t); const pv = camFull(Math.max(sh.a, t - 1 / 30)); const p = pv.sh === sh ? pv.c : c;
  const v = Math.hypot(c.x - p.x, c.y - p.y) + Math.abs(c.s - p.s) * 540 + Math.abs(c.ry - p.ry) * 20;
  const blur = cl((v - 42) / 12, 0, 8);
  W.innerHTML = sh.scene(t);
  W.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) scale(${c.s.toFixed(4)}) rotateY(${c.ry.toFixed(2)}deg) rotate(${c.rz.toFixed(2)}deg)`;
  W.style.filter = blur > .3 ? `blur(${blur.toFixed(1)}px)` : 'none'; W.style.opacity = op.toFixed(3);
  STR.style.display = blur > 6 ? 'block' : 'none'; STR.style.opacity = cl((blur - 6) / 4).toFixed(2);
  const hk = cl(P(t, sh.a, .16) * (sh.out === 'cut' ? 1 : 1 - P(t, sh.b - .12, .12)) + (sh.a === 0 ? 1 : 0));
  HUD.innerHTML = sh.hud(t); HUD.style.opacity = hk.toFixed(3);
  subs(t);
};
window.REEL = { total: TL.total };
window.SHOTS = SHOTS.map(s => ({ a: s.a, b: s.b, inn: s.inn || 'cut', out: s.out || 'cut' }));

/* ---------- bruitages : un son par geste ---------- */
window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .05, { amp: .5 });
  /* afflux : pop + tic par tuile des anneaux A/B, puis crépitement de plus en plus dense */
  GTILES.filter(T => T.ring <= 1).forEach((T, i) => { const a = tArr(T) + .3; ev('pop', a); ev('tick', a + .05, { f: 1800 + 90 * (i % 8) }); });
  ev('whoosh', s0.start, { dur: .5, up: true });
  for (const k in NAMET) ev('beep', NAMET[k] + .1, { f: 880 + 110 * Object.keys(NAMET).indexOf(k) });
  ev('ticks', s1.start + .9, { n: 60, dur: tMais - s1.start - 1.1 });
  ev('riser', tPlus - .3, { dur: tMais - tPlus + .2 });
  /* bascule : tout tombe, puis silence */
  ev('whoosh', tMais + .05, { dur: .8, down: true }); ev('thump', tMais + .6, { amp: 1, big: true });
  ev('riser', tSeul - .2, { dur: tNot - tSeul + .15 });
  ev('thunk', tNot, { amp: 1 }); ev('ding', tNot + .05, { f: 1568 }); ev('ding', tNot + .3, { f: 2093 });
  /* s4 */
  ev('whoosh', B(4), { dur: .4, up: true }); PAGES.forEach((p, i) => ev('pop', tEnt - .2 + i * .17));
  ev('whoosh', tCla4 - .1, { dur: .35 }); ev('thunk', tCla4 + .3, { amp: .6 }); PAGES.forEach((p, i) => ev('tick', tCla4 + .25 + i * .1, { f: 2000 + 120 * i })); ev('ding', tRem4, { f: 1568 });
  /* s5 clients */
  ev('whoosh', B(5), { dur: .4 }); ev('ticks', tCli + .15, { n: 10, dur: tSend5 - tCli - .3 }); ev('tick', tSend5, { f: 2600 });
  ev('ding', tSend5 + .2, { f: 1046 }); ev('swipe', tSend5 + .45); ev('pop', tFic - .3); ev('thunk', tFic, { amp: .85 }); ev('ding', tFic + .2, { f: 1318 });
  /* s6 factures */
  ev('ticks', tFac + .05, { n: 12, dur: tImp - tFac - .3 }); ev('beep', tImp, { f: 520 }); ev('beep', tImp + .18, { f: 520 }); ev('thunk', tImp + .25, { amp: .85 });
  ev('whoosh', tRel - .45, { dur: .35, up: true }); ev('ding', tRel + .1, { f: 1318 });
  /* s7 contenus */
  ev('whoosh', B(7) - .1, { dur: .3 }); ev('ticks', B(7) + .15, { n: 10, dur: tCal7 - B(7) - .3 });
  EVS.forEach(e => { const col = e[0] % 7; ev('pop', B(7) + .45 + (col / 6) * (tRemp - B(7) - .55) + (e[0] >= 7 ? .12 : 0)); }); ev('whoosh', tCal7, { dur: tRemp - tCal7, up: true }); ev('thunk', tRemp, { amp: .8 });
  /* s8 rapport */
  ev('whoosh', B(8) - .1, { dur: .3 }); ev('ticks', B(8) + .1, { n: 9, dur: tEcr - B(8) - .3 }); for (let i = 0; i < 9; i++) ev('tick', tEcr - .1 + i * (tPg - tEcr + .4) / 9, { f: 1700 + 80 * i });
  ev('ticks', tChi - .25, { n: 16, dur: .7 }); ev('ding', tChi + .45, { f: 1568 });
  /* s9 tableau de bord */
  ev('riser', tTb - .3, { dur: 1.0 }); [tCA, tIm9, tMar].forEach((x, i) => { ev('whoosh', x - .2, { dur: .25 }); ev('ticks', x - .1, { n: 14, dur: .7 }); ev('ding', x + .55, { f: 1175 + 200 * i }); });
  /* s11 bento + gratuit */
  MINIS.forEach((m, i) => ev('pop', B(11) + .1 + i * .1)); ev('whoosh', tToute - .2, { dur: .4, up: true }); ev('thunk', tToute + .15, { amp: .8 });
  ev('whoosh', tGrat - .15, { dur: .3 }); ev('thunk', tGrat + .2, { amp: .8 }); ev('thunk', tGrat + .5, { amp: .8 }); ev('ding', tGrat + .75, { f: 1568 });
  /* CTA */
  ev('whoosh', B(10) - .12, { dur: .4 }); ev('thump', B(10) + .05, { amp: .75, big: true }); ev('ding', B(10) + .35, { f: 1568 });
})();
window.__setTime(new URLSearchParams(location.search).has('cover') ? 0 : 0);
