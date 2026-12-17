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

/* Reel n°29 v5 narratif : « Un seul outil pour toute ton entreprise ? » — l'outil reste un mystère (?) jusqu'à la révélation finale : Notion.
   Entreprise FICTIVE (Atelier Nova) ; vrais faits : le connecteur Notion de Claude crée et met à jour pages et bases ; Notion Free + connecteurs dans Claude Free. */
const SHOTS = []; const shot = o => SHOTS.push(o);
const tRev = wt('s7', 'Notion'); const REV = t => t >= tRev - .05;
/* fenêtre « outil mystère » : onglet « ? » et adresse masquée tant que l'outil n'est pas révélé */
const MTAB = (t, claude = false) => `<div class="tabs">${DOTS}${claude ? `<div class="tab"><img src="${L.claude}">Claude</div>` : ''}<div class="tab on">${REV(t) ? `<img src="${L.notion}">Notion` : `<span class="qm">?</span><span class="msk">••••••</span>`}</div></div>`;
const MW = (t, x, y, w, h, path, inner, extra = '') => `<div class="bw" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${MTAB(t)}<div class="urlb"><span style="font:700 24px Inter;color:#8A90A0">‹ ›</span><div class="u">${REV(t) ? 'notion.so' : '<span class="msk">••••••.so</span>'}/atelier-nova/${path}</div></div><div class="pg">${inner}</div></div>`;
const PAGES = [['people', 'Clients'], ['inbox', 'Factures'], ['date', 'Contenus'], ['memo', 'Rapports'], ['chart', 'Tableau de bord']];
const NSIDE2 = on => `<div class="sd"><div class="ws"><i style="background:#D3F1DF;color:#1C5A3B">A</i>Atelier Nova</div><div class="it">${EM('search')} Rechercher</div><div class="it">${EM('home')} Accueil</div><small>Espace d'équipe</small>${PAGES.map(([e, n], i) => `<div class="it ${i === on ? 'on' : ''}">${EM(e)} ${n}</div>`).join('')}</div>`;
const NT2 = (on, main, side = true) => `<div class="nt">${side ? NSIDE2(on) : ''}<div class="mn">${main}</div></div>`;
const GHOST = (x, y, w, h, op = .5) => `<div class="ghost" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${op}"><div class="bw" style="left:0;top:0;width:${w}px;height:${h}px"></div></div>`;
const SW = (t, a, d = .7) => `--sw:${(-40 + 180 * cl((t - a) / d)).toFixed(1)}%`;
const CNT = (v, k, suf = '') => { const n = Math.round(v * eo(cl(k))); return (n >= 1000 ? Math.floor(n / 1000) + '&#8239;' + String(n % 1000).padStart(3, '0') : n) + suf; };
const CHIP = (n, txt, grad) => `<div class="blk2" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px;background:#fff"><b style="width:66px;height:66px;font-size:34px;background:${grad}">${EM(n)}</b>${txt}</div>`;
const GR = { c: 'linear-gradient(150deg,#F5B7A3,#D97757)', r: 'linear-gradient(150deg,#F7A9A0,#E5484D)', v: 'linear-gradient(150deg,#C3B5FA,#8B75F0)', g: 'linear-gradient(150deg,#8EE0B6,#36B37A)', b: 'linear-gradient(150deg,#8FB6F7,#6E8FF0)' };

/* ---------- données de démonstration (fictives) ---------- */
const CRM = [['Boulangerie Dufour', 'Nouveau prospect', 'pu', 'Site de commande'], ['Café des Arts', 'Client', 'gn', 'Site vitrine'], ['Studio Lumen', 'Client', 'gn', 'Identité visuelle'], ['Maison Céleste', 'En négociation', 'or', 'Refonte'], ['Cabinet Marin', 'Prospect', 'bl', 'Site + SEO']];
const CRMDB = u => `<h1>${EM('people')} Clients</h1><div class="vw"><span class="on">Tableau</span><span>Pipeline</span></div><table class="db"><tr><th>Aa Client</th><th>Statut</th><th>Projet</th></tr>${CRM.map(([a, b, c, d], i) => i === 0 ? (u > 0 ? `<tr style="background:#EEF4FD;opacity:${cl(u * 2).toFixed(2)};transform:translateX(${((1 - eo(u)) * -300).toFixed(0)}px)"><td class="tt">${a}</td><td><span class="tg ${c}">${b}</span></td><td>${d}</td></tr>` : '') : `<tr><td class="tt">${a}</td><td><span class="tg ${c}">${b}</span></td><td>${d}</td></tr>`).join('')}</table>`;
const FAC = [['F-2026-112', 'Café des Arts', '2 400 €', 'Payée', 'gn'], ['F-2026-115', 'Studio Lumen', '1 450 €', 'En retard', 'rd'], ['F-2026-117', 'Cabinet Marin', '980 €', 'En attente', 'or'], ['F-2026-118', 'Maison Céleste', '2 300 €', 'En retard', 'rd'], ['F-2026-120', 'Café des Arts', '1 200 €', 'Payée', 'gn']];
const FACDB = (h, pz = 0) => `<h1>${EM('inbox')} Factures</h1><div class="vw"><span class="on">Toutes</span><span>Par statut</span></div><table class="db"><tr><th>N°</th><th>Client</th><th>Montant</th><th>Statut</th></tr>${FAC.map(([n, c, m, s, k]) => `<tr class="${k === 'rd' && h > 0 ? 'hot' : ''}" style="${k === 'rd' && h > 0 ? 'box-shadow:inset 6px 0 0 #E5484D' : (h > 0 ? 'opacity:.45' : '')}"><td class="tt">${n}</td><td>${c}</td><td class="amt">${m}</td><td><span class="tg ${k}" style="${k === 'rd' && h > 0 ? `transform:scale(${(1 + .12 * Math.sin(pz * Math.PI)).toFixed(3)});display:inline-block` : ''}">${s}</span></td></tr>`).join('')}</table>`;
const EVS = [[0, 'Post LinkedIn', '#D3E5EF'], [1, 'Newsletter', '#FADEC9'], [2, 'Reel Instagram', '#F5E0E9'], [3, 'Article blog', '#DBEDDB'], [4, 'Étude de cas', '#E8DEEE'], [7, 'Post LinkedIn', '#D3E5EF'], [8, 'Reel Instagram', '#F5E0E9'], [9, 'Newsletter', '#FADEC9'], [10, 'Article blog', '#DBEDDB'], [11, 'Témoignage client', '#E8DEEE'], [12, 'Post LinkedIn', '#D3E5EF']];
const CALC = (t, t0, t1) => `<h1>${EM('date')} Contenus · janvier</h1><div class="vw"><span>Tableau</span><span class="on">Calendrier</span></div><div class="calx">${['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'].map(d => `<div class="h">${d}</div>`).join('')}${Array.from({ length: 14 }, (_, i) => {
  const ev = EVS.filter(e => e[0] === i);
  return `<div>${i + 4}${ev.map(e => { const dayT = t0 + ((i % 7) / 6) * (t1 - t0) + (i >= 7 ? .12 : 0); const u = P(t, dayT, .3); return u > 0 ? `<span class="ev" style="background:${e[2]};opacity:${cl(u * 3).toFixed(2)};transform:translateY(${((1 - back(u)) * -160).toFixed(0)}px) rotate(${((1 - eo(u)) * -6).toFixed(1)}deg)">${e[1]}</span>` : ''; }).join('')}</div>`; }).join('')}</div>`;
const RAP = (ln, kk) => { const L2 = (i, h) => i < ln ? `<div style="opacity:${cl((ln - i) * 2).toFixed(2)};transform:translateY(${((1 - eo(cl(ln - i))) * 30).toFixed(0)}px)">${h}</div>` : '';
  return `<div class="rp"><h1>${EM('memo')} Rapport · semaine 51</h1><div class="props"><span>Période</span><b>15 → 21 décembre</b><span>Statut</span><b><span class="tg gn">Prêt</span></b></div>` +
    L2(0, `<div class="kp"><div>Encaissé<b>${CNT(6850, kk, ' €')}</b></div><div>Nouveaux clients<b>${CNT(2, kk)}</b></div><div>En retard<b style="color:#D2604F">${CNT(3750, kk, ' €')}</b></div></div>`) +
    L2(1, `<h2>Points clés</h2>`) + L2(2, `<li><span class="dot"></span>Boulangerie Dufour : devis à envoyer</li>`) + L2(3, `<li><span class="dot"></span>Studio Lumen : relance F-2026-115 prête</li>`) + L2(4, `<li><span class="dot"></span>Café des Arts : site livré ✓</li>`) +
    L2(5, `<h2>À faire</h2>`) + L2(6, `<li><i></i>Devis Boulangerie Dufour</li>`) + L2(7, `<li><i></i>Valider le calendrier de janvier</li>`) + `</div>`; };
const MOIS = [['juil.', 11.2], ['août', 8.4], ['sept.', 13.9], ['oct.', 15.1], ['nov.', 16.8], ['déc.', 18.4]];
const DASH = (t, g, a1, a2, a3) => `<h1>${EM('chart')} Tableau de bord · décembre</h1><div class="dsc">Graphiques alimentés par tes bases.</div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:24px">
   <div class="kpi sweep" style="${SW(t, a1 + .2)}"><small>Chiffre d'affaires</small><b>${CNT(18400, P(t, a1, .7), ' €')}</b><em style="color:#1F8A55">+ 9 % vs nov.</em></div>
   <div class="kpi sweep" style="${SW(t, a2 + .2)}"><small>Impayés</small><b style="color:#D2604F">${CNT(3750, P(t, a2, .6), ' €')}</b><em style="color:#D2604F">2 factures</em></div>
   <div class="kpi sweep" style="${SW(t, a3 + .2)}"><small>Marge</small><b>${CNT(38, P(t, a3, .5), ' %')}</b><em style="color:#787774">sur le trimestre</em></div></div>
  <div class="chart"><h5>Chiffre d'affaires par mois <span>k€</span></h5><div class="bars">${MOIS.map(([m, v], i) => { const u = eo(cl(g * 1.6 - i * .12)); return `<div class="${i === 5 ? 'cur' : ''}" style="height:${(v / 19 * 330 * u).toFixed(0)}px">${u > .9 ? `<span>${String(v).replace('.', ',')}</span>` : ''}</div>`; }).join('')}</div><div class="bl2">${MOIS.map(m => `<span>${m[0]}</span>`).join('')}</div></div>`;

/* ---------- l'outil mystère au centre ---------- */
const ORB = [['people', 'Clients', -150, '#F9D9D2'], ['inbox', 'Factures', -78, '#FFE2DD'], ['date', 'Contenus', -6, '#E8DEEE'], ['memo', 'Rapports', 66, '#DBEDDB'], ['chart', 'Tableau de bord', 138, '#D3E5EF']];
const MYST = (t, s = 300, x = 540, y = 980, rev = 0) => { const fl = cl(rev); const ry = fl < .5 ? fl * 180 : (fl - 1) * 180;
  return `<div class="myst sweep" style="left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;transform:rotateY(${ry.toFixed(1)}deg);${SW(t, Math.floor(t / 2.4) * 2.4 + .3, 1.2)}">${fl < .5 ? `<span style="font-size:${(s * .55).toFixed(0)}px">?</span>` : `<img src="${L.notion}" style="width:62%">`}</div>`; };
const ORBIT = (t, k = 1, r = 330, cx = 540, cy = 980, lab = true) => ORB.map(([e, n, a0, c], i) => { const a = (a0 + t * 9) * Math.PI / 180; const depth = (Math.sin(a) + 1) / 2;
  const x = cx + Math.cos(a) * r * k, y = cy + Math.sin(a) * r * .62 * k; const s = 150 * (.75 + .35 * depth);
  return `<div class="oc" style="left:${(x - s / 2).toFixed(0)}px;top:${(y - s / 2).toFixed(0)}px;width:${s.toFixed(0)}px;height:${s.toFixed(0)}px;background:${c};filter:blur(${((1 - depth) * 3).toFixed(1)}px);z-index:${depth > .5 ? 12 : 6};opacity:${cl(k * 1.4).toFixed(2)}"><span style="font-size:${(s * .42).toFixed(0)}px">${EM(e)}</span></div>` +
    (lab && depth > .35 ? `<div class="lab" style="left:${x.toFixed(0)}px;top:${(y + s / 2 + 6).toFixed(0)}px;opacity:${cl(k * 1.4).toFixed(2)};font-size:30px">${n}</div>` : ''); }).join('');

const s0 = SX(0);
/* 0 · couverture / première image + hook */
shot({ a: 0, b: B(1), out: 'zoom',
  cam: t => camAt([[0, Z(540, 1060, .96, 1060)], [s0.end, Z(540, 1060, 1.08, 1060)], [B(1), Z(540, 1060, 1.6, 1060)]], t),
  scene: t => `<div class="spot" style="opacity:.8"></div>` + ORBIT(t, 1.15, 330, 540, 1060) + MYST(t, 360, 540, 1060),
  hud: t => `<div class="brand" style="left:50%;transform:translateX(-50%);top:300px;opacity:${(1 - P(t, .7, .2)).toFixed(2)}">REFLEX<i>·</i>IA</div>` +
    TTL(`Un seul outil pour<br><span class="mk">toute ton entreprise ?</span>`, 400) });

/* 1 · CLIENTS : un mail → la fiche */
const tMl = wt('s1', 'mail'), tFi = wt('s1', 'fiche');
shot({ a: B(1), b: B(2), inn: 'zoom', out: 'whip',
  cam: t => camAt([[B(1), Z(540, 760, 1.1, 820)], [tMl + .2, Z(540, 860, 1.04, 880)], [tFi, Z(540, 1150, 1.1, 1040)], [B(2), Z(540, 1170, 1.14, 1040)]], t),
  scene: t => { const m = eo(P(t, B(1), .35)); const fly = P(t, tMl + .1, .35); const u = P(t, tMl + .35, .4); const f = P(t, tFi - .3, .4);
    return GHOST(-420, 420, 700, 1000, .3) + GHOST(800, 300, 700, 1000, .22) + MW(t, 30, 360, 1020, 1200, 'clients', NT2(0, CRMDB(u))) +
      (fly < 1 ? `<div class="mailc sweep" style="left:${lerp(lerp(-900, 70, m), 400, eo(fly)).toFixed(0)}px;top:${lerp(560, 620, eo(fly)).toFixed(0)}px;width:940px;transform:rotate(${lerp(-6, 0, m).toFixed(1)}deg) scale(${lerp(1, .2, ei(fly)).toFixed(3)});opacity:${(1 - fly).toFixed(2)};${SW(t, B(1) + .3)}"><img class="gm" src="${L.gmail}"><div class="hd"><div class="av">J</div><div>Julie Martin<small>Boulangerie Dufour</small></div></div><h4>Demande de devis : site de commande</h4><p>Bonjour, nous aimerions un site pour prendre les commandes de gâteaux. Budget autour de 4 000 €. Julie</p></div>` : '') +
      (f > 0 ? `<div class="fiche" style="left:90px;top:${lerp(1500, 990, back(f)).toFixed(0)}px;width:900px;opacity:${cl(f * 3).toFixed(2)}"><h3>${EM('people')} Boulangerie Dufour</h3><div class="pr"><span>Contact</span><b>Julie Martin</b><span>Besoin</span><b>Site de commande en ligne</b><span>Statut</span><b><span class="tg pu">Nouveau prospect</span></b></div></div>` : ''); },
  hud: t => CHIP('people', 'Tes clients', GR.c) + STP(t, tFi + .05, 'FICHE CRÉÉE', 600, 1430, 'st-g', -6) });

/* 2 · FACTURES : impayées repérées, relance prête */
const tIp = wt('s2', 'impayées'), tRl = wt('s2', 'relance');
shot({ a: B(2), b: B(3), inn: 'whip', out: 'whip',
  cam: t => camAt([[B(2), Z(540, 760, 1.0, 860)], [tIp - .1, Z(620, 860, 1.3, 860)], [tRl - .35, Z(620, 860, 1.3, 860)], [tRl + .15, Z(540, 1150, 1.06, 1060)], [B(3), Z(540, 1160, 1.08, 1060)]], t),
  scene: t => { const r = P(t, tRl - .4, .4);
    return GHOST(-420, 380, 700, 1000, .3) + GHOST(800, 900, 700, 900, .25) + MW(t, 30, 360, 1020, 1200, 'factures', NT2(1, FACDB(P(t, tIp - .15, .3), P(t, tIp, .5)))) +
      (r > 0 ? `<div class="relc sweep" style="left:110px;top:${lerp(1600, 960, back(r)).toFixed(0)}px;width:860px;opacity:${cl(r * 3).toFixed(2)};${SW(t, tRl + .2)}"><div class="k">Relance prête · F-2026-115</div><h4>Studio Lumen : petit rappel</h4><p>Bonjour Sophie, la facture F-2026-115 (1 450 €) est arrivée à échéance le 5 décembre. Belle journée, Léa</p><div class="ft"><span class="bt">Envoyer</span><span class="tg gr">Brouillon</span></div></div>` : ''); },
  hud: t => CHIP('inbox', 'Tes factures', GR.r) + STP(t, tIp + .2, '2 EN RETARD', 640, 250, 'st-c', 7) });

/* 3 · CONTENUS : calendrier qui se remplit (travelling) */
const tRp3 = wt('s3', 'rempli');
shot({ a: B(3), b: B(4), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(3), Z(520, 820, 1.22, 880)], [B(3) + .25, Z(520, 820, 1.22, 880)], [tRp3 - .1, Z(1620, 860, 1.22, 900)], [B(4), Z(1100, 900, .8, 960)]], t),
  scene: t => GHOST(-600, 300, 600, 1200, .25) + MW(t, 30, 380, 2060, 1060, 'contenus', NT2(2, CALC(t, B(3) + .35, tRp3 - .2))),
  hud: t => CHIP('date', 'Tes contenus', GR.v) + STP(t, tRp3, 'REMPLI', 600, 1420, 'st-b', -6) });

/* 4 · RAPPORT : la page s'écrit, les chiffres comptent */
const tEc = wt('s4', 'écrit'), tCh = wt('s4', 'chiffré');
shot({ a: B(4), b: B(5), inn: 'zoom', out: 'cut',
  cam: t => camAt([[B(4), Z(540, 760, 1.04, 860)], [tEc - .1, Z(560, 800, 1.2, 820)], [B(5), Z(560, 820, 1.22, 830)]], t),
  scene: t => GHOST(780, 380, 700, 1000, .3) + MW(t, 30, 360, 1020, 1200, 'rapports', NT2(3, RAP(P(t, B(4) + .2, tCh - B(4) + .2) * 8, P(t, tEc - .25, .7)))),
  hud: t => CHIP('memo', 'Ton rapport', GR.g) });

/* 5 · TABLEAU DE BORD : grue, compteurs, barres */
const tTb5 = wt('s5', 'tableau');
shot({ a: B(5), b: B(6), inn: 'cut', out: 'zoom',
  cam: t => camAt([[B(5), Z(300, 720, 1.38, 760)], [B(5) + .7, Z(540, 720, 1.38, 760)], [tTb5, Z(540, 1000, 1.0, 980)], [B(6), Z(540, 1000, 1.02, 980)]], t),
  scene: t => GHOST(-420, 420, 700, 1000, .3) + MW(t, 30, 360, 1020, 1200, 'tableau-de-bord', NT2(4, DASH(t, P(t, B(5) + .5, .9), B(5) - .05, B(5) + .3, B(5) + .6), false)),
  hud: t => CHIP('chart', 'Tes chiffres', GR.b) });

/* 6 · « Et le mieux ? … tu remplis tout… depuis Claude » : les 5 fenêtres se rangent autour du « ? », Claude arrive et branche tout */
const tMx = wt('s6', 'mieux'), tAl = wt('s6', 'aller'), tRem = wt('s6', 'remplis'), tCl = wt('s6', 'Claude');
const CMDS = ['Ajoute Boulangerie Dufour au CRM', 'Repère les factures impayées', 'Planifie les contenus de janvier', 'Fais le rapport de la semaine'];
shot({ a: B(6), b: B(7), inn: 'zoom', out: 'cut',
  cam: t => camAt([[B(6), Z(540, 900, 1.0, 960)], [tRem, Z(540, 920, .96, 960)], [B(7), Z(540, 860, 1.06, 900)]], t),
  scene: t => { const c = P(t, tAl - .1, .5); const yC = 1160 + 760 * (1 - eo(c)); const n = P(t, tRem, tCl - tRem + .2) * 4;
    let h = `<div class="spot" style="opacity:.6"></div>` + ORBIT(t, 1.0, 300, 540, 620, true) + MYST(t, 250, 540, 620);
    if (c > 0) { h += `<div class="cable" style="left:531px;top:745px;height:${(Math.max(0, yC - 745) * eo(P(t, tRem, .35))).toFixed(0)}px"></div>`;
      for (let i = 0; i < 6; i++) { const u = ((t * 1.3 + i / 6) % 1); h += `<div class="puls" style="left:540px;top:${(yC - (yC - 715) * u).toFixed(0)}px;opacity:${(Math.sin(u * Math.PI) * cl(c * 2)).toFixed(2)}"></div>`; }
      h += `<div class="bw" style="left:60px;top:${yC.toFixed(0)}px;width:960px;height:420px"><div class="tabs">${DOTS}<div class="tab on"><img src="${L.claude}">Claude</div></div><div class="pg" style="padding:24px 30px">${CMDS.map((q, i) => i < n ? `<div class="uq" style="opacity:${cl((n - i) * 2).toFixed(2)};font-size:30px;margin-bottom:10px">${q} <span class="chk">✓</span></div>` : '').join('')}</div></div>`; }
    return h; },
  hud: t => (t < tAl + .1 ? TTL(`Et le <span class="mk">mieux ?</span>`, 170) : t < tCl - .1 ? TTL(`Sans même<br><span class="mk b">l'ouvrir.</span>`, 150) : TTL(`Tout se remplit<br><span class="mk">depuis Claude.</span>`, 150, 's')) });

/* 7 · RÉVÉLATION : le « ? » se retourne… Notion */
shot({ a: B(7), b: B(8), inn: 'cut', out: 'whip',
  cam: t => camAt([[B(7), Z(540, 900, 1.0, 920)], [tRev, Z(540, 900, 1.12, 920)], [B(8), Z(540, 900, 1.16, 920)]], t),
  scene: t => { const rv = P(t, tRev - .25, .4); const k = P(t, tRev, .4);
    const rings = [0, .25, .5].map(d => { const u = P(t, tRev + d, .9); return u > 0 && u < 1 ? `<div class="ring" style="left:${540 - 180 - 320 * u}px;top:${900 - 180 - 320 * u}px;width:${360 + 640 * u}px;height:${360 + 640 * u}px;opacity:${(1 - u).toFixed(2)}"></div>` : ''; }).join('');
    return `<div class="spot" style="opacity:${(.5 + .5 * k).toFixed(2)}"></div>` + rings + ORBIT(t, 1.05, 360, 540, 900, false) + MYST(t, lerp(300, 340, k), 540, 900, rv); },
  hud: t => t < tRev - .1 ? TTL(`Cet outil,<br><span class="mk b">c'est…</span>`, 170) : `<div class="ttl" style="top:1240px;font-size:150px;transform:scale(${lerp(1.25, 1, eo(P(t, tRev - .05, .3))).toFixed(3)})"><span class="mk">Notion.</span></div>` });

/* 8 · gratuit pour démarrer : étiquettes de prix */
const tGr = wt('s8', 'gratuit');
shot({ a: B(8), b: B(9), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(8), Z(540, 960, .96, 960)], [B(9), Z(540, 960, 1.0, 960)]], t),
  scene: t => { const sw = (t0, a) => { const u = t - t0; return u < 0 ? 0 : a * Math.exp(-u * 2.2) * Math.cos(u * 9); };
    const tag = (x, t0, hh, logos, note) => t < t0 - .05 ? '' : `<div class="ptag" style="left:${x}px;top:${640 + (1 - eo(P(t, t0 - .05, .3))) * -800}px;zoom:1.08;transform:rotate(${sw(t0, 18).toFixed(2)}deg)"><div class="str"></div><div class="lo">${logos}</div><h4>${hh}</h4><span class="fr">GRATUIT</span><small>${note}</small></div>`;
    return tag(50, B(8) + .1, 'Notion', `<img src="${L.notion}">`, 'offre Free, usage perso<br>(stockage, fichiers ≤ 5 Mo,<br>1 graphique)') + tag(530, tGr, 'Le connecteur', `<img src="${L.claude}"><img src="${L.notion}">`, 'inclus dans<br>Claude gratuit'); },
  hud: t => TTL(`Gratuit <span class="mk g">pour démarrer.</span>`, 190, 's') + `<div class="src" style="top:1500px">notion.com/pricing · claude.com/pricing · 17/12/2026</div>` });

/* 9 · CTA doré + boucle : retour à la question du début, cette fois avec la réponse */
shot({ a: B(9), b: TL.total + 1, inn: 'zoom',
  cam: t => camAt([[B(9), Z(540, 1060, 1.2, 1060)], [B(9) + 1.2, Z(540, 1060, .96, 1060)]], t),
  scene: t => `<div class="spot" style="opacity:.8"></div>` + ORBIT(t, 1.15, 330, 540, 1060) + MYST(t, 360, 540, 1060, 1),
  hud: t => TTL(`Un seul outil pour<br><span class="mk">toute ton entreprise.</span>`, 400) +
    `<div class="gold" style="top:1360px;--sh:${(20 + 70 * P(t, B(9) + .4, .8)).toFixed(0)}%;transform:scale(${pop(t, B(9) + .15, .4).toFixed(3)})">🔖 Enregistre-le</div>` });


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



window.EVENTS = []; const ev = (type, t, o = {}) => window.EVENTS.push(Object.assign({ type, t: +Math.max(0, t).toFixed(3) }, o));
(() => {
  ev('thump', .05, { amp: .5 }); ORB.forEach((o, i) => ev('pop', .15 + i * .1)); ev('riser', s0.start, { dur: s0.end - s0.start + .3 });
  ev('whoosh', B(1) - .2, { dur: .4, up: true });
  /* clients */ ev('whoosh', B(1) + .05, { dur: .35 }); ev('swipe', tMl + .1); ev('pop', tMl + .4); ev('pop', tFi - .3); ev('thunk', tFi + .05, { amp: .85 }); ev('ding', tFi + .25, { f: 1318 });
  /* factures */ ev('whoosh', B(2) - .1, { dur: .3 }); ev('beep', tIp - .1, { f: 520 }); ev('beep', tIp + .08, { f: 520 }); ev('thunk', tIp + .2, { amp: .85 }); ev('whoosh', tRl - .4, { dur: .35, up: true }); ev('ding', tRl + .15, { f: 1318 });
  /* contenus */ ev('whoosh', B(3) - .1, { dur: .3 }); EVS.forEach(e => ev('pop', B(3) + .35 + ((e[0] % 7) / 6) * (tRp3 - .2 - B(3) - .35) + (e[0] >= 7 ? .12 : 0))); ev('thunk', tRp3, { amp: .8 });
  /* rapport */ ev('whoosh', B(4) - .1, { dur: .3 }); for (let i = 0; i < 8; i++) ev('tick', B(4) + .2 + i * (tCh - B(4)) / 8, { f: 1700 + 80 * i }); ev('ticks', tEc - .25, { n: 14, dur: .7 }); ev('ding', tCh + .3, { f: 1568 });
  /* tableau de bord */ ev('ticks', B(5) - .05, { n: 18, dur: 1.2 }); ev('riser', B(5) + .4, { dur: .9 }); ev('ding', B(5) + .7, { f: 1175 }); ev('whoosh', tTb5 - .2, { dur: .3 });
  /* et le mieux */ ev('whoosh', B(6), { dur: .4 }); ORB.forEach((o, i) => ev('pop', B(6) + .1 + i * .08)); ev('whoosh', tRem - .2, { dur: .5, up: true }); ev('thunk', tRem + .3, { amp: .7 });
  CMDS.forEach((q, i) => { ev('tick', tRem + i * (tCl - tRem + .2) / 4, { f: 2400 }); ev('ding', tRem + i * (tCl - tRem + .2) / 4 + .15, { f: 1046 + 130 * i }); });
  /* révélation */ ev('riser', B(7), { dur: tRev - B(7) }); ev('whoosh', tRev - .25, { dur: .4 }); ev('thunk', tRev, { amp: 1, big: true }); ev('ding', tRev + .05, { f: 1568 }); ev('ding', tRev + .3, { f: 2093 });
  /* gratuit */ ev('whoosh', B(8) - .1, { dur: .3 }); ev('thunk', B(8) + .3, { amp: .8 }); ev('thunk', tGr + .2, { amp: .8 }); ev('ding', tGr + .45, { f: 1568 });
  /* CTA */ ev('whoosh', B(9) - .12, { dur: .4 }); ev('thump', B(9) + .05, { amp: .75, big: true }); ev('ding', B(9) + .35, { f: 1568 });
})();
window.__setTime(0);
