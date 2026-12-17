/* Reel n°28 « Tu utilises Claude… au niveau 1 ? » : moteur temporel (hérité du n°27 non-codeurs).
   DA_INTERFACE_ZOOM : l'interface Claude au centre ; à chaque chose dite, la caméra zoome franchement dessus (texte final ≥ 34 px),
   puis dézoome pour le contexte ; workflows ≤ 1,5 s ; résultats aboutis (données d'exemple FICTIVES : Atelier Nova…).
   Gabarits : ../src/scene-28.html (copiés dans story.html) + surcharges de lisibilité ci-dessous. */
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
const CAM0 = { s: 1, x: 0, y: 0, rx: 0, ry: 0 };
function camAt(keys, t, ease = ios) {
  if (t <= keys[0][0]) return Object.assign({}, CAM0, keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) { const [ta, ca] = keys[i], [tb, cb] = keys[i + 1];
    if (t <= tb) { const k = ease(cl((t - ta) / Math.max(1e-3, tb - ta))); const A = Object.assign({}, CAM0, ca), B = Object.assign({}, CAM0, cb); const o = {};
      for (const p in CAM0) o[p] = lerp(A[p], B[p], k); return o; } }
  return Object.assign({}, CAM0, keys[keys.length - 1][1]);
}
/* Z : cadre la caméra pour que le point (px,py) du monde arrive en (540+dx, yc) à l'échelle s */
const Z = (px, py, s, yc = 960, dx = 0) => ({ s, x: dx - (px - 540) * s, y: yc - 960 - (py - 960) * s });
const SX = k => SE['s' + k]; const END = k => { const w = SX(k).words; return w[w.length - 1].t1; };
const pop = (t, a, d = .35) => back(P(t, a, d));
const STP = (t, t0, txt, x, y, c, r) => t < t0 ? '' : `<div class="stamp ${c}" style="left:${x}px;top:${y}px;opacity:${P(t, t0, .08).toFixed(2)};transform:scale(${lerp(1.6, 1, eo(P(t, t0, .18))).toFixed(3)}) rotate(${r}deg)">${txt}</div>`;
const TYPE = (txt, t, a, b) => { const k = cl((t - a) / Math.max(.2, b - a)); return txt.slice(0, Math.round(txt.length * k)); };

/* ---------- surcharges de lisibilité (téléphone) ---------- */
document.head.insertAdjacentHTML('beforeend', `<style>
#sub{top:1600px}
.tabs2{height:104px;background:#E6E9F0;display:flex;align-items:flex-end;gap:6px;padding:0 16px}
.tabs2 .dots{display:flex;gap:12px;align-self:center;margin-right:12px}.tabs2 .dots i{width:20px;height:20px;border-radius:50%}
.t2{height:84px;display:flex;align-items:center;justify-content:center;gap:12px;padding:0 12px;border-radius:20px 20px 0 0;font:800 34px Inter;color:#6B7180;white-space:nowrap;flex:none;width:86px;position:relative}
.t2.on{background:#fff;color:#1B1A18;flex:1;width:auto;justify-content:flex-start;padding:0 22px}
.t2 .n{width:50px;height:50px;border-radius:15px;background:#C9CEDC;color:#fff;display:flex;align-items:center;justify-content:center;font:900 28px Inter;flex:none}
.t2.f .n{background:#36B37A}.t2.p .n{background:#D9A92F}.t2.on .n{background:#6E8FF0}
.t2 .lk2{position:absolute;right:6px;bottom:8px;width:30px;height:30px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.t2.tool{width:auto;padding:0 18px;font-size:28px}.t2.tool img{width:36px;height:36px}
.urlb2{height:66px;display:flex;align-items:center;gap:14px;padding:0 22px;border-bottom:1px solid #E3E5EA;background:#fff}
.urlb2 .u{flex:1;height:46px;border-radius:23px;background:#F1F3F6;display:flex;align-items:center;padding:0 20px;font:600 26px Inter;color:#4A5060}
.pg2{position:absolute;left:0;right:0;top:170px;bottom:0;overflow:hidden}
.pbar .tx{font-size:42px}
.uq.L{font-size:34px;max-width:94%}
.doc.L{font:500 32px/1.45 Inter}.doc.L .h{font-size:38px}.doc.L .btns span{font-size:26px}
.wf.L .c{font-size:32px;padding:14px 20px}.wf.L .c img{width:44px;height:44px}.wf.L .a{width:56px}
.kpis.L small{font-size:26px}.kpis.L b{font-size:44px;white-space:nowrap}
.chart.L .b{font-size:24px}
.sl.L .lb{font-size:32px}
.dir.L{font-size:30px;padding:13px 12px}.dir.L em{font-size:26px}
.ntf.L b{font-size:30px}.ntf.L p{font-size:32px}.ntf.L img{width:70px;height:70px}
.app .tool.L{font:700 32px Inter;margin:14px 0}.app .ubub.L{font-size:30px}
.agd.L h6{font-size:34px}.agd.L .ev{font-size:32px}.agd.L .ev small{font-size:24px}
.cmpz.L{position:absolute;font:500 32px/1.45 Inter}.cmpz.L .hd{font-size:30px}.cmpz.L .bd .f{font-size:28px}.cmpz.L .send{font-size:28px}
.md.L pre{font-size:32px}.md.L .hd{font-size:32px}
.badge.L{font-size:36px;padding:16px 26px}
.rp.L h3{font-size:52px}.rp.L .sub2{font-size:28px}.rp.L h4{font-size:36px}.rp.L ul{font-size:32px}
.cc.L{font-size:32px!important;line-height:1.5}
.sched{background:#fff;border:3px solid #ECE8DE;border-radius:30px;padding:30px 34px;font:600 36px/1.4 Inter;color:#2A2925;box-shadow:0 30px 50px -30px rgba(40,40,70,.35)}
.sched .h{font:900 44px Inter;color:#0E1220;margin-bottom:10px}
.note{position:absolute;left:0;right:0;text-align:center;font:700 30px Inter;color:#7A8194}
</style>`);

/* ---------- gabarits ---------- */
const DOTS = `<div class="dots"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i></div>`;
const LK2 = '<span class="lk2"><svg width="16" height="20" viewBox="0 0 16 20"><rect x="1" y="8" width="14" height="11" rx="3" fill="#8A90A0"/><path d="M4 8V6a4 4 0 0 1 8 0v2" stroke="#8A90A0" stroke-width="2.4" fill="none"/></svg></span>';
/* barre d'onglets lisible : l'onglet du niveau courant porte son nom en grand ; les autres = pastille numérotée (+ cadenas) */
function TABS2(cur, sts, tools = null, toolOn = -1) {
  if (tools) return `<div class="tabs2">${DOTS}<div class="t2 on ${toolOn >= 0 ? '' : ''}" style="flex:none;${toolOn >= 0 ? 'background:transparent;color:#6B7180' : ''}"><span class="n">${cur + 1}</span>${NAMES[cur]}</div>${tools.map(([ic, n], i) => `<div class="t2 tool ${i === toolOn ? 'on' : ''}" style="flex:none;${i === toolOn ? 'width:auto' : ''}"><img src="${L[ic]}">${n}</div>`).join('')}</div>`;
  return `<div class="tabs2">${DOTS}${NAMES.map((n, k) => { const s = k === cur ? 'on' : (sts[k] || 'lk'); return `<div class="t2 ${s}"><span class="n">${k + 1}</span>${k === cur ? n : ''}${s === 'lk' ? LK2 : ''}</div>`; }).join('')}</div>`;
}
const BWX = (x, y, w, h, tabs, url, inner, extra = '') => `<div class="bw" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${tabs}<div class="urlb2"><span style="font:700 28px Inter;color:#8A90A0">‹ ›</span><div class="u">${url}</div></div><div class="pg2">${inner}</div></div>`;
const STATES = n => NAMES.map((_, k) => k < n ? (k >= 5 ? 'p' : 'f') : 'lk');
const HELLO2 = `<div style="display:flex;flex-direction:column;align-items:center;gap:18px;margin-top:150px;font:400 54px Georgia,serif;color:#2A2925"><img src="${L.claude}" style="width:76px">Comment puis-je t'aider ?</div>`;
/* position x du centre de l'onglet k (mode normal, fenêtre en x0 de largeur w) pour le curseur */
const TABX = (x0, w, cur, k) => { const left = x0 + 16 + 3 * 20 + 2 * 12 + 12; const curW = w - 32 - (3 * 20 + 2 * 12 + 12) - 7 * 86 - 7 * 6; let x = left;
  for (let i = 0; i < k; i++) x += (i === cur ? curW : 86) + 6; return x + (k === cur ? 60 : 43); };
const CUR = (x, y) => cursor(x - 6, y - 4);

/* ---------- plans ---------- */
const SHOTS = []; const shot = o => SHOTS.push(o);
const B = i => SX(i).start - .06;
const s0 = SX(0);

/* données fictives d'illustration */
const MAIL = `<div class="h">Objet : Facture n° 2026-118 — petit rappel</div>Bonjour Sophie,<br><br>Sauf erreur de ma part, la facture n° 2026-118 du 2 décembre (<b>1 450 € HT</b>) reste en attente de règlement.<br><br>Pourriez-vous me confirmer la date de paiement prévue ?<br><br>Belle journée,<br><b>Léa — Atelier Nova</b>`;
const CMD = ['Écris une relance polie pour Sophie : la facture du 2 décembre n\'est toujours pas réglée',
  'Prépare le devis du site vitrine de Café des Arts, 5 pages',
  'Fais-moi un simulateur de trésorerie sur 6 mois, avec mes ventes et mes charges',
  'Qu\'est-ce que j\'ai demain ? Et réponds au mail de Sophie',
  'Fais le devis de Maison Céleste : refonte du site',
  'Range « Factures 2026 » par client et fais-moi le tableau des montants',
  'Chaque lundi à 8 h : le bilan de ma semaine (ventes, devis, relances)',
  'Crée le site d\'Atelier Nova, avec une page « Demander un devis »'];
const DEV1 = [['Ateliers et arborescence', '1,5', '675 €'], ['Design des 5 pages (charte Nova)', '3', '1 350 €'], ['Intégration et mise en ligne', '2,5', '1 125 €'], ['Rédaction SEO des textes', '1', '450 €']];
const DEV2 = [['Audit et arborescence', '1', '450 €'], ['Design (charte Nova)', '4', '1 800 €'], ['Intégration et mise en ligne', '3', '1 350 €'], ['Rédaction SEO des textes', '1', '450 €']];
const DEVZ = (x, y, w, cli, lines, tot, k = 1, z = 1.42) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w / z}px;zoom:${z}">${DEVIS(cli, lines.map((l, i) => P(k, i * .18, .2) > 0 ? l : ['', '', '']), k > .95 ? tot : '…')}</div>`;

/* 1 · couverture */
shot({ a: 0, b: s0.start - .02, cam: t => Z(540, 960, 1, 960),
  scene: () => BWX(30, 660, 1020, 860, TABS2(0, STATES(0)), 'claude.ai/new', CL(SIDE(0), HELLO2)),
  hud: () => `<div class="brand" style="left:50%;transform:translateX(-50%);top:110px">REFLEX<i>·</i>IA</div>` + TT(`Tu es au<br><span class="mk">niveau 1 ?</span>`, 230) + `<div class="note" style="top:420px;font:800 40px/1.2 Inter;color:#3A4257;padding:0 60px">Les 8 niveaux de Claude :<br>du simple chat… à ton propre logiciel.</div>` });

/* 2 · hook : push-in sur la barre d'onglets ; les 7 cadenas tombent un à un */
const tNiv = wt('s0', 'niveau');
shot({ a: s0.start - .02, b: B(1), out: 'cut',
  cam: t => camAt([[s0.start, Z(540, 980, 1.0, 960)], [tNiv, Z(540, 820, 1.04, 800, 0)], [B(1), Z(540, 800, 1.06, 780, 0)]], t),
  scene: t => { const k = P(t, s0.start, tNiv - s0.start + .2); const shown = Math.round(7 * k);
    return BWX(30, 660, 1020, 860, TABS2(0, NAMES.map((_, i) => i === 0 ? 'on' : (i <= shown ? 'lk' : ''))), 'claude.ai/new', CL(SIDE(0), HELLO2)) +
      (t > tNiv ? `<div class="abs" style="left:${TABX(30, 1020, 0, 0) - 70}px;top:630px;width:300px;height:130px;border:6px solid #E9877A;border-radius:30px;opacity:${P(t, tNiv, .15)};transform:scale(${lerp(1.3, 1, eo(P(t, tNiv, .25)))})"></div>` : ''); },
  hud: () => TT(`Tu es au<br><span class="mk">niveau 1 ?</span>`, 200) + `<div class="note" style="top:390px;font:800 40px/1.2 Inter;color:#3A4257;padding:0 60px">Les 8 niveaux de Claude :<br>du simple chat… à ton propre logiciel.</div>` });

/* 3 · « Il y en a huit. On monte. » : les 8 niveaux en pile, la caméra monte */
const tOn = wt('s1', 'On');
const STACK = (t, a, mode) => `<div class="tabzoom" style="left:90px;top:400px;width:900px">${[7, 6, 5, 4, 3, 2, 1, 0].map(k => {
  const app = mode === 'up' ? pop(t, a + (7 - k) * .09, .3) : 1;
  let cls = 'lk', tag = LK.replace('width="18" height="22"', 'width="34" height="42"');
  if (mode === 'up') { cls = k === 0 ? 'on' : 'lk'; if (k === 0) tag = '<span class="chk" style="width:46px;height:46px;font-size:26px">✓</span>'; }
  if (mode === 'free') { const on = t >= a + k * .14; cls = on && k < 5 ? 'f' : 'lk'; tag = on && k < 5 ? `<span class="tg2 g" style="font-size:30px">GRATUIT</span>` : tag; }
  if (mode === 'pro') { const on6 = k < 5 || t >= a[k - 5]; cls = k < 5 ? 'f' : (on6 ? 'p' : 'lk'); tag = k < 5 ? `<span class="tg2 g" style="font-size:30px">GRATUIT</span>` : on6 ? `<span class="tg2 p" style="font-size:30px">PRO</span>` : tag; }
  return `<div class="tz ${cls}" style="font-size:50px;padding:16px 28px 16px 16px;opacity:${cl(app * 1.5).toFixed(2)};transform:translateY(${((1 - app) * 40).toFixed(1)}px)"><span class="n" style="width:80px;height:80px;font-size:44px">${k + 1}</span>${NAMES[k]}<span class="e">${tag}</span></div>`; }).join('')}</div>`;
shot({ a: B(1), b: B(2), inn: 'cut', out: 'whip',
  cam: t => camAt([[B(1), Z(540, 1300, 1.1, 1300)], [tOn, Z(540, 1200, 1.05, 1200)], [B(2), Z(540, 960, 1.0, 960)]], t),
  scene: t => STACK(t, B(1), 'up'),
  hud: () => TT(`Il y en a <span class="mk v">huit.</span>`, 180) });

/* ---- niveau : clic sur l'onglet, la commande s'écrit (zoom sur le champ) ---- */
function typingShot(n, sid, a, b, cmd, body, opts = {}) {
  const wy = opts.wy || 720, ty = 400;
  shot({ a, b, inn: opts.inn || 'whip', out: opts.out || 'cut',
    cam: t => camAt([[a, Z(540, 700, 1.0, 760)], [a + .35, Z(540, 480, 1.12, 560)], [b, Z(540, 470, 1.16, 560)]], t),
    scene: t => { const tabs = opts.tools ? TABS2(n - 1, STATES(n - 1), opts.tools, -1) : TABS2(t < a + .18 ? n - 2 : n - 1, STATES(n - 1));
      return BWX(30, wy, 1020, 1580 - wy, tabs, opts.url || 'claude.ai/new', body(t)) + PBAR(40, ty, 1000, TYPE(cmd, t, a + .25, b - .2) || ' ') +
        (t < a + .4 && !opts.tools ? CUR(TABX(30, 1020, n - 1, n - 1), wy + 60) : '') + (t > b - .25 ? CUR(960, ty + 70) : ''); },
    hud: () => LV(n) + TT(opts.title, 160, 's') });
}

/* N1 · Discuter */
const tIl2 = wt('s2', 'il');
typingShot(1, 's2', B(2), tIl2, CMD[0], () => CL(SIDE(0), HELLO2), { title: `Tu poses,<br><span class="mk">il répond.</span>`, inn: 'whip' });
shot({ a: tIl2, b: B(3), out: 'whip',
  cam: t => camAt([[tIl2, Z(540, 560, 1.0, 620)], [tIl2 + .5, Z(540, 700, 1.1, 760)], [B(3), Z(540, 860, 1.12, 920)]], t),
  scene: t => { const k = pop(t, tIl2 + .1, .4);
    return `<div class="card" style="left:30px;top:380px;width:1020px;height:1180px;padding:34px 36px"><div class="uq L">${CMD[0]}</div>
      <div class="ans" style="opacity:${cl(k * 2).toFixed(2)};transform:translateY(${((1 - k) * 50).toFixed(1)}px)"><img src="${L.claude}"><div class="doc L" style="flex:1">${MAIL}<div class="btns"><span>Copier</span><span>Plus court</span><span>Plus ferme</span></div></div></div></div>`; },
  hud: () => LV(1) + TT(`Tu poses,<br><span class="mk">il répond.</span>`, 160, 's') });

/* N2 · Projets */
const tTu3 = wt('s3', 'Tu'), tCons = wt('s3', 'consignes.');
const PROJ = (t) => CL(SIDE(1, true), `<div style="font:800 42px Inter;margin-bottom:18px">${EM('home')} Atelier Nova</div>
  <div class="doc L" style="margin-bottom:18px"><div style="font:800 24px Inter;color:#8A8578;letter-spacing:.06em;margin-bottom:6px">INSTRUCTIONS DU PROJET</div>Vouvoie les clients. Devis en jours, taux 450 € HT. Toujours la charte Nova.</div>
  <div class="doc L"><div style="font:800 24px Inter;color:#8A8578;letter-spacing:.06em;margin-bottom:8px">FICHIERS · 3</div>${['tarifs-2026.pdf', 'charte-nova.pdf', 'clients.xlsx'].map((f, i) => `<div style="display:flex;align-items:center;gap:14px;padding:8px 0;font:700 32px Inter;opacity:${cl(P(t, B(3) + .1 + i * .12, .2) * 1.5).toFixed(2)}">${EM('memo')}${f}<span class="chk" style="margin-left:auto">✓</span></div>`).join('')}</div>`);
typingShot(2, 's3', B(3), tTu3, CMD[1], t => PROJ(t), { title: `Tes documents,<br><span class="mk">rangés une fois.</span>`, url: 'claude.ai/project/atelier-nova', wy: 660 });
shot({ a: tTu3, b: B(4), out: 'whip',
  cam: t => camAt([[tTu3, Z(540, 600, 1.0, 640)], [tTu3 + .7, Z(540, 800, 1.06, 820)], [B(4), Z(540, 1100, 1.1, 1080)]], t),
  scene: t => { const f = 3 * P(t, tTu3 + .05, .7); const k = P(t, tTu3 + .55, .8);
    return `<div class="wf L" style="left:40px;top:380px;transform:scale(.96);transform-origin:left top">${WF(0, 0, [`${EM('memo')} tarifs`, `${EM('pen')} charte`, `${EM('check')} Devis`], f).replace('<div class="wf" style="left:0px;top:0px">', '').replace(/<\/div>$/, '')}</div>` +
      (t > tTu3 + .5 ? DEVZ(40, 560, 1000, 'Café des Arts — site vitrine 5 pages', DEV1, '3 600 €', k) : ''); },
  hud: t => LV(2) + TT(`Tes documents,<br><span class="mk">rangés une fois.</span>`, 160, 's') + STP(t, tCons, 'PLUS RIEN À RECOLLER', 460, 1440, 'st-b', -6) });

/* N3 · Artefacts : le simulateur rempli, on règle un curseur */
const tIl4 = wt('s4', 'il');
typingShot(3, 's4', B(4), tIl4, CMD[2], () => CL(SIDE(2), HELLO2), { title: `Un outil,<br><span class="mk c">à côté.</span>` });
const SIMU = t => { const v = lerp(7500, 9000, ios(P(t, tIl4 + 1.0, 1.2))); const sol = 18400 + (v - 7500) * 6; const f = n => Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');
  const pc = (v - 4000) / 8000 * 100; const gr = (v - 7500) / 1500;
  return `<div class="af" style="padding:30px 32px"><div class="ah" style="font-size:28px"><span>⧉ Trésorerie · janvier → juin</span><span>Publier</span></div>
  <div class="kpis L"><div class="kpi"><small>Solde fin juin</small><b class="g">${f(sol)} €</b></div><div class="kpi"><small>Mois bas</small><b class="r">Mars</b></div><div class="kpi"><small>Marge</small><b>${f(v - 4900)} €</b></div></div>
  <div class="chart L" style="height:300px">${[[52, 'Janv'], [61, 'Févr'], [44, 'Mars'], [70, 'Avr'], [83, 'Mai'], [96, 'Juin']].map(([h, m], i) => `<div class="b"><i class="${i === 2 ? 'o' : ''}" style="height:${(h * 2.4 * (1 + .18 * gr * (i + 1) / 6)).toFixed(0)}px"></i>${m}</div>`).join('')}</div>
  <div class="sl L"><div class="lb"><span>Ventes / mois</span><span>${f(v)} €</span></div><div class="tr"><i style="width:${pc}%"></i><b style="left:${pc}%"></b></div></div>
  <div class="sl L"><div class="lb"><span>Charges / mois</span><span>4 900 €</span></div><div class="tr"><i style="width:11%"></i><b style="left:11%"></b></div></div></div>`; };
shot({ a: tIl4, b: B(5), out: 'whip',
  cam: t => camAt([[tIl4, Z(340, 900, 1.0, 900)], [tIl4 + .6, Z(560, 900, 1.0, 960)], [tIl4 + 1.0, Z(600, 1150, 1.12, 1150)], [B(5), Z(600, 1200, 1.14, 1180)]], t),
  scene: t => { const k = pop(t, tIl4 + .15, .45); const v = lerp(7500, 9000, ios(P(t, tIl4 + 1.0, 1.2))); const pc = (v - 4000) / 8000 * 100;
    return `<div class="card" style="left:-250px;top:430px;width:520px;height:900px;padding:26px"><div class="uq" style="font-size:30px;max-width:100%">Un simulateur de trésorerie sur 6 mois</div><div class="ans" style="font-size:30px"><img src="${L.claude}">Il est prêt, à droite →</div></div>` +
      `<div style="position:absolute;left:300px;top:${lerp(560, 400, k)}px;width:770px;opacity:${cl(k * 2).toFixed(2)}">${SIMU(t)}</div>` +
      (t > tIl4 + .8 ? CUR(300 + 32 + (770 - 64) * pc / 100, 1250) : ''); },
  hud: t => LV(3) + TT(`Un outil,<br><span class="mk c">à côté.</span>`, 160, 's') + STP(t, END(4) - .1, 'UTILISABLE TOUT DE SUITE', 200, 1440, 'st-c', -5) });

/* N4 · Connecteurs */
const tMes = wt('s5', 'messagerie'), tDrive = wt('s5', 'Drive.');
const TOOLS = [['gmail', 'Gmail'], ['gcal', 'Agenda'], ['gdrive', 'Drive']];
typingShot(4, 's5', B(5), tMes - .1, CMD[3], () => CL(SIDE(0), HELLO2), { title: `Branché à<br><span class="mk g">tes outils.</span>`, tools: TOOLS });
shot({ a: tMes - .1, b: tDrive - .05, out: 'whip',
  cam: t => camAt([[tMes - .1, Z(540, 520, 1.0, 600)], [tDrive - .05, Z(540, 520, 1.06, 600)]], t),
  scene: t => BWX(30, 720, 1020, 860, TABS2(3, STATES(3), TOOLS, -1), 'claude.ai/new', CL(SIDE(0), `<div class="uq L">${CMD[3]}</div><div class="ans" style="font-size:32px;color:#8A8578"><img src="${L.claude}">Je regarde ton agenda et ta boîte mail…</div>`)) +
    `<div class="wf L" style="position:absolute;left:30px;top:420px;display:flex;align-items:center;background:rgba(255,255,255,.95);border:3px solid #fff;border-radius:34px;padding:18px 20px;box-shadow:0 40px 60px -30px rgba(40,40,80,.4);z-index:28">${(() => { const f = 3 * P(t, tMes - .05, tDrive - tMes + .1); return [`<img src="${L.gcal}">Agenda`, `<img src="${L.gmail}">Mail`, `${EM('mail')} Réponse`].map((s, i) => (i ? `<div class="a"><i style="width:${cl(f - i + 1) * 100}%"></i></div>` : '') + `<div class="c ${i < f ? 'ok' : i === Math.floor(f) ? 'run' : ''}">${s}${i < f ? ' <span class="chk">✓</span>' : i === Math.floor(f) ? ' <span class="spin"></span>' : ''}</div>`).join(''); })()}</div>`,
  hud: () => LV(4) + TT(`Branché à<br><span class="mk g">tes outils.</span>`, 160, 's') });
shot({ a: tDrive - .05, b: B(6), inn: 'whip', out: 'whip',
  cam: t => camAt([[tDrive, Z(540, 760, 1.0, 800)], [tDrive + .45, Z(560, 760, 1.08, 760)], [B(6) - .3, Z(540, 1300, 1.06, 1260)], [B(6), Z(540, 1320, 1.06, 1270)]], t),
  scene: t => BWX(30, 380, 1020, 860, TABS2(3, STATES(3), TOOLS, 0), 'mail.google.com', `<div class="gm"><div class="sd" style="width:180px"><div class="cp">✎</div><div class="it on">Reçus</div><div class="it">Envoyés</div></div>
    <div class="ml" style="font-size:28px">${[['Sophie M.', 'Re : facture 2026-118…'], ['Studio Lumen', 'Visio demain 10 h ?']].map(([a, b]) => `<div class="mrow" style="font-size:28px"><b style="width:220px">${a}</b><span>${b}</span></div>`).join('')}</div></div>
    <div class="cmpz L" style="left:40px;right:40px;bottom:0;width:auto;top:${lerp(560, 230, eo(P(t, tDrive, .35)))}px"><div class="hd">Re : facture n° 2026-118</div><div class="bd"><div class="f">À : Sophie Martin</div>Bonjour Sophie,<br>merci pour votre retour. Je vous renvoie la facture en pièce jointe ; un virement d'ici vendredi serait parfait.<br>Belle journée, Léa</div><span class="send">Envoyer</span></div>`) +
    `<div class="agd L" style="left:90px;top:1280px;width:900px;opacity:${cl(P(t, tDrive + .5, .25) * 1.5).toFixed(2)}"><h6><img src="${L.gcal}">Demain</h6><div style="display:flex;gap:16px"><div class="ev" style="flex:1">10:00 · Visio Studio Lumen<small>Google Meet</small></div><div class="ev o" style="flex:1">15:30 · Point devis<small>Café des Arts</small></div></div></div>`,
  hud: t => LV(4) + TT(`Branché à<br><span class="mk g">tes outils.</span>`, 160, 's') + STP(t, tDrive + .35, 'BROUILLON PRÊT', 640, 1130, 'st-g', -6) });

/* N5 · Skills : 2 dossiers nommés, l'un s'ouvre ; puis réutilisée */
const tMeth = wt('s6', 'Ta'), tReut = wt('s6', 'réutilisée');
shot({ a: B(6), b: tReut - .05, inn: 'whip',
  cam: t => camAt([[B(6), Z(540, 600, 1.0, 640)], [tMeth, Z(470, 620, 1.06, 640)], [tMeth + .5, Z(540, 1080, 1.06, 1060)], [tReut, Z(540, 1110, 1.1, 1080)]], t),
  scene: t => { const k = pop(t, tMeth + .2, .4);
    return `<div class="fd" style="left:60px;top:420px;transform:scale(${lerp(1, 1.05, P(t, tMeth, .3))})"><div class="tb2"></div><div class="fr"><b>devis-nova/</b><small style="font-size:26px">SKILL.md · modèle.pdf</small></div></div>
    <div class="fd b" style="left:580px;top:440px"><div class="tb2"></div><div class="fr"><b>relance-client/</b><small style="font-size:26px">SKILL.md</small></div></div>` +
      (t > tMeth + .1 ? `<div class="md L" style="left:30px;top:${lerp(1000, 780, k)}px;width:1020px;opacity:${cl(k * 2).toFixed(2)}"><div class="hd">${EM('memo')} devis-nova / SKILL.md</div><pre><span class="k">name:</span> devis-nova
<span class="k">description:</span> Rédige les devis
d'Atelier Nova.
<span class="c"># Méthode</span>
1. Lots en jours (450 € HT).
2. Toujours « Rédaction SEO ».
3. Charte Nova, n° 2026-0XX.
4. Acompte de 30 %.</pre></div>` : ''); },
  hud: () => LV(5) + TT(`Ta méthode,<br><span class="mk v">une seule fois.</span>`, 160, 's') });
shot({ a: tReut - .05, b: B(7), out: 'zoom',
  cam: t => camAt([[tReut, Z(540, 470, 1.0, 560)], [tReut + .6, Z(540, 700, 1.04, 700)], [B(7), Z(540, 1250, 1.0, 1110)]], t),
  scene: t => PBAR(40, 400, 1000, TYPE(CMD[4], t, tReut - .05, tReut + .5) || ' ', true, '', false) +
    (t > tReut + .45 ? `<div class="badge L" style="left:40px;top:600px;transform:scale(${pop(t, tReut + .45, .3).toFixed(3)})">${EM('puzzle')} Skill utilisée : devis-nova</div>` : '') +
    (t > tReut + .7 ? DEVZ(40, 700, 1000, 'Maison Céleste — refonte du site', DEV2, '4 050 €', P(t, tReut + .7, .9)) : ''),
  hud: () => LV(5) + TT(`Réutilisée<br><span class="mk v">à chaque fois.</span>`, 160, 's') });

/* Gratuit */
const tGrat = wt('s7', "c'est");
shot({ a: B(7), b: B(8), inn: 'zoom', out: 'whip',
  cam: t => camAt([[B(7), Z(540, 1250, 1.08, 1200)], [tGrat, Z(540, 1000, 1.02, 1000)], [B(8), Z(540, 930, 1.0, 960)]], t),
  scene: t => STACK(t, tGrat - .55, 'free'),
  hud: () => TT(`Jusqu'ici :<br><span class="mk g">gratuit.</span>`, 160) });

/* N6 · Déléguer un dossier : Mac, la commande, le travail continue capot fermé, puis le tableau */
const tOrdi = wt('s8', 'Ordi'), tIl8 = wt('s8', 'il'), tEnd8 = END(8);
const FINDER = `<div class="menubar"><b></b><b>Claude</b><span>Fichier</span><span>Édition</span><span style="margin-left:auto">mer. 17 déc.</span></div>
  <div class="fnd" style="height:calc(100% - 30px)"><div class="sd" style="width:190px;font-size:24px"><div class="it">Récents</div><div class="it on">Factures 2026</div><div class="it">Devis</div></div>
  <div class="mn">${['F-2026-101.pdf', 'F-2026-102.pdf', 'F-2026-103.pdf', 'F-2026-104.pdf', 'F-2026-105.pdf', 'F-2026-106.pdf'].map(f => `<div class="dir f L"><i></i>${f}</div>`).join('')}<div class="dir f L" style="color:#8A8A94"><i></i>… 18 fichiers</div></div></div>`;
const WF6 = (t, a) => { const f = 3 * P(t, a, 1.3); return `<div class="wf L" style="position:absolute;left:30px;top:420px;display:flex;align-items:center;background:rgba(255,255,255,.95);border:3px solid #fff;border-radius:34px;padding:18px 20px;box-shadow:0 40px 60px -30px rgba(40,40,80,.4);z-index:28">${[`${EM('search')} 18 lues`, `${EM('inbox')} 3 dossiers`, `${EM('chart')} Tableau`].map((s, i) => (i ? `<div class="a"><i style="width:${cl(f - i + 1) * 100}%"></i></div>` : '') + `<div class="c ${i < f ? 'ok' : i === Math.floor(f) ? 'run' : ''}">${s}${i < f ? ' <span class="chk">✓</span>' : i === Math.floor(f) ? ' <span class="spin"></span>' : ''}</div>`).join('')}</div>`; };
const tDos = wt('s8', 'dossier.');
shot({ a: B(8), b: tOrdi - .05, inn: 'whip',
  cam: t => camAt([[B(8), Z(540, 480, 1.0, 560)], [B(8) + .4, Z(540, 480, 1.12, 560)], [tDos, Z(540, 470, 1.12, 560)], [tOrdi, Z(540, 900, 1.0, 960)]], t),
  scene: t => MAC(20, 700, 950, 0, FINDER) + (t < tDos ? PBAR(40, 400, 1000, TYPE(CMD[5], t, B(8) + .1, tDos - .1) || ' ') : WF6(t, tDos)),
  hud: () => LV(6) + TT(`Tu lui confies<br><span class="mk c">un dossier.</span>`, 160, 's') });
shot({ a: tOrdi - .05, b: tIl8 - .05,
  cam: t => camAt([[tOrdi, Z(540, 960, 1.0, 960)], [tIl8, Z(540, 1050, .96, 1040)]], t),
  scene: t => MAC(20, 700, 950, lerp(0, -90, ei(P(t, tOrdi, .45))), FINDER) + WF6(t, tDos),
  hud: () => LV(6) + TT(`Ordi fermé,<br><span class="mk c">il continue.</span>`, 160, 's') });
shot({ a: tIl8 - .05, b: tEnd8 + .3,
  cam: t => camAt([[tIl8, Z(540, 1000, 1.0, 960)], [tEnd8 + .3, Z(600, 980, 1.06, 960)]], t),
  scene: t => { const f = P(t, tIl8 - .05, .4);
    return `<div style="filter:blur(${(7 * f).toFixed(1)}px);opacity:${(1 - .35 * f).toFixed(2)}">${MAC(-60, 1040, 640, -90)}</div><div class="abs" style="left:70px;top:1470px;font:800 34px Inter;color:#8C93A6;opacity:${f}">ordi fermé</div>` +
      PHONE(390, 380, 640, `<div class="app"><div class="ahd" style="font-size:32px"><img src="${L.claude}">Claude</div><div class="abr" style="font:700 28px Inter">Factures 2026</div>
      <div class="ubub L">Range « Factures 2026 » par client…</div>
      ${[['18 factures lues', 0], ['3 dossiers clients', .25], ['Tableau : 14 150 € HT', .5]].map(([x, d]) => `<div class="tool L" style="font-family:Inter;opacity:${cl(P(t, tIl8 + d, .15) * 2).toFixed(2)}"><span class="c">✓</span>${x}</div>`).join('')}
      <div style="margin-top:22px;opacity:${P(t, tIl8 + .8, .2)}"><span class="live" style="font-size:30px"><i></i>Terminé</span></div></div>`, 0); },
  hud: () => LV(6) + TT(`Ordi fermé,<br><span class="mk c">il continue.</span>`, 160, 's') });
const SHEET = (t, a) => `<div class="win sh" style="left:30px;top:380px;width:1020px;height:1160px"><div class="tb"><i class="tl r"></i><i class="tl y"></i><i class="tl g"></i><div class="ti">montants-2026.xlsx</div></div><div class="bar2" style="font-size:28px">${EM('chart')} Factures par client</div>
  <table style="font-size:30px"><tr><th style="font-size:24px">Client</th><th style="font-size:24px">N°</th><th class="r" style="font-size:24px">HT</th><th style="font-size:24px">Statut</th></tr>${[['Café des Arts', '101', '1 200 €', 'g', 'Payée'], ['Café des Arts', '107', '3 600 €', 'o', 'Attente'], ['M. Céleste', '102', '850 €', 'g', 'Payée'], ['M. Céleste', '110', '4 050 €', 'o', 'Attente'], ['S. Lumen', '104', '2 400 €', 'g', 'Payée'], ['S. Lumen', '118', '1 450 €', 'r', 'Retard'], ['Café des Arts', '112', '600 €', 'g', 'Payée']].map(([c, n, m, s, x], i) => `<tr style="opacity:${cl(P(t, a + i * .07, .15) * 2).toFixed(2)}"><td style="padding:14px 12px">${c}</td><td>${n}</td><td class="r">${m}</td><td><span class="stt ${s}" style="font-size:24px">${x}</span></td></tr>`).join('')}
  <tr class="sumr" style="opacity:${P(t, a + .6, .2)}"><td style="padding:16px 12px">Total</td><td></td><td class="r" style="font-size:36px">14 150 €</td><td></td></tr></table></div>`;
shot({ a: tEnd8 + .3, b: B(9), out: 'whip',
  cam: t => camAt([[tEnd8 + .3, Z(540, 760, 1.04, 820)], [B(9), Z(540, 980, 1.06, 1000)]], t),
  scene: t => SHEET(t, tEnd8 + .3),
  hud: () => LV(6) + TT(`Le tableau,<br><span class="mk c">rempli.</span>`, 160, 's') });

/* N7 · Planifier : la tâche, lundi 08:00, le rapport qui défile */
const tLa9 = wt('s9', 'la'), tToute = wt('s9', 'toute');
const SCHED = t => `<div class="sched"><div class="h">${EM('date')} Tâche planifiée</div><div style="display:flex;gap:16px;margin:18px 0">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => `<span style="width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 32px Inter;${i === 0 && t > B(9) + .9 ? 'background:#D97757;color:#fff' : 'background:#F3F1EA;color:#8A877F'}">${d}</span>`).join('')}</div>
  Tous les <b>lundis</b> à <b>08:00</b><br><span style="color:#8A8578;font-size:30px">Sources : Gmail, Agenda, montants-2026.xlsx</span><div class="btns"><span style="background:#1B1A18;color:#fff;border-color:#1B1A18;font-size:28px;opacity:${P(t, tLa9 - .3, .15)}">✓ Planifiée</span></div></div>`;
shot({ a: B(9), b: tLa9 - .05, inn: 'whip',
  cam: t => camAt([[B(9), Z(540, 480, 1.0, 560)], [B(9) + .3, Z(540, 480, 1.1, 560)], [B(9) + .9, Z(540, 920, 1.08, 980)], [tLa9, Z(540, 930, 1.1, 980)]], t),
  scene: t => PBAR(40, 400, 1000, TYPE(CMD[6], t, B(9) + .05, B(9) + .85) || ' ') + `<div style="position:absolute;left:40px;top:640px;width:1000px;opacity:${cl(P(t, B(9) + .7, .2) * 2)}">${SCHED(t)}</div>`,
  hud: () => LV(7) + TT(`Tu choisis<br><span class="mk">l'heure.</span>`, 160, 's') });
shot({ a: tLa9 - .05, b: tToute - .05,
  cam: t => camAt([[tLa9, Z(540, 960, 1.0, 960)], [tToute, Z(540, 1000, 1.14, 980)]], t),
  scene: t => PHONE(200, 380, 680, `<div class="lock"><div class="dt" style="font-size:34px">lundi 22 décembre</div><div class="tm" style="font-size:220px">08:00</div>
    <div class="ntf L" style="top:${lerp(640, 520, eo(P(t, tLa9 + .25, .3)))}px;opacity:${P(t, tLa9 + .25, .15)}"><img src="${L.claude}"><div><b>Claude · maintenant</b><p>Ton bilan de la semaine est prêt.</p></div></div></div>`, 0),
  hud: () => LV(7) + TT(`La tâche tourne<br><span class="mk">toute seule.</span>`, 160, 's') });
const REPORT = `<div class="rp L"><h3>Bilan de la semaine 51</h3><div class="sub2">Atelier Nova · 15 → 21 déc. · généré lundi 08:00</div>
  <div class="kpis L"><div class="kpi"><small>Encaissé</small><b class="g">6 850 €</b></div><div class="kpi"><small>Devis</small><b>4</b></div><div class="kpi"><small>À relancer</small><b class="r">2</b></div></div>
  <div class="chart L" style="height:260px">${[[40, 'Lun'], [58, 'Mar'], [35, 'Mer'], [72, 'Jeu'], [90, 'Ven']].map(([h, m]) => `<div class="b"><i style="height:${h * 2.3}px"></i>${m}</div>`).join('')}</div>
  <h4>${EM('check')} À faire cette semaine</h4><ul><li>Relancer Studio Lumen (facture 118, 1 450 €)</li><li>Envoyer le devis signé à Café des Arts</li><li>Point devis Maison Céleste jeudi 15:30</li></ul></div>`;
shot({ a: tToute - .05, b: B(10), out: 'whip',
  cam: t => camAt([[tToute, Z(540, 700, 1.04, 760)], [B(10), Z(540, 1180, 1.06, 1150)]], t),
  scene: t => BWX(30, 380, 1020, 1300, TABS2(6, STATES(6)), 'claude.ai/chat/bilan-semaine-51', REPORT),
  hud: () => LV(7) + TT(`La tâche tourne<br><span class="mk">toute seule.</span>`, 160, 's') });

/* N8 · Claude Code : la commande, 3 agents NOMMÉS en grand, le site fini */
const tIl10 = wt('s10', 'Il'), tLog = wt('s10', 'logiciel.');
typingShot(8, 's10', B(10), tIl10, CMD[7], () => CL(`<div class="it on">Atelier Nova · site</div><div class="it">Nouvelle session</div>`, `<div style="font:700 28px 'JetBrains Mono','DejaVu Sans Mono',monospace;color:#8A8578">atelier-nova / site</div><div style="display:flex;flex-direction:column;align-items:center;gap:18px;margin-top:140px;font:400 52px Georgia,serif;color:#2A2925"><img src="${L.claude}" style="width:70px">Que veux-tu construire ?</div>`), { title: `Il construit<br><span class="mk v">ton logiciel.</span>`, url: 'claude.ai/code' });
const AG = [['Designer', 'i-sk', 'D', 'dessine les 6 pages', `${EM('pen')} maquettes`], ['Développeur', 'i-mem', '&lt;/&gt;', 'écrit le site', `${EM('memo')} 6 pages`], ['Testeur', 'i-ag', '✓', 'vérifie liens et formulaire', `${EM('check')} 12 tests verts`]];
shot({ a: tIl10, b: tLog + .05,
  cam: t => camAt([[tIl10, Z(540, 560, 1.06, 560)], [tLog + .05, Z(540, 1160, 1.06, 1160)]], t),
  scene: t => { const d = (tLog - tIl10) / 3; return AG.map(([n, c, ic, de, o], i) => { const k = pop(t, tIl10 + i * d, .3); const done = t > tIl10 + (i + 1) * d - .05;
    return `<div class="agt" style="left:30px;top:${400 + i * 360}px;width:1020px;display:flex;align-items:center;gap:26px;padding:28px 30px;opacity:${cl(k * 2).toFixed(2)};transform:translateX(${((1 - k) * 120).toFixed(0)}px)"><div class="av ico ${c}" style="width:140px;height:140px;font-size:60px;margin:0;flex:none">${ic}</div>
    <div style="flex:1"><div style="font:800 26px Inter;color:#7A8194;letter-spacing:.06em">AGENT ${i + 1}</div><h5 style="font-size:72px;line-height:1">${n}</h5><p style="font-size:32px">${de}</p></div>
    <div class="out" style="font-size:28px;margin:0;flex:none">${o} ${done ? '<span class="chk">✓</span>' : '<span class="spin"></span>'}</div></div>`; }).join('') +
    [0, 1].map(i => `<div class="flowv" style="left:200px;top:${690 + i * 360}px;height:${(70 * P(t, tIl10 + (i + 1) * d - .1, .2)).toFixed(0)}px"></div>`).join(''); },
  hud: () => LV(8) + TT(`Des agents<br><span class="mk v">qui s'enchaînent.</span>`, 160, 's') });
shot({ a: tLog + .05, b: B(11), out: 'whip',
  cam: t => camAt([[tLog + .05, Z(540, 640, 1.08, 700)], [B(11), Z(540, 820, 1.04, 860)]], t),
  scene: () => BWX(30, 380, 1020, 1200, TABS2(7, STATES(7)), 'atelier-nova.fr', `<div class="site nova"><div class="nv" style="font-size:26px"><b style="font-size:38px">Atelier<i>·</i>Nova</b><span>Projets</span><span>Contact</span></div>
    <div class="hero"><h1 style="font-size:70px">Des sites qui vous ressemblent.</h1><p style="font-size:32px">Design, intégration et textes : votre site vitrine prêt en 3 semaines.</p><span class="cta" style="font-size:30px">Demander un devis →</span>
    <div style="position:absolute;right:30px;bottom:30px;width:200px;height:200px;border-radius:40px;background:linear-gradient(150deg,#9CC0FA,#B5A6FA 60%,#F5B7A3);transform:rotate(12deg);box-shadow:0 30px 40px -20px rgba(60,60,140,.5)"></div></div>
    <div class="srv"><div style="font-size:28px">${EM('pen')} Design<small style="font-size:22px">charte et maquettes</small></div><div style="font-size:28px">${EM('home')} Vitrine<small style="font-size:22px">5 à 10 pages</small></div><div style="font-size:28px">${EM('chart')} SEO<small style="font-size:22px">textes optimisés</small></div></div></div>`),
  hud: t => LV(8) + TT(`Il construit<br><span class="mk v">ton logiciel.</span>`, 160, 's') + STP(t, tLog + .35, 'EN LIGNE', 700, 1400, 'st-g', -7) });

/* Preuve réelle : ce site (reflexi-ai.com, vraie sortie du build, vrai commit) */
shot({ a: B(11), b: B(12), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(11), Z(540, 660, 1.0, 700)], [B(11) + .9, Z(540, 1150, 1.08, 1140)], [B(12), Z(540, 1180, 1.1, 1160)]], t),
  scene: () => BWX(30, 380, 1020, 760, TABS2(7, STATES(7)), 'reflexi-ai.com/blog', `<div class="site blogp"><div class="nv" style="font-size:24px"><b style="font-size:36px">Reflex<i>·</i>IA</b><span>Outils IA</span><span>Guides</span></div>
    <div class="hdr"><div class="crumb" style="font-size:24px">Accueil › Agents IA</div><h1 style="font-size:54px">Combien coûte OpenClaw ? Prix réel et alternatives (2026)</h1><span class="pill" style="font-size:24px">Agents IA auto-hébergés</span></div></div>`) +
    `<div class="win dark" style="left:30px;top:1000px;width:1020px;height:480px;transform:rotate(-1deg)"><div class="tb"><i class="tl r"></i><i class="tl y"></i><i class="tl g"></i><div class="ti">reflex-ia — claude</div></div><div class="cc L"><span class="gr">⏺</span> <b>Bash</b>(npm run build)\n  <span class="dm">⎿</span>  <span class="gr">✅ Liens internes OK</span>\n     <span class="dm">(132 fichiers vérifiés)</span>\n<span class="gr">⏺</span> <b>Bash</b>(git push)\n  <span class="dm">⎿ cdab3f8</span></div></div>`,
  hud: t => LV(8) + TT(`<span class="mk c">Ce site,</span><br>construit comme ça.`, 160, 's') + STP(t, B(11) + .5, 'VRAI SITE', 640, 960, 'st-b', -8) });

/* Pro */
const tSix = wt('s12', 'Six,'), tSept = wt('s12', 'sept,'), tHuit = wt('s12', 'huit');
shot({ a: B(12), b: B(13), inn: 'zoom', out: 'zoom',
  cam: t => camAt([[B(12), Z(540, 560, 1.1, 560)], [tHuit + .2, Z(540, 760, 1.04, 760)], [B(13), Z(540, 900, 1.0, 900)]], t),
  scene: t => STACK(t, [tSix, tSept, tHuit], 'pro') + `<div class="note" style="top:1440px;opacity:${P(t, tHuit + .2, .2)}">Pro : 20 $/mois (prix affiché sur claude.com, hors taxes)</div>`,
  hud: () => TT(`6 · 7 · 8 :<br><span class="mk">avec Pro.</span>`, 160) });

/* CTA doré + boucle (miroir de la couverture) */
shot({ a: B(13), b: TL.total + 1, inn: 'zoom',
  cam: t => camAt([[B(13), Z(540, 960, 1.12, 960)], [B(13) + .9, Z(540, 960, 1.0, 960)]], t),
  scene: () => BWX(30, 560, 1020, 680, TABS2(7, NAMES.map((_, k) => k < 5 ? 'f' : 'p')), 'claude.ai/new', CL(SIDE(0), `<div style="display:flex;flex-direction:column;align-items:center;gap:18px;margin-top:90px;font:400 52px Georgia,serif;color:#2A2925"><img src="${L.claude}" style="width:70px">Comment puis-je t'aider ?</div>`)),
  hud: t => TT(`Tu es à<br><span class="mk">quel niveau ?</span>`, 200) + `<div class="gold" style="top:1300px;--sh:${(20 + 70 * P(t, B(13) + .4, .8)).toFixed(0)}%;transform:scale(${pop(t, B(13) + .15, .4).toFixed(3)})">🔖 Enregistre-le</div>` });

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
function camFull(t) { const sh = SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1]; const c = sh.cam(t); const op = trans(sh, t, c); return { sh, c, op }; }

/* ---------- sous-titres karaoké ---------- */
const subIn2 = document.querySelector('#sub .in'), subBox2 = document.getElementById('sub');
const GRP = (() => {
  const Wd = []; TL.scenes.forEach(sc => sc.sent.forEach(s => s.words.forEach(w => Wd.push({ w: w.w, t0: w.t0, t1: w.t1, se: s.id }))));
  const cv = document.createElement('canvas').getContext('2d'); cv.font = '900 54px Inter';
  const width = ws => cv.measureText(ws.map(x => x.w).join(' ')).width + ws.length * 14;
  const G = []; let cur = [];
  const GLUE = new Set(['le', 'la', 'les', 'un', 'une', 'des', 'du', 'de', 'à', 'au', 'en', 'il', 'je', 'tu', 'ton', 'tes', 'ta', 'ce', 'mes', 'avec', 'sur', 'par', 'dans', 'et', 'ne', 'que', 'qui', 'quand', 'y']);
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
  const v = Math.hypot(c.x - p.x, c.y - p.y) + Math.abs(c.s - p.s) * 540;
  const blur = cl((v - 42) / 12, 0, 8);
  W.innerHTML = sh.scene(t);
  W.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) scale(${c.s.toFixed(4)})`;
  W.style.filter = blur > .3 ? `blur(${blur.toFixed(1)}px)` : 'none'; W.style.opacity = op.toFixed(3);
  STR.style.display = blur > 6 ? 'block' : 'none'; STR.style.opacity = cl((blur - 6) / 4).toFixed(2);
  const hk = cl(P(t, sh.a, .16) * (sh.out === 'cut' ? 1 : 1 - P(t, sh.b - .12, .12)) + (sh.a === 0 ? 1 : 0));
  HUD.innerHTML = sh.hud(t); HUD.style.opacity = hk.toFixed(3);
  subs(t);
};
window.REEL = { total: TL.total };
window.SHOTS = SHOTS.map(s => ({ a: s.a, b: s.b, inn: s.inn || 'cut', out: s.out || 'cut' }));

/* ---------- bruitages (une seule source de vérité pour l'image et le son) ---------- */
window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .05, { amp: .5 });
  for (let i = 0; i < 7; i++) ev('tick', s0.start + (tNiv - s0.start + .2) * (i + 1) / 7, { f: 900 + 60 * i });
  ev('thunk', tNiv, { amp: .7 });
  ev('whoosh', B(1) - .2, { dur: .3 }); for (let i = 0; i < 8; i++) ev('tick', B(1) + i * .09, { f: 1300 + 110 * i });
  const lvl = [[B(2), tIl2], [B(3), tTu3], [B(4), tIl4], [B(5), tMes - .1], [B(8), tDos], [B(9), B(9) + .85], [B(10), tIl10]];
  lvl.forEach(([a, b]) => { ev('whoosh', a - .2, { dur: .3 }); ev('tick', a + .15, { f: 2600 }); ev('ticks', a + .25, { n: Math.max(6, Math.round((b - a) * 9)), dur: Math.max(.4, b - a - .4) }); ev('beep', b - .2, { f: 660 }); });
  ev('pop', tIl2 + .1); ev('ding', tIl2 + .4, { f: 1318 });
  ev('ticks', tTu3 + .05, { n: 6, dur: 1.1 }); ev('ding', tTu3 + 1.1, { f: 1175 }); ev('pop', tTu3 + 1.0); ev('thunk', tCons, { amp: .8 });
  ev('pop', tIl4 + .15); ev('swipe', tIl4 + 1.0); ev('ding', tIl4 + 2.2, { f: 1318 }); ev('thunk', END(4) - .1, { amp: .8 });
  ev('ticks', tMes, { n: 6, dur: tDrive - tMes }); ev('swipe', tDrive - .05); ev('tick', tDrive + .05, { f: 2600 }); ev('thunk', tDrive + .35, { amp: .8 }); ev('pop', tDrive + .5);
  ev('whoosh', B(6) - .2, { dur: .3 }); ev('pop', B(6) + .05); ev('pop', B(6) + .15); ev('swipe', tMeth + .2);
  ev('ticks', tReut, { n: 5, dur: .45 }); ev('pop', tReut + .45); ev('ding', tReut + .5, { f: 1046 }); ev('swipe', tReut + .7);
  for (let k = 0; k < 5; k++) ev('ding', tGrat - .55 + k * .14, { f: 880 + 110 * k });
  ev('ticks', tDos, { n: 6, dur: 1.2 }); ev('whoosh', tOrdi - .05, { dur: .3, down: true }); ev('thunk', tOrdi + .45, { amp: 1 });
  [0, .25, .5].forEach(d => ev('tick', tIl8 + d, { f: 2200 })); ev('ding', tIl8 + .8, { f: 1318 });
  ev('whoosh', tEnd8 + .25, { dur: .3 }); ev('ticks', tEnd8 + .3, { n: 7, dur: .5 }); ev('thunk', tEnd8 + .9, { amp: .7 });
  ev('tick', B(9) + .9, { f: 2400 }); ev('beep', tLa9 - .3, { f: 880 }); ev('beep', tLa9 + .25, { f: 1175 }); ev('beep', tLa9 + .4, { f: 1568 }); ev('swipe', tToute);
  AG.forEach((_, i) => { ev('pop', tIl10 + i * (tLog - tIl10) / 3); ev('ding', tIl10 + (i + 1) * (tLog - tIl10) / 3 - .05, { f: 1046 + 130 * i }); });
  ev('whoosh', tLog, { dur: .3 }); ev('thunk', tLog + .35, { amp: .85 });
  ev('whoosh', B(11) - .2, { dur: .3 }); ev('thunk', B(11) + .5, { amp: .85 });
  [tSix, tSept, tHuit].forEach((x, i) => ev('ding', x, { f: 1175 + 200 * i }));
  ev('whoosh', B(13) - .12, { dur: .4 }); ev('thump', B(13) + .05, { amp: .75, big: true }); ev('ding', B(13) + .35, { f: 1568 });
})();
window.__setTime(0);
