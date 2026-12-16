/* Reel n°27 v2 — moteur temporel : window.__setTime(t) ; caméra continue (keyframes + easing), flou de bougé tiré de la vitesse caméra,
   transitions motivées (whip, zoom-through), sous-titres karaoké, événements sonores (window.EVENTS). Hérite des gabarits de src/v2/scene-v2.html. */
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
/* ---------- gabarits complémentaires ---------- */
const TITLE0 = (a, b) => T(`<span class="${a ? '' : 'dim'}"><span class="mk c">Ordi fermé.</span></span><br><span class="${b ? '' : 'dim'}">Tes skills tournent<br>encore.</span>`, 170);
MD.splice(10, 0, ['⋮', '<span style="color:#A7AEBE">⋯</span>']);   /* marqueur de coupure entre les lignes 10 et 55 */
const SPHONE = (x, y, w, inner, rot = 0, extra = '') => PHONE(x, y, w, `<div style="position:absolute;left:0;top:0;width:520px;height:1110px;transform:scale(${((w - 40) / 520).toFixed(4)});transform-origin:0 0">${inner}</div>`, rot, extra);
const pop = (t, a, d = .35) => back(P(t, a, d));
const STP = (t, t0, txt, x, y, c, r) => t < t0 ? '' : `<div class="stamp ${c}" style="left:${x}px;top:${y}px;opacity:${P(t, t0, .08).toFixed(2)};transform:scale(${lerp(1.6, 1, eo(P(t, t0, .18))).toFixed(3)}) rotate(${r}deg)">${txt}</div>`;
const fade = (t, a, d = .2) => P(t, a, d);
/* ---------- plans (shots) ---------- */
const s0 = S(0), s1 = S(1), s2 = S(2), s3 = S(3), s4 = S(4), s5 = S(5), s6 = S(6), s7 = S(7), s8 = S(8), s9 = S(9), s10 = S(10);
const tF = wt('s0', 'fermé.'), tLid0 = tF - .02, tLid1 = tLid0 + .36, tTes = wt('s0', 'Tes'), tEnc = wt('s0', 'encore.');
const tOrb0 = tLid1 + .04, tOrb1 = Math.max(tOrb0 + .55, tEnc - .05);
const B = { s1: s1.start - .06, s2: s2.start - .06, s3: s3.start - .06, s4: s4.start - .06, s5: s5.start - .06, s6: s6.start - .06, s7: s7.start - .06, s8: s8.start - .06, s9: s9.start - .06, s10: s10.start - .06 };
const tDos = wt('s1', 'dossier:'), tPoint = wt('s1', '.claude.');
const tMes = wt('s7', 'mes'), tCette = wt('s7', 'cette');
const SHOTS = [];
const shot = o => SHOTS.push(o);

/* 1 · couverture */
shot({ a: 0, b: s0.start - .02, out: 'cut',
  cam: t => camAt([[0, { s: 1 }], [s0.start, { s: 1.025 }]], t),
  scene: () => MAC(70, 820, 800, 0, MSCR(WIN(26, 20, 748, 440, 'reflex-ia — claude', CCTERM('hook', 7, false)))) + PHONE(700, 820, 330, APP(3), 6),
  hud: () => `<div class="brand">REFLEX<i>•</i>IA</div>` + T(`<span class="mk c">Ordi fermé.</span><br>Tes skills tournent<br>encore.`, 230) +
    `<div class="abs" style="left:66px;top:560px;font:600 36px Inter;color:#2A3042;width:900px;z-index:30">Mémoire, skills, agents : dans ton dépôt,<br>pas dans ton ordi.</div>` });

/* 2 · « Ordi fermé. » : dolly-in dans l'écran puis le capot se rabat */
shot({ a: s0.start - .02, b: tLid1 + .04, out: 'cut',
  cam: t => camAt([[s0.start - .02, { s: 1, y: 0 }], [tLid0, { s: 1.3, y: 70 }], [tLid1, { s: 1.06, y: 24 }]], t),
  scene: t => { const ang = -90 * ei(P(t, tLid0, tLid1 - tLid0)); const n = 4 + Math.floor((t - s0.start) / .09);
    return MAC(45, 640, 900, ang <= -89 ? -90 : ang, MSCR(WIN(26, 20, 848, 500, 'reflex-ia — claude', CCTERM('hook', n, false)))) +
      cursor(lerp(700, 770, ios(P(t, s0.start, .5))), lerp(1040, 980, ios(P(t, s0.start, .5)))) +
      (t > tLid1 - .03 ? `<div class="abs" style="left:470px;top:1180px;font:800 40px Inter;color:#8C93A6;z-index:30;opacity:${fade(t, tLid1 - .03, .06)}">clac</div>` : ''); },
  hud: t => TITLE0(1, t >= tTes - .03) });

/* 3 · la session s'échappe, whip-pan vers l'iPhone, rack focus */
const PH3 = { x: 1150, y: 560, w: 520 };
shot({ a: tLid1 + .04, b: B.s1, out: 'zoom',
  cam: t => camAt([[tOrb0, { s: 1 }], [tOrb1, { s: 1, x: -(PH3.x + PH3.w / 2 - 540), y: -(PH3.y + PH3.w * 1.03 - 1075) }], [B.s1, { s: 1.04, x: -(PH3.x + PH3.w / 2 - 540), y: -(PH3.y + PH3.w * 1.03 - 1075) }]], t, io),
  scene: t => { const k = io(P(t, tOrb0, tOrb1 - tOrb0)); const ox = lerp(520, PH3.x + PH3.w / 2 - 55, k), oy = lerp(960, PH3.y + 640, k) - Math.sin(Math.PI * k) * 260;
    const macBlur = 9 * P(t, tOrb1 - .1, .35), phBlur = 6 * (1 - P(t, tOrb1 - .3, .35)); const n = t < wt('s0', 'tournent') ? 2 : t < tEnc ? 3 : 4;
    return `<div style="filter:blur(${macBlur.toFixed(1)}px)">${MAC(45, 900, 900, -90)}</div>` +
      (k < 1 ? `<div class="trail" style="left:${ox - 300 * Math.min(1, k * 4)}px;top:${oy + 42}px;width:${300 * Math.min(1, k * 4)}px;opacity:${1 - k}"></div><div class="orb" style="left:${ox}px;top:${oy}px;opacity:${1 - P(t, tOrb1 - .08, .1)}"></div>` : '') +
      `<div style="filter:blur(${phBlur.toFixed(1)}px)">${PHONE(PH3.x, PH3.y, PH3.w, APP(n), 0)}</div>`; },
  hud: t => TITLE0(1, 1) + STP(t, tEnc + .05, '✓ ordi fermé', 40, 1400, 'st-g', -6) });

/* 4a · « Parce que tout tient… » : dolly vers la ligne .claude/ de l'app, puis zoom-through */
const APPREPO = hl => `<div class="app"><div class="ahd"><img src="${L.claude}">reflex-ia</div><div class="abr">harimalal/reflex-ia</div>
 ${['.claude', 'AUTOMATION', 'CONTENT', 'CONTENT_FACTORY', 'scripts', 'src'].map((n, i) => `<div class="tool" style="${i === 0 ? `background:rgba(214,228,252,${hl});border-color:#BBD0F8;box-shadow:0 0 0 ${6 * hl}px rgba(110,143,240,.25)` : ''}"><i class="fic"></i>${n}/</div>`).join('')}</div>`;
shot({ a: B.s1, b: tDos - .05, inn: 'zoom', out: 'zoom',
  cam: t => camAt([[B.s1, { s: 1, y: 0 }], [tDos - .05, { s: 1.9, y: 1.9 * 226 }]], t, io),
  scene: t => PHONE(250, 470, 560, APPREPO(.35 + .65 * (.5 + .5 * Math.sin((t - B.s1) * 9)) * P(t, wt('s1', 'tout'), .2)), 0),
  hud: t => T(`Tout tient dans<br><span class="mk">un dossier.</span>`, 170, 's') });

/* 4b · le dossier .claude s'ouvre, trois pièces en sortent, fly-through vers « la mémoire » */
const ROOMS = [['M', 'i-mem', 'CLAUDE.md', 'la mémoire', 50, 880, 470], ['S', 'i-sk', 'skills/', 'les méthodes', 560, 880, 460], ['A', 'i-ag', 'agents/', 'les experts', 300, 1150, 480]];
shot({ a: tDos - .05, b: B.s2, inn: 'zoom', out: 'zoom',
  cam: t => camAt([[tDos - .05, { s: 1 }], [tPoint - .1, { s: 1.02 }], [B.s2, { s: 1.85, x: 440, y: -90 }]], t, io),
  scene: t => { const open = 48 * io(P(t, tDos, .35)); const fly = P(t, tPoint - .1, B.s2 - tPoint + .1);
    return FOLDER(220, 360, 640, '.claude', '', open) + ROOMS.map(([ic, c, h, p, x, y, w], i) => { const k = pop(t, tDos + .2 + i * .12, .4);
      const bx = lerp(540 - w / 2, x, k), by = lerp(560, y, k); const bl = i ? 8 * fly : 0;
      return `<div class="room" style="left:${bx}px;top:${by}px;width:${w}px;transform:scale(${lerp(.3, 1, cl(k, 0, 1.2))});opacity:${cl(k * 3)};filter:blur(${bl.toFixed(1)}px)"><h4><span class="ico ${c}">${ic}</span>${h}</h4><p>${p}</p></div>`; }).join(''); },
  hud: t => t < tPoint + .1 ? T(`Tout tient dans<br><span class="mk">un dossier.</span>`, 170, 's') : '' });

/* 5 · la mémoire : le vrai CLAUDE.md s'écrit, tilt vers le bas, trois sessions le relisent */
const tRelu = wt('s2', 'relu'), tSess = wt('s2', 'session.');
shot({ a: B.s2, b: B.s3, inn: 'zoom', out: 'whipV',
  cam: t => camAt([[B.s2, { s: 1, y: 40 }], [tRelu - .15, { s: 1, y: 40 }], [tSess + .2, { s: 1, y: -470 }]], t, io),
  scene: t => { const nl = Math.min(MD.length, 3 + Math.floor((t - B.s2) / .17)); const sel = t > tRelu + .3 ? 13 : -1;
    const chk = [wt('s2', 'début'), wt('s2', 'chaque'), tSess];
    return WIN(40, 300, 1000, 920, '.claude/CLAUDE.md — reflex-ia', EDITOR(sel, 0, nl), false) +
      WIN(60, 1270, 960, 520, 'claude.ai/code — sessions', `<div style="padding:22px 26px">${['Reel n°27 : planche', 'Hooks H30–H59', 'Carrousels : 5 prêts'].map((n, i) =>
        `<div class="tool" style="justify-content:space-between"><span>${n}</span><span style="display:flex;gap:10px;align-items:center;color:#1F8A55;opacity:${fade(t, chk[i], .12)};transform:scale(${lerp(1.5, 1, eo(P(t, chk[i], .18)))})">✓ Read CLAUDE.md</span></div>`).join('')}</div>`, false); },
  hud: t => `<div style="opacity:${(1 - P(t, tRelu - .15, .2)).toFixed(2)}">${BLK(1, 'La mémoire')}</div>` + STP(t, tSess + .15, '✓ relu', 760, 1280, 'st-g', -6) });

/* 6 · « Tu ne répètes plus tes règles. » : rack focus avant-plan → arrière-plan */
const tRep = wt('s3', 'répètes'), tReg = wt('s3', 'règles.');
shot({ a: B.s3, b: B.s4, inn: 'whipV', out: 'whip',
  cam: t => camAt([[B.s3, { s: 1 }], [B.s4, { s: 1.08 }]], t),
  scene: t => { const f = io(P(t, tRep - .1, tReg - tRep + .1)); const sw = 740 * eo(P(t, wt('s3', 'plus'), .3));
    return `<div style="filter:blur(${(6 * (1 - f)).toFixed(1)}px)">${WIN(60, 520, 960, 430, '.claude/CLAUDE.md — reflex-ia', EDITOR(13, 11, 16), false)}</div>` +
      `<div style="filter:blur(${(7 * f).toFixed(1)}px);opacity:${1 - .3 * f}"><div class="bubR" style="left:90px;top:1060px;width:760px">« Rappel : jamais de chiffres inventés… »</div><div class="bubR" style="left:220px;top:1230px;width:760px">« Et le build avant le push, hein ! »</div></div>` +
      `<div class="strike" style="left:100px;top:1110px;width:${sw}px"></div><div class="strike" style="left:230px;top:1280px;width:${sw}px"></div>`; },
  hud: t => BLK(1, 'La mémoire') + T(`Tu ne répètes<br><span class="mk g">plus rien.</span>`, 250, 's') +
    STP(t, tReg, "C'EST ÉCRIT", 600, 960, 'st-b', -8) });

/* 7 · les skills : étagère, orbite 3D, un seul skill chargé */
const tSk = wt('s4', 'skills.'), tCh = wt('s4', 'charge'), tBes = wt('s4', 'besoin.'), tQue = wt('s4', 'que');
shot({ a: B.s4, b: B.s5, inn: 'whip', out: 'zoom',
  cam: t => camAt([[B.s4, { s: .95, ry: 24 }], [tCh, { s: 1, ry: 0 }], [B.s5, { s: 1.04, x: 20, ry: -18 }]], t),
  scene: t => SK.slice(0, 9).map((n, i) => { const k = P(t, B.s4 + .1 + i * .07, .45); const y = 470 + Math.floor(i / 3) * 250;
      const dy = k < 1 ? -420 * (1 - eo(k)) + Math.sin(k * Math.PI) * 0 : 0; const lit = i === 0 && t > tCh;
      return SKF(45 + (i % 3) * 335, y + dy, n, lit, `transform:translateZ(${(i % 3) * 60}px);opacity:${cl(k * 4) * (t > tCh + .15 && i ? .5 : 1)}`); }).join('') +
    (t > tCh - .3 ? WIN(90, lerp(1500, 1250, eo(P(t, tCh - .3, .3))), 900, 300, 'reflex-ia — claude', `<div class="cc" style="font-size:25px"><span class="dm">&gt;</span> Fais-moi un reel sur Notion\n<span class="gr">⏺</span> <b>Skill</b>(reel-factory-reflexia)\n${t > tBes - .1 ? '  <span class="dm">⎿  Loaded · les autres restent rangés</span>' : ''}</div>`, true, `opacity:${fade(t, tCh - .3, .15)}`) : ''),
  hud: t => BLK(2, 'Les skills') + (t < tQue ? T(`Tes méthodes,<br><span class="mk v">rangées en dossiers.</span>`, 230, 's') : T(`Chargé<br><span class="mk v">quand il faut.</span>`, 230, 's')) });

/* 8 · « Ici : dix skills, un seul dépôt. » : compteur, zoom arrière */
const tDix = wt('s5', 'dix');
shot({ a: B.s5, b: B.s6, inn: 'zoom', out: 'whip',
  cam: t => camAt([[B.s5, { s: 1.14, y: -40 }], [B.s6, { s: .88, y: 40 }]], t),
  scene: t => { const n = Math.round(10 * io(P(t, tDix - .35, .5)));
    return `<div class="counter" style="left:40px;top:330px">${n}</div><div class="abs" style="left:460px;top:450px;font:900 64px/1.05 Inter;letter-spacing:-.03em;opacity:${fade(t, tDix, .2)}">skills,<br><span class="mk v">un seul dépôt.</span></div>` +
      SK.map((nm, i) => { const k = pop(t, B.s5 + .1 + i * .06, .3); return SKF(30 + (i % 3) * 345, 790 + Math.floor(i / 3) * 215, nm, false, `transform:scale(${(.92 * cl(k, 0, 1.15)).toFixed(3)});opacity:${cl(k * 3)}`); }).join(''); },
  hud: () => BLK(2, 'Les skills') });

/* 9 · les agents : travelling latéral sur la chaîne */
const tCre = wt('s6', 'crées,'), tEnch = wt('s6', "s'enchaînent.");
shot({ a: B.s6, b: B.s7, inn: 'whip', out: 'whip',
  cam: t => camAt([[B.s6, { x: 230 }], [tCre, { x: -560 }], [B.s7, { x: -1350 }]], t, x => x),
  scene: t => { const k = t < tCre ? 0 : t < tEnch + .2 ? 1 : 2; return AGENTS(k).replace(/repeating-linear-gradient\(90deg/g, `repeating-linear-gradient(90deg`) +
      `<style>.flow{background-position:${((t * 120) % 42).toFixed(1)}px 0}</style>`; },
  hud: t => BLK(3, 'Les agents') + (t < tCre + .2 ? T(`Des experts<br><span class="mk g">que tu crées.</span>`, 230, 's') : T(`Qui <span class="mk g">s'enchaînent.</span>`, 230, 's')) });
function AGENTS(k) { const A = [['expert-hook', '10 hooks à 3 couches, 3 ouvertures rivales.', 'HOOKS.md'], ['expert-script', 'Texte minuté, relance toutes les 6–8 s.', 'SCRIPT.md'], ['expert-structure', 'Plans, caméra, une mise en scène par bloc.', 'planche-27-A-v2.png']];
  return A.map(([n, d, f], i) => `<div class="agc" style="left:${120 + i * 720}px;top:${600 + i * 80}px;${i > k ? 'opacity:.55;filter:blur(3px)' : ''}"><h5><span class="ico i-ag" style="width:64px;height:64px;font-size:30px">${i + 1}</span>${n}</h5><p>${d}</p>
 <div class="st ${i < k ? 'ok' : 'run'}">${i < k ? '✓ fait' : '⏺ Task en cours'}</div><div style="margin-top:14px;font:600 22px 'JetBrains Mono';color:#6B7385">→ ${f}</div></div>`).join('') +
    [0, 1].map(i => `<div class="flow" style="left:${780 + i * 720}px;top:${760 + i * 80}px;width:60px"></div>`).join('') +
    WIN(120, 1130, 2100, 330, '.claude/agents/', `<div class="cc" style="font-size:24px"><span class="gr">⏺</span> <b>Task</b>(expert-hook)   ${k >= 1 ? '<span class="gr">⏺</span>' : '<span class="or">✻</span>'} <b>Task</b>(expert-script)   ${k >= 2 ? '<span class="gr">⏺</span> <b>Task</b>(expert-structure)' : '<span class="dm">◯ Task(expert-structure)</span>'}\n  <span class="dm">⎿  CONTENT/2026-12-17_reel-claude-partout/</span></div>`); }

/* 10 · preuves : trois whip-pans (site, carrousels, cette vidéo) */
const typ = (t, a, n0, per) => n0 + Math.floor(Math.max(0, t - a) / per);
shot({ a: B.s7, b: tMes - .1, inn: 'whip', out: 'whip',
  cam: t => camAt([[B.s7, { s: 1 }], [tMes, { s: 1.05 }]], t),
  scene: t => WIN(50, 360, 980, 620, 'reflex-ia — claude', CCTERM('build', typ(t, B.s7, 2, .16), false, false)) +
    BROWSER(110, lerp(1500, 1030, eo(P(t, B.s7 + .5, .35))), 860, 470, 'github.com/harimalal/reflex-ia/commits', GHCOMMITS([['blog: combien coûte OpenClaw, prix réel et alternatives (2026)', 'cdab3f8']], 0), `opacity:${fade(t, B.s7 + .5, .2)}`),
  hud: t => T(`<span class="mk">Ce site,</span>`, 190, 's') + STP(t, B.s7 + .55, 'BUILD VERT', 640, 880, 'st-g', -7) });
const FILES = ['slide-01.png', 'slide-02.png', 'slide-03.png', 'slide-04.png', 'slide-05.png', 'slide-06.png', 'slide-07.png', '…', 'slide-11.png', 'carrousel-linkedin.pdf'];
shot({ a: tMes - .1, b: tCette - .1, inn: 'whip', out: 'whip',
  cam: t => camAt([[tMes - .1, { s: 1 }], [tCette, { s: 1.05 }]], t),
  scene: t => WIN(50, 360, 980, 640, 'reflex-ia — claude', CCTERM('caro', typ(t, tMes - .1, 3, .14), false, false)) +
    WIN(110, 1050, 860, 450, 'carrousel-instagram-reflexia-5', `<div style="padding:18px 24px;display:grid;grid-template-columns:1fr 1fr;gap:10px 30px;font:600 22px 'JetBrains Mono';color:#2A2E3A">${FILES.map((f, i) => `<div style="display:flex;gap:12px;align-items:center;opacity:${fade(t, tMes + .1 + i * .07, .1)}"><span style="color:#1F8A55;font-weight:900">✓</span>${f}</div>`).join('')}</div>`, false),
  hud: () => T(`<span class="mk v">Mes carrousels…</span>`, 190, 's') });
const tVid = wt('s7', 'vidéo.');
shot({ a: tCette - .1, b: B.s8, inn: 'whip', out: 'cut',
  cam: t => camAt([[tCette - .1, { s: 1 }], [B.s8, { s: 1.06 }]], t),
  scene: t => WIN(50, 360, 980, 560, 'reflex-ia — claude', CCTERM('reel', typ(t, tCette - .1, 3, .13), false, false)) +
    BROWSER(70, 980, 940, 520, 'github.com/harimalal/reflex-ia/commits', GHCOMMITS(COMMITS.slice(0, 3), t > tVid ? 0 : -1)),
  hud: t => T(`…et <span class="mk c">cette vidéo.</span>`, 190, 's') + STP(t, tVid + .1, "C'EST CELLE-CI", 560, 1410, 'st-c', -6) });

/* 11 · « La condition : tout vit dans ton dépôt GitHub. » : grue vers le haut */
const tGH = wt('s8', 'GitHub.'), tDep = wt('s8', 'dépôt');
const ORDI = `<div class="card" style="left:690px;top:1110px;width:350px;height:380px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 34px Inter;gap:16px"><svg width="200" height="130" viewBox="0 0 200 130"><rect x="30" y="10" width="140" height="92" rx="10" fill="#1C1B1F"/><rect x="38" y="18" width="124" height="76" rx="5" fill="#C9D6F5"/><path d="M10 104h180l-12 16H22z" fill="#C2C9D5"/></svg><span>Ton ordi</span><span class="live" style="font-size:20px"><i></i>aussi</span></div>`;
shot({ a: B.s8, b: B.s9, inn: 'cut', out: 'cut',
  cam: t => camAt([[B.s8, { s: 1.12, y: -380 }], [tDep, { s: 1, y: 10 }], [B.s9, { s: 1, y: 10 }]], t, io),
  scene: t => BROWSER(50, 330, 980, 640, 'github.com/harimalal/reflex-ia', GHREPO(t > tDep)) +
    [215, 535, 860].map(x => `<div class="flowv" style="left:${x}px;top:980px;height:110px;background-position:0 ${((t * 140) % 42).toFixed(1)}px;opacity:${fade(t, tGH - .1, .2)}"></div>`).join('') +
    BROWSER(30, 1100, 380, 400, 'claude.ai/code', WEBCODE(2), '') + SPHONE(440, 1080, 230, APP(4), 0) + ORDI,
  hud: t => `<div style="opacity:${P(t, tDep - .25, .25)}">` + T(`À une <span class="mk c">condition.</span>`, 190, 's') + '</div>' });

/* 12 · « Ce qui reste sur ton ordi… reste sur ton ordi. » : tilt vers le bas + rack focus */
const tR2 = wt('s9', 'reste', 1);
shot({ a: B.s9, b: B.s10, inn: 'cut', out: 'zoom',
  cam: t => camAt([[B.s9, { s: 1, y: 260 }], [wt('s9', 'ordi…'), { s: 1.05, y: -20 }], [B.s10, { s: 1.07, y: -30 }]], t, io),
  scene: t => { const f = io(P(t, B.s9, .9));
    return `<div style="filter:blur(${(6 * f).toFixed(1)}px);opacity:${1 - .3 * f}">${BROWSER(50, 330, 980, 520, 'github.com/harimalal/reflex-ia', GHREPO(true))}</div>` + MAC(90, 1150, 800, -90) +
      `<div class="card" style="left:200px;top:${lerp(1000, 900, eo(P(t, B.s9 + .3, .4)))}px;width:680px;padding:30px 36px;filter:grayscale(1);opacity:${.85 * fade(t, B.s9 + .3, .25)}"><div style="font:800 44px 'JetBrains Mono'">~/.claude</div><div style="font:600 26px Inter;color:#6B7385;margin-top:8px">ta mémoire perso · tes skills perso</div></div>`; },
  hud: t => T(`Le reste ne sort<br><span class="mk c">pas de ton ordi.</span>`, 190, 's') + STP(t, tR2, 'RESTE ICI', 600, 1040, 'st-c', -8) });

/* 13 · CTA doré + zoom arrière final, miroir de la couverture */
const tEt = wt('s10', 'et');
shot({ a: B.s10, b: TL.total + 1, inn: 'zoom', out: 'cut',
  cam: t => camAt([[B.s10, { s: 1.15, y: -60 }], [TL.total, { s: .92, y: 30 }]], t),
  scene: () => BROWSER(30, 470, 560, 420, 'claude.ai/code', WEBCODE(3)) + MAC(30, 880, 520, -90) + `<div class="abs" style="left:150px;top:1240px;font:800 30px Inter;color:#8C93A6">ordi fermé</div>` + PHONE(600, 450, 400, APP(4), 5),
  hud: t => { const k = pop(t, B.s10 + .05, .4); const sh = ((t - B.s10) * 70) % 160 - 30;
    return (t > tEt - .05 ? `<div style="opacity:${fade(t, tEt - .05, .2)}">` + T(`…et ton ordi peut<br>rester <span class="mk c">fermé.</span>`, 170, 's') + '</div>' : '') +
      `<div class="gold" style="top:1350px;--sh:${sh.toFixed(0)}%;transform:scale(${cl(k, 0, 1.2).toFixed(3)});opacity:${cl(k * 3)}">🔖 Enregistre-le</div>`; } });

/* ---------- transitions motivées par la caméra ---------- */
const TD = { whip: .2, whipV: .2, zoom: .26, cut: 0 };
function trans(sh, t, c) {
  let op = 1, streak = 0;
  const dOut = TD[sh.out || 'cut'], dIn = TD[sh.inn || 'cut'];
  if (dOut && t > sh.b - dOut) { const e = ei(P(t, sh.b - dOut, dOut));
    if (sh.out === 'whip') c.x -= 1300 * e; else if (sh.out === 'whipV') c.y -= 1500 * e; else if (sh.out === 'zoom') { c.s *= 1 + 2.2 * e; op = 1 - e; } }
  if (dIn && t < sh.a + dIn) { const e = 1 - eo(P(t, sh.a, dIn));
    if (sh.inn === 'whip') c.x += 1300 * e; else if (sh.inn === 'whipV') c.y += 1500 * e; else if (sh.inn === 'zoom') { c.s *= 1 - .4 * e; op = Math.min(op, 1 - e); } }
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
  const blur = cl((v - 42) / 12, 0, 14);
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
  ev('ticks', s0.start, { n: 6, dur: .45 });                 /* clavier pendant le dolly */
  ev('whoosh', tLid0 - .05, { dur: .35, down: true }); ev('thunk', tLid1, { amp: 1 });   /* clac du capot */
  ev('whoosh', tOrb0, { dur: tOrb1 - tOrb0 + .1 });         /* l'orbe file vers l'iPhone */
  ev('ticks', tEnc - .1, { n: 4, dur: .3 }); ev('thunk', tEnc + .05, { amp: .7 });
  ev('whoosh', B.s1 + .1, { dur: tDos - B.s1, up: true });   /* dolly + zoom-through */
  [0, 1, 2].forEach(i => ev('pop', tDos + .2 + i * .12));
  ev('whoosh', tPoint - .1, { dur: B.s2 - tPoint + .2, up: true });
  ev('ticks', B.s2, { n: 14, dur: 2.2 });                     /* frappe clavier du CLAUDE.md */
  [wt('s2', 'début'), wt('s2', 'chaque'), tSess].forEach(x => ev('tick', x, { f: 2200 }));
  ev('thunk', tSess + .15, { amp: .7 }); ev('whoosh', B.s3 - .2, { dur: .3, down: true });
  ev('swipe', wt('s3', 'plus')); ev('swipe', wt('s3', 'plus') + .12); ev('thunk', tReg, { amp: .85 });
  ev('whoosh', B.s4 - .2, { dur: .35 });
  for (let i = 0; i < 9; i++) ev('pop', B.s4 + .35 + i * .07);
  ev('swipe', tCh - .3); ev('ding', tCh, { f: 1318 });
  ev('whoosh', B.s5 - .25, { dur: .4, up: true }); ev('ticks', tDix - .35, { n: 10, dur: .5 }); ev('ding', tDix + .15, { f: 1046 });
  ev('whoosh', B.s6 - .2, { dur: .35 }); ev('pop', tCre); ev('ding', tCre + .1, { f: 1175 }); ev('ding', tEnch + .2, { f: 1397 });
  ev('whoosh', B.s7 - .2, { dur: .35 }); ev('ticks', B.s7, { n: 6, dur: .6 }); ev('thunk', B.s7 + .55, { amp: .8 });
  ev('whoosh', tMes - .3, { dur: .35 }); ev('ticks', tMes + .1, { n: 10, dur: .7 });
  ev('whoosh', tCette - .3, { dur: .35 }); ev('ding', tVid, { f: 1318 }); ev('thunk', tVid + .1, { amp: .8 });
  ev('riser', B.s8, { dur: tDep - B.s8 }); ev('ding', tGH, { f: 1046 }); ev('ticks', tGH, { n: 9, dur: .6 });
  ev('whoosh', B.s9, { dur: .5, down: true }); ev('thunk', tR2, { amp: .95 }); ev('beep', tR2 + .12, { f: 330 });
  /* boucle finale : même son que l'ouverture + ding doré */
  ev('whoosh', B.s10 - .12, { dur: .4 }); ev('thump', B.s10 + .05, { amp: .75, big: true }); ev('ding', B.s10 + .35, { f: 1568 });
})();
window.__setTime(0);
