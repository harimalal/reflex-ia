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
  cam: t => camAt([[B(4), Z(540, 640, 1.5, 760)], [tEnt, Z(540, 900, 1.02, 940)], [tCla4, Z(540, 960, 1.0, 960)], [B(5), Z(540, 1000, 1.08, 980)]], t),
  scene: t => { const k = P(t, tCla4 - .1, .5);
    return GHOST(-380, 520, 700, 900, .35) + GHOST(760, 300, 700, 900, .3) +
      BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova', NT2(-1, HOME(t))) +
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
  cam: t => camAt([[B(5), Z(540, 760, 1.12, 820)], [tSend5 - .1, Z(540, 1020, 1.1, 1000)], [tSend5 + .45, Z(540, 760, 1.02, 860)], [tFic - .2, Z(560, 1180, 1.18, 1060)], [B(6), Z(560, 1200, 1.22, 1060)]], t),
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
  cam: t => camAt([[B(6), Z(540, 760, 1.0, 860)], [tImp - .2, Z(600, 820, 1.08, 880)], [tImp + .3, Z(620, 860, 1.32, 860)], [tRel - .4, Z(620, 860, 1.32, 860)], [tRel + .1, Z(540, 1150, 1.12, 1060)], [B(7), Z(540, 1170, 1.14, 1060)]], t),
  scene: t => { const r = P(t, tRel - .45, .45);
    return GHOST(-420, 380, 700, 1000, .3) + GHOST(800, 900, 700, 900, .25) + BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova/factures', NT2(1, FACDB(t))) +
      (r > 0 ? `<div class="relc sweep" style="left:80px;top:${lerp(1600, 960, back(r)).toFixed(0)}px;width:920px;opacity:${cl(r * 3).toFixed(2)};${SW(t, tRel + .2, .7)}"><div class="k">Relance prête · F-2026-115</div><h4>Studio Lumen : petit rappel</h4><p>Bonjour Sophie, la facture F-2026-115 (1 450 €) est arrivée à échéance le 5 décembre. Je te la renvoie en pièce jointe. Belle journée, Léa</p><div class="ft"><span class="bt">Envoyer</span><span class="tg gr">Brouillon</span></div></div>` : ''); },
  hud: t => `<div class="blk2" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px;background:#fff"><b style="width:66px;height:66px;font-size:34px;background:linear-gradient(150deg,#F7A9A0,#E5484D)">${EM('inbox')}</b>Tes factures</div>` +
    (t > tFac && t < tImp + .1 ? `<div class="cmdchip" style="top:1430px;opacity:${P(t, tFac, .15)}"><img src="${L.claude}">${TYPE('Quelles factures sont impayées ?', t, tFac + .05, tImp - .25)}<span class="caret"></span></div>` : '') +
    STP(t, tImp + .25, '2 EN RETARD', 640, 250, 'st-c', 7) });

/* s7 · CONTENUS : le calendrier du mois se remplit (travelling latéral) */
const tCont = wt('s7', 'contenus'), tCal7 = wt('s7', 'calendrier'), tRemp = wt('s7', 'rempli');
const EVS = [[0, 'Post LinkedIn', '#D3E5EF'], [1, 'Newsletter', '#FADEC9'], [2, 'Reel Instagram', '#F5E0E9'], [3, 'Article blog', '#DBEDDB'], [4, 'Étude de cas', '#E8DEEE'], [7, 'Post LinkedIn', '#D3E5EF'], [8, 'Reel Instagram', '#F5E0E9'], [9, 'Newsletter', '#FADEC9'], [10, 'Article blog', '#DBEDDB'], [11, 'Témoignage client', '#E8DEEE'], [12, 'Post LinkedIn', '#D3E5EF']];
const CALC = (t) => `<h1>${EM('date')} Contenus · janvier</h1><div class="vw"><span>Tableau</span><span class="on">Calendrier</span></div><div class="calx">${['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'].map(d => `<div class="h">${d}</div>`).join('')}${Array.from({ length: 14 }, (_, i) => {
  const ev = EVS.filter(e => e[0] === i); const idx = EVS.findIndex(e => e[0] === i);
  return `<div>${i + 4}${ev.map(e => { const u = P(t, tCal7 - .3 + idx * .14, .35); return u > 0 ? `<span class="ev" style="background:${e[2]};opacity:${cl(u * 3).toFixed(2)};transform:translateY(${((1 - back(u)) * -160).toFixed(0)}px) rotate(${((1 - eo(u)) * -6).toFixed(1)}deg)">${e[1]}</span>` : ''; }).join('')}</div>`; }).join('')}</div>`;
shot({ a: B(7), b: B(8), inn: 'whip', out: 'zoom',
  cam: t => camAt([[B(7), Z(560, 860, 1.12, 900)], [tRemp - .2, Z(1560, 900, 1.12, 920)], [B(8), Z(1060, 920, .62, 960)]], t),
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
  cam: t => camAt([[B(8), Z(540, 760, 1.04, 860)], [tChi - .2, Z(540, 800, 1.34, 820)], [tChi + .5, Z(540, 800, 1.34, 820)], [B(9), Z(540, 1060, 1.06, 1000)]], t),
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
  cam: t => camAt([[B(9), Z(540, 1000, .98, 980)], [tCA - .15, Z(225, 720, 1.55, 760)], [tIm9 - .15, Z(540, 720, 1.55, 760)], [tMar - .15, Z(855, 720, 1.55, 760)], [tMar + .45, Z(855, 720, 1.55, 760)], [B(11), Z(540, 1000, 1.0, 980)]], t),
  scene: t => GHOST(-420, 420, 700, 1000, .3) + BW(30, 360, 1020, 1200, 'n', 'notion.so/atelier-nova/tableau-de-bord', NT2(4, DASH(t), false)),
  hud: t => `<div class="blk2" style="left:50%;transform:translateX(-50%);top:70px;font-size:40px;padding:12px 34px 12px 12px;background:#fff"><b style="width:66px;height:66px;font-size:34px;background:linear-gradient(150deg,#8FB6F7,#6E8FF0)">${EM('chart')}</b>Ton tableau de bord</div>` +
    `<div class="src" style="top:1540px;opacity:${P(t, B(9) + .3, .3)}">Graphiques Notion · offre gratuite : 1 graphique (notion.com/help/charts)</div>` });

/* s11 · « Un seul endroit. Toute ton entreprise. Gratuit pour démarrer. » — bento qui converge vers Notion, puis étiquettes de prix */
const tSeulE = wt('s11', 'seul'), tToute = wt('s11', 'Toute'), tGrat = wt('s11', 'Gratuit');
const MINIS = [[0, 'Clients', t => CRMDB(1e9)], [1, 'Factures', t => FACDB(1e9)], [2, 'Contenus', t => CALC(1e9)], [3, 'Rapport', t => RAP(1e9)], [4, 'Tableau de bord', t => DASH(1e9)]];
const MPOS = [[40, 330], [384, 330], [728, 330], [212, 760], [556, 760]];
shot({ a: B(11), b: B(10), inn: 'zoom', out: 'zoom',
  cam: t => camAt([[B(11), Z(540, 900, 1.12, 960)], [tGrat - .2, Z(540, 940, 1.0, 960)], [B(10), Z(540, 960, 1.02, 960)]], t),
  scene: t => { const g = P(t, tGrat - .15, .3); const sw = (t0, a) => { const u = t - t0; return u < 0 ? 0 : a * Math.exp(-u * 2.2) * Math.cos(u * 9); };
    let h = `<div style="filter:blur(${(14 * g).toFixed(1)}px);opacity:${(1 - .6 * g).toFixed(2)}">`;
    MINIS.forEach(([on, n, f], i) => { const u = P(t, B(11) + .05 + i * .1, .45); const [x, y] = MPOS[i]; const sc = .3;
      h += `<div class="mini" style="left:${lerp(x + (i % 2 ? 700 : -700), x, eo(u)).toFixed(0)}px;top:${y}px;transform:scale(${sc}) rotate(${((1 - eo(u)) * (i % 2 ? 8 : -8)).toFixed(1)}deg);opacity:${cl(u * 2).toFixed(2)}">${BW(0, 0, 1020, 1200, 'n', 'notion.so/atelier-nova', NT2(on, f(t), on !== 4))}</div>`;
      if (u > .8) h += `<div class="lab" style="left:${x + 153}px;top:${y + 370}px">${n}</div>`; });
    const c = P(t, tToute - .2, .4);
    h += [[193, 690], [537, 690], [881, 690], [365, 1120], [709, 1120]].map(([x, y], i) => c > 0 ? `<div style="position:absolute;left:${x}px;top:${y}px;width:6px;height:${(Math.hypot(540 - x, 1300 - y) * eo(c)).toFixed(0)}px;background:linear-gradient(180deg,#F6B49B,#9EBBF5);border-radius:3px;transform-origin:3px 0;transform:rotate(${(Math.atan2(540 - x, 1300 - y) * -180 / Math.PI).toFixed(1)}deg);opacity:.85"></div>` : '').join('');
    h += c > 0 ? `<div class="lt" style="left:${540 - 110}px;top:${1300 - 110}px;width:220px;height:220px;transform:scale(${back(c).toFixed(3)});box-shadow:0 0 0 16px rgba(255,255,255,.8),0 0 120px 40px rgba(255,190,150,.85),0 40px 60px -20px rgba(80,40,30,.5);z-index:9"><img src="${L.notion}"></div>` : '';
    h += `</div>`;
    const tag = (x, t0, hh, logos, note) => t < t0 - .05 ? '' : `<div class="ptag" style="left:${x}px;top:${560 + (1 - eo(P(t, t0 - .05, .3))) * -800}px;zoom:1.08;transform:rotate(${sw(t0, 18).toFixed(2)}deg)"><div class="str"></div><div class="lo">${logos}</div><h4>${hh}</h4><span class="fr">GRATUIT</span><small>${note}</small></div>`;
    return h + tag(50, tGrat - .05, 'Notion', `<img src="${L.notion}">`, 'offre Free, usage perso<br>(stockage, fichiers ≤ 5 Mo,<br>1 graphique)') +
      tag(530, tGrat + .25, 'Le connecteur', `<img src="${L.claude}"><img src="${L.notion}">`, 'inclus dans<br>Claude gratuit'); },
  hud: t => (t < tToute - .1 ? TTL(`Un seul <span class="mk">endroit.</span>`, 150) : t < tGrat - .15 ? TTL(`Toute ton <span class="mk b">entreprise.</span>`, 150) : TTL(`Gratuit <span class="mk g">pour démarrer.</span>`, 150, 's')) +
    (t > tGrat ? `<div class="src" style="top:1500px">notion.com/pricing · claude.com/pricing · 17/12/2026</div>` : '') });

