/* Reel n°27 non-codeurs (ouverture A) : moteur temporel hérité de la v2 ; caméra continue (keyframes + easing), flou de bougé tiré de la vitesse caméra,
   transitions motivées, sous-titres karaoké, événements sonores (window.EVENTS). Gabarits : story.html + nc-tpl.js. */
const TL = window.TIMELINE; const SE = {}; TL.scenes.forEach(sc => sc.sent.forEach(s => SE[s.id] = s));
const nrm = w => w.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}']/gu, '');
const wt = (id, w, occ = 0) => { let c = 0; for (const x of SE[id].words) if (nrm(x.w) === nrm(w)) { if (c++ === occ) return x.t0; } console.warn('mot absent', id, w); return SE[id].start; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const P = (t, a, d) => cl((t - a) / d);
const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;      // easeInOutCubic
const ios = x => -(Math.cos(Math.PI * x) - 1) / 2;                              // easeInOutSine
const eo = x => 1 - Math.pow(1 - x, 3);
const ei = x => x * x * x;
const back = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const CAM0 = { s: 1, x: 0, y: 0, rx: 0, ry: 0 };
function camAt(keys, t, ease = ios) {
  if (t <= keys[0][0]) return Object.assign({}, CAM0, keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) { const [ta, ca] = keys[i], [tb, cb] = keys[i + 1];
    if (t <= tb) { const k = ease(cl((t - ta) / Math.max(1e-3, tb - ta))); const A = Object.assign({}, CAM0, ca), B = Object.assign({}, CAM0, cb); const o = {};
      for (const p in CAM0) o[p] = lerp(A[p], B[p], k); return o; } }
  return Object.assign({}, CAM0, keys[keys.length - 1][1]);
}
const S = k => SE['s' + k];
const SPHONE = (x, y, w, inner, rot = 0, extra = '') => PHONE(x, y, w, `<div style="position:absolute;left:0;top:0;width:520px;height:1110px;transform:scale(${((w - 40) / 520).toFixed(4)});transform-origin:0 0">${inner}</div>`, rot, extra);
const pop = (t, a, d = .35) => back(P(t, a, d));
const STP = (t, t0, txt, x, y, c, r) => t < t0 ? '' : `<div class="stamp ${c}" style="left:${x}px;top:${y}px;opacity:${P(t, t0, .08).toFixed(2)};transform:scale(${lerp(1.6, 1, eo(P(t, t0, .18))).toFixed(3)}) rotate(${r}deg)">${txt}</div>`;
const fade = (t, a, d = .2) => P(t, a, d);
/* n°27 non-codeurs : conversations et fiches en grand (largeur utile), lisibles sans le son */
document.head.insertAdjacentHTML('beforeend', `<style>
.chat .ubub{font:600 40px/1.28 Inter;max-width:94%;padding:20px 28px;border-radius:34px 34px 10px 34px;margin-bottom:16px}
.chat .day{font:800 28px Inter;margin:6px 0 12px}.chat .arep{font:500 32px/1.35 Inter;margin:0 0 12px 6px}
.chat .tool{font-size:30px}
.legend{position:absolute;left:60px;font:800 34px Inter;color:#3A4257;background:#fff;border-radius:26px;padding:10px 24px;box-shadow:0 14px 26px -14px rgba(40,40,70,.3);z-index:31}
</style>`);
/* ---------- plans (shots) ---------- */
const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3), s4 = S(4), s5 = S(5), s6 = S(6), s7 = S(7), s8 = S(8), s9 = S(9), s10 = S(10);
const B = { s1: s1.start - .06, s2: s2.start - .06, s3: s3.start - .06, s4: s4.start - .06, s5: s5.start - .06, s6: s6.start - .06, s7: s7.start - .06, s8: s8.start - .06, s9: s9.start - .06, s10: s10.start - .06 };
const SHOTS = [];
const shot = o => SHOTS.push(o);
const DAYS = ['Lundi', 'Mardi', 'Mercredi'];
/* conversation répétée : chaque bulle « tombe » (chute + rebond) à son instant */
const CONV = (t, times, strike = false) => DAYS.map((d, i) => { const k = times[i] === null ? 1 : P(t, times[i], .38); if (k <= 0) return '';
  const y = -60 * (1 - back(k)); return `<div style="transform:translateY(${y.toFixed(1)}px);opacity:${cl(k * 3).toFixed(2)}"><div class="day">${d}</div><div class="ubub" style="${strike ? 'opacity:.55' : ''}">${RAP}</div>${i < 2 ? '<div class="arep">D\'accord, c\'est noté.</div>' : ''}</div>`; }).join('');
const TITLEA = () => T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`, 170);

/* 1 · couverture : titre-question + la même consigne recopiée trois fois */
shot({ a: 0, b: s0.start - .02, out: 'cut',
  cam: t => camAt([[0, { s: 1 }], [s0.start, { s: 1.03, y: 10 }]], t),
  scene: () => NOBRAND(40, 640, 1000, 920, CONV(0, [null, null, null])),
  hud: () => `<div class="brand">REFLEX<i>•</i>IA</div>` + T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`, 230) });

/* 2 · hook : push-in puis dolly-in vers les bulles qui tombent une à une, tampon « ×3 » */
const tRe = wt('s0', 'réexpliques'), tTout = wt('s0', 'tout'), tTon = wt('s0', 'ton'), tIA = wt('s0', 'IA');
const BT = [s0.start + .05, tTout - .05, tTon];
shot({ a: s0.start - .02, b: B.s1, out: 'cut',
  cam: t => camAt([[s0.start - .02, { s: 1.03, y: 10 }], [tTout, { s: 1.07, y: -30 }], [B.s1, { s: 1.13, y: -110 }]], t),
  scene: t => NOBRAND(40, 560, 1000, 1000, CONV(t, BT)),
  hud: t => TITLEA() + STP(t, tIA + .12, '×3', 800, 1330, 'st-c', -10) });

/* 3 · whip-pan : les bulles filent à gauche, le dossier .claude entre par la droite (jamais d'écran vide) */
const tLec = wt('s1', "l'écris"), tUne = wt('s1', 'une'), tSeule = wt('s1', 'seule'), tFois = wt('s1', 'fois.');
const WX = 1150, W0 = B.s1, W1 = B.s1 + .5;
shot({ a: B.s1, b: tLec - .02, out: 'cut',
  cam: t => camAt([[W0, { s: 1.13, y: -110 }], [W1, { s: 1, x: -WX, y: 0 }], [tLec, { s: 1.02, x: -WX, y: 0 }]], t, io),
  scene: () => NOBRAND(40, 560, 1000, 1000, CONV(99, BT)) + `<div class="abs" style="left:${WX + 980}px;top:1100px;font:900 60px Inter;color:#C2C8D6;transform:rotate(-8deg)">→</div>` + FOLDER(WX + 150, 600, 780, '.claude', '', 0),
  hud: t => t > W1 - .1 ? `<div style="opacity:${fade(t, W1 - .1, .2)}">` + T(`Avec <span class="mk">Claude Code,</span>`, 170, 's') + '</div>' : '' });

/* 4 · plongée : le dossier s'ouvre, trois pièces en français (pop sur place, sans chevauchement) */
const ROOMSNC = [
  [40, 860, `<h4><span class="ico i-mem">✎</span>Tes règles</h4><small>(CLAUDE.md)</small><p style="font:600 28px Inter">écrites une fois</p>`],
  [560, 860, `<h4><span class="ico i-sk">▤</span>Tes méthodes</h4><small>(skills)</small><div><i class="mf"></i><i class="mf"></i><i class="mf"></i><i class="mf"></i></div>`],
  [300, 1200, `<h4><span class="ico i-ag">★</span>Tes experts</h4><small>(agents)</small><p style="font:600 28px Inter">qui travaillent à la chaîne</p>`]];
const RT = [tUne - .05, tSeule - .05, tFois - .05];
shot({ a: tLec - .02, b: B.s2, out: 'zoom',
  cam: t => camAt([[tLec - .02, { s: 1.02 }], [tFois, { s: 1, y: 20 }], [B.s2, { s: 1.06, x: 230, y: -60 }]], t, io),
  scene: t => { const m = io(P(t, tLec, tUne - tLec + .05)); return FOLDER(lerp(150, 250, m), lerp(600, 360, m), lerp(780, 580, m), '.claude', '', 48 * io(P(t, tLec, .35))) + `<div class="lbl" style="left:330px;top:810px;opacity:${fade(t, tUne)}">ton dossier Claude</div>` +
    ROOMSNC.map(([x, y, h], i) => { const k = pop(t, RT[i], .4); if (k <= 0) return '';
      return `<div class="room" style="left:${x}px;top:${y}px;width:480px;transform:scale(${lerp(.6, 1, cl(k, 0, 1.2)).toFixed(3)});opacity:${cl(k * 3).toFixed(2)};transform-origin:50% 0">${h}</div>`; }).join(''); },
  hud: t => t > tLec - .05 ? T(`Tu l'écris<br><span class="mk g">une seule fois.</span>`, 170, 's') : T(`Avec <span class="mk">Claude Code,</span>`, 170, 's') });

/* 5 · bloc 1 : la fiche « Tes règles » s'écrit, tilt vers le bas : trois conversations l'ont relue */
const tUn = wt('s2', 'Un'), tFich = wt('s2', 'fichier.'), tIl = wt('s2', 'Il'), tRelit = wt('s2', 'relit'), tChaq = wt('s2', 'chaque'), tConv = wt('s2', 'conversation.');
const CK = [tRelit, tChaq, tConv];
shot({ a: B.s2, b: B.s3, inn: 'zoom', out: 'whipV',
  cam: t => camAt([[B.s2, { s: 1.04, y: 40 }], [tIl - .1, { s: 1, y: 0 }], [tConv + .1, { s: 1, y: -230 }]], t, io),
  scene: t => { const k = t < wt('s2', 'tes') ? 0 : t < wt('s2', 'dans') ? 1 : t < tFich ? 2 : 3;
    return RULES(70, 470, 940, k, 0) +
      BROWSER(70, 1010, 940, 380, 'claude.ai/code', `<div class="chat">${['Conversation de lundi', 'Conversation de mardi', 'Conversation de mercredi'].map((n, i) =>
        `<div class="tool" style="font-family:Inter;font-weight:700;justify-content:space-between"><span>${n}</span><span style="color:#1F8A55;opacity:${fade(t, CK[i], .12)};transform:scale(${lerp(1.5, 1, eo(P(t, CK[i], .18)))})">✓ a relu tes règles</span></div>`).join('')}</div>`, `opacity:${fade(t, tIl - .3, .3)}`); },
  hud: t => BLK(1, 'Tes règles') + `<div style="opacity:${(1 - P(t, tIl - .2, .25)).toFixed(2)}">` + T(`Écrites<br><span class="mk g">une seule fois.</span>`, 230, 's') + '</div>' + STP(t, tConv + .1, '✓ relu', 760, 1330, 'st-g', -6) });

/* 6 · « Tu ne répètes plus rien. » : rack focus de la conversation répétée (devant) vers la fiche (derrière) */
const tRep = wt('s3', 'répètes'), tPlus = wt('s3', 'plus'), tRien = wt('s3', 'rien.');
shot({ a: B.s3, b: B.s4, inn: 'whipV', out: 'whip',
  cam: t => camAt([[B.s3, { s: 1 }], [B.s4, { s: 1.07 }]], t),
  scene: t => { const f = io(P(t, tRep - .1, tRien - tRep + .1)); const sw = 760 * eo(P(t, tPlus, .3));
    return `<div style="filter:blur(${(6 * (1 - f)).toFixed(1)}px)">${RULES(70, 500, 940, 3, 3)}</div>` +
      `<div style="filter:blur(${(7 * f).toFixed(1)}px);opacity:${(1 - .3 * f).toFixed(2)}">${NOBRAND(110, 1110, 860, 430, `<div class="ubub">${RAP}</div>`)}</div>` +
      `<div class="strike" style="left:170px;top:1300px;width:${sw.toFixed(0)}px"></div>`; },
  hud: t => BLK(1, 'Tes règles') + T(`Tu ne répètes<br><span class="mk g">plus rien.</span>`, 240, 's') + STP(t, tRien, "C'EST ÉCRIT", 600, 1000, 'st-b', -8) });

/* 7 · bloc 2 : étagère de méthodes en orbite 3D, une seule allumée, la demande en français dans claude.ai/code */
const tMeth = wt('s4', 'méthodes,'), tPrend = wt('s4', 'prend'), tBonne = wt('s4', 'bonne'), tBes = wt('s4', 'besoin.');
shot({ a: B.s4, b: B.s5, inn: 'whip', out: 'zoom',
  cam: t => camAt([[B.s4, { s: .95, ry: 24 }], [tBonne, { s: 1, ry: 0 }], [B.s5, { s: 1.04, x: 20, ry: -16 }]], t),
  scene: t => SK.slice(0, 6).map((n, i) => { const k = P(t, B.s4 - .2 + i * .07, .4); const dy = k < 1 ? -420 * (1 - eo(k)) : 0; const lit = i === 0 && t > tBonne;
      return SKF(70 + (i % 3) * 330, 540 + Math.floor(i / 3) * 270 + dy, n, lit, `transform:translateZ(${(i % 3) * 60}px);opacity:${(cl(k * 4) * (t > tBonne + .15 && i ? .45 : 1)).toFixed(2)}`); }).join('') +
    (t > tPrend - .35 ? BROWSER(90, lerp(1500, 1110, eo(P(t, tPrend - .35, .3))), 900, 400, 'claude.ai/code', `<div class="chat"><div class="ubub">Fais-moi un reel sur Notion</div>${t > tBonne ? '<div class="tool" style="font-family:Inter;font-weight:700"><span class="c">✓</span>Méthode : reel-factory-reflexia · les autres restent rangées</div>' : ''}</div>`, `opacity:${fade(t, tPrend - .35, .15)}`) : ''),
  hud: t => BLK(2, 'Tes méthodes') + `<div class="lbl" style="left:610px;top:140px">(skills)</div>` + (t < tPrend - .1 ? T(`Rangées<br><span class="mk v">en dossiers.</span>`, 250, 's') : T(`La bonne,<br><span class="mk v">quand il faut.</span>`, 250, 's')) });

/* 8 · « Ici : dix méthodes, prêtes à servir. » : compteur 0 → 10, zoom arrière */
const tDix = wt('s5', 'dix');
shot({ a: B.s5, b: B.s6, inn: 'zoom', out: 'whip',
  cam: t => camAt([[B.s5, { s: 1.14, y: -40 }], [B.s6, { s: .9, y: 30 }]], t),
  scene: t => { const n = Math.round(10 * io(P(t, tDix - .35, .5)));
    return `<div class="counter" style="left:40px;top:330px">${n}</div><div class="abs" style="left:460px;top:450px;font:900 64px/1.05 Inter;letter-spacing:-.03em;opacity:${fade(t, tDix, .2)}">méthodes,<br><span class="mk v">prêtes à servir.</span></div>` +
      SK.map((nm, i) => { const k = pop(t, B.s5 + .1 + i * .06, .3); return SKF(30 + (i % 3) * 345, 790 + Math.floor(i / 3) * 200, nm, false, `transform:scale(${(.9 * cl(k, 0, 1.15)).toFixed(3)});opacity:${cl(k * 3).toFixed(2)}`); }).join(''); },
  hud: () => BLK(2, 'Tes méthodes') });

/* 9 · bloc 3 : travelling latéral sur la chaîne des experts (première carte entière dès le départ) */
const tCre = wt('s6', 'crées,'), tTrav = wt('s6', 'travaillent'), tCha = wt('s6', 'chaîne.');
const EXP = [['expert-hook', "Trouve l'accroche", 'HOOKS.md'], ['expert-script', 'Écrit le texte', 'SCRIPT.md'], ['expert-structure', 'Découpe les plans', 'la planche']];
shot({ a: B.s6, b: B.s7, inn: 'whip', out: 'whip',
  cam: t => camAt([[B.s6, { x: 40 }], [tTrav, { x: -620 }], [B.s7, { x: -1340 }]], t, x => x),
  scene: t => { const k = t < B.s6 + .5 ? 0 : t < tCha - .1 ? 1 : 2;
    return EXP.map(([n, d, f], i) => `<div class="agc" style="left:${120 + i * 720}px;top:${640 + i * 80}px;${i > k ? 'opacity:.55;filter:blur(3px)' : ''}"><h5><span class="ico i-ag" style="width:64px;height:64px;font-size:30px">${i + 1}</span>${d}</h5><p style="font-family:'JetBrains Mono';font-size:26px;color:#8A93A8">(${n})</p><div class="st ${i < k ? 'ok' : 'run'}">${i < k ? '✓ fait' : 'en cours'}</div><div style="margin-top:14px;font:600 26px Inter;color:#6B7385">→ ${f}</div></div>`).join('') +
      [0, 1].map(i => `<div class="flow" style="left:${780 + i * 720}px;top:${800 + i * 80}px;width:60px;background-position:${((t * 120) % 42).toFixed(1)}px 0"></div>`).join(''); },
  hud: t => BLK(3, 'Tes experts') + `<div class="lbl" style="left:590px;top:140px">(agents)</div>` + (t < tTrav - .1 ? T(`Des experts<br><span class="mk g">que tu crées.</span>`, 250, 's') : T(`Ils travaillent<br><span class="mk g">à la chaîne.</span>`, 250, 's')) });

/* 10 · preuves : trois whip-pans, une légende française au-dessus de chaque terminal */
const typ = (t, a, n0, per) => n0 + Math.floor(Math.max(0, t - a) / per);
const tMes = wt('s7', 'mes'), tCette = wt('s7', 'cette'), tVid = wt('s7', 'vidéo.');
const LEG = (t, a, txt) => `<div class="legend" style="top:330px;opacity:${fade(t, a, .2)}">${txt}</div>`;
shot({ a: B.s7, b: tMes - .1, inn: 'whip', out: 'whip',
  cam: t => camAt([[B.s7, { s: 1 }], [tMes, { s: 1.05 }]], t),
  scene: t => WIN(50, 420, 980, 600, 'reflex-ia — claude', CCTERM('build', typ(t, B.s7, 2, .16), false, false)) +
    BROWSER(110, lerp(1500, 1060, eo(P(t, B.s7 + .5, .35))), 860, 470, 'github.com/harimalal/reflex-ia/commits', GHCOMMITS([['blog: combien coûte OpenClaw, prix réel et alternatives (2026)', 'cdab3f8']], 0), `opacity:${fade(t, B.s7 + .5, .2)}`),
  hud: t => T(`<span class="mk">Ce site,</span>`, 190, 's') + LEG(t, B.s7 + .05, 'le site vérifié, puis publié') + STP(t, B.s7 + .55, 'BUILD VERT', 640, 900, 'st-g', -7) });
const FILES = ['slide-01.png', 'slide-02.png', 'slide-03.png', 'slide-04.png', 'slide-05.png', 'slide-06.png', 'slide-07.png', '…', 'slide-11.png', 'carrousel-linkedin.pdf'];
shot({ a: tMes - .1, b: tCette - .1, inn: 'whip', out: 'whip',
  cam: t => camAt([[tMes - .1, { s: 1 }], [tCette, { s: 1.05 }]], t),
  scene: t => WIN(50, 420, 980, 620, 'reflex-ia — claude', CCTERM('caro', typ(t, tMes - .1, 3, .14), false, false)) +
    WIN(110, 1070, 860, 450, 'carrousel-instagram-reflexia-5', `<div style="padding:18px 24px;display:grid;grid-template-columns:1fr 1fr;gap:10px 30px;font:600 24px 'JetBrains Mono';color:#2A2E3A">${FILES.map((f, i) => `<div style="display:flex;gap:12px;align-items:center;opacity:${fade(t, tMes + .1 + i * .07, .1)}"><span style="color:#1F8A55;font-weight:900">✓</span>${f}</div>`).join('')}</div>`, false),
  hud: t => T(`<span class="mk v">Mes carrousels…</span>`, 190, 's') + LEG(t, tMes - .05, '11 slides générées') });
shot({ a: tCette - .1, b: B.s8, inn: 'whip', out: 'cut',
  cam: t => camAt([[tCette - .1, { s: 1 }], [B.s8, { s: 1.06 }]], t),
  scene: t => WIN(50, 420, 980, 540, 'reflex-ia — claude', CCTERM('reel', typ(t, tCette - .1, 3, .13), false, false)) +
    BROWSER(70, 1010, 940, 520, 'github.com/harimalal/reflex-ia/commits', GHCOMMITS(COMMITS.slice(0, 3), t > tVid ? 0 : -1)),
  hud: t => T(`…et <span class="mk c">cette vidéo.</span>`, 190, 's') + LEG(t, tCette - .05, 'cette vidéo, enregistrée') + STP(t, tVid + .1, "C'EST CELLE-CI", 560, 1420, 'st-c', -6) });

/* 11 · « Et ça continue même ordi fermé. » : le capot se ferme, rack focus ordi → téléphone */
const tOrdi = wt('s8', 'ordi'), tFer = wt('s8', 'fermé.');
shot({ a: B.s8, b: B.s9, inn: 'cut', out: 'cut',
  cam: t => camAt([[B.s8, { s: 1.04, x: 60 }], [B.s9, { s: 1, x: 0 }]], t, io),
  scene: t => { const ang = -90 * ei(P(t, tOrdi, tFer - tOrdi + .05)); const f = io(P(t, tFer - .1, .45));
    const n = 1 + Math.min(3, Math.floor(Math.max(0, t - B.s8) / .45));
    return `<div style="filter:blur(${(8 * f).toFixed(1)}px);opacity:${(1 - .2 * f).toFixed(2)}">${MAC(-160, 1000, 720, ang <= -89 ? -90 : ang, MSCR(WIN(20, 16, 620, 360, 'reflex-ia — claude', CCTERM('hook', 6, false))))}</div>` +
      `<div style="filter:blur(${(6 * (1 - f)).toFixed(1)}px)">${PHONE(470, 470, 540, APPFR(n), 0)}</div>`; },
  hud: t => T(`Ordi fermé,<br><span class="mk g">ça continue.</span>`, 170, 's') + STP(t, tFer + .1, '✓ ordi fermé', 40, 1420, 'st-g', -6) });

/* 12 · la condition : la page du dépôt, puis recul (grue) sur « ton dossier en ligne » et ~/.claude qui reste ici */
const tCond = wt('s9', 'condition'), tVit = wt('s9', 'vit'), tLig = wt('s9', 'ligne,'), tGH = wt('s9', 'GitHub.');
shot({ a: B.s9, b: B.s10, inn: 'cut', out: 'zoom',
  cam: t => camAt([[B.s9, { s: 1.16, y: 230 }], [tVit, { s: 1.08, y: 140 }], [tLig + .2, { s: 1, y: 0 }], [B.s10, { s: 1.02, y: -10 }]], t, io),
  scene: t => BROWSER(50, 330, 980, 640, 'github.com/harimalal/reflex-ia', GHREPO(t > tVit)) +
    `<div class="card" style="left:60px;top:${lerp(1110, 1030, eo(P(t, tLig - .3, .35))).toFixed(0)}px;width:960px;padding:26px 34px;font:900 42px Inter;opacity:${fade(t, tLig - .3, .2)}">Ton dossier en ligne <span style="font:700 26px 'JetBrains Mono';color:#8A93A8">(dépôt GitHub)</span></div>` +
    `<div class="card" style="left:160px;top:${lerp(1290, 1210, eo(P(t, tGH - .1, .35))).toFixed(0)}px;width:760px;padding:24px 32px;filter:grayscale(1);opacity:${(.85 * fade(t, tGH - .1, .2)).toFixed(2)}"><div style="font:800 38px 'JetBrains Mono'">~/.claude</div><div style="font:700 28px Inter;color:#6B7385;margin-top:6px">ce qui reste sur ton ordi ne te suit pas</div></div>`,
  hud: t => `<div style="opacity:${fade(t, tCond - .2, .25)}">` + T(`À une <span class="mk c">condition.</span>`, 190, 's') + '</div>' + STP(t, tGH + .05, 'RESTE ICI', 650, 1370, 'st-c', -8) });

/* 13 · CTA doré puis zoom arrière final, miroir de l'ouverture : les bulles barrées au fond, une seule demande relue */
const tEt = wt('s10', 'et');
shot({ a: B.s10, b: TL.total + 1, inn: 'zoom', out: 'cut',
  cam: t => camAt([[B.s10, { s: 1.14, y: -50 }], [TL.total, { s: .94, y: 20 }]], t),
  scene: t => `<div style="filter:blur(5px);opacity:.55">${NOBRAND(40, 520, 1000, 640, CONV(99, BT, true))}</div>` +
    [0, 1, 2].map(i => `<div class="strike" style="left:110px;top:${700 + i * 175}px;width:${(860 * eo(P(t, B.s10 + .1 + i * .1, .25))).toFixed(0)}px"></div>`).join('') +
    BROWSER(120, 760, 840, 470, 'claude.ai/code', `<div class="chat"><div class="ubub">Fais-moi le post de demain</div><div class="tool" style="font-family:Inter;font-weight:700"><span class="c">✓</span>A relu tes règles (CLAUDE.md)</div><div class="tool" style="font-family:Inter;font-weight:700"><span class="c">✓</span>Méthode chargée</div></div>`, `transform:scale(${lerp(.9, 1, eo(P(t, B.s10 + .2, .4))).toFixed(3)});opacity:${fade(t, B.s10 + .2, .25)}`),
  hud: t => { const k = pop(t, B.s10 + .05, .4); const sh = ((t - B.s10) * 70) % 160 - 30;
    return (t > tEt - .05 ? `<div style="opacity:${fade(t, tEt - .05, .2)}">` + T(`Tu n'expliques plus<br><span class="mk g">rien deux fois.</span>`, 170, 's') + '</div>' : '') +
      `<div class="gold" style="top:1360px;--sh:${sh.toFixed(0)}%;transform:scale(${cl(k, 0, 1.2).toFixed(3)});opacity:${cl(k * 3)}">🔖 Enregistre-le</div>`; } });
/* ---------- transitions motivées par la caméra ---------- */
const TD = { whip: .2, whipV: .2, zoom: .26, cut: 0 };
function trans(sh, t, c) {
  let op = 1, streak = 0;
  const dOut = TD[sh.out || 'cut'], dIn = TD[sh.inn || 'cut'];
  if (dOut && t > sh.b - dOut) { const e = ei(P(t, sh.b - dOut, dOut));
    if (sh.out === 'whip') c.x -= 900 * e; else if (sh.out === 'whipV') c.y -= 1000 * e; else if (sh.out === 'zoom') { c.s *= 1 + 1.6 * e; op = 1 - .55 * e; } }   /* n°27 nc : jamais d'image presque blanche */
  if (dIn && t < sh.a + dIn) { const e = 1 - eo(P(t, sh.a, dIn));
    if (sh.inn === 'whip') c.x += 900 * e; else if (sh.inn === 'whipV') c.y += 1000 * e; else if (sh.inn === 'zoom') { c.s *= 1 - .4 * e; op = Math.min(op, 1 - .55 * e); } }
  return op;
}
function camFull(t) { const sh = SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1]; const c = sh.cam(t); const op = trans(sh, t, c); return { sh, c, op }; }

/* ---------- sous-titres karaoké ---------- */
const subIn2 = document.querySelector('#sub .in'), subBox2 = document.getElementById('sub');
const GRP = (() => {
  const Wd = []; TL.scenes.forEach(sc => sc.sent.forEach(s => s.words.forEach(w => Wd.push({ w: w.w, t0: w.t0, t1: w.t1, se: s.id }))));
  const cv = document.createElement('canvas').getContext('2d'); cv.font = '900 54px Inter';
  const width = ws => cv.measureText(ws.map(x => x.w).join(' ')).width + ws.length * 14;
  const G = []; let cur = [];
  const GLUE = new Set(['le', 'la', 'les', 'un', 'une', 'des', 'du', 'de', 'à', 'au', 'en', 'il', 'je', 'tu', 'ton', 'tes', 'ce', 'mes', 'avec', 'sur', 'par', 'dans', 'et', 'ne', 'que', 'qui', 'quand']);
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
const HALOS = [...document.querySelectorAll('#bg .halo, #bg .bub')];
let lastShot = null;
window.__dbg = t => { const { sh, c } = camFull(t); const p = sh.cam(Math.max(sh.a, t - 1 / 30)); trans(sh, Math.max(sh.a, t - 1 / 30), p); return [c, p]; };
window.__setTime = t => {
  HALOS.forEach((h, i) => h.style.transform = `translate(${(Math.sin(t * .23 + i * 1.7) * 40).toFixed(1)}px,${(Math.cos(t * .19 + i) * 34).toFixed(1)}px)`);
  const { sh, c, op } = camFull(t); const p = sh.cam(Math.max(sh.a, t - 1 / 30)); trans(sh, Math.max(sh.a, t - 1 / 30), p);
  const v = Math.hypot(c.x - p.x, c.y - p.y) + Math.abs(c.s - p.s) * 540 + Math.abs(c.ry - p.ry) * 10;
  const blur = cl((v - 42) / 12, 0, 9);   /* n°27 nc : flou de bougé plafonné, l'image reste lisible */
  W.innerHTML = sh.scene(t);
  W.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) scale(${c.s.toFixed(4)}) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
  W.style.transformStyle = (Math.abs(c.ry) > .01 || Math.abs(c.rx) > .01) ? 'preserve-3d' : 'flat';
  W.style.filter = blur > .3 ? `blur(${blur.toFixed(1)}px)` : 'none'; W.style.opacity = op.toFixed(3);
  STR.style.display = blur > 6 ? 'block' : 'none'; STR.style.opacity = cl((blur - 6) / 6).toFixed(2);
  const hk = cl(P(t, sh.a, .16) * (sh.out === 'cut' ? 1 : 1 - P(t, sh.b - .12, .12)) + (sh.a === 0 ? 1 : 0));
  HUD.innerHTML = sh.hud(t); HUD.style.opacity = hk.toFixed(3); HUD.style.transform = `translateY(${((1 - eo(P(t, sh.a, .2))) * 18 * (sh.a === 0 ? 0 : 1)).toFixed(1)}px)`;
  subs(t);
};
window.REEL = { total: TL.total };
window.SHOTS = SHOTS.map(s => ({ a: s.a, b: s.b, inn: s.inn || 'cut', out: s.out || 'cut' }));

/* ---------- bruitages : une seule source de vérité pour l'image et le son ---------- */
window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .05, { amp: .5 });
  BT.forEach(x => ev('pop', x + .05));                         /* les bulles qui tombent */
  ev('thunk', tIA + .12, { amp: .85 });                         /* tampon ×3 */
  ev('whoosh', W0, { dur: W1 - W0 + .1 });                      /* whip-pan vers le dossier */
  ev('swipe', tLec); RT.forEach(x => ev('pop', x));             /* le dossier s'ouvre, trois pièces */
  ev('whoosh', B.s2 - .25, { dur: .35, up: true });
  ev('ticks', tUn, { n: 10, dur: tFich - tUn + .2 });           /* la fiche s'écrit */
  CK.forEach(x => ev('tick', x, { f: 2200 })); ev('thunk', tConv + .1, { amp: .7 });
  ev('whoosh', B.s3 - .2, { dur: .3, down: true });
  ev('swipe', tPlus); ev('thunk', tRien, { amp: .85 });
  ev('whoosh', B.s4 - .2, { dur: .35 });
  for (let i = 0; i < 6; i++) ev('pop', B.s4 + .2 + i * .07);
  ev('swipe', tPrend - .35); ev('ding', tBonne, { f: 1318 });
  ev('whoosh', B.s5 - .25, { dur: .4, up: true }); ev('ticks', tDix - .35, { n: 10, dur: .5 }); ev('ding', tDix + .15, { f: 1046 });
  ev('whoosh', B.s6 - .2, { dur: .35 }); ev('pop', tCre); ev('ding', tTrav, { f: 1175 }); ev('ding', tCha + .2, { f: 1397 });
  ev('whoosh', B.s7 - .2, { dur: .35 }); ev('ticks', B.s7, { n: 6, dur: .6 }); ev('thunk', B.s7 + .55, { amp: .8 });
  ev('whoosh', tMes - .3, { dur: .35 }); ev('ticks', tMes + .1, { n: 10, dur: .7 });
  ev('whoosh', tCette - .3, { dur: .35 }); ev('ding', tVid, { f: 1318 }); ev('thunk', tVid + .1, { amp: .8 });
  ev('whoosh', tOrdi - .05, { dur: .3, down: true }); ev('thunk', tFer + .02, { amp: 1 });   /* clac du capot */
  ev('ticks', B.s8 + .2, { n: 4, dur: 1.4 }); ev('thunk', tFer + .1, { amp: .6 });
  ev('riser', B.s9, { dur: tLig - B.s9 }); ev('ding', tLig, { f: 1046 }); ev('thunk', tGH + .05, { amp: .95 }); ev('beep', tGH + .15, { f: 330 });
  /* boucle finale : même pop qu'à l'ouverture + ding doré */
  ev('whoosh', B.s10 - .12, { dur: .4 }); ev('thump', B.s10 + .05, { amp: .75, big: true });
  [0, 1, 2].forEach(i => ev('swipe', B.s10 + .1 + i * .1)); ev('ding', B.s10 + .35, { f: 1568 });
})();
window.__setTime(0);
