// Planches d'options de DA 1 à 5 (images fixes). Usage : node opt01-05-gen.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const C = '/home/user/reflex-ia/CONTENT/';
const OUT = path.resolve(__dirname, '..');
const f = p => 'file://' + C + p;
const L21 = n => f('2026-12-11_reel-orchestrer-pas-reinventer/assets/logos/' + n + '.png');
const L13 = n => f('2026-12-10_reel-match-ia-novembre-v7/assets/logos/' + n + '.png');
const L20 = n => f('2026-12-11_reel-claude-10-usages-v7b/assets/logos/' + n + '.png');
const SH20 = n => f('2026-12-11_reel-claude-10-usages-v7b/assets/shots/' + n + '.jpg');
const S5 = n => f('2026-12-14_reel-carrousels-v7/assets/slides/c5-' + String(n).padStart(2, '0') + '.jpg');
const Y = '#FFE600';

const CURSOR = (x, y, s = 1) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${44 * s}px;height:${66 * s}px;image-rendering:pixelated;filter:drop-shadow(0 0 14px rgba(255,230,0,.6))" viewBox="0 0 11 16" shape-rendering="crispEdges"><path d="M0 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H7v1h1v1h1v2H7v-1H6v-1H5v-1H4v1H3v1H2v1H0z" fill="#111"/><path d="M1 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v1h1v1h1v1H7v-1H6v-1H5v-1H3v1H2v1H1z" fill="${Y}"/></svg>`;

const BASE = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Inter,sans-serif;color:#F4F3EE;background:#0E0F13;position:relative}
.serif{font-family:Caladea,'DejaVu Serif',serif;font-style:italic;font-weight:700;letter-spacing:-.01em}
.abs{position:absolute}.y{color:${Y}}.dim{color:rgba(244,243,238,.35)}
.lbl{font-size:24px;letter-spacing:.14em;text-transform:uppercase;color:#8B8E99;font-weight:600}
.vign{position:absolute;inset:0;background:radial-gradient(1200px 1500px at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%);pointer-events:none}
.sub{position:absolute;left:0;right:0;bottom:250px;text-align:center}
.sub span{display:inline-block;background:rgba(10,11,14,.85);border:1px solid #2C2F3A;padding:14px 26px;border-radius:18px;font-size:44px;font-weight:700}
.pill{position:absolute;top:150px;left:50%;transform:translateX(-50%);display:flex;gap:14px}
.pill b{background:#F4F3EE;color:#0E0F13;border-radius:40px;padding:12px 26px;font-size:30px;font-weight:800;letter-spacing:.02em}
.pill b.n{background:${Y}}`;

function page(body, extra = '', bg = '#0E0F13') {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}${extra}body{background:${bg}}</style></head><body>${body}</body></html>`;
}
function words(txt, cur) { // mot à mot : mot dit en jaune, à venir atténués
  return txt.split(' ').map((w, i) => `<span style="color:${i < cur ? '#F4F3EE' : i === cur ? Y : 'rgba(244,243,238,.3)'}">${w}</span>`).join(' ');
}

/* ---------- OPTION 1 : noir + néon jaune + lumière (n°25) ---------- */
function curve(d, w = 900, h = 560, glow = true, extra = '') {
  return `<svg width="${w}" height="${h}" viewBox="0 0 900 560" style="overflow:visible">
  <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Y}" stop-opacity=".35"/><stop offset="1" stop-color="${Y}" stop-opacity="0"/></linearGradient>
  <filter id="gl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  ${[0, 1, 2].map(i => `<line x1="60" x2="880" y1="${40 + i * 230}" y2="${40 + i * 230}" stroke="#2C2F3A" stroke-dasharray="6 10"/>`).join('')}
  <text x="0" y="48" fill="#8B8E99" font-size="24" font-family="Inter">100 %</text><text x="12" y="278" fill="#8B8E99" font-size="24" font-family="Inter">50 %</text><text x="34" y="508" fill="#8B8E99" font-size="24" font-family="Inter">0</text>
  <path d="${d} L880 500 L60 500 Z" fill="url(#fl)"/>
  <path d="${d}" fill="none" stroke="${Y}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" ${glow ? 'filter="url(#gl)"' : ''}/>
  <text x="60" y="545" fill="#8B8E99" font-size="24" font-family="Inter">0:00</text><text x="820" y="545" fill="#8B8E99" font-size="24" font-family="Inter">0:35</text>${extra}</svg>`;
}
const DROP = 'M60 40 C 110 40, 120 60, 140 320 S 200 440, 260 450 L 880 470';
const SLOPE = 'M60 40 C 300 110, 600 300, 880 470';
const STEP = 'M60 40 C 250 70, 400 90, 450 110 L 500 400 C 600 430, 760 450, 880 460';
const HIGH = 'M60 40 C 300 60, 600 80, 880 110';
const BEAM = `<div class="abs" style="left:-200px;top:-300px;width:1500px;height:1300px;background:radial-gradient(closest-side,rgba(255,230,0,.16),rgba(255,230,0,0));"></div>`;
const opt1 = [
  page(`${BEAM}<div class="pill"><b>REFLEX · IA</b><b class="n">N°25</b></div>
   <div class="abs" style="top:300px;left:0;right:0;text-align:center;font-size:150px;font-weight:900;line-height:.95;letter-spacing:-.04em">Swipé en<br><span class="y" style="text-shadow:0 0 40px rgba(255,230,0,.8)">3 secondes&nbsp;?</span></div>
   <div class="abs" style="left:90px;top:760px">${curve(DROP)}</div>
   <div class="abs lbl" style="left:0;right:0;top:1420px;text-align:center">Ce que mes courbes m'ont appris</div><div class="vign"></div>`),
  page(`${BEAM}<div class="abs" style="top:230px;left:80px;right:80px;font-size:76px;font-weight:800;line-height:1.1;letter-spacing:-.02em">${words('Mes reels font mille vues… et presque personne ne passe la cinquième seconde.', 6)}</div>
   <div class="abs" style="left:-60px;top:600px;transform:scale(1.5);transform-origin:0 0">${curve(DROP, 900, 560, true, `<circle cx="150" cy="300" r="46" fill="none" stroke="${Y}" stroke-width="5"/><text x="210" y="300" fill="${Y}" font-size="30" font-weight="800" font-family="Inter">SWIPE</text>`)}</div><div class="vign"></div>`),
  page(`<div class="abs" style="left:70px;top:200px;font-size:420px;font-weight:900;line-height:.8;color:transparent;-webkit-text-stroke:4px ${Y};text-shadow:0 0 60px rgba(255,230,0,.45)">1</div>
   <div class="abs" style="left:330px;top:250px;font-size:80px;font-weight:800;line-height:1.05">Logo<br><span class="y">avant</span> le hook</div>
   <div class="abs" style="left:90px;top:720px">${curve(DROP)}</div>
   <div class="abs" style="left:110px;top:760px;width:180px;height:130px;border:3px solid #FF5A4E;border-radius:20px;display:grid;place-items:center;font-size:30px;font-weight:800;color:#FF5A4E;background:rgba(255,90,78,.1)">LOGO</div>
   <div class="sub"><span>Trois secondes où il ne se passe <span class="y" style="padding:0;background:none;border:0">rien</span>.</span></div><div class="vign"></div>`),
  page(`<div class="abs" style="left:70px;top:200px;font-size:420px;font-weight:900;line-height:.8;color:transparent;-webkit-text-stroke:4px ${Y};text-shadow:0 0 60px rgba(255,230,0,.45)">2</div>
   <div class="abs" style="left:330px;top:250px;font-size:80px;font-weight:800;line-height:1.05">Aucune<br><span class="y">question</span></div>
   <div class="abs" style="left:90px;top:720px">${curve(SLOPE)}</div>
   <div class="abs" style="left:150px;top:1300px;font-size:38px;color:#8B8E99;font-style:italic">« Aujourd'hui, je vais te parler de… »</div>
   <div class="sub"><span>Rien à attendre.</span></div><div class="vign"></div>`),
  page(`<div class="abs" style="left:70px;top:200px;font-size:420px;font-weight:900;line-height:.8;color:transparent;-webkit-text-stroke:4px ${Y};text-shadow:0 0 60px rgba(255,230,0,.45)">3</div>
   <div class="abs" style="left:330px;top:250px;font-size:80px;font-weight:800;line-height:1.05">Réponse<br>au <span class="y">milieu</span></div>
   <div class="abs" style="left:90px;top:720px">${curve(STEP, 900, 560, true, `<circle cx="475" cy="250" r="56" fill="none" stroke="#FF5A4E" stroke-width="5"/>`)}</div>
   <div class="sub"><span>Après, plus aucune raison de rester.</span></div><div class="vign"></div>`),
  page(`${BEAM}<div class="abs" style="top:250px;left:0;right:0;text-align:center;font-size:96px;font-weight:900;line-height:1">Le hook dès la<br><span class="y" style="text-shadow:0 0 40px rgba(255,230,0,.7)">1<sup style="font-size:.5em">re</sup> seconde</span></div>
   <div class="abs" style="left:90px;top:600px">${curve(HIGH)}</div>
   <div class="abs" style="left:250px;top:1280px;width:580px;height:120px;border-radius:70px;background:${Y};color:#0E0F13;font-size:50px;font-weight:900;display:grid;place-items:center;box-shadow:0 0 80px rgba(255,230,0,.55)">S'abonner</div>
   ${CURSOR(700, 1350, 1.6)}<div class="sub"><span>Je te montre la courbe du prochain.</span></div><div class="vign"></div>`),
];

/* ---------- OPTION 2 : plan-séquence canevas de workflow (n°21) ---------- */
const NODES = [
  ['metricool', 'Tes posts', 'Metricool', 520, 360], ['brevo', 'Ta newsletter', 'Brevo', 1580, 420],
  ['calendly', 'Tes rendez-vous', 'Calendly', 1820, 1300], ['hubspot', 'Tes clients', 'HubSpot', 1500, 2200],
  ['googleforms', 'Tes formulaires', 'Google Forms', 480, 2200], ['googlesheets', 'Tes chiffres', 'Google Sheets', 220, 1300]];
const CX = 1100, CY = 1300;
function canvas(active, lit) {
  const wires = NODES.map(([k, , , x, y]) => {
    const on = lit.includes(k);
    return `<path d="M${CX} ${CY} Q ${(CX + x) / 2 + (y - CY) * .15} ${(CY + y) / 2 - (x - CX) * .15} ${x} ${y}" stroke="${on ? Y : '#2C2F3A'}" stroke-width="${on ? 6 : 3}" fill="none" ${on ? 'filter="url(#g2)"' : ''} stroke-dasharray="${on ? '0' : '10 14'}"/>
    ${on ? `<circle r="12" fill="${Y}" filter="url(#g2)" cx="${CX + (x - CX) * .62}" cy="${CY + (y - CY) * .62}"/>` : ''}`;
  }).join('');
  const nodes = NODES.map(([k, a, b, x, y]) => {
    const on = lit.includes(k), act = active === k;
    return `<div class="abs" style="left:${x - 190}px;top:${y - 150}px;width:380px;height:300px;border-radius:40px;background:linear-gradient(160deg,#1E2029,#14151B);border:2px solid ${act ? Y : on ? 'rgba(255,230,0,.45)' : '#2C2F3A'};box-shadow:${act ? '0 0 90px rgba(255,230,0,.35),' : ''}0 30px 60px rgba(0,0,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:${on || act ? 1 : .55}">
      <img src="${L21(k)}" style="width:110px;height:110px;object-fit:contain;border-radius:24px;background:#fff;padding:12px">
      <div class="lbl" style="font-size:22px">${a}</div><div style="font-size:40px;font-weight:800">${b}</div></div>`;
  }).join('');
  return `<div class="abs" style="left:0;top:0;width:2200px;height:2600px">
   <div class="abs" style="left:${CX - 700}px;top:${CY - 700}px;width:1400px;height:1400px;background:radial-gradient(closest-side,rgba(255,230,0,.14),rgba(255,230,0,0))"></div>
   <svg class="abs" width="2200" height="2600" style="left:0;top:0"><defs><filter id="g2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${wires}</svg>
   ${nodes}
   <div class="abs" style="left:${CX - 210}px;top:${CY - 210}px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#2A2420,#141210);border:3px solid ${Y};box-shadow:0 0 140px rgba(255,230,0,.45),inset 0 0 60px rgba(255,230,0,.15);display:grid;place-items:center">
     <img src="${L21('claude')}" style="width:230px;height:230px;object-fit:contain"></div>
   <div class="abs" style="left:${CX - 260}px;top:${CY + 240}px;width:520px;text-align:center;font-size:44px;font-weight:800">Claude <span class="serif y">orchestre</span></div></div>`;
}
const TITLE2 = `<div class="abs" style="top:110px;left:60px;right:60px;text-align:center;font-size:62px;font-weight:900;letter-spacing:.01em;line-height:1.05;text-transform:uppercase;z-index:5">Ne réinvente pas<br><span class="y">la roue</span></div>`;
const cam = (s, x, y, inner) => `<div class="abs" style="left:0;top:0;transform:translate(${x}px,${y}px) scale(${s});transform-origin:0 0">${inner}</div>`;
const BG2 = 'radial-gradient(1200px 900px at 20% 10%,#1B1530,#0E0F13 60%)';
const opt2 = [
  page(`${cam(.47, 23, 520, canvas('', ['metricool', 'brevo', 'calendly', 'hubspot', 'googleforms', 'googlesheets']))}
   <div class="pill" style="top:120px"><b>REFLEX · IA</b><b class="n">N°21</b></div>
   <div class="abs" style="top:240px;left:40px;right:40px;text-align:center;font-size:96px;font-weight:900;line-height:1;text-transform:uppercase">Ne réinvente<br>pas <span class="y">la roue</span></div><div class="vign"></div>`, '', BG2),
  page(`${cam(1.35, -945, -1000, canvas('', []))}${TITLE2}
   <div class="abs" style="top:1330px;left:80px;right:80px;text-align:center;font-size:64px;font-weight:800;line-height:1.15">${words('Aujourd\'hui, tout le monde se croit développeur.', 5)}</div><div class="vign"></div>`, '', BG2),
  page(`${cam(1.1, -60, 380, canvas('metricool', ['metricool']))}${TITLE2}
   <div class="sub"><span>Tes posts ? <span class="y" style="padding:0;border:0;background:none">Metricool</span>.</span></div><div class="vign"></div>`, '', BG2),
  page(`${cam(.8, -560, 380, canvas('calendly', ['metricool', 'brevo', 'calendly']))}${TITLE2}
   <div class="sub"><span>Tes rendez-vous ? <span class="y" style="padding:0;border:0;background:none">Calendly</span>.</span></div><div class="vign"></div>`, '', BG2),
  page(`${cam(.62, 60, -220, canvas('hubspot', ['metricool', 'brevo', 'calendly', 'hubspot', 'googleforms', 'googlesheets']))}${TITLE2}
   <div class="sub"><span>Claude prépare, <span class="y" style="padding:0;border:0;background:none">l'outil exécute</span>.</span></div><div class="vign"></div>`, '', BG2),
  page(`${cam(.44, 56, 420, canvas('', ['metricool', 'brevo', 'calendly', 'hubspot', 'googleforms', 'googlesheets']))}${TITLE2}
   <div class="abs" style="left:110px;right:110px;top:1560px;height:130px;border-radius:30px;background:#1A1C24;border:2px solid #2C2F3A;display:flex;align-items:center;padding:0 34px;gap:20px;font-size:44px">
   <div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,#FFE600,#ff8a00)"></div><b>outils</b><span style="width:4px;height:50px;background:${Y}"></span><span style="margin-left:auto;color:${Y};font-weight:800">Publier</span></div>
   ${CURSOR(860, 1620, 1.4)}<div class="abs lbl" style="left:0;right:0;top:1480px;text-align:center;color:#F4F3EE">Commente « outils »</div><div class="vign"></div>`, '', BG2),
];

/* ---------- OPTION 3 : éditorial serif italique sur noir (n°3) ---------- */
const slide = (n, w, x, y, r = 0, o = 1) => `<img src="${S5(n)}" class="abs" style="left:${x}px;top:${y}px;width:${w}px;border-radius:${w * .03}px;transform:rotate(${r}deg);opacity:${o};box-shadow:0 40px 80px rgba(0,0,0,.6)">`;
const opt3 = [
  page(`${slide(2, 420, 60, 900, -8, .85)}${slide(11, 420, 600, 900, 8, .85)}${slide(1, 500, 290, 840)}
   <div class="pill"><b>REFLEX · IA</b><b class="n">N°3</b></div>
   <div class="abs" style="top:300px;left:70px;right:70px;font-size:120px;font-weight:900;line-height:.98;letter-spacing:-.03em">Moins d'1 €<br><span class="serif y" style="font-weight:700">et pas dessiné.</span></div>
   <div class="abs lbl" style="left:70px;top:1560px">Un carrousel · généré par Claude</div>`),
  page(`<div class="abs lbl" style="left:80px;top:200px">Coût des images · carrousel n°5</div>
   <div class="abs" style="left:60px;top:240px;font-size:330px;font-weight:900;letter-spacing:-.06em;line-height:1">0,82<span class="y">€</span></div>
   ${slide(1, 640, 220, 700)}
   <div class="abs" style="top:1560px;left:80px;right:80px;font-size:58px;font-weight:700;line-height:1.15">Ce carrousel m'a coûté moins d'un <span class="serif y" style="font-size:1.15em">euro</span>.</div>`),
  page(`<div class="abs lbl" style="left:80px;top:220px">Sans méthode · 1er carrousel</div>
   <div class="abs" style="left:60px;top:260px;font-size:360px;font-weight:900;letter-spacing:-.06em;line-height:1">55<span style="font-size:.5em">%</span></div>
   <div class="abs" style="left:80px;top:660px;font-size:64px;font-weight:700;line-height:1.15">des crédits <span class="serif y" style="font-size:1.15em">partis</span> en essais.</div>
   ${['Essai 1 · refusé', 'Essai 2 · refusé', 'Essai 3 · trop cher', 'Essai 4 · retenu'].map((t, i) => `<div class="abs" style="left:80px;right:80px;top:${930 + i * 150}px;height:120px;border-top:1px solid #2C2F3A;display:flex;align-items:center;font-size:44px;font-weight:600;color:${i === 3 ? Y : '#8B8E99'}">${t}</div>`).join('')}`),
  page(`<div class="abs" style="top:220px;left:80px;right:80px;font-size:84px;font-weight:800;line-height:1.05">Un vrai <span class="serif y" style="font-size:1.2em">article</span><br>comme source.</div>
   <img src="${f('2026-12-14_reel-carrousels-v7/assets/shots/article.jpg')}" class="abs" style="left:110px;top:560px;width:860px;height:1000px;object-fit:cover;object-position:top;border-radius:26px;box-shadow:0 40px 90px rgba(0,0,0,.7);border:1px solid #2C2F3A">
   ${CURSOR(640, 900, 1.4)}`),
  page(`<div class="abs" style="top:200px;left:80px;right:80px;font-size:84px;font-weight:800;line-height:1.05"><span style="font-size:1.6em;font-weight:900">11</span> slides,<br>une <span class="serif y" style="font-size:1.2em">seule</span> commande.</div>
   ${Array.from({ length: 11 }, (_, i) => slide(i + 1, 280, 80 + (i % 3) * 320, 640 + Math.floor(i / 3) * 330, 0, i === 10 ? 1 : .9)).join('')}`),
  page(`${slide(1, 560, 260, 360)}
   <div class="abs" style="top:1100px;left:80px;right:80px;text-align:center;font-size:84px;font-weight:800;line-height:1.05">Commente<br><span class="serif y" style="font-size:1.25em">« carrousel »</span></div>
   <div class="abs" style="left:110px;right:110px;top:1480px;height:130px;border-radius:30px;background:#1A1C24;border:2px solid #2C2F3A;display:flex;align-items:center;padding:0 34px;gap:20px;font-size:44px"><div style="width:70px;height:70px;border-radius:50%;background:#444"></div><b>carrousel</b><span style="margin-left:auto;color:${Y};font-weight:800">Publier</span></div>
   ${CURSOR(860, 1540, 1.4)}`),
];

/* ---------- OPTION 4 : tier list par usage (n°13) ---------- */
const ROWS = [['Long texte', '#FFE600', 'claude', 'Claude'], ['Images & vidéo', '#FFB020', 'gemini', 'Gemini'], ['Un peu de tout', '#7BD88F', 'chatgpt', 'ChatGPT'], ['Données en Europe', '#6FA8FF', 'mistral', 'Mistral']];
function tier(placed, moving) {
  return ROWS.map(([lab, col, k, nm], i) => `<div class="abs" style="left:60px;right:60px;top:${520 + i * 230}px;height:210px;display:flex;border-radius:24px;overflow:hidden;background:#1A1C24;border:1px solid #2C2F3A">
    <div style="width:300px;background:${col};color:#0E0F13;display:flex;align-items:center;justify-content:center;text-align:center;font-size:40px;font-weight:900;line-height:1.05;padding:0 18px">${lab}</div>
    <div style="flex:1;display:flex;align-items:center;padding-left:40px;gap:30px">${placed.includes(k) ? `<img src="${L13(k)}" style="width:150px;height:150px;object-fit:contain;border-radius:30px;background:#fff;padding:16px;box-shadow:0 0 50px ${col}66"><span style="font-size:52px;font-weight:800">${nm}</span>` : ''}</div></div>`).join('') +
    (moving ? `<img src="${L13(moving[0])}" class="abs" style="left:${moving[1]}px;top:${moving[2]}px;width:170px;height:170px;border-radius:34px;background:#fff;padding:18px;transform:rotate(-8deg);box-shadow:0 30px 70px rgba(0,0,0,.6),0 0 60px rgba(255,230,0,.5)">${CURSOR(moving[1] + 120, moving[2] + 120, 1.3)}` : '');
}
const TRAY = ks => `<div class="abs" style="left:60px;right:60px;top:1470px;height:200px;border-radius:24px;border:2px dashed #2C2F3A;display:flex;align-items:center;justify-content:center;gap:40px">${ks.map(k => `<img src="${L13(k)}" style="width:130px;height:130px;border-radius:26px;background:#fff;padding:14px">`).join('')}</div>`;
const T4 = `<div class="abs" style="top:170px;left:60px;right:60px;text-align:center;font-size:84px;font-weight:900;line-height:1">Quelle IA <span class="serif y">pour quoi</span>&nbsp;?</div><div class="abs lbl" style="top:300px;left:0;right:0;text-align:center">Mise à jour · novembre 2026</div>`;
const opt4 = [
  page(`<div class="pill" style="top:120px"><b>REFLEX · IA</b><b class="n">N°13</b></div>
   <div class="abs" style="top:260px;left:60px;right:60px;text-align:center;font-size:130px;font-weight:900;line-height:.95">Quelle IA<br><span class="serif y">pour quoi</span>&nbsp;?</div>
   ${tier(['claude', 'gemini', 'chatgpt', 'mistral'])}`.replace(/top:(\d+)px;height:210px/g, (m, t) => `top:${+t + 200}px;height:210px`)),
  page(`${T4}${tier([])}${TRAY(['claude', 'gemini', 'chatgpt', 'mistral'])}
   <div class="sub" style="bottom:120px"><span>Tu utilises la <span class="y" style="padding:0;border:0;background:none">même IA</span> pour tout ?</span></div>`),
  page(`${T4}${tier([], ['claude', 600, 560])}${TRAY(['gemini', 'chatgpt', 'mistral'])}
   <div class="sub" style="bottom:120px"><span>Écrire un long texte ? <span class="y" style="padding:0;border:0;background:none">Claude</span>.</span></div>`),
  page(`${T4}${tier(['claude'], ['gemini', 600, 780])}${TRAY(['chatgpt', 'mistral'])}
   <div class="sub" style="bottom:120px"><span>Images et vidéo ? <span class="y" style="padding:0;border:0;background:none">Gemini</span>.</span></div>`),
  page(`${T4}${tier(['claude', 'gemini', 'chatgpt', 'mistral'])}
   <div class="abs" style="left:60px;right:60px;top:1470px;padding:30px 36px;border-radius:24px;background:rgba(255,90,78,.08);border:2px solid #FF5A4E;font-size:40px;font-weight:700;line-height:1.3"><span style="color:#FF5A4E">Attention au gratuit :</span> version allégée, quota, modèles payants, messages limités.</div>`),
  page(`<div style="filter:blur(6px) brightness(.3)">${T4}${tier(['claude', 'gemini', 'chatgpt', 'mistral'])}</div>
   <div class="abs" style="top:760px;left:0;right:0;text-align:center;font-size:100px;font-weight:900;line-height:1">Commente<br><span class="serif y" style="font-size:1.2em">« IA »</span></div>
   <div class="abs" style="left:110px;right:110px;top:1200px;height:130px;border-radius:30px;background:#1A1C24;border:2px solid ${Y};display:flex;align-items:center;padding:0 34px;gap:20px;font-size:44px"><div style="width:70px;height:70px;border-radius:50%;background:#444"></div><b>IA</b><span style="margin-left:auto;color:${Y};font-weight:800">Publier</span></div>${CURSOR(860, 1260, 1.4)}`),
];

/* ---------- OPTION 5 : liste n/N + barre + objet héros 3D (n°20) ---------- */
const BAR = n => `<div class="abs" style="top:110px;left:70px;right:70px;display:flex;gap:10px">${Array.from({ length: 10 }, (_, i) => `<div style="flex:1;height:14px;border-radius:7px;background:${i < n ? Y : '#2C2F3A'};box-shadow:${i === n - 1 ? '0 0 20px ' + Y : 'none'}"></div>`).join('')}</div>
 <div class="abs" style="top:150px;right:70px;font-size:44px;font-weight:900">${n}<span class="dim">/10</span></div>`;
const HERO = (s, x, y) => `<div class="abs" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:${s * .24}px;background:linear-gradient(150deg,#E88A5F 0%,#D2694A 45%,#9E4630 100%);box-shadow:inset 0 ${s * .04}px ${s * .06}px rgba(255,255,255,.35),inset 0 -${s * .06}px ${s * .08}px rgba(0,0,0,.35),0 ${s * .18}px ${s * .3}px rgba(0,0,0,.6),0 0 ${s * .5}px rgba(232,138,95,.35);transform:perspective(900px) rotateX(12deg) rotateY(-16deg);display:grid;place-items:center">
 <img src="${L20('claude')}" style="width:62%;filter:brightness(0) invert(1) drop-shadow(0 6px 10px rgba(0,0,0,.35))"></div>`;
const card5 = (n, title, img, logo) => page(`${BAR(n)}
 <div class="abs" style="top:240px;left:70px;font-size:190px;font-weight:900;line-height:1;color:${Y};text-shadow:0 0 50px rgba(255,230,0,.4)">${n}</div>
 <div class="abs" style="top:270px;left:${n === 10 ? 330 : 230}px;right:70px;font-size:66px;font-weight:800;line-height:1.08">${title}</div>
 <div class="abs" style="left:90px;top:560px;width:900px;height:1000px;border-radius:36px;overflow:hidden;border:1px solid #2C2F3A;box-shadow:0 50px 100px rgba(0,0,0,.7)"><img src="${img}" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>
 ${logo ? `<img src="${L20(logo)}" class="abs" style="left:820px;top:500px;width:150px;height:150px;border-radius:34px;background:#fff;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.6)">` : ''}
 ${HERO(220, 760, 1500)}${CURSOR(560, 1000, 1.4)}`, '', 'radial-gradient(1000px 800px at 80% 90%,#2A1A14,#0E0F13 65%)');
const opt5 = [
  page(`${BAR(0)}<div class="pill" style="top:220px"><b>REFLEX · IA</b><b class="n">N°20</b></div>
   <div class="abs" style="top:360px;left:60px;right:60px;text-align:center;font-size:126px;font-weight:900;line-height:.97;letter-spacing:-.03em"><span class="y">10</span> choses que Claude fait <span class="serif y">à ta place</span></div>
   ${HERO(480, 300, 900)}`, '', 'radial-gradient(900px 800px at 50% 70%,#3A2118,#0E0F13 65%)'),
  card5(1, 'Zéro mail raté', SH20('gmail'), 'gmail'),
  card5(8, 'Ton outil sur mesure', SH20('artifacts')),
  card5(7, 'Ton site pro, sans agence', SH20('site-accueil')),
  page(`${BAR(10)}<div class="abs" style="top:240px;left:70px;font-size:190px;font-weight:900;line-height:1;color:${Y}">10</div>
   <div class="abs" style="top:270px;left:330px;right:70px;font-size:66px;font-weight:800;line-height:1.08">Un vrai assistant</div>
   ${HERO(360, 360, 900)}
   ${[['gmail', 140, 650], ['gdrive', 780, 650], ['gcal', 140, 1350], ['chrome', 780, 1350]].map(([k, x, y]) => `<img src="${L20(k)}" class="abs" style="left:${x}px;top:${y}px;width:160px;height:160px;border-radius:36px;background:#fff;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.6),0 0 40px rgba(255,230,0,.25)">`).join('')}
   <svg class="abs" width="1080" height="1920" style="left:0;top:0">${[[220, 730], [860, 730], [220, 1430], [860, 1430]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="540" y2="1080" stroke="${Y}" stroke-width="4" stroke-dasharray="4 12" opacity=".7"/>`).join('')}</svg>
   <div class="sub" style="bottom:200px"><span>Tu <span class="y" style="padding:0;border:0;background:none">valides</span>.</span></div>`, '', 'radial-gradient(900px 800px at 50% 55%,#3A2118,#0E0F13 65%)'),
  page(`${BAR(10)}<div class="abs" style="top:230px;left:60px;right:60px;text-align:center;font-size:84px;font-weight:900;line-height:1">Les <span class="y">10</span>, <span class="serif y">en un coup d'œil</span></div>
   ${['Zéro mail raté', 'Rédaction', 'Argent gagné', 'Tes droits', 'Meilleur prix', 'Contenu', 'Site pro', 'Outil sur mesure', 'Voyage', 'Assistant'].map((t, i) => `<div class="abs" style="left:${70 + (i % 2) * 480}px;top:${420 + Math.floor(i / 2) * 170}px;width:460px;height:150px;border-radius:26px;background:#1A1C24;border:1px solid #2C2F3A;display:flex;align-items:center;gap:22px;padding:0 26px;font-size:38px;font-weight:700"><b style="color:${Y};font-size:52px;width:64px">${i + 1}</b>${t}</div>`).join('')}
   <div class="abs" style="left:110px;right:110px;top:1330px;height:130px;border-radius:30px;background:#1A1C24;border:2px solid ${Y};display:flex;align-items:center;padding:0 34px;gap:20px;font-size:44px"><div style="width:70px;height:70px;border-radius:50%;background:#444"></div><b>dix</b><span style="margin-left:auto;color:${Y};font-weight:800">Publier</span></div>
   ${CURSOR(860, 1390, 1.4)}<div class="abs" style="left:0;right:0;top:1520px;text-align:center;font-size:52px;font-weight:800">Commente « dix »</div>`, '', 'radial-gradient(900px 800px at 50% 100%,#3A2118,#0E0F13 65%)'),
];

const OPTS = [
  [1, 'Noir + néon jaune + lumière', 'n°25 · Pourquoi tes reels sont swipés en 3 s', opt1],
  [2, 'Plan-séquence : un canevas de workflow, la caméra glisse', 'n°21 · Ne réinvente pas la roue (Claude chef d\'orchestre)', opt2],
  [3, 'Éditorial : serif italique + chiffres géants sur noir', 'n°3 · Moins d\'1 € et pas dessiné (carrousel n°5)', opt3],
  [4, 'Tableau à rangées (tier list), une rangée par usage', 'n°13 · Quelle IA pour quoi (rangées = usages, pas de classement inventé)', opt4],
  [5, 'Liste n/N + barre de progression + objet héros 3D', 'n°20 · 10 choses que Claude fait à ta place', opt5],
];
const NAMES = ['couverture', 'hook ~1 s', 'scène', 'scène', 'scène', 'fin / CTA'];

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, nom, sujet, frames] of OPTS) {
    const id = 'opt' + String(n).padStart(2, '0');
    const dir = path.join(__dirname, id); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < frames.length; i++) {
      const hp = path.join(dir, `f${i + 1}.html`); fs.writeFileSync(hp, frames[i]);
      await pg.goto('file://' + hp); await pg.waitForTimeout(250);
      await pg.screenshot({ path: path.join(dir, `f${i + 1}.png`) });
    }
    const cells = frames.map((_, i) => `<div class="c"><div class="k">${n}.${i + 1}</div><img src="file://${path.join(dir, `f${i + 1}.png`)}"><div class="t">${NAMES[i]}</div></div>`).join('');
    const sheet = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:2040px;background:#26272B;font-family:Inter,sans-serif;color:#EDEDED;padding:40px 40px 50px}
    .h{display:flex;align-items:center;gap:40px;margin-bottom:34px}.num{font-size:220px;font-weight:900;line-height:.85;color:#FFE600;width:220px;text-align:center}
    .nm{font-size:56px;font-weight:800;line-height:1.1}.sj{font-size:32px;color:#A8AAB2;margin-top:12px}
    .row{display:flex;gap:24px}.c{width:310px;position:relative}.c img{width:310px;height:551px;border-radius:18px;display:block;box-shadow:0 14px 30px rgba(0,0,0,.45)}
    .k{display:inline-block;margin-bottom:10px;background:#FFE600;color:#111;font-weight:900;font-size:38px;padding:4px 16px;border-radius:12px}
    .t{text-align:center;font-size:24px;color:#A8AAB2;margin-top:12px}</style></head><body>
    <div class="h"><div class="num">${n}</div><div><div class="nm">${nom}</div><div class="sj">${sujet}</div></div></div><div class="row">${cells}</div></body></html>`;
    const sp = path.join(__dirname, `${id}-planche.html`); fs.writeFileSync(sp, sheet);
    const p2 = await b.newPage({ viewport: { width: 2040, height: 900 } });
    await p2.goto('file://' + sp); await p2.waitForTimeout(400);
    await p2.screenshot({ path: path.join(OUT, `planche-${String(n).padStart(2, '0')}.png`), fullPage: true });
    await p2.close();
    console.log('planche', n);
  }
  await b.close();
})();
