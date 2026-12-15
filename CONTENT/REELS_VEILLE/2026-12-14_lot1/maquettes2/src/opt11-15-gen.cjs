// Planches d'options de DA 11 à 15 (images fixes, fond clair, relief). Usage : node opt11-15-gen.cjs [11 12 ...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { opt11, opt12 } = require('./opt11-12-frames.cjs');
const { opt13, opt14, opt15 } = require('./opt13-15-frames.cjs');
const OUT = path.resolve(__dirname, '..');
const OPTS = [
  [11, 'Lumière chaude sur crème : courbes de rétention en relief', 'n°25 · Pourquoi tes reels sont swipés en 3 s', opt11],
  [12, 'Canevas de workflow en couches 3D : la caméra entre dans chaque secteur, dézoom final', 'n°21 · Ne réinvente pas la roue (Claude chef d’orchestre)', opt12],
  [13, 'Niveaux 1 → 10, barre de progression, cadenas qui s’ouvrent', 'n°20 · 10 choses que Claude fait à ta place', opt13],
  [14, 'Interface Claude en très grand : prompt tapé, puis résultat qui sort du cadre', 'n°23 · Blog Factory expliqué (vrais articles)', opt14],
  [15, 'Tableau en relief : une dalle par usage, le logo sort du cadre', 'n°13 · Quelle IA choisir (rangées = usages, pas de classement inventé)', opt15],
];
const NAMES = ['couverture', 'hook ~1 s', 'scène', 'scène', 'scène', 'fin / CTA'];
const only = process.argv.slice(2).map(Number);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, nom, sujet, frames] of OPTS) {
    if (only.length && !only.includes(n)) continue;
    const id = 'opt' + n;
    const dir = path.join(__dirname, id); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < frames.length; i++) {
      const hp = path.join(dir, `f${i + 1}.html`); fs.writeFileSync(hp, frames[i]);
      await pg.goto('file://' + hp); await pg.waitForTimeout(350);
      await pg.screenshot({ path: path.join(dir, `f${i + 1}.png`) });
    }
    const cells = frames.map((_, i) => `<div class="c"><div class="k">${n}.${i + 1}</div><img src="file://${path.join(dir, `f${i + 1}.png`)}"><div class="t">${NAMES[i]}</div></div>`).join('');
    const sheet = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:2040px;background:#ECEDEF;font-family:Inter,sans-serif;color:#1B1A18;padding:40px 40px 50px}
    .h{display:flex;align-items:center;gap:40px;margin-bottom:34px}.num{font-size:230px;font-weight:900;line-height:.85;color:#1B1A18;min-width:260px;text-align:center;background:linear-gradient(transparent 62%,#FFE600 62%,#FFE600 92%,transparent 92%)}
    .nm{font-size:54px;font-weight:900;line-height:1.1}.sj{font-size:32px;color:#6B6F78;margin-top:12px;font-weight:600}
    .row{display:flex;gap:24px}.c{width:310px}.c img{width:310px;height:551px;border-radius:18px;display:block;box-shadow:0 14px 30px rgba(40,30,20,.35)}
    .k{display:inline-block;margin-bottom:10px;background:#FFE600;color:#111;font-weight:900;font-size:40px;padding:4px 16px;border-radius:12px;border:3px solid #1B1A18}
    .t{text-align:center;font-size:24px;color:#6B6F78;margin-top:12px;font-weight:600}</style></head><body>
    <div class="h"><div class="num">${n}</div><div><div class="nm">${nom}</div><div class="sj">${sujet}</div></div></div><div class="row">${cells}</div></body></html>`;
    const sp = path.join(__dirname, `${id}-planche.html`); fs.writeFileSync(sp, sheet);
    const p2 = await b.newPage({ viewport: { width: 2040, height: 900 } });
    await p2.goto('file://' + sp); await p2.waitForTimeout(500);
    await p2.screenshot({ path: path.join(OUT, `planche-${n}.png`), fullPage: true });
    await p2.close();
    console.log('planche', n);
  }
  await b.close();
})();
