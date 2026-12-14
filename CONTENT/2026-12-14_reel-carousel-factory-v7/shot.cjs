/* node shot.cjs t1 t2 ... -> /tmp/shots7v7/t.png (aperçus de contrôle) */
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { fs.mkdirSync('/tmp/shots7v7', { recursive: true }); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); await p.goto('file://' + path.resolve(__dirname, 'story.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  for (const t of process.argv.slice(2).map(Number)) { await p.evaluate(t => window.__setTime(t), t); await p.waitForTimeout(120); await p.screenshot({ path: `/tmp/shots7v7/${String(t).replace('.', '_')}.png` }); }
  console.log(errs.length ? errs.join(' | ') : 'ok'); await b.close(); })();
