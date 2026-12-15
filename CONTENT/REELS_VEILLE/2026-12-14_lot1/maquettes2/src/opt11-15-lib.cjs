// Bibliothèque commune des planches 11 à 15 (fond clair, relief). Aucune dépendance externe.
const C = '/home/user/reflex-ia/CONTENT/';
const f = p => 'file://' + C + p;
const L21 = n => f('2026-12-11_reel-orchestrer-pas-reinventer/assets/logos/' + n + '.png');
const L13 = n => f('2026-12-10_reel-match-ia-novembre-v7/assets/logos/' + n + '.png');
const L20 = n => f('2026-12-11_reel-claude-10-usages-v7b/assets/logos/' + n + '.png');
const SH20 = n => f('2026-12-11_reel-claude-10-usages-v7b/assets/shots/' + n + '.jpg');
const ART = n => f('2026-12-11_reel-blog-factory-explicatif/assets/articles/' + n + '.png');
const Y = '#FFE600', INK = '#1B1A18', INK2 = '#8A857D', CREAM = '#FAF7F2', SAND = '#EFE8DE';

const CURSOR = (x, y, s = 1) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${44 * s}px;height:${66 * s}px;image-rendering:pixelated;filter:drop-shadow(0 6px 8px rgba(40,30,20,.35));z-index:50" viewBox="0 0 11 16" shape-rendering="crispEdges"><path d="M0 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H7v1h1v1h1v2H7v-1H6v-1H5v-1H4v1H3v1H2v1H0z" fill="#111"/><path d="M1 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v1h1v1h1v1H7v-1H6v-1H5v-1H3v1H2v1H1z" fill="${Y}"/></svg>`;

const BASE = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Inter,sans-serif;color:${INK};background:${CREAM};position:relative}
.abs{position:absolute}
.serif{font-family:Caladea,'DejaVu Serif',serif;font-style:italic;font-weight:700;letter-spacing:-.01em}
.card{background:#fff;border-radius:34px;box-shadow:0 2px 3px rgba(40,30,20,.10),0 10px 18px rgba(40,30,20,.10),0 44px 90px rgba(40,30,20,.20)}
.card2{background:#fff;border-radius:22px;box-shadow:0 2px 3px rgba(40,30,20,.12),0 8px 14px rgba(40,30,20,.12),0 26px 50px rgba(40,30,20,.20)}
.hl{background:linear-gradient(transparent 56%,${Y} 56%,${Y} 94%,transparent 94%);padding:0 8px;border-radius:6px}
.lbl{font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:${INK2};font-weight:800}
.cap{position:absolute;left:0;right:0;bottom:225px;text-align:center;z-index:40}
.cap span{display:inline-block;background:#fff;border-radius:24px;padding:16px 32px;font-size:46px;font-weight:800;box-shadow:0 2px 3px rgba(40,30,20,.10),0 14px 30px rgba(40,30,20,.18)}
.cap b{background:${Y};padding:0 10px;border-radius:8px;font-weight:900}
.pills{position:absolute;top:150px;left:50%;transform:translateX(-50%);display:flex;gap:14px;z-index:40}
.pills b{background:#fff;border-radius:40px;padding:12px 28px;font-size:30px;font-weight:900;letter-spacing:.02em;box-shadow:0 8px 18px rgba(40,30,20,.16)}
.pills b.n{background:${Y}}
.dots i{display:inline-block;width:18px;height:18px;border-radius:50%;margin-right:9px}
.stamp{display:inline-block;border:8px solid ${INK};border-radius:20px;padding:10px 26px;font-weight:900;font-size:58px;letter-spacing:.04em;background:rgba(255,255,255,.92);box-shadow:0 20px 40px rgba(40,30,20,.28),0 3px 6px rgba(40,30,20,.2)}
.typing{display:inline-block;width:5px;height:1.05em;background:${INK};vertical-align:-8px;margin-left:3px}`;

const BG = `<div class="abs" style="inset:0;background:radial-gradient(900px 760px at 12% 6%,rgba(255,230,0,.24),transparent 62%),radial-gradient(1100px 1000px at 100% 68%,${SAND},transparent 66%),radial-gradient(900px 900px at -5% 98%,#F2EBDF,transparent 62%)"></div>
<svg class="abs" style="left:-80px;top:330px;opacity:.55" width="1240" height="1400" viewBox="0 0 1240 1400"><path d="M120 120C420 20 820 80 1060 280S1180 760 940 980 360 1260 160 1000 -120 260 120 120Z" fill="${SAND}"/></svg>`;

function page(body, extra = '', bg = BG) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}${extra}</style></head><body>${bg}${body}</body></html>`;
}
const pillsCover = n => `<div class="pills"><b>REFLEX<span style="color:#E5484D">•</span>IA</b><b class="n">N°${n}</b></div>`;
const pillN = n => `<div class="pills"><b class="n">N°${n}</b></div>`;
const cap = h => `<div class="cap"><span>${h}</span></div>`;
const logo = (src, s = 120, extra = '') => `<div class="card2" style="width:${s}px;height:${s}px;border-radius:${s * .24}px;display:flex;align-items:center;justify-content:center;${extra}"><img src="${src}" style="width:${s * .64}px;height:${s * .64}px;object-fit:contain"></div>`;

// carte 3D inclinée avec ombre au sol
const p3 = (inner, w, h, x, y, rx, ry, rz = 0, extra = '', cls = 'card') =>
  `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;perspective:2400px"><div class="${cls}" style="width:100%;height:100%;transform:rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg);${extra}">${inner}</div></div>`;

// fenêtre d'app très grande avec onglets (contenu clippé, pop-outs en frères)
function win(x, y, w, h, tabs, active, inner, extra = '') {
  const t = tabs.map((n, i) => `<span style="font-size:27px;font-weight:${i === active ? 800 : 600};padding:12px 24px;border-radius:16px;background:${i === active ? '#F5EFE5' : 'transparent'};color:${i === active ? INK : INK2}">${n}</span>`).join('');
  return `<div class="abs card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">
  <div style="height:84px;display:flex;align-items:center;gap:8px;padding:0 26px;border-bottom:2px solid ${SAND}"><span class="dots"><i style="background:#FF6B5E"></i><i style="background:#FFC244"></i><i style="background:#3DCB63"></i></span>${t}</div>
  <div class="abs" style="left:0;right:0;top:84px;bottom:0;overflow:hidden;border-radius:0 0 34px 34px">${inner}</div></div>`;
}

const lock = (open, s = 70, col = INK) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64"><rect x="12" y="28" width="40" height="30" rx="7" fill="${col}"/>${open ? `<path d="M22 28V20a10 10 0 0 1 19-4" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>` : `<path d="M22 28V20a10 10 0 0 1 20 0v8" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`}<circle cx="32" cy="43" r="4" fill="${open ? Y : '#fff'}"/></svg>`;
const check = (s = 56, bg = '#2E9E5B') => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(46,158,91,.4)"><svg width="${s * .6}" height="${s * .6}" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;

// courbe en relief (extrusion ambre + contour encre + trait jaune) dans un viewBox 900×560
function ribbon(d, col = Y, side = '#B89B00', w = 900, h = 560, extra = '', area = true) {
  const ext = [...Array(14)].map((_, i) => `<path d="${d}" transform="translate(0,${(14 - i) * 2.2})" fill="none" stroke="${side}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 900 560" style="overflow:visible">
  <defs><linearGradient id="fl${col.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".45"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient>
  <filter id="bl"><feGaussianBlur stdDeviation="14"/></filter></defs>
  ${[0, 1, 2].map(i => `<line x1="60" x2="880" y1="${40 + i * 230}" y2="${40 + i * 230}" stroke="#DDD3C3" stroke-width="3" stroke-dasharray="4 12"/>`).join('')}
  <text x="0" y="48" fill="${INK2}" font-size="26" font-weight="700" font-family="Inter">100 %</text><text x="12" y="278" fill="${INK2}" font-size="26" font-weight="700" font-family="Inter">50 %</text><text x="34" y="508" fill="${INK2}" font-size="26" font-weight="700" font-family="Inter">0</text>
  ${area ? `<path d="${d} L880 500 L60 500 Z" fill="url(#fl${col.slice(1)})"/>` : ''}
  <path d="${d}" transform="translate(0,58)" fill="none" stroke="rgba(40,30,20,.35)" stroke-width="14" filter="url(#bl)"/>
  ${ext}
  <path d="${d}" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="60" y="548" fill="${INK2}" font-size="26" font-weight="700" font-family="Inter">0:00</text><text x="810" y="548" fill="${INK2}" font-size="26" font-weight="700" font-family="Inter">0:35</text>${extra}</svg>`;
}

module.exports = { C, f, L21, L13, L20, SH20, ART, Y, INK, INK2, CREAM, SAND, CURSOR, BASE, BG, page, pillsCover, pillN, cap, logo, p3, win, lock, check, ribbon };
