/** Captures d'instants précis de story.html. Usage : NODE_PATH=$(npm root -g) node shot.cjs <dossier> t1 t2 ... */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, 'story.html')); await p.evaluate(() => document.fonts.ready);
  for (const a of process.argv.slice(3)) { const t = parseFloat(a); await p.evaluate(t => window.__setTime(t), t); await p.waitForTimeout(60);
    await p.screenshot({ path: path.join(out, 't' + t.toFixed(2).padStart(6, '0') + '.png') }); }
  if (errs.length) console.log('ERREURS :', [...new Set(errs)].join(' | ')); await b.close(); })();
