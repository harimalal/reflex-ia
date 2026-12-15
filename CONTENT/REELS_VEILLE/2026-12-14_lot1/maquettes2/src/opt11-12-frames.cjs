const L = require('./opt11-15-lib.cjs');
const { Y, INK, INK2, SAND, CURSOR, page, pillsCover, pillN, cap, logo, p3, win, check, ribbon, L21 } = L;

/* ================= OPTION 11 : lumière chaude sur crème, courbes en relief (n°25) ================= */
const DROP = 'M60 40 C 110 40, 120 60, 140 320 S 200 440, 260 450 L 880 470';
const SLOPE = 'M60 40 C 300 110, 600 300, 880 470';
const STEP = 'M60 40 C 250 70, 400 90, 450 110 L 500 400 C 600 430, 760 450, 880 460';
const HIGH = 'M60 40 C 300 60, 600 80, 880 110';
const RED = '#E5484D';
const ring = (cx, cy, r = 70) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${RED}" stroke-width="10"/><circle cx="${cx}" cy="${cy}" r="${r + 18}" fill="none" stroke="${RED}" stroke-width="3" opacity=".4"/>`;
const panel = (d, extra = '', head = 'Rétention · un reel') => `<div style="padding:30px 30px 0"><div class="lbl" style="margin:0 0 4px 12px">${head}</div>${ribbon(d, Y, '#B89B00', 900, 560, extra)}</div>`;
const title = (a, b, top = 250, size = 118) => `<div class="abs" style="left:56px;right:56px;top:${top}px;font-size:${size}px;font-weight:900;line-height:1;letter-spacing:-.02em;z-index:30">${a}<br><span class="hl">${b}</span></div>`;

const opt11 = [
  // 11.1 couverture
  page(`${pillsCover(25)}
  ${title('Swipé en', '3 secondes ?', 270, 148)}
  ${p3(panel(DROP, ring(150, 290)), 960, 660, 60, 800, 14, -16, 0)}
  <div class="abs card" style="left:690px;top:1080px;width:270px;height:470px;border-radius:50px;transform:rotateZ(9deg) rotateY(-12deg);z-index:20">
    <div style="margin:22px auto 0;width:90px;height:12px;border-radius:8px;background:${SAND}"></div>
    <div style="margin:60px 24px 0;height:150px;border-radius:24px;background:${SAND}"></div><div style="margin:24px 24px 0;height:150px;border-radius:24px;background:${SAND}"></div>
    <div class="abs" style="left:85px;top:300px;width:100px;height:100px;border-radius:50%;background:${Y};display:flex;align-items:center;justify-content:center;box-shadow:0 14px 26px rgba(40,30,20,.3)"><svg width="56" height="56" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
  ${[['1', 'Logo avant le hook', 80], ['2', 'Aucune question', 130], ['3', 'Réponse trop tôt', 180]].map(([n, t, dx], i) => `<div class="abs card2" style="left:${dx}px;top:${1500 + i * 96}px;padding:12px 26px 12px 14px;border-radius:50px;display:flex;align-items:center;gap:16px;font-size:36px;font-weight:800;z-index:30"><span style="width:52px;height:52px;border-radius:50%;background:${INK};color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px">${n}</span>${t}</div>`).join('')}`),

  // 11.2 hook ~1 s
  page(`${pillN(25)}
  <div class="abs serif" style="left:56px;top:250px;font-size:200px;line-height:.9;z-index:30"><span class="hl">Mille</span><br>vues…</div>
  ${p3(panel(DROP, ring(150, 290, 80) + `<text x="215" y="200" fill="${RED}" font-size="40" font-weight="900" font-family="Inter">0:03 → 0:05</text>`), 1000, 700, 40, 700, 12, -12, 0)}
  <div class="abs" style="left:560px;top:1380px;transform:rotate(-9deg);z-index:35"><span class="stamp" style="color:${RED};border-color:${RED}">SWIPE</span></div>
  ${cap('Mes reels font <b>mille vues</b>…')}`),

  // 11.3 erreur 1
  page(`${pillN(25)}
  ${title('Erreur 1 :', 'le logo d’abord', 250, 112)}
  <div class="abs" style="filter:blur(3px);opacity:.9">${p3(panel(DROP), 900, 620, -60, 700, 14, 18, 0)}</div>
  <div class="abs card" style="left:330px;top:880px;width:430px;height:720px;border-radius:54px;transform:rotateZ(3deg);z-index:20">
    <div style="margin:26px auto 0;width:100px;height:12px;border-radius:8px;background:${SAND}"></div>
    <div class="abs" style="left:115px;top:210px;width:200px;height:200px;border-radius:50px;background:${INK};display:flex;align-items:center;justify-content:center;box-shadow:0 22px 40px rgba(40,30,20,.35)"><svg width="110" height="110" viewBox="0 0 24 24"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="${Y}"/></svg></div>
    <div class="abs" style="left:0;right:0;top:450px;text-align:center;font-size:44px;font-weight:900;letter-spacing:.08em">LOGO</div>
    <div class="abs" style="left:130px;top:560px;background:${Y};border-radius:40px;padding:10px 34px;font-size:56px;font-weight:900;box-shadow:0 12px 24px rgba(40,30,20,.25)">0:03</div></div>
  <div class="abs" style="left:300px;top:1390px;transform:rotate(-8deg);z-index:35;width:760px"><span class="stamp" style="font-size:54px">3 SECONDES VIDES</span></div>
  ${cap('il ne se <b>passe</b> rien.')}`),

  // 11.4 erreur 2
  page(`${pillN(25)}
  ${title('Erreur 2 :', 'aucune question', 250, 112)}
  <div class="abs card" style="left:70px;top:610px;width:760px;height:300px;transform:rotateZ(-4deg) rotateX(6deg);z-index:20;padding:44px 50px;font-size:60px;font-weight:800;line-height:1.15"><span class="serif" style="font-weight:700">« Aujourd’hui, je vais te parler de… »</span></div>
  <div class="abs" style="left:720px;top:520px;width:250px;height:250px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(40,30,20,.1),0 30px 60px rgba(40,30,20,.3);z-index:25;display:flex;align-items:center;justify-content:center"><span class="serif" style="font-size:210px;color:${INK}">?</span>
    <div class="abs" style="left:20px;right:20px;top:112px;height:14px;background:${RED};border-radius:8px;transform:rotate(-40deg)"></div></div>
  ${p3(panel(SLOPE), 960, 640, 60, 930, 14, -14, 0)}
  ${cap('ma première <b>phrase</b> ne posait aucune question')}`),

  // 11.5 erreur 3
  page(`${pillN(25)}
  ${title('Erreur 3 :', 'réponse au milieu', 250, 112)}
  ${p3(`<div style="position:relative">${panel(STEP, ring(480, 250, 82))}<div class="abs" style="left:300px;top:150px;background:${Y};border-radius:18px;padding:8px 26px;font-size:42px;font-weight:900;transform:rotate(-6deg);box-shadow:0 12px 22px rgba(40,30,20,.28)">Réponse</div></div>`, 1000, 700, 40, 700, 12, 12, 0)}
  <div class="abs" style="left:300px;top:1400px;transform:rotate(-6deg);z-index:35"><span class="stamp" style="font-size:44px">PLUS DE RAISON DE RESTER</span></div>
  ${cap('plus <b>aucune</b> raison de rester.')}`),

  // 11.6 fin / CTA
  page(`${pillN(25)}
  ${title('Le hook dès', 'la 1re seconde', 250, 112)}
  ${p3(`<div style="position:relative">${panel(HIGH, '', 'Rétention · le prochain reel')}<div class="abs" style="left:60px;top:70px;background:${INK};color:${Y};border-radius:18px;padding:6px 24px;font-size:40px;font-weight:900;transform:rotate(-5deg);box-shadow:0 12px 22px rgba(40,30,20,.3)">Hook</div><div class="abs" style="right:30px;top:80px">${check(84)}</div></div>`, 1000, 700, 40, 700, 12, -12, 0)}
  <div class="abs card2" style="left:240px;top:1400px;width:600px;height:130px;border-radius:70px;background:${INK};color:#fff;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:900;gap:16px;z-index:30">Abonné <span style="color:${Y}">✓</span></div>
  ${CURSOR(700, 1450, 1.4)}
  ${cap('la <b>courbe</b> du prochain.')}`),
];

/* ================= OPTION 12 : canevas de workflow en couches 3D (n°21) ================= */
const NODES = [
  ['metricool', 'Metricool', 'Tes posts', 315, 480],
  ['brevo', 'Brevo', 'Ta newsletter', 800, 200],
  ['calendly', 'Calendly', 'Tes rendez-vous', 1285, 480],
  ['hubspot', 'HubSpot', 'Tes clients', 1285, 1040],
  ['googleforms', 'Google Forms', 'Tes formulaires', 800, 1320],
  ['googlesheets', 'Google Sheets', 'Tes chiffres', 315, 1040],
];
const HUB = [800, 760];
const SMALL = [[90, 160], [520, 90], [1100, 90], [1500, 220], [1520, 760], [1460, 1320], [1080, 1450], [520, 1450], [120, 1350], [60, 700], [600, 620], [1010, 640], [640, 930], [980, 900], [180, 330], [1400, 610]];

function world(o = {}) {
  const { S = .6, RX = 36, RZ = -5, cy = 1000, fx = 800, fy = 760, focus = null, ticks = false, glowAll = false } = o;
  const lines = NODES.map(([, , , x, y]) => `<line x1="${HUB[0]}" y1="${HUB[1]}" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><line x1="${HUB[0]}" y1="${HUB[1]}" x2="${x}" y2="${y}" stroke="${Y}" stroke-width="9" stroke-linecap="round"/>`).join('');
  const dots = NODES.map(([, , , x, y], i) => [.3, .55, .8].map(t => `<circle cx="${HUB[0] + (x - HUB[0]) * t}" cy="${HUB[1] + (y - HUB[1]) * t}" r="12" fill="#fff" stroke="${INK}" stroke-width="5"/>`).join('')).join('');
  const thin = SMALL.map(([x, y], i) => { const t = NODES[i % 6]; return `<line x1="${x}" y1="${y}" x2="${t[3]}" y2="${t[4]}" stroke="#DCD2C1" stroke-width="3"/>`; }).join('');
  const smalls = SMALL.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${16 + (i % 3) * 8}" fill="#fff" stroke="#DCD2C1" stroke-width="4"/>`).join('');
  const board = `<svg class="abs" style="left:0;top:0" width="1600" height="1520" viewBox="0 0 1600 1520"><defs><pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#EFE6D6" stroke-width="3"/></pattern></defs>
    <rect x="10" y="10" width="1580" height="1500" rx="90" fill="#FFFDF8" stroke="#E6DCCB" stroke-width="6"/><rect x="10" y="10" width="1580" height="1500" rx="90" fill="url(#g)"/>${thin}${smalls}${lines}${dots}</svg>`;
  const nodes = NODES.map(([k, n, r, x, y]) => {
    const dim = focus && focus !== k;
    const sty = dim ? 'filter:blur(5px);opacity:.5;' : '';
    return `<div class="abs" style="left:${x - 135}px;top:${y - 140}px;width:270px;height:280px;${sty}transform:translateZ(${dim ? 10 : 70}px)">
      <div class="abs" style="left:20px;right:20px;bottom:-30px;height:50px;border-radius:50%;background:rgba(40,30,20,.28);filter:blur(16px)"></div>
      <div class="card" style="position:absolute;inset:0;border-radius:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">
        <img src="${L21(k)}" style="width:150px;height:150px;object-fit:contain"><div style="font-size:38px;font-weight:900">${n}</div><div class="lbl" style="font-size:24px">${r}</div></div>
      ${ticks ? `<div class="abs" style="right:-22px;top:-22px">${check(76)}</div>` : ''}</div>`;
  }).join('');
  const hub = `<div class="abs" style="left:${HUB[0] - 190}px;top:${HUB[1] - 190}px;width:380px;height:380px;transform:translateZ(110px)">
    <div class="abs" style="inset:-50px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,230,0,.55),rgba(255,230,0,0))"></div>
    <div class="abs" style="left:30px;right:30px;bottom:-40px;height:60px;border-radius:50%;background:rgba(40,30,20,.3);filter:blur(20px)"></div>
    <div class="card" style="position:absolute;inset:0;border-radius:100px;display:flex;align-items:center;justify-content:center;border:10px solid ${Y}"><img src="${L21('claude')}" style="width:230px;height:230px;object-fit:contain"></div></div>`;
  return `<div class="abs" style="inset:0;clip-path:inset(500px 0 0 0)"><div class="abs" style="left:540px;top:${cy}px;width:0;height:0;perspective:2600px"><div class="abs" style="left:-800px;top:-760px;width:1600px;height:1520px;transform-style:preserve-3d;transform-origin:800px 760px;transform:scale(${S}) rotateX(${RX}deg) rotateZ(${RZ}deg) translate(${800 - fx}px,${760 - fy}px)">${board}${nodes}${hub}</div></div></div>`;
}
const fixedTitle = `<div class="abs" style="left:0;right:0;top:250px;text-align:center;font-size:92px;font-weight:900;line-height:1;letter-spacing:-.02em;z-index:30">NE RÉINVENTE PAS<br><span class="hl">LA ROUE</span></div>`;

const wk = (d, items) => `<div style="padding:34px 34px 0;display:flex;gap:14px">${d.map((day, i) => `<div style="flex:1"><div class="lbl" style="font-size:24px;text-align:center">${day}</div>${items[i].map(t => `<div style="margin-top:14px;height:${t}px;border-radius:18px;background:${t > 80 ? '#F5EFE5' : SAND};border:3px solid #E6DCCB"></div>`).join('')}</div>`).join('')}</div>`;
const resMetricool = p3(`<div style="padding:34px 40px 0;display:flex;align-items:center;gap:20px"><img src="${L21('metricool')}" style="width:80px;height:80px"><div style="font-size:50px;font-weight:900">Planning de la semaine</div></div>${wk(['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], [[110, 70], [70], [110, 110], [70], [110, 70], [70], [110]])}`, 900, 600, 90, 900, 8, -9, 0);
const resBrevo = p3(`<div style="padding:34px 40px"><div style="display:flex;align-items:center;gap:20px"><img src="${L21('brevo')}" style="width:80px;height:80px"><div style="font-size:50px;font-weight:900">Nouvelle campagne</div></div>
  <div class="lbl" style="margin-top:36px">Objet</div><div style="margin-top:8px;font-size:50px;font-weight:800;border-bottom:4px solid ${Y};padding-bottom:12px"><span class="serif">La newsletter de la semaine</span><span class="typing"></span></div>
  ${[100, 92, 96, 60].map(w => `<div style="margin-top:24px;height:22px;width:${w}%;border-radius:12px;background:${SAND}"></div>`).join('')}
  <div style="margin-top:36px;display:inline-block;background:${Y};border-radius:60px;padding:18px 54px;font-size:46px;font-weight:900;box-shadow:0 14px 26px rgba(40,30,20,.25)">Envoyer</div></div>`, 900, 600, 90, 900, 8, -9, 0);
const resSheets = p3(`<div style="padding:34px 40px"><div style="display:flex;align-items:center;gap:20px"><img src="${L21('googlesheets')}" style="width:80px;height:80px"><div style="font-size:50px;font-weight:900">Tes chiffres, à jour</div></div>
  <div style="margin-top:30px;display:grid;grid-template-columns:2fr 1.3fr 1.3fr 90px;gap:12px"><div class="lbl">Nom</div><div class="lbl">Statut</div><div class="lbl">Étape</div><div></div>
  ${[0, 1, 2, 3].map(r => `<div style="height:34px;border-radius:12px;background:${SAND};width:${[90, 70, 80, 60][r]}%"></div><div style="height:34px;border-radius:12px;background:${r === 1 ? Y : SAND};width:75%"></div><div style="height:34px;border-radius:12px;background:${SAND};width:85%"></div><div>${r < 3 ? check(40) : ''}</div>`).join('')}</div></div>`, 900, 600, 90, 900, 8, -9, 0);

const opt12 = [
  // 12.1 couverture : le système entier (complexité)
  page(`${pillsCover(21)}${fixedTitle}${world({ S: .80, RX: 34, RZ: -5, cy: 1090, ticks: false })}
  <div class="abs lbl" style="left:0;right:0;top:1740px;text-align:center;z-index:30">Claude + tes outils</div>`),
  // 12.2 hook
  page(`${pillN(21)}${fixedTitle}${world({ S: .84, RX: 30, RZ: -3, cy: 1090 })}${cap('Aujourd’hui, tout le monde se croit <b>développeur</b>.')}`),
  // 12.3 zoom Metricool
  page(`${pillN(21)}${fixedTitle}${world({ S: 1.5, RX: 26, RZ: -3, cy: 800, fx: 315, fy: 480, focus: 'metricool' })}${resMetricool}
  <div class="abs" style="left:760px;top:1420px;transform:rotate(7deg);z-index:36;background:${Y};border-radius:26px;padding:14px 40px;font-size:48px;font-weight:900;box-shadow:0 18px 34px rgba(40,30,20,.3)">Publier</div>${CURSOR(985, 1500, 1.3)}${cap('Tes posts ? <b>Metricool</b>.')}`),
  // 12.4 zoom Brevo
  page(`${pillN(21)}${fixedTitle}${world({ S: 1.5, RX: 26, RZ: -3, cy: 820, fx: 800, fy: 200, focus: 'brevo' })}${resBrevo}${CURSOR(760, 1270, 1.3)}${cap('Ta newsletter ? <b>Brevo</b>.')}`),
  // 12.5 zoom Sheets
  page(`${pillN(21)}${fixedTitle}${world({ S: 1.5, RX: 26, RZ: -3, cy: 820, fx: 315, fy: 1040, focus: 'googlesheets' })}${resSheets}${cap('Tes chiffres ? <b>Google Sheets</b>.')}`),
  // 12.6 dézoom final + CTA
  page(`${pillN(21)}${fixedTitle}${world({ S: .78, RX: 32, RZ: -4, cy: 1010, ticks: true })}
  <div class="abs card2" style="left:80px;top:1500px;width:920px;height:120px;border-radius:70px;display:flex;align-items:center;padding:0 40px;font-size:50px;font-weight:800;z-index:30;gap:12px"><span class="lbl" style="font-size:28px">Commente</span> <span class="serif" style="font-size:56px">« outils »</span><span class="typing"></span><span style="margin-left:auto;background:${Y};border-radius:50px;padding:12px 40px;font-size:42px;font-weight:900">Publier</span></div>${CURSOR(960, 1560, 1.3)}
  ${cap('Claude, c’est ton <b>chef d’orchestre</b>.')}`),
];

module.exports = { opt11, opt12 };
