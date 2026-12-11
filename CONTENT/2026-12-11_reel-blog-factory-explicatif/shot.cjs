const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const T = process.argv.slice(2).map(Number); const out = '/tmp/v23-shots'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('ERR', String(e).slice(0, 300)));
await p.goto('file://' + path.resolve('story.html')); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
for (const t of T) { await p.evaluate(async t => { window.__setTime(t); if (window.__wait) await window.__wait(); }, t); await p.screenshot({ path: out + '/t' + t.toFixed(1) + '.png' }); }
await b.close(); })();
