// Images clés : node shot.cjs out/dir t1 t2 ...
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const dir = process.argv[2]; fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + path.resolve(__dirname, 'story-v4.html')); await p.evaluate(() => document.fonts.ready);
  for (const t of process.argv.slice(3)) { await p.evaluate(t => window.__setTime(+t), t); await p.waitForTimeout(30);
    await p.screenshot({ path: path.join(dir, 't' + (+t).toFixed(2).padStart(6, '0') + '.png') }); }
  if (errs.length) console.log('ERREURS', errs); await b.close(); })();
