// node shot.cjs  -> frames/{A,B,C}-{0..7}.png
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { fs.mkdirSync(path.join(__dirname, 'frames'), { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + path.resolve(__dirname, 'ouvertures.html')); await p.evaluate(() => document.fonts.ready);
  const TS = [0, .5, 1, 2, 3, 5];
  for (const v of ['A', 'B', 'C']) {
    for (let i = 0; i < TS.length; i++) { await p.evaluate(([v, t]) => window.__render(v, t, 'open'), [v, TS[i]]); await p.waitForTimeout(60); await p.screenshot({ path: path.join(__dirname, 'frames', `${v}-${i}.png`) }); }
    await p.evaluate(v => window.__render(v, 0, 'raccord'), v); await p.waitForTimeout(60); await p.screenshot({ path: path.join(__dirname, 'frames', `${v}-6.png`) });
    await p.evaluate(v => window.__render(v, 0, 'loop'), v); await p.waitForTimeout(60); await p.screenshot({ path: path.join(__dirname, 'frames', `${v}-7.png`) });
  }
  if (errs.length) console.log('ERREURS', errs); await b.close(); })();
