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
    const f = fallA != null ? cl((t - fallA - T.dl * .5) / 1.1) : 0;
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
  scene: t => { const g = P(t, tMais, .35); const k = ios(P(t, tSeul - .2, tNot - tSeul + .1));
    const T = NOTION; const x = lerp(T.x, 540, k), y = lerp(T.y, 900, k), s = lerp(T.s, 300, k);
    return galaxy(t, { fallAt: tMais + .1, gray: g, notion: true, spot: g * .9, noPulse: true }) +
      `<div class="core" style="left:${CEN.x - 110}px;top:${CEN.y - 110}px;width:220px;height:220px;opacity:${(1 - P(t, tMais + .1, .5)).toFixed(2)};transform:translateY(${(ei(P(t, tMais + .1, 1.2)) * 1600).toFixed(0)}px)"><img src="${L.claude}"></div>` +
      `<div class="lt" style="left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;filter:grayscale(${(1 - k * .2).toFixed(2)}) blur(${(1.5 * (1 - k)).toFixed(1)}px);z-index:9">${tileInner(T)}</div>`; },
  hud: t => `<div class="ttl s" style="top:200px;opacity:${P(t, tMais + .1, .25)}">S'il n'y en avait<br><span class="mk b">qu'un seul…</span></div>` });

/* 4 · « …ce serait Notion. » — la lumière revient sur une seule tuile */
const tVoila = SX(4).start, tR1 = SX(4).end + .1;
shot({ a: tNot - .05, b: tR1, out: 'zoom',
  cam: t => camAt([[tNot - .05, Z(540, 900, .95, 960)], [tVoila, Z(540, 900, 1.08, 960)], [tR1, Z(540, 900, 1.5, 960)]], t),
  scene: t => { const k = P(t, tNot - .05, .35); const s = 300 * (1 + .12 * back(P(t, tNot - .05, .45)) - .12);
    const rings = [0, .25, .5].map(d => { const u = P(t, tNot + d, .9); return u > 0 && u < 1 ? `<div class="ring" style="left:${540 - 180 - 320 * u}px;top:${900 - 180 - 320 * u}px;width:${360 + 640 * u}px;height:${360 + 640 * u}px;opacity:${(1 - u).toFixed(2)}"></div>` : ''; }).join('');
    return `<div class="spot" style="opacity:.95"></div>` + rings +
      `<div class="lt" style="left:${540 - s / 2}px;top:${900 - s / 2}px;width:${s}px;height:${s}px;filter:grayscale(${(.8 * (1 - k)).toFixed(2)});box-shadow:0 0 0 ${(20 * k).toFixed(0)}px rgba(255,255,255,.75),0 0 ${(160 * k).toFixed(0)}px ${(50 * k).toFixed(0)}px rgba(255,180,140,.8),0 60px 80px -30px rgba(80,40,30,.5);z-index:9"><img src="${L.notion}"></div>` +
      `<div class="core" style="left:${540 - 60}px;top:${420 - 60}px;width:120px;height:120px;opacity:${P(t, tNot + .25, .3).toFixed(2)};box-shadow:0 20px 40px -16px rgba(120,60,40,.45)"><img src="${L.claude}"></div>` +
      `<div class="cable" style="left:527px;top:480px;height:${(270 * eo(P(t, tNot + .35, .35))).toFixed(0)}px"></div>`; },
  hud: t => `<div class="ttl" style="top:1180px;font-size:150px;opacity:${P(t, tNot - .05, .12)};transform:scale(${lerp(1.25, 1, eo(P(t, tNot - .05, .3))).toFixed(3)})"><span class="mk">Notion.</span></div>` +
    (t > tVoila - .1 ? `<div class="kick" style="top:1400px;font-size:52px;font-weight:900;color:#0E1220;opacity:${P(t, tVoila - .1, .15)}">Voilà pourquoi.</div>` : '') });

/* ================= 3 raisons : interface Claude ↔ Notion ================= */
const BWZ = (x, y, w, h, on, url, inner) => BW(x, y, w, h, on, url, inner);
const RAISON = (n, txt, c = '') => `<div class="blk2 ${c}" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px"><b style="width:66px;height:66px;font-size:38px">${n}</b>${txt}</div>`;

/* R1 · ta mémoire, rangée en pages */
const tTu5 = wt('s5', 'Tu'), tRang5 = wt('s5', 'rangée');
const CMD1 = 'Range mes clients et mes règles dans Notion';
const tSend1 = wt('s5', 'mémoire,') + .45;
const MEM_ROWS2 = MEM_ROWS;
const MEMDB2 = n => `<h1>${EM('bulb')} Mémoire Claude</h1><div class="dsc">Ce que Claude doit savoir, rangé par lui.</div><div class="vw"><span class="on">Tableau</span><span>Par type</span></div>
 <table class="db">${MEM_ROWS2.slice(0, 5).map(([a, b, c, d], i) => `<tr style="opacity:${cl(n - i).toFixed(2)};${i === 0 && n > 5 ? 'background:#EEF4FD' : ''}"><td class="tt" style="max-width:420px">${a}</td><td><span class="tg ${c}">${b}</span></td></tr>`).join('')}</table>`;
shot({ a: tR1, b: tTu5 - .05, inn: 'zoom', out: 'cut',
  cam: t => camAt([[tR1, Z(540, 560, 1.06, 640)], [tSend1, Z(540, 560, 1.08, 640)], [tSend1 + .5, Z(540, 860, 1.0, 900)], [tTu5 - .05, Z(540, 860, 1.12, 860)]], t),
  scene: t => { const sent = t > tSend1; const f = P(t, tSend1, 1.0) * 3; const rows = P(t, tSend1 + .7, .7) * 5.2;
    const inner = !sent ? CL('', 8) : (t < tSend1 + .7 ? CL(`<div class="uq">${CMD1}</div>`, 8) : NT(0, MEMDB2(rows)));
    return BW(30, 400, 1020, 1160, t < tSend1 + .7 ? 'c' : 'n', t < tSend1 + .7 ? 'claude.ai/chat' : 'notion.so/memoire-claude', inner) +
      (!sent ? PBAR(40, 470, 1000, TYPE(CMD1, t, tR1 + .1, tSend1 - .15) || ' ') : '') +
      (sent && t < tSend1 + 1.3 ? WF(60, 1180, [`<img src="${L.claude}">Claude`, `<img src="${L.notion}">créer 5 pages`, `${EM('bulb')} Mémoire`], f) : '') +
      (t < tSend1 && t > tSend1 - .35 ? CUR(950, 560) : ''); },
  hud: t => RAISON(1, 'Ta mémoire') + (t > tRang5 ? TTL(`Rangée <span class="mk">en pages.</span>`, 190, 's') : '') });
shot({ a: tTu5 - .05, b: B(6), inn: 'cut', out: 'whip',
  cam: t => camAt([[tTu5 - .05, Z(540, 860, 1.12, 860)], [tTu5 + .5, Z(540, 960, 1.1, 940)], [B(6), Z(540, 980, 1.16, 940)]], t),
  scene: t => { const k = P(t, tTu5, .9); const u = eo(P(t, tTu5 - .05, .4));
    return `<div style="opacity:${(1 - .8 * u).toFixed(2)};filter:blur(${(6 * u).toFixed(1)}px);transform:translateY(${(260 * u).toFixed(0)}px) scale(${(1 - .08 * u).toFixed(3)})">` + BW(30, 400, 1020, 1160, 'n', 'notion.so/memoire-claude', NT(0, MEMDB2(6))) + `</div>` +
      `<div style="position:absolute;left:0;top:${(lerp(900, 0, u)).toFixed(0)}px;width:1080px;height:1920px">` +
      BW(50, 600, 980, 900, 'c', 'claude.ai/chat · nouvelle conversation', CL(`<div class="uq">Prépare le devis de Café des Arts</div>` +
      (k > .2 ? `<div class="tool"><img src="${L.notion}">notion-search · Mémoire ${k > .55 ? '<span class="chk">✓</span>' : '<span class="spin"></span>'}</div>` : '') +
      (k > .6 ? `<div class="ans"><img src="${L.claude}"><div>J'ai relu ta page <b>Café des Arts</b> : acompte 30 %, tarif 450 € HT / jour.</div></div>` : ''), 0)) + `</div>`; },
  hud: t => RAISON(1, 'Ta mémoire') + TTL(`Tu ne réexpliques<br><span class="mk">plus rien.</span>`, 190, 's') + STP(t, END(5) - .25, 'RELU DANS NOTION', 540, 1420, 'st-g', -7) });

/* R2 · tes méthodes, rangées dans Notion, et Claude les suit — orbite + carte qui vole */
const tEt6 = wt('s6', 'Et');
const SKC = (i, sel) => [`<div class="skc" style="${sel ? 'box-shadow:0 0 0 8px #9CC0FA,0 60px 80px -40px rgba(40,40,70,.42)' : ''}"><div class="ic" style="background:linear-gradient(150deg,#FDE2D6,#F6B49B)">${EM('film')}</div><div><h5>reel-factory-reflexia</h5><p>Fabriquer un reel de A à Z</p><span class="tg gn on">Active</span></div></div>`,
  `<div class="skc" style="${sel ? 'box-shadow:0 0 0 8px #9CC0FA,0 60px 80px -40px rgba(40,40,70,.42)' : ''}"><div class="ic" style="background:linear-gradient(150deg,#DCE8FD,#9EBBF5)">${EM('puzzle')}</div><div><h5>hook-patterns</h5><p>Trouver l'accroche avant tout</p><span class="tg gn on">Active</span></div></div>`][i];
shot({ a: B(6), b: tEt6 - .05, inn: 'whip', out: 'cut',
  cam: t => camAt([[B(6), Z(540, 900, 1.05, 920, 0, { ry: -16 })], [tEt6 - .05, Z(540, 900, 1.0, 920, 0, { ry: 6 })]], t),
  scene: t => BW(30, 400, 1020, 560, 'n', 'notion.so/mes-methodes', NT(1, `<h1>${EM('puzzle')} Mes méthodes (skills)</h1><div class="dsc">Les façons de faire que Claude doit suivre.</div>`)) +
    `<div class="big3" style="left:50px;top:820px;width:980px">${[0, 1].map(i => `<div style="transform:translateY(${((1 - eo(P(t, B(6) + .2 + i * .25, .5))) * 300).toFixed(0)}px);opacity:${P(t, B(6) + .2 + i * .25, .3).toFixed(2)}">${SKC(i, false)}</div>`).join('')}</div>`,
  hud: () => RAISON(2, 'Tes méthodes', 'v') + TTL(`Rangées <span class="mk v">dans Notion.</span>`, 190, 's') });
shot({ a: tEt6 - .05, b: B(7), out: 'whip',
  cam: t => camAt([[tEt6 - .05, Z(540, 900, 1.0, 920)], [B(7), Z(540, 1000, 1.08, 940)]], t),
  scene: t => { const k = ios(P(t, tEt6, .6)); const ans = P(t, tEt6 + .55, .5);
    const fly = `<div style="position:absolute;left:${lerp(50, 120, k)}px;top:${lerp(1020, 1250, k) - Math.sin(k * Math.PI) * 260}px;width:980px;transform:scale(${lerp(1, .72, k)}) rotate(${(Math.sin(k * Math.PI) * -6).toFixed(1)}deg);transform-origin:0 0;z-index:30">${SKC(1, true)}</div>`;
    return BW(30, 400, 1020, 1160, 'c', 'claude.ai/chat', CL(`<div class="uq">Fais-moi le reel de la semaine</div>` +
      (ans > 0 ? `<div class="tool"><img src="${L.notion}">notion-search · Mes méthodes <span class="chk">✓</span></div><div class="ans" style="opacity:${ans}"><img src="${L.claude}"><div>Je suis ta méthode <b>hook-patterns</b> : 10 accroches, 3 ouvertures rivales, et tu choisis.</div></div>` : ''), 8)) + (ans < 1 ? fly : ''); },
  hud: t => RAISON(2, 'Tes méthodes', 'v') + TTL(`Et Claude <span class="mk v">les suit.</span>`, 190, 's') });

/* R3 · tout devient visuel : travelling latéral Tableau → Kanban → Calendrier */
const tTab = wt('s7', 'Tableau,'), tKan = wt('s7', 'kanban,'), tCal = wt('s7', 'calendrier.');
const PRJ = [['Site vitrine', 'Café des Arts', 'Fait', 'gn', 15], ['Identité visuelle', 'Studio Lumen', 'En cours', 'bl', 17], ['Refonte du site', 'Maison Céleste', 'En cours', 'bl', 19], ['Textes SEO', 'Atelier Nova', 'À faire', 'gr', 22], ['Devis 2027', 'Café des Arts', 'À faire', 'gr', 24]];
const VTAB = `<h1>${EM('chart')} Projets clients</h1><div class="vw"><span class="on">Tableau</span><span>Kanban</span><span>Calendrier</span></div><table class="db"><tr><th>Aa Projet</th><th>Client</th><th>Statut</th></tr>${PRJ.map(([a, b, s, c]) => `<tr><td class="tt">${a}</td><td>${b}</td><td><span class="tg ${c}">${s}</span></td></tr>`).join('')}</table>`;
const VKAN = `<h1>${EM('chart')} Projets clients</h1><div class="vw"><span>Tableau</span><span class="on">Kanban</span><span>Calendrier</span></div><div class="board">${[['À faire', 'gr'], ['En cours', 'bl'], ['Fait', 'gn']].map(([s, c]) => `<div class="col"><div class="ch"><span class="tg ${c}">${s}</span></div>${PRJ.filter(p => p[2] === s).map(p => `<div class="crd">${p[0]}<small><span class="tg or">${p[1]}</span></small></div>`).join('')}</div>`).join('')}</div>`;
const VCAL = `<h1>${EM('chart')} Projets clients</h1><div class="vw"><span>Tableau</span><span>Kanban</span><span class="on">Calendrier</span></div><div class="cal">${['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'].map(d => `<div class="h">${d}</div>`).join('')}${Array.from({ length: 14 }, (_, i) => { const p = PRJ.find(q => q[4] === i + 14); return `<div>${i + 14}${p ? `<span class="ev2" style="font-size:24px">${p[0]}</span>` : ''}</div>`; }).join('')}</div>`;
shot({ a: B(7), b: B(8), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(7), Z(540, 900, .95, 960)], [tTab - .25, Z(560, 800, 1.24, 860)], [tKan - .5, Z(560, 800, 1.24, 860)], [tKan - .2, Z(560 + 1100, 800, 1.24, 860)],
    [tCal - .35, Z(560 + 1100, 800, 1.24, 860)], [tCal - .05, Z(560 + 2200, 800, 1.24, 860)], [B(8), Z(560 + 2200, 820, 1.3, 860)]], t),
  scene: t => [VTAB, VKAN, VCAL].map((v, i) => BW(30 + 1100 * i, 420, 1020, 1120, 'n', 'notion.so/projets-clients', NT(-1, v))).join('') +
    ['Tableau', 'Kanban', 'Calendrier'].map((n, i) => `<div class="vlab" style="left:${80 + 1100 * i}px;top:1180px">${n}</div>`).join(''),
  hud: () => RAISON(3, 'Le visuel', 'g') + TTL(`Tout devient <span class="mk g">visuel.</span>`, 190, 's') });

/* Preuve réelle : « Et c'est Claude qui range » — sa vraie base Publications réseaux (grue de la conversation vers la base) */
const tMes8 = wt('s8', 'Mes'), tLui8 = wt('s8', 'lui');
shot({ a: B(8), b: tMes8 - .05, inn: 'zoom', out: 'cut',
  cam: t => camAt([[B(8), Z(540, 820, 1.02, 820)], [tMes8 - .05, Z(540, 900, 1.06, 900)]], t),
  scene: t => { const k = P(t, B(8) + .1, .9) * 3;
    return BW(30, 400, 1020, 1160, 'c', 'claude.ai/chat', CL(`<div class="uq">Range mes 5 carrousels de la semaine dans « Publications réseaux »</div>` +
      
      (k > 2.2 ? `<div class="ans"><img src="${L.claude}"><div>C'est fait : tes 5 carrousels sont dans <b>Publications réseaux Reflex IA</b>, statut « À valider ».</div></div>` : ''), 8)) +
      WF(110, 1270, [`<img src="${L.notion}">4 pages créées`, `1 mise à jour`], Math.min(2, k)); },
  hud: () => TTL(`Et c'est Claude<br><span class="mk">qui range.</span>`, 170, 's') });
shot({ a: tMes8 - .05, b: B(9), inn: 'cut', out: 'whip',
  cam: t => camAt([[tMes8 - .05, Z(540, 760, 1.0, 800)], [tLui8, Z(500, 1000, 1.12, 980)], [B(9), Z(500, 1020, 1.16, 980)]], t),
  scene: t => { const n = P(t, tLui8 - .2, END(8) - tLui8 + .3) * 5;
    const cards = ['5 agents de code IA', '4 agents autonomes', '6 pubs IA', '3 GEO', '2 avatars IA'];
    const board = `<h1>${EM('date')} Publications réseaux Reflex IA</h1><div class="vw"><span>Tableau</span><span class="on">Kanban</span><span>Calendrier</span></div>
     <div class="board"><div class="col" style="flex:.7"><div class="ch"><span class="tg gr">Brouillon</span>0</div></div><div class="col" style="flex:2.6"><div class="ch"><span class="tg or">À valider</span>${Math.floor(n)}</div>${cards.map((c, i) => { const u = cl(n - i); return u > 0 ? `<div class="crd" style="transform:translateY(${((1 - back(u)) * -180).toFixed(0)}px);opacity:${cl(u * 3).toFixed(2)}">Carrousel : ${c}<small><span class="tg pk">Instagram</span></small></div>` : ''; }).join('')}</div><div class="col" style="flex:.7"><div class="ch"><span class="tg gn">Validé</span>0</div></div></div>`;
    return BW(30, 380, 1020, 1180, 'n', 'notion.so/publications-reseaux', NT(2, board)); },
  hud: t => TTL(`Mes publications :<br><span class="mk">c'est lui qui range.</span>`, 150, 'xs') + STP(t, tLui8 + .3, 'MA VRAIE BASE', 560, 1430, 'st-b', -7) });

/* Gratuit : deux étiquettes de prix qui se balancent */
const tCon9 = wt('s9', 'connecteur');
shot({ a: B(9), b: B(10), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(9), Z(540, 960, .96, 960)], [B(10), Z(540, 960, 1.0, 960)]], t),
  scene: t => { const sw = (t0, a) => { const u = t - t0; return u < 0 ? 0 : a * Math.exp(-u * 2.2) * Math.cos(u * 9); };
    const tag = (x, t0, h, logos, note) => t < t0 - .05 ? '' : `<div class="ptag" style="left:${x}px;top:${700 + (1 - eo(P(t, t0 - .05, .3))) * -800}px;zoom:1.08;transform:rotate(${sw(t0, 18).toFixed(2)}deg)"><div class="str"></div><div class="lo">${logos}</div><h4>${h}</h4><span class="fr">GRATUIT</span><small>${note}</small></div>`;
    return tag(50, B(9) + .05, 'Notion', `<img src="${L.notion}">`, 'offre Free, usage perso<br>(limites de stockage)') +
      tag(530, tCon9 - .1, 'Le connecteur', `<img src="${L.claude}"><img src="${L.notion}">`, 'inclus dans<br>Claude gratuit'); },
  hud: t => TTL(`Gratuit <span class="mk g">pour démarrer.</span>`, 190, 's') + `<div class="src" style="top:1470px">notion.com/pricing · claude.com/pricing · 17/12/2026</div>` });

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
  ev('whoosh', tVoila + .1, { dur: .35, up: true });
  /* R1 */
  ev('ticks', tVoila + .35, { n: 12, dur: tSend1 - tVoila - .5 }); ev('tick', tSend1 - .05, { f: 2600 });
  [0, .33, .66].forEach((d, i) => ev('ding', tSend1 + .25 + d, { f: 1046 + 130 * i })); ev('swipe', tSend1 + .7);
  for (let i = 0; i < 5; i++) ev('pop', tSend1 + .8 + i * (tTu5 - tSend1 - .8) / 5.2);
  ev('whoosh', tTu5 - .15, { dur: .3 }); ev('tick', tTu5 + .25, { f: 2400 }); ev('ding', tTu5 + .55, { f: 1318 }); ev('thunk', END(5) - .3, { amp: .85 });
  /* R2 */
  ev('whoosh', B(6) - .15, { dur: .35 }); ev('pop', B(6) + .3); ev('pop', B(6) + .55);
  ev('whoosh', tEt6, { dur: .5, up: true }); ev('thunk', tEt6 + .55, { amp: .7 }); ev('ding', tEt6 + .7, { f: 1318 });
  /* R3 */
  ev('whoosh', B(7) - .15, { dur: .3 }); ev('swipe', tKan - .05); ev('swipe', tCal - .05); ev('tick', tTab, { f: 2200 });
  /* preuve */
  ev('whoosh', B(8) - .2, { dur: .3 }); [0, .3].forEach(d => ev('ding', B(8) + .45 + d, { f: 1175 }));
  for (let i = 0; i < 5; i++) ev('pop', tLui8 - .2 + i * (END(8) - tLui8 + .3) / 5 + .1);
  ev('thunk', tLui8 + .3, { amp: .85 });
  /* gratuit */
  ev('whoosh', B(9) - .1, { dur: .3 }); ev('thunk', B(9) + .25, { amp: .8 }); ev('thunk', tCon9 + .15, { amp: .8 }); ev('ding', tCon9 + .4, { f: 1568 });
  /* CTA */
  ev('whoosh', B(10) - .12, { dur: .4 }); ev('thump', B(10) + .05, { amp: .75, big: true }); ev('ding', B(10) + .35, { f: 1568 });
})();
window.__setTime(new URLSearchParams(location.search).has('cover') ? 0 : 0);
