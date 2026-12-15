// Planches finales 21 à 24 : planches 12 et 14 de la série 2, en 2 variantes chacune, sans aucun jaune
// (surlignages pastel de la famille du fond). Usage : node opt21-24-gen.cjs [21 22 23 24]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SRC2 = path.resolve(__dirname, '../../maquettes2/src');
const { opt12 } = require(SRC2 + '/opt11-12-frames.cjs');
const { opt14 } = require(SRC2 + '/opt13-15-frames.cjs');
const OUT = path.resolve(__dirname, '..');

const THEMES = {
  bleu:   { cream: '#F2F7FE', cream2: '#FAFCFF', sand: '#E1EBF9', sand2: '#D6E3F5', sand3: '#E9F1FC', line: '#C7D7EE', line2: '#B8CBE6', hl: '#BCD7FB', hl2: '#6FA8EE', hl2d: '#3F78C8', rgb: '40,60,110', sh: '30,50,100', mut: '#6E7F9C' },
  violet: { cream: '#F6F2FD', cream2: '#FCFAFF', sand: '#E7DEF7', sand2: '#DCD0F1', sand3: '#EEE7FA', line: '#D3C7EA', line2: '#C6B7E3', hl: '#D6C6F6', hl2: '#A184E6', hl2d: '#7357C4', rgb: '60,40,110', sh: '60,40,120', mut: '#807499' },
  vert:   { cream: '#F1F8F3', cream2: '#FAFDFB', sand: '#DFEDE3', sand2: '#D2E4D8', sand3: '#E8F3EC', line: '#C5DACB', line2: '#B5CFBC', hl: '#BDE6CB', hl2: '#62B985', hl2d: '#3A8E5F', rgb: '30,70,50', sh: '30,80,55', mut: '#6C8574' },
  corail: { cream: '#FEF3F0', cream2: '#FFFAF8', sand: '#F9E1DB', sand2: '#F3D3CB', sand3: '#FCEAE6', line: '#EBCFC8', line2: '#E3C0B8', hl: '#F8C8C0', hl2: '#E9847A', hl2d: '#C25A50', rgb: '110,50,40', sh: '120,50,40', mut: '#A07A74' },
};
const SPECS = [
  [21, 'bleu', 'A', 'Canevas de workflow en couches 3D : bleu, épuré', 'n°21 · Ne réinvente pas la roue (Claude chef d’orchestre) · variante A', opt12],
  [22, 'violet', 'B', 'Canevas de workflow en couches 3D : violet, lumineux et en couches', 'n°21 · Ne réinvente pas la roue (Claude chef d’orchestre) · variante B', opt12],
  [23, 'vert', 'A', 'Interface Claude en très grand : vert, épuré', 'n°23 · Blog Factory expliqué (vrais articles) · variante A', opt14],
  [24, 'corail', 'B', 'Interface Claude en très grand : corail, riche et en relief', 'n°23 · Blog Factory expliqué (vrais articles) · variante B', opt14],
];
const NAMES = ['couverture', 'hook ~1 s', 'scène', 'scène', 'scène', 'fin / CTA'];

function theme(html, T, style) {
  let h = html;
  // le curseur pixel reste jaune : on le protège
  h = h.replace(/fill="#FFE600"\/><\/svg>/g, 'fill="@@CUR@@"/></svg>');
  // surlignage : marqueur plein pastel
  h = h.replace(/\.hl\{[^}]*\}/, `.hl{background:${T.hl};padding:0 14px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}`);
  // traits, bordures et halos : teinte moyenne de la famille
  h = h.replace(/stroke="#FFE600" stroke-width="9"/g, `stroke="${T.hl2}" stroke-width="9"`);
  h = h.replace(/solid #FFE600/g, m => m.replace('#FFE600', T.hl2));
  h = h.replace(/rgba\(255,230,0,([.\d]+)\)/g, (m, a) => `rgba(${T.sh},${a})`);
  h = h.replace(/#B89B00/g, T.hl2d);
  h = h.replace(/#FFE600/g, T.hl);
  // neutres chauds → neutres teintés
  const map = { '#FAF7F2': T.cream, '#FFFDF8': T.cream2, '#EFE8DE': T.sand, '#F2EBDF': T.sand, '#F5EFE5': T.sand3, '#F3F0EA': T.sand3, '#E6DCCB': T.line, '#EFE6D6': T.sand2, '#DCD2C1': T.line2, '#DDD3C3': T.line2, '#E7DDCC': T.line, '#DDD8CE': T.line, '#8A857D': T.mut };
  for (const [a, b] of Object.entries(map)) h = h.split(a).join(b).split(a.toLowerCase()).join(b);
  h = h.replace(/rgba\(40,30,20,/g, `rgba(${T.rgb},`);
  h = h.replace(/border:5px solid #1B1A18/g, 'border:0'); // plus de contour appuyé autour des étiquettes
  h = h.split('#FFC244').join(T.hl2);  // pastille ambre des fenêtres : plus de jaune
  h = h.replace(/left:480px;(top:\d+px);width:530px/g, 'left:560px;$1;width:470px'); // cartes de skills : plus de texte masqué
  h = h.replace(/@@CUR@@/g, '#FFE600');
  const A = `.card{box-shadow:0 2px 4px rgba(${T.rgb},.06),0 14px 30px rgba(${T.rgb},.10),0 40px 80px rgba(${T.rgb},.12)!important}
.card2{box-shadow:0 2px 3px rgba(${T.rgb},.06),0 10px 22px rgba(${T.rgb},.10),0 24px 44px rgba(${T.rgb},.12)!important}
.pills b.n{background:${T.hl}!important}`;
  const B = `.hl{font-family:Caladea,'DejaVu Serif',serif;font-style:italic;font-weight:700}.card{box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 3px 5px rgba(${T.rgb},.16),0 22px 40px rgba(${T.rgb},.22),0 70px 120px rgba(${T.rgb},.30)!important;border:2px solid rgba(255,255,255,.9)}
.card2{box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 3px 5px rgba(${T.rgb},.18),0 18px 34px rgba(${T.rgb},.26),0 44px 80px rgba(${T.rgb},.28)!important;border:2px solid rgba(255,255,255,.9)}
.pills b.n{background:${T.hl}!important}.cap span{box-shadow:0 2px 3px rgba(${T.rgb},.12),0 18px 36px rgba(${T.rgb},.28)!important}`;
  const orbs = style === 'B'
    ? `<div style="position:absolute;inset:0;z-index:0;background:radial-gradient(760px 620px at 6% 10%,${T.hl} 0,transparent 66%),radial-gradient(900px 820px at 108% 52%,${T.sand2} 0,transparent 64%),radial-gradient(700px 700px at 30% 104%,${T.hl} 0,transparent 66%),linear-gradient(165deg,${T.cream2} 0,${T.cream} 48%,${T.sand} 100%)"></div>
       ${[[8,18,260,.55],[84,30,200,.5],[70,70,320,.4],[12,76,230,.5],[52,6,150,.6]].map(([x,y,d,o])=>`<div style="position:absolute;left:${x}%;top:${y}%;width:${d}px;height:${d}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0,${T.hl} 55%,transparent 72%);opacity:${o};filter:blur(3px);z-index:0"></div>`).join('')}
       <div style="position:absolute;left:-10%;top:12%;width:120%;height:36%;background:linear-gradient(115deg,transparent 28%,rgba(255,255,255,.55) 44%,transparent 60%);transform:rotate(-8deg);z-index:0"></div>`
    : `<div style="position:absolute;inset:0;z-index:0;background:radial-gradient(1000px 800px at 12% 4%,${T.sand3} 0,transparent 64%),radial-gradient(1000px 900px at 100% 70%,${T.sand} 0,transparent 66%),${T.cream}"></div>`;
  h = h.replace('</style></head><body>', `${style === 'B' ? B : A}</style></head><body>${orbs}`);
  return h;
}

(async () => {
  const only = process.argv.slice(2).map(Number);
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, th, st, nom, sujet, frames] of SPECS) {
    if (only.length && !only.includes(n)) continue;
    const T = THEMES[th]; const dir = path.join(__dirname, 'opt' + n); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < frames.length; i++) {
      const hp = path.join(dir, `f${i + 1}.html`); fs.writeFileSync(hp, theme(frames[i], T, st));
      await pg.goto('file://' + hp); await pg.waitForTimeout(350);
      await pg.screenshot({ path: path.join(dir, `f${i + 1}.png`) });
    }
    const cells = frames.map((_, i) => `<div class="c"><div class="k">${n}.${i + 1}</div><img src="file://${path.join(dir, `f${i + 1}.png`)}"><div class="t">${NAMES[i]}</div></div>`).join('');
    const sheet = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:2040px;background:#ECEDEF;font-family:Inter,sans-serif;color:#1B1A18;padding:40px 40px 50px}
    .h{display:flex;align-items:center;gap:40px;margin-bottom:34px}.num{font-size:230px;font-weight:900;line-height:.85;color:#1B1A18;min-width:260px;text-align:center;background:linear-gradient(transparent 62%,${T.hl} 62%,${T.hl} 92%,transparent 92%)}
    .nm{font-size:54px;font-weight:900;line-height:1.1}.sj{font-size:32px;color:#6B6F78;margin-top:12px;font-weight:600}
    .row{display:flex;gap:24px}.c{width:310px}.c img{width:310px;height:551px;border-radius:18px;display:block;box-shadow:0 14px 30px rgba(40,40,60,.30)}
    .k{display:inline-block;margin-bottom:10px;background:${T.hl};color:#1B1A18;font-weight:900;font-size:40px;padding:4px 16px;border-radius:12px}
    .t{text-align:center;font-size:24px;color:#6B6F78;margin-top:12px;font-weight:600}</style></head><body>
    <div class="h"><div class="num">${n}</div><div><div class="nm">${nom}</div><div class="sj">${sujet}</div></div></div><div class="row">${cells}</div></body></html>`;
    const sp = path.join(__dirname, `opt${n}-planche.html`); fs.writeFileSync(sp, sheet);
    const p2 = await b.newPage({ viewport: { width: 2040, height: 900 } });
    await p2.goto('file://' + sp); await p2.waitForTimeout(500);
    await p2.screenshot({ path: path.join(OUT, `planche-${n}.png`), fullPage: true });
    await p2.close(); console.log('planche', n);
  }
  await b.close();
})();
