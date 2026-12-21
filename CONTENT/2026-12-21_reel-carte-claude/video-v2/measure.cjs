// Vérifie qu'aucun texte ne déborde (pastilles, éléments) et mesure les bords, à t=1 (carte entière).
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(__dirname, 'story.html')); await p.evaluate(() => document.fonts.ready);
  for (const t of [1, 3.6, 7.6, 11.6, 15.6, 22.6]) { await p.evaluate(t => window.__setTime(t), t);
    const r = await p.evaluate(() => { const o = []; document.querySelectorAll('.pill,.it span,.cap .in,.chip,.badge').forEach(e => { const q = e.getBoundingClientRect();
      const over = e.scrollWidth > e.clientWidth + 1; if (q.right > 1020 || q.left < 60 || over) o.push(`${e.className}:${e.textContent.trim().slice(0, 22)} L${q.left.toFixed(0)} R${q.right.toFixed(0)}${over ? ' DEBORDE' : ''}`); }); return o; });
    console.log('t=' + t, r.length ? r.join(' | ') : 'OK'); }
  await b.close(); })();
