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
const TYPE = (txt, t, a, b) => { const k = cl((t - a) / Math.max(.2, b - a)); return txt.slice(0, Math.round(txt.length * k)); };
const CUR = (x, y) => cursor(x - 6, y - 4);
const STP = (t, t0, txt, x, y, c, r) => t < t0 ? '' : `<div class="stamp ${c}" style="left:${x}px;top:${y}px;opacity:${P(t, t0, .08).toFixed(2)};transform:scale(${lerp(1.6, 1, eo(P(t, t0, .18))).toFixed(3)}) rotate(${r}deg)">${txt}</div>`;
const CKI = on => `<span class="chk" style="${on ? '' : 'background:#E7ECF3;color:#B4BDCB'}">✓</span>`;

/* ---------- pièces communes ---------- */
const BUBS = [[110, 420, 170, .9], [890, 300, 120, 1.3], [930, 1150, 210, .7], [40, 1330, 140, 1.1], [470, 1660, 180, .8]];
const BUBL = t => BUBS.map(([x, y, r, sp], i) => `<div class="bub" style="left:${x}px;top:${(y + Math.sin(t * sp + i) * 22).toFixed(1)}px;width:${r}px;height:${r}px;opacity:.65"></div>`).join('');
const SIDE = `<div class="sd"><div class="lg"><img src="${L.claude}">Claude</div><div class="it on">+ Nouvelle</div><div class="it">Projets</div><div class="it">Artefacts</div><small>Récents</small><div class="it">Idées de posts</div><div class="it">Relance Studio L.</div><div class="it">Plan de contenu</div></div>`;
const CW = (x, y, w, h, inner, url = 'claude.ai/chat', extra = '') => `<div class="bw" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}"><div class="tabs">${DOTS}<div class="tab on"><img src="${L.claude}">Claude</div></div><div class="urlb"><span style="font:700 24px Inter;color:#8A90A0">‹ ›</span><div class="u">${url}</div></div><div class="pg">${inner}</div></div>`;
const PB = (x, y, w, txt, caret = true, sz = 42) => `<div class="pbar" style="left:${x}px;top:${y}px;width:${w}px"><img class="lg" src="${L.claude}"><div class="tx" style="font-size:${sz}px">${txt}${caret ? '<span class="caret"></span>' : ''}</div><div class="sdb">${SEND}</div></div>`;
const LV = { p: ['Prompt', '#6FA8EE', '#DCE9FD', '#244A8E'], s: ['Skill', '#2FA56E', '#DDF4E6', '#17653F'], a: ['Agent', '#EE8E7B', '#FDE3DC', '#9C3F2E'] };
const ARR = (x1, y1, x2, y2, c, k) => { const L2 = Math.hypot(x2 - x1, y2 - y1); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${L2}" stroke-dashoffset="${(L2 * (1 - k)).toFixed(1)}"/>`; };

/* ======================================================================
   Reel n°30 « Tu demandes tout pareil à Claude ? » : prompt / skill / agent.
   Exemples FICTIFS (Studio Lumen, plan de contenu, post). Définitions : code.claude.com/docs (skills, sub-agents) + conseil éditorial Reflex IA.
   ====================================================================== */
const SHOTS = []; const shot = o => SHOTS.push(o);
const TASKS = [['Une question rapide', 'p'], ['Ma routine du lundi', 's'], ['Un projet entier', 'a']];

/* ---- 0 : tout pareil ---- */
const rowCard = (t, i, y, t0, tag) => {
  const k = pop(t, t0, .42); if (t < t0 - .02) return '';
  const [name, lv] = TASKS[i]; const c = LV[lv];
  const txt = TYPE('Fais-moi ça.', t, t0 + .15, t0 + .5);
  return `<div class="row3" style="top:${y}px;opacity:${P(t, t0, .12).toFixed(2)};transform:translateY(${((1 - k) * 140).toFixed(1)}px) scale(${(.92 + .08 * k).toFixed(3)})">
   <div class="lab" style="background:${tag ? c[2] : '#EEF1F6'};color:${tag ? c[3] : '#3A4156'}">${name}</div>
   ${tag ? `<div class="tag" style="background:${c[1]};color:#fff;transform:scale(${pop(t, tag, .35).toFixed(3)})">${c[0]}</div>` : ''}
   <div class="br"><img src="${L.claude}"><span>${txt}</span><span class="sd2">${SEND.replace('width="54" height="54"', 'width="40" height="40"')}</span></div></div>`;
};
const s0 = SX(0); const T0 = [s0.start - .02, wt('s0', 'tout') - .1, wt('s0', 'pareil') - .05];
shot({ a: 0, b: B(1), out: 'zoom',
  cam: t => camAt([[0, { s: 1, y: 24 }], [END(0), { s: 1.1, y: -20 }], [B(1), { s: 1.2, y: -50 }]], t),
  hud: t => `<div class="ttl" style="top:150px">Tu demandes <span class="mk c">tout pareil</span> à&nbsp;Claude&nbsp;?</div>`,
  scene: t => BUBL(t) + [0, 1, 2].map(i => rowCard(t, i, 520 + i * 240, T0[i])).join('') + STP(t, T0[2] + .25, 'TOUT PAREIL', 300, 1280, 'st-c', -6) +
    (t > T0[2] ? `<div style="position:absolute;left:84px;right:84px;top:1170px;height:6px;border-radius:3px;background:linear-gradient(90deg,#6FA8EE,#2FA56E,#EE8E7B);opacity:${P(t, T0[2], .3).toFixed(2)}"></div>` : '') });

/* ---- 1 : trois niveaux ---- */
const tTr = wt('s1', 'trois'), tBon = wt('s1', 'bon'), tTout = wt('s1', 'tout');
const LVC = [['p', '#EAF2FE', '#CFE1FB', 60], ['s', '#E8F8EF', '#C9EBD8', 390], ['a', '#FFF0EC', '#F9D1C7', 720]];
shot({ a: B(1), b: B(2), inn: 'zoom', out: 'whip',
  cam: t => camAt([[B(1), { s: 1.3, y: -40, ry: -10 }], [B(2), { s: 1.0, y: 0, ry: 0 }]], t),
  hud: t => `<div class="ttl" style="top:150px">Il y a <span class="mk">trois niveaux</span>.</div><div class="sst" style="top:340px;opacity:${P(t, tBon - .3, .3).toFixed(2)}">Choisir le bon change tout.</div>`,
  scene: t => BUBL(t) + LVC.map(([lv, c1, c2, x], i) => { const t0 = B(1) + .05 + i * .5; const k = pop(t, t0, .5); if (t < t0 - .02) return '';
    const fl = Math.sin(t * 1.4 + i * 2) * 14; const lift = t > tBon ? -26 * P(t, tBon, .3) : 0; const c = LV[lv];
    const sw = ((t - tBon) / .9) * 1200 - 200;
    return `<div class="lvl" style="left:${x}px;top:${(500 + fl + lift + (1 - k) * 220).toFixed(1)}px;opacity:${P(t, t0, .12).toFixed(2)};transform:scale(${(.85 + .15 * k).toFixed(3)});background:linear-gradient(175deg,${c1},${c2})">
     <div class="no" style="color:${c[1]}">${i + 1}</div><div class="nm" style="color:#9AA6C0;font-size:120px">?</div>
     <div style="position:absolute;bottom:50px;left:34px;right:34px;height:14px;border-radius:7px;background:${c[1]};opacity:.55"></div>
     ${t > tBon && t < tBon + 1 ? `<div class="sweep" style="left:${sw - x}px"></div>` : ''}</div>`; }).join('') });

/* ---- 2 : le prompt ---- */
const PR_TXT = 'Donne-moi 5 idées de posts pour jeudi.';
const tP0 = wt('s2', 'prompt') - .05, tQ = wt('s2', 'question') + .25, tSend = wt('s2', 'réponse') - .1, tVite = wt('s2', 'vite');
const IDEAS = ['Les coulisses de ta semaine', 'Un avant / après client', 'La question que tout le monde pose', 'Ton outil préféré du moment', 'Un mythe de ton métier à démonter'];
shot({ a: B(2), b: B(3), inn: 'whip', out: 'whip',
  cam: t => camAt([[B(2), Z(640, 1330, 1.45, 1060)], [tSend - .15, Z(640, 1330, 1.45, 1060)], [tSend + .6, Z(640, 860, 1.28, 940)], [B(3) - .1, Z(640, 880, 1.3, 940)]], t),
  hud: t => `${BK('1', 'Le prompt')}<div class="ttl s" style="top:200px">Une question. <span class="mk">Une réponse.</span></div>`,
  scene: t => { const sent = t >= tSend; const typed = TYPE(PR_TXT, t, tP0, tQ);
    const wf = [['Toi', 0], ['Claude', .5], ['Réponse', 1]]; const k1 = P(t, tSend, .5), k2 = P(t, tSend + .5, .5);
    const flow = `<div style="position:absolute;left:230px;right:30px;top:6px;display:flex;align-items:center;gap:0;font:900 30px Inter">
      <span class="chip3" style="background:#DCE9FD;color:#244A8E;font-size:30px;padding:6px 20px">Toi</span><svg width="120" height="20"><line x1="6" y1="10" x2="114" y2="10" stroke="#6FA8EE" stroke-width="8" stroke-linecap="round" stroke-dasharray="108" stroke-dashoffset="${(108 * (1 - k1)).toFixed(0)}"/></svg>
      <span class="chip3" style="background:#F5EBE4;color:#9C4B2F;font-size:30px;padding:6px 20px"><img src="${L.claude}" style="width:32px"> Claude</span><svg width="120" height="20"><line x1="6" y1="10" x2="114" y2="10" stroke="#6FA8EE" stroke-width="8" stroke-linecap="round" stroke-dasharray="108" stroke-dashoffset="${(108 * (1 - k2)).toFixed(0)}"/></svg>
      <span class="chip3" style="background:${k2 > .95 ? '#DDF4E6' : '#EEF1F6'};color:${k2 > .95 ? '#17653F' : '#9AA3B5'};font-size:30px;padding:6px 20px">Réponse</span></div>`;
    const main = !sent ? `<div style="position:absolute;left:200px;right:0;top:300px;text-align:center"><img src="${L.claude}" style="width:96px"><div style="font:500 44px Georgia,serif;color:#2A2925;margin-top:12px">Comment puis-je t’aider ?</div></div>` : `<div class="uq" style="margin-top:96px">${PR_TXT}</div>
      <div class="ans"><img src="${L.claude}"><div>Voici 5 idées pour jeudi :<br>${IDEAS.map((x, i) => { const t1 = tSend + .5 + i * .22; return `<div style="opacity:${P(t, t1, .15).toFixed(2)};transform:translateX(${((1 - eo(P(t, t1, .25))) * 40).toFixed(0)}px);margin-top:6px"><b>${i + 1}.</b> ${x}</div>`; }).join('')}</div></div>`;
    const cur = !sent ? CUR(lerp(700, 930, ios(P(t, tQ - .1, .5))), lerp(1420, 1318, ios(P(t, tQ - .1, .5)))) : (t < tSend + .25 ? CUR(930, 1318) : '');
    return BUBL(t) + CW(40, 400, 1000, 1100, `<div class="cl">${SIDE}<div class="mn" style="padding-top:20px">${main}</div></div>${flow}${sent ? '' : PB(230, 760, 740, typed, true, 40)}`) + cur +
      STP(t, tVite - .2, '1 DEMANDE · 1 RÉPONSE', 330, 1090, 'st-b', -5); } });

/* ---- 3 : le skill ---- */
const tPq = wt('s3', 'paquet') + .35, tRel = wt('s3', 'relance-la') - .05, tMot = wt('s3', 'mot');
const tB0 = Math.max(tPq, tRel - .15);
const CHK = ['Lire la facture', 'Vérifier l’échéance', 'Rédiger la relance', 'Ton poli et court'];
const sceneS3 = t => {
  const a = 1 - P(t, tB0 - .05, .25), b = P(t, tB0 - .05, .25);
  let h = BUBL(t);
  if (a > .01) { const ry = lerp(-24, 16, ios(P(t, B(3), tB0 - B(3)))); const kF = pop(t, B(3) + .05, .5);
    h += `<div style="position:absolute;inset:0;opacity:${a.toFixed(2)}"><div class="fold" style="left:90px;top:${(560 + (1 - kF) * 200).toFixed(0)}px;width:900px;height:700px;transform:scale(${(.9 + .1 * kF).toFixed(3)})"><div class="tabf"></div>
      <div style="position:absolute;left:44px;top:34px;font:900 60px Inter;letter-spacing:-.03em;color:#17653F">${EM('puzzle')} relance-client/</div>
      <div class="doc" style="left:60px;top:150px;width:780px;height:490px;transform:translateY(${((1 - pop(t, B(3) + .5, .5)) * 120).toFixed(0)}px)">
        <div class="fm">SKILL.md · description : relancer un client</div>
        ${CHK.map((x, i) => { const t1 = B(3) + 1.0 + i * .5; return `<div class="ck" style="opacity:${P(t, t1, .2).toFixed(2)}">${CKI(t > t1 + .15)} <span>${i + 1}. ${x}</span></div>`; }).join('')}
      </div></div></div>`; }
  if (b > .01) { const tt = TYPE('/relance-client', t, tB0, tB0 + .7); const tS = tB0 + .95; const sent = t >= tS;
    const ticks = CHK.map((x, i) => { const t1 = tS + .3 + i * .28; return `<div class="tool" style="opacity:${P(t, t1 - .1, .15).toFixed(2)}">${CKI(t > t1 + .1)} ${x}</div>`; }).join('');
    const nT = CHK.filter((x, i) => t > tS + .3 + i * .28 + .1).length;
    const tM = tS + .3 + CHK.length * .28 + .15;
    const mail = t > tM - .05 ? `<div class="doc" style="position:relative;margin:12px 0 0 0;padding:22px 28px;font-size:27px;opacity:${P(t, tM, .2).toFixed(2)};transform:translateY(${((1 - eo(P(t, tM, .3))) * 60).toFixed(0)}px)"><b>Objet : petit rappel · facture 118</b><br>Bonjour Sophie,<br>Je me permets de vous relancer au sujet de la facture 118, arrivée à échéance le 5 décembre. Pourriez-vous me confirmer la date de paiement ?<br>Belle journée, Léa</div>` : '';
    h += `<div style="position:absolute;inset:0;opacity:${b.toFixed(2)}">${CW(40, 400, 1000, 1100, `<div class="cl">${SIDE}<div class="mn" style="padding-top:20px">${!sent ? `<div style="position:absolute;left:200px;right:0;top:300px;text-align:center"><img src="${L.claude}" style="width:96px"><div style="font:500 44px Georgia,serif;color:#2A2925;margin-top:12px">Comment puis-je t’aider ?</div></div>` : `<div class="uq">/relance-client</div><div class="ans"><img src="${L.claude}"><div>Skill « relance-client » lancé · <b style="color:#17653F">${nT}/4 ✓</b></div></div>${ticks}${mail}`}</div></div>${sent ? '' : PB(230, 760, 740, tt, true, 40)}`)}</div>`;
    h += !sent ? CUR(lerp(700, 930, ios(P(t, tB0 + .5, .45))), lerp(1420, 1318, ios(P(t, tB0 + .5, .45)))) : ''; }
  return h + STP(t, tMot + .1, 'UN MOT, TOUT LE PAQUET', 250, 1130, 'st-g', -5);
};
shot({ a: B(3), b: B(4), inn: 'whip', out: 'whip',
  cam: t => camAt([[B(3), { s: 1.0, ry: -16, x: 40 }], [tB0 - .1, { s: 1.12, ry: 14, x: -20, y: -20 }], [tB0 + .15, Z(640, 1330, 1.45, 1060)], [tB0 + .95, Z(640, 1330, 1.45, 1060)], [tB0 + 1.55, Z(640, 860, 1.25, 940)], [B(4) - .1, Z(640, 850, 1.28, 940)]], t),
  hud: t => `${BK('2', 'Le skill', 'g')}<div class="ttl s" style="top:200px">${t < tB0 ? 'Ta méthode, <span class="mk g">en paquet</span>.' : 'Tu la relances <span class="mk g">d’un mot</span>.'}</div>`,
  scene: sceneS3 });

/* ---- 4 : l'agent ---- */
const tObj = wt('s4', "l'objectif"), tDec = wt('s4', 'décide'), tEt = wt('s4', 'étapes'), tRes = wt('s4', 'résultat');
const OBJ = 'Prépare mon plan de contenu du mois.';
const STEPS = [['Il cherche', 'les idées qui marchent pour ton métier', 'search'], ['Il planifie', 'les posts, semaine par semaine', 'cal'], ['Il rédige', 'chaque texte, dans ton ton', 'pen'], ['Il vérifie', 'et corrige ce qui cloche', 'check']];
const SX4 = [60, 500, 940, 1380];
const tS4 = i => tDec - .05 + i * .42;
shot({ a: B(4), b: B(5), inn: 'whip', out: 'whip',
  cam: t => camAt([[B(4), Z(560, 560, 1.25, 1000)], [tDec - .25, Z(560, 580, 1.25, 1000)], [tDec + .15, Z(470, 800, 1.1, 960)], [tS4(3) + .3, Z(1250, 820, 1.1, 960)], [tRes + .3, Z(1560, 980, 0.96, 960)], [B(5), Z(1560, 990, 0.98, 960)]], t),
  hud: t => `${BK('3', 'L’agent', 'c')}<div class="ttl s" style="top:200px">Un objectif. <span class="mk c">Il fait le reste.</span></div>`,
  scene: t => { let h = BUBL(t) + BUBL(t + 3).replace(/left:(\d+)/g, (m, x) => `left:${+x + 1000}`);
    h += `<div class="pbar" style="left:60px;top:440px;width:960px;z-index:3"><img class="lg" src="${L.claude}"><div class="tx">${TYPE(OBJ, t, B(4) + .15, tObj + .3)}${t < tDec ? '<span class="caret"></span>' : ''}</div><div class="sdb">${SEND}</div></div>`;
    /* connecteurs */
    let svg = ''; for (let i = 0; i < 3; i++) svg += ARR(SX4[i] + 380, 740, SX4[i + 1], 740, '#EE8E7B', P(t, tS4(i + 1) - .3, .3));
    if (t > tEt + .2) { const k = P(t, tS4(3) + .35, .5); svg += `<path d="M${SX4[3] + 190} 900 C ${SX4[3] + 190} 1010, ${SX4[2] + 190} 1010, ${SX4[2] + 190} 900" fill="none" stroke="#EE8E7B" stroke-width="9" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="${(520 * (1 - k)).toFixed(0)}"/>`;
      if (k > .5) svg += `<text x="${(SX4[2] + SX4[3]) / 2 + 190}" y="1062" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#C9553F" opacity="${P(t, tS4(3) + .6, .2).toFixed(2)}">il corrige</text>`; }
    h += `<svg style="position:absolute;left:0;top:0;width:2400px;height:1400px;overflow:visible">${svg}</svg>`;
    STEPS.forEach(([n, d, ic], i) => { const t0 = tS4(i); const on = t > t0; const k = on ? pop(t, t0, .4) : 0;
      h += `<div class="step3 ${on ? 'on' : ''}" style="left:${SX4[i]}px;top:${(640 + (1 - k) * 50).toFixed(0)}px;opacity:${on ? 1 : .55};transform:scale(${(on ? .94 + .06 * k : .94).toFixed(3)})"><div class="hd">${EM(ic)} ${n}${CKI(t > t0 + .55)}</div><div class="sb">${d}</div></div>`; });
    const tD = tRes - .15; const kD = t > tD ? eo(P(t, tD, .5)) : 0;
    if (kD > 0) { const rows = [['Semaine 1', 'Reel coulisses', 'p'], ['Semaine 2', 'Carrousel avant / après', 'r'], ['Semaine 3', 'Post témoignage', 'p'], ['Semaine 4', 'Newsletter + bilan', 'q']];
      h += `<div class="cal2" style="left:1190px;top:${(1000 + (1 - kD) * 120).toFixed(0)}px;width:760px;opacity:${kD.toFixed(2)}"><h4>${EM('cal')} Plan de contenu · mois</h4>
        ${rows.map(([w, x, c], i) => { const k2 = P(t, tD + .15 + i * .12, .2); return `<div style="display:flex;align-items:center;gap:16px;margin-top:10px;opacity:${k2.toFixed(2)}"><span class="chip3" style="background:${c === 'p' ? '#DCE9FD' : c === 'q' ? '#DDF4E6' : '#FDE3DC'};color:#0E1220;font-size:28px;padding:4px 16px;min-width:190px;justify-content:center">${w}</span><span style="font:800 36px Inter;letter-spacing:-.02em">${x}</span></div>`; }).join('')}</div>`; }
    return h + STP(t, tRes + .2, 'LIVRABLE PRÊT', 1500, 880, 'st-c', -6); } });

/* ---- 5 + 6 : le test ---- */
const tAlors = SX(5).start; const tPm = wt('s6', 'prompt'), tSk = wt('s6', 'skill'), tAg = wt('s6', 'agent');
const SLOT_Y = [{ lv: 'a', y: 470 }, { lv: 'p', y: 730 }, { lv: 's', y: 990 }];
const TASK_Y = [470, 730, 990];
const PAIR = [{ task: 0, slot: 'p', t: tPm }, { task: 1, slot: 's', t: tSk }, { task: 2, slot: 'a', t: tAg }];
shot({ a: B(5), b: B(7), inn: 'whip', out: 'whip',
  cam: t => camAt([[B(5), { s: 1.12, y: -40 }], [tPm - .3, { s: 1.0, y: 0 }], [tAg + .6, { s: 1.04, y: -10 }], [B(7), { s: 1.06, y: -20 }]], t),
  hud: t => `<div class="blk2"><b>?</b>Le test</div><div class="ttl s" style="top:200px">Quelle tâche va <span class="mk">avec quoi</span>&nbsp;?</div>`,
  scene: t => { let h = BUBL(t); let svg = '';
    PAIR.forEach(p => { const sl = SLOT_Y.find(s => s.lv === p.slot); const c = LV[p.slot]; const k = P(t, p.t - .1, .5);
      svg += `<path d="M470 ${TASK_Y[p.task] + 100} C 550 ${TASK_Y[p.task] + 100}, 550 ${sl.y + 100}, 630 ${sl.y + 100}" fill="none" stroke="${c[1]}" stroke-width="10" stroke-linecap="round" stroke-dasharray="760" stroke-dashoffset="${(760 * (1 - ios(k))).toFixed(0)}"/>`; });
    h += `<svg style="position:absolute;left:0;top:0;width:1080px;height:1400px;overflow:visible">${svg}</svg>`;
    TASKS.forEach(([n, lv], i) => { const t0 = B(5) + i * .14; const k = pop(t, t0, .4); const pr = PAIR.find(p => p.task === i); const done = t > pr.t + .2; const c = LV[pr.slot];
      h += `<div class="task3" style="left:50px;top:${(TASK_Y[i] + (1 - k) * 120).toFixed(0)}px;opacity:${P(t, t0, .12).toFixed(2)};border-color:${done ? c[1] : '#fff'}">${n}<small>${['répondre vite', 'toujours la même méthode', 'plusieurs étapes à enchaîner'][i]}</small></div>`; });
    SLOT_Y.forEach((s, i) => { const t0 = B(5) + .3 + i * .12; const k = pop(t, t0, .4); const pr = PAIR.find(p => p.slot === s.lv); const c = LV[s.lv]; const on = t > pr.t + .15; const k2 = on ? pop(t, pr.t + .15, .35) : 0;
      h += `<div class="slot3" style="left:630px;top:${(s.y + (1 - k) * 120).toFixed(0)}px;opacity:${P(t, t0, .12).toFixed(2)};${on ? `border:5px solid ${c[1]};background:${c[2]};color:${c[3]};transform:scale(${(1 + .06 * Math.sin(k2 * Math.PI)).toFixed(3)});` : ''}font-size:${on ? 62 : 100}px">${on ? c[0] + ' ✓' : '?'}</div>`; });
    return h; } });

/* ---- 7 : mélange-les ---- */
const tOp = wt('s7', 'oppose'), tMe = wt('s7', 'mélange-les');
const FL = [['p', 'Les idées', 'Tu demandes 5 sujets en une phrase', 450], ['a', 'La production', 'Il écrit le post et se corrige', 650], ['s', 'La vérification', 'Ta checklist qualité, relancée d’un mot', 850]];
shot({ a: B(7), b: B(8), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(7), Z(540, 640, 1.25, 1000)], [tMe + .5, Z(540, 905, 1.0, 960)], [B(8), Z(540, 905, 1.03, 960)]], t),
  hud: t => `${BK('+', 'Mélange', '')}<div class="ttl s" style="top:200px">Ne les oppose pas. <span class="mk">Mélange-les.</span></div>`,
  scene: t => { let h = BUBL(t); let svg = '';
    const fade = 1 - P(t, tOp - .15, .25);
    if (fade > .01) [['p', 140, 560], ['a', 560, 700], ['s', 330, 880]].forEach(([lv, x, y], i) => { const t0 = B(7) + .1 + i * .22; const k = pop(t, t0, .45); if (t < t0 - .02) return; const c = LV[lv];
      h += `<div class="chip3" style="position:absolute;left:${x}px;top:${(y + Math.sin(t * 2 + i) * 14 + (1 - k) * 140).toFixed(0)}px;font-size:64px;padding:22px 52px;border-radius:50px;background:${c[2]};color:${c[3]};border:5px solid ${c[1]};opacity:${(P(t, t0, .12) * fade).toFixed(2)};transform:scale(${(.85 + .15 * k).toFixed(3)}) rotate(${[-6, 5, -3][i]}deg);box-shadow:0 40px 60px -28px rgba(40,50,90,.4)">${c[0]}</div>`; });
    for (let i = 0; i < 2; i++) { const k = P(t, tOp + .25 + i * .42, .35); svg += `<line x1="540" y1="${FL[i][3] + 150}" x2="540" y2="${FL[i + 1][3] - 8}" stroke="#9AA6C0" stroke-width="9" stroke-linecap="round" stroke-dasharray="60" stroke-dashoffset="${(60 * (1 - k)).toFixed(0)}"/>`; }
    h += `<svg style="position:absolute;left:0;top:0;width:1080px;height:1500px;overflow:visible">${svg}</svg>`;
    FL.forEach(([lv, n, d, y], i) => { const t0 = tOp - .1 + i * .42; const k = pop(t, t0, .4); const c = LV[lv]; if (t < t0 - .02) return;
      h += `<div class="flow3" style="left:160px;top:${(y + (1 - k) * 100).toFixed(0)}px;border-color:${c[1]};opacity:${P(t, t0, .12).toFixed(2)};transform:scale(${(.94 + .06 * k).toFixed(3)})"><div class="ic" style="background:${c[1]}">${i + 1}</div><div><b>${n}</b><span>${d}</span><div style="margin-top:8px"><span class="chip3" style="background:${c[2]};color:${c[3]};font-size:28px;padding:3px 18px">${c[0]}</span></div></div></div>`; });
    const kP = t > tMe - .1 ? pop(t, tMe - .1, .5) : 0;
    if (kP > 0) h += `<div class="post3" style="left:160px;top:${(1090 + (1 - kP) * 100).toFixed(0)}px;opacity:${P(t, tMe - .1, .15).toFixed(2)}"><div class="im"></div><h5>3 erreurs qui te font perdre des clients</h5><p>Exemple de post · prêt à publier</p><div style="margin-top:10px">${CKI(true)} <span style="font:800 28px Inter;color:#17653F">Vérifié avec ta checklist</span></div></div>`;
    return h + STP(t, tMe + .5, 'EXEMPLE', 700, 1070, 'st-g', -7); } });

/* ---- 8 : fin, boucle sur l'ouverture ---- */
const tEnr = wt('s8', 'enregistre'), tNiv = wt('s8', 'niveau');
shot({ a: B(8), b: TL.total, inn: 'zoom',
  cam: t => camAt([[B(8), { s: 1.2, y: -60 }], [TL.total, { s: 1.0, y: 10 }]], t),
  hud: t => `<div class="ttl" style="top:150px">Ta tâche du lundi, c’est <span class="mk c">quel niveau</span>&nbsp;?</div>`,
  scene: t => { let h = BUBL(t); [0, 1, 2].forEach(i => { const lv = TASKS[i][1]; h += rowCard(Infinity, i, 520 + i * 240, -10, 0).replace('opacity:1.00', 'opacity:1'); });
    const g = (i) => rowCard(t + 5, i, 520 + i * 240, -10, B(8) + .3 + i * .22); h = BUBL(t) + [0, 1, 2].map(g).join('');
    const kg = pop(t, tEnr - .1, .45);
    return h + `<div class="gold" style="top:1290px;--sh:${(20 + 70 * P(t, tEnr, .9)).toFixed(0)}%;transform:scale(${kg.toFixed(3)})">🔖 Enregistre-le</div>`; } });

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

/* ---------- sous-titres karaoké ---------- */
const subIn2 = document.querySelector('#sub .in'), subBox2 = document.getElementById('sub');
const GRP = (() => {
  const Wd = []; TL.scenes.forEach(sc => sc.sent.forEach(s => s.words.forEach(w => Wd.push({ w: w.w, t0: w.t0, t1: w.t1, se: s.id }))));
  const cv = document.createElement('canvas').getContext('2d'); cv.font = '900 54px Inter';
  const width = ws => cv.measureText(ws.map(x => x.w).join(' ')).width + ws.length * 14;
  const G = []; let cur = [];
  const GLUE = new Set(['le', 'la', 'les', 'un', 'une', 'des', 'du', 'de', 'à', 'au', 'en', 'il', 'je', 'tu', 'ton', 'tes', 'ta', 'ce', 'mes', 'avec', 'sur', 'par', 'dans', 'et', 'ne', 'que', 'qui', 'quand', 'y', 'va', 'est']);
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
  const hk = cl(P(t, sh.a, .16) * (sh.out === 'cut' || !sh.out ? 1 : 1 - P(t, sh.b - .12, .12)) + (sh.a === 0 ? 1 : 0));
  HUD.innerHTML = sh.hud(t); HUD.style.opacity = hk.toFixed(3);
  subs(t);
};
window.REEL = { total: TL.total };
window.SHOTS = SHOTS.map(s => ({ a: s.a, b: s.b, inn: s.inn || 'cut', out: s.out || 'cut' }));

/* ---------- bruitages (une seule source pour l'image et le son) ---------- */
window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .05, { amp: .5 }); T0.forEach((t0, i) => { ev('pop', t0); ev('tick', t0 + .2, { f: 2200 }); }); ev('thunk', T0[2] + .3, { amp: .85 }); ev('riser', s0.start, { dur: s0.end - s0.start + .3 });
  ev('whoosh', B(1) - .2, { dur: .4, up: true });
  /* niveaux */ [0, 1, 2].forEach(i => ev('pop', B(1) + .05 + i * .5)); ev('whoosh', tBon, { dur: .5, up: true }); ev('ding', tBon + .3, { f: 1318 });
  /* prompt */ ev('whoosh', B(2) - .1, { dur: .3 }); ev('ticks', tP0 + .1, { n: 14, dur: tQ - tP0 - .2 }); ev('swipe', tSend - .1); ev('ding', tSend + .1, { f: 1046 }); IDEAS.forEach((x, i) => ev('pop', tSend + .5 + i * .22)); ev('thunk', tVite - .2, { amp: .8 });
  /* skill */ ev('whoosh', B(3) - .1, { dur: .3 }); ev('pop', B(3) + .05); ev('thunk', B(3) + .5, { amp: .7 }); CHK.forEach((x, i) => { ev('tick', B(3) + 1.0 + i * .5 + .15, { f: 1700 + 90 * i }); });
  ev('whoosh', tB0 - .2, { dur: .4, up: true }); ev('ticks', tB0, { n: 8, dur: .6 }); ev('swipe', tB0 + .9); CHK.forEach((x, i) => { ev('tick', tB0 + .95 + .3 + i * .28 + .1, { f: 1900 + 110 * i }); }); ev('ding', tB0 + .95 + .3 + CHK.length * .28 + .15, { f: 1318 }); ev('thunk', tMot + .1, { amp: .85 });
  /* agent */ ev('whoosh', B(4) - .1, { dur: .3 }); ev('ticks', B(4) + .2, { n: 14, dur: tObj - B(4) }); STEPS.forEach((s, i) => { ev('pop', tS4(i)); ev('ding', tS4(i) + .55, { f: 1046 + 130 * i }); });
  ev('whoosh', tS4(3) + .3, { dur: .4 }); ev('beep', tS4(3) + .4, { f: 440 }); ev('whoosh', tRes - .3, { dur: .5, up: true }); ev('thunk', tRes + .2, { amp: .9 }); ev('ding', tRes + .25, { f: 1568 });
  /* test */ ev('whoosh', B(5) - .1, { dur: .3 }); ev('riser', tAlors, { dur: tPm - tAlors - .2 }); [0, 1, 2].forEach(i => ev('pop', B(5) + i * .14)); [0, 1, 2].forEach(i => ev('pop', B(5) + .3 + i * .12));
  PAIR.forEach(p => { ev('whoosh', p.t - .1, { dur: .3 }); ev('thunk', p.t + .2, { amp: .8 }); ev('ding', p.t + .22, { f: 1318 + 200 * PAIR.indexOf(p) }); });
  /* mélange */ ev('whoosh', B(7) - .1, { dur: .3 }); [0, 1, 2].forEach(i => ev('pop', B(7) + .1 + i * .22)); FL.forEach((f, i) => { ev('pop', tOp - .1 + i * .42); ev('tick', tOp + .25 + i * .42, { f: 2000 }); }); ev('whoosh', tMe - .25, { dur: .4, up: true }); ev('thunk', tMe, { amp: .9 }); ev('ding', tMe + .05, { f: 1568 });
  /* fin */ ev('whoosh', B(8) - .12, { dur: .4 }); [0, 1, 2].forEach(i => ev('pop', B(8) + .3 + i * .22)); ev('thump', tEnr - .05, { amp: .75, big: true }); ev('ding', tEnr + .3, { f: 1568 });
})();
window.__setTime(0);
