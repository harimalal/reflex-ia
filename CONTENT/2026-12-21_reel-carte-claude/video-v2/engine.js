/* Reel n°31 v2 « Tout Claude en une carte » — remix de la mécanique du modèle « All of SEO in One Map » :
   carte mentale FIXE (centre → tronc → 5 pastilles → crochet → 4 éléments), projecteur branche par branche,
   éléments surlignés UN PAR UN (surlignage qui glisse), le reste s'efface, étiquette « NOUVEAU » sur la dernière, retour à la carte entière.
   Premium Reflex IA : fond du n°29, hub 3D, impulsions lumineuses sur la branche active, caméra qui plonge, phrase-clé par branche (lisible sans le son).
   Sans voix (crédits Google épuisés) : le sens est porté par le texte à l'écran ; rythme calé sur la nappe à 120 bpm (un élément = un temps = 0,5 s).
   Contenu : uniquement des fonctionnalités vérifiées sur claude.com/pricing (relevé le 21/12/2026) — voir ../SCRIPT.md. */
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const ios = x => -(Math.cos(Math.PI * x) - 1) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const back = x => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const E = n => `assets/emoji/${n}.png`;

/* ---------- géométrie de la carte ---------- */
const HX = 152, HY = 1100, TX = 270, PX = 302, PW = 312, BX = 636, IX = 668, STEP = 44;
const BR = [
  { name: 'Mémoire', col: '#E5765F', c2: '#F7B9A6', hl: '#FBD3C3', sh: 'rgba(200,90,70,.55)', y: 720, tag: 'free',
    cap: 'Il se souvient de <em>toi</em>.', items: [['Se souvient de toi', E('bulb')], ['Tes préférences', E('pen')], ["D'un chat à l'autre", E('people')], ['Mode incognito', E('search')]] },
  { name: 'Connecteurs', col: '#4F86E0', c2: '#A9C6F5', hl: '#D6E4FC', sh: 'rgba(60,110,200,.55)', y: 910, tag: 'free',
    cap: 'Il lit tes <em>mails</em> et ton <em>agenda</em>.', items: [['Gmail', 'assets/gmail.png'], ['Agenda', 'assets/gcal.png'], ['Drive', 'assets/gdrive.png'], ['Notion', 'assets/notion.png']] },
  { name: 'Skills', col: '#8466E6', c2: '#CBBDF8', hl: '#E4DBFB', sh: 'rgba(110,80,200,.55)', y: 1100, tag: 'free',
    cap: 'Tu expliques <em>une fois</em>.<br>Il refait pareil.', items: [['Ta méthode', E('puzzle')], ['Écrite une fois', E('memo')], ['Refaite pareil', E('check')], ["Lancée d'un mot", E('pen')]] },
  { name: 'Créer', col: '#26A57B', c2: '#9FE0C5', hl: '#D3F1DF', sh: 'rgba(30,140,100,.55)', y: 1290, tag: 'free',
    cap: 'Il te sort le <em>fichier</em>, prêt.', items: [['Mini-outils', E('puzzle')], ['Documents', E('memo')], ['Tableurs', E('chart')], ['Présentations', E('film')]] },
  { name: 'Déléguer', col: '#DA5585', c2: '#F6B6CC', hl: '#F9D1DF', sh: 'rgba(200,70,120,.55)', y: 1480, tag: 'pro',
    cap: 'Tu <em>confies</em>.<br>Il avance sans toi.', items: [['Confier une tâche', E('inbox')], ['La planifier', E('date')], ['Claude Code', 'assets/claude.png'], ['Dans Chrome', E('search')]] },
];
/* ---------- minutage (grille 0,5 s = un temps de la nappe à 120 bpm) ---------- */
const STARTS = [2.5, 6.5, 10.5, 14.5, 20.5];
BR.forEach((b, k) => { b.a0 = STARTS[k]; b.a1 = STARTS[k] + 4; b.it = b.items.map((_, i) => b.a0 + .5 + i * .5); });
const tR0 = 18.5, tR1 = 20.5;        // relance « 4 sur 5 gratuites »
const tEnd = 24.5, tCTA = 25.5, TOTAL = 28.5;
const act = (b, t) => ios(P(t, b.a0 - .15, .35)) * (1 - ios(P(t, b.a1 - .25, .35)));
const focus = t => Math.max(0, ...BR.map(b => act(b, t)));

/* ---------- pièces ---------- */
const MK = (txt, c = '') => `<span class="mk ${c}">${txt}</span>`;
const HUB = t => { const fl = Math.sin(t * 1.7) * 4;
  return `<div class="hub" style="left:${HX - 92}px;top:${HY - 92 + fl}px"><img src="assets/claude.png"></div><div class="hublab" style="left:${HX - 92}px;top:${HY + 104 + fl}px">Claude</div>`; };
const pathTo = b => { const y = b.y, r = 26, up = y < HY, dy = up ? -1 : 1;
  if (Math.abs(y - HY) < 1) return `M${HX + 92} ${HY} H${PX}`;
  return `M${HX + 92} ${HY} H${TX - r} Q${TX} ${HY} ${TX} ${HY + dy * r} V${y - dy * r} Q${TX} ${y} ${TX + r} ${y} H${PX}`; };
const bracket = b => { const y0 = b.y - 66, y1 = b.y + 66, r = 18;
  return `M${PX + PW} ${b.y} H${BX}` + ` M${BX + r} ${y0} Q${BX} ${y0} ${BX} ${y0 + r} V${y1 - r} Q${BX} ${y1} ${BX + r} ${y1}` +
    [0, 1, 2, 3].map(i => ` M${BX} ${b.y - 66 + i * STEP} H${IX - 6}`).join(''); };
const LINES = t => { const f = focus(t);
  const boot = P(t, .35, 1.3);
  const out = BR.map(b => { const a = act(b, t), dim = f * (1 - a);
    const col = a > .02 || f < .02 ? b.col : '#D3D8E5', op = (1 - .6 * dim).toFixed(2), w = (6 + 3 * a).toFixed(1);
    const d1 = pathTo(b), d2 = bracket(b);
    let s = `<path d="${d1}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d2}" fill="none" stroke="${col}" stroke-opacity="${(op * .85).toFixed(2)}" stroke-width="${(4 + 2 * a).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const pulse = (o, k) => `<path d="${d1}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="40 1200" stroke-dashoffset="${(-o).toFixed(1)}" opacity="${k.toFixed(2)}" filter="url(#gl2)"/>`;
    if (a > .02) s += pulse((t * 620) % 1240, .95 * a);
    if (boot > 0 && boot < 1) s += pulse(boot * 900, 1 - boot);
    return s; }).join('');
  return `<svg style="position:absolute;left:0;top:0;z-index:5;overflow:visible" width="1080" height="1920"><defs><filter id="gl2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>${out}</svg>`; };
const BADGE = (cls, txt, x, y, u) => u > 0 ? `<div class="badge ${cls}" style="left:${x}px;top:${y}px;transform:scale(${u.toFixed(3)})">${txt}</div>` : '';
const BRANCH = (b, k, t) => {
  const a = act(b, t), f = focus(t), dim = f * (1 - a);
  const neutral = f < .5 || a > .5;
  const pop = 1 + .04 * Math.sin(Math.PI * P(t, .55 + k * .14, .3));   // petite vague au démarrage
  const pill = `<div class="pill ${neutral ? 'col' : 'wht'}" style="left:${PX}px;top:${b.y - 39}px;--cc:${b.col};--sh:${b.sh};${neutral ? `background:linear-gradient(150deg,${b.c2} -30%,${b.col} 62%);` : ''}
    transform:scale(${(pop * (1 + .07 * a)).toFixed(3)});${a > .05 ? `box-shadow:0 0 0 ${(10 * a).toFixed(1)}px ${b.hl},0 26px 34px -16px ${b.sh};` : ''}"><b>${k + 1}</b>${b.name}</div>`;
  const items = b.items.map(([txt, ic], i) => {
    const t0 = b.it[i], t1 = i < 3 ? b.it[i + 1] : b.a1 - .3;
    const on = a > .3 && t >= t0 && t < t1, u = P(t, t0, .22), was = a > .3 && t >= t1;
    const fill = on ? eo(u) : 0, flash = on ? Math.max(0, 1 - P(t, t0 + .05, .25)) : 0;
    const sc = on ? 1 + .06 * back(u) : 1;
    const color = f > .02 && a < .5 ? '#7E869A' : '#0E1220';
    const bg = fill > 0 ? `background-image:linear-gradient(${b.hl},${b.hl});background-size:${(fill * 100).toFixed(0)}% 100%;box-shadow:0 0 ${(24 * flash).toFixed(0)}px ${(6 * flash).toFixed(0)}px rgba(255,255,255,${(.9 * flash).toFixed(2)});` : '';
    return `<div class="it ${on || was ? 'on' : ''}" style="left:${IX}px;top:${b.y - 66 + i * STEP - 22}px;transform:scale(${sc.toFixed(3)});color:${color}"><img src="${ic}"><span style="${bg}">${txt}</span></div>`; }).join('');
  /* étiquettes : ✓ GRATUIT (relance), ★ PRO + NOUVEAU (dernière branche, comme le « NEW » du modèle) */
  let badges = '';
  if (b.tag === 'free') badges = BADGE('free', '✓ GRATUIT', PX + 6, b.y - 72, back(P(t, tR0 + .55 + k * .22, .35)));
  else { badges = BADGE('new', 'NOUVEAU', PX + 6, b.y - 72, back(P(t, b.a0 + .35, .35))) + BADGE('pro', '★ PRO', PX + 156, b.y - 72, back(P(t, b.a0 + .7, .35))); }
  return `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:${(1 - .76 * dim).toFixed(3)};filter:${dim > .05 ? `blur(${(1.8 * dim).toFixed(2)}px)` : 'none'}">${pill}${badges}${items}</div>`; };
const MAP = t => LINES(t) + HUB(t) + BR.map((b, k) => BRANCH(b, k, t)).join('');

/* ---------- caméra : plan large, plongée sur la branche active (le modèle est fixe : c'est notre « premium ») ---------- */
const CAM0 = { s: 1, x: 0, y: 0 };
const Z = (px, py, s, yc = 960) => ({ s, x: -(px - 540) * s, y: yc - 960 - (py - 960) * s });
const WIDE = Z(540, 960, 1), WIDE2 = Z(540, 975, 1.025);
const dive = (b, s) => Z(662, b.y, s, 900);
const keys = [[0, WIDE], [1.9, WIDE2]];
BR.forEach((b, k) => { keys.push([b.a0 + .3, dive(b, 1.30)]); keys.push([b.a1 - .3, dive(b, 1.335)]); if (k === 3) { keys.push([tR0 + .45, WIDE]); keys.push([tR1 - .25, WIDE2]); } });
keys.push([tEnd + .4, WIDE], [TOTAL, Z(540, 1010, 1.02, 1012)]);
keys.sort((a, b) => a[0] - b[0]);
function cam(t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [ta, A] = keys[i], [tb, B] = keys[i + 1];
    if (t <= tb) { const k = ios(cl((t - ta) / Math.max(1e-3, tb - ta))); return { s: lerp(A.s, B.s, k), x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k) }; } }
  return keys[keys.length - 1][1]; }

/* ---------- HUD : titre, chip n/5, phrase de branche, relance, CTA ---------- */
const CHIPS = ['La mémoire', 'Les connecteurs', 'Les skills', 'Créer', 'Déléguer'];
const capWords = (html, t0, t) => { // apparition mot par mot ; la ponctuation reste collée au mot (pas d'espace avant « . »)
  const toks = []; let inEm = false;
  html.split(/(<br>|<em>|<\/em>|\s+)/).forEach(p => { if (!p) return; if (p === '<br>') { toks.push({ br: 1 }); return; } if (p === '<em>') { inEm = true; return; } if (p === '</em>') { inEm = false; return; }
    if (/^\s+$/.test(p)) { toks.push({ sp: 1 }); return; }
    if (/^[.,!?:;…]+$/.test(p) && toks.length && toks[toks.length - 1].w) { toks[toks.length - 1].punct = (toks[toks.length - 1].punct || '') + p; return; }
    toks.push({ w: p, em: inEm }); });
  let k = 0, out = '';
  toks.forEach(o => { if (o.br) { out += '<br>'; return; } if (o.sp) { out += ' '; return; }
    const u = back(P(t, t0 + k * .09, .24)); k++;
    const word = o.em ? `<em style="background:var(--hl)">${o.w}</em>` : o.w;
    out += `<span style="opacity:${cl(u * 1.6).toFixed(2)};transform:translateY(${((1 - cl(u)) * 18).toFixed(0)}px) scale(${(.92 + .08 * u).toFixed(3)})">${word}${o.punct || ''}</span>`; });
  return out; };
const HUDF = t => {
  const f = focus(t); let h = '';
  /* marque + titre + kicker (carte entière) */
  const tw = 1 - f, rel = ios(P(t, tR0 + .1, .35)) * (1 - ios(P(t, tR1 - .45, .35))), cta = ios(P(t, tCTA, .45));
  const showT = Math.pow(tw, 2) * (1 - rel);
  if (showT > .01) {
    h += `<div class="brand2" style="opacity:${showT.toFixed(2)}">REFLEX<i>·</i>IA</div>`;
    const a1 = (1 - cta) * showT, a2 = cta * showT;
    if (a1 > .01) h += `<div class="ttl" style="top:300px;opacity:${a1.toFixed(2)};transform:translateY(${((1 - a1) * -16).toFixed(0)}px)">Tout ${MK('Claude')}<br>en une carte</div>
      <div class="kick" style="top:562px;opacity:${a1.toFixed(2)}">Tu en utilises <b>combien</b>&#8239;?</div>`;
    if (a2 > .01) h += `<div class="ttl" style="top:300px;font-size:112px;opacity:${a2.toFixed(2)};transform:translateY(${((1 - a2) * 24).toFixed(0)}px)">Tu en utilises<br>${MK('combien', 'b')}&#8239;?</div>
      <div class="kick" style="top:562px;opacity:${a2.toFixed(2)}">1, 2, 3, 4 ou <b>les 5</b>&#8239;?</div>`;
  }
  /* relance : 4 sur 5 gratuites */
  if (rel > .01) h += `<div class="stamp4" style="opacity:${rel.toFixed(2)};transform:translateX(-50%) scale(${(.9 + .1 * back(P(t, tR0 + .1, .4))).toFixed(3)})">${MK('4 sur 5', '')} : gratuites.<small>La 5e passe par l'abonnement Pro.</small></div>`;
  /* chip n/5 + phrase de branche */
  const bi = BR.findIndex(b => act(b, t) > .5);
  if (bi >= 0) { const b = BR[bi], u = cl((act(b, t) - .5) / .4);
    h += `<div class="chip" style="opacity:${u.toFixed(2)};transform:translate(-50%,${((1 - eo(u)) * -26).toFixed(0)}px)"><b style="background:${b.col}">${bi + 1}/5</b>${CHIPS[bi]}</div>`;
    const ca = cl(P(t, b.a0 + .25, .2)) * (1 - P(t, b.a1 - .35, .2));
    if (ca > .01) h += `<div class="cap" style="opacity:${ca.toFixed(2)};--hl:${b.hl}"><div class="in">${capWords(b.cap, b.a0 + .3, t)}</div></div>`; }
  /* appel à l'action doré */
  if (cta > .01) h += `<div class="gold" style="top:1620px;--sh:${(10 + 85 * P(t, tCTA + .6, 1.1)).toFixed(0)}%;opacity:${cta.toFixed(2)};transform:scale(${back(P(t, tCTA + .15, .45)).toFixed(3)})">🔖 Enregistre la carte</div>`;
  return h; };

/* ---------- rendu ---------- */
const W = document.getElementById('world'), HUD = document.getElementById('hud');
const HALOS = [...document.querySelectorAll('#bg .halo')];
window.__setTime = t => {
  HALOS.forEach((h, i) => h.style.transform = `translate(${(Math.sin(t * .23 + i * 1.7) * 40).toFixed(1)}px,${(Math.cos(t * .19 + i) * 34).toFixed(1)}px)`);
  const c = cam(t), p = cam(Math.max(0, t - 1 / 30));
  const v = Math.hypot(c.x - p.x, c.y - p.y) + Math.abs(c.s - p.s) * 540, blur = cl((v - 30) / 14, 0, 3);
  W.innerHTML = MAP(t);
  W.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) scale(${c.s.toFixed(4)})`;
  W.style.filter = blur > .2 ? `blur(${blur.toFixed(1)}px)` : 'none';
  HUD.innerHTML = HUDF(t);
};
window.REEL = { total: TOTAL };

/* ---------- bruitages : un son par geste (lus par synth.cjs via events.json) ---------- */
window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .05, { amp: .55 }); ev('whoosh', .35, { dur: .6, up: true });
  BR.forEach((b, k) => ev('pop', .55 + k * .14));
  BR.forEach((b, k) => {
    ev('whoosh', b.a0 - .12, { dur: .4 }); ev('pop', b.a0 + .2);
    b.it.forEach((t0, i) => ev('tick', t0, { f: 1700 + 150 * i + 60 * k }));
    ev('swipe', b.a0 + .3);
  });
  ev('whoosh', tR0, { dur: .5, up: true }); ev('thunk', tR0 + .25, { amp: .8 });
  [0, 1, 2, 3].forEach(k => ev('ding', tR0 + .6 + k * .22, { f: 1046 + 160 * k }));
  ev('thump', BR[4].a0 + .38, { amp: .8, big: true }); ev('ding', BR[4].a0 + .72, { f: 1568 });
  ev('whoosh', tEnd, { dur: .5 }); ev('riser', tEnd + .1, { dur: 1.0 });
  ev('thump', tCTA + .15, { amp: .75, big: true }); ev('ding', tCTA + .5, { f: 1568 }); ev('ding', tCTA + .75, { f: 2093 });
})();
window.__setTime(0);
