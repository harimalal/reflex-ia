const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 480, height: 1400 }, deviceScaleFactor: 2 }); const out = {};
for (const [k, p] of Object.entries({ claw: 'combien-coute-openclaw-prix-reel-alternatives-2026', heygen: 'heygen-elevenlabs-doublage-video-ia-prix-2026', notion: 'notion-ai-suivi-relance-devis-automatise-2026' })) {
  const page = await ctx.newPage(); await page.goto('http://localhost:8765/blog/' + p + '/', { waitUntil: 'load' }); await page.waitForTimeout(1000);
  out[k] = await page.evaluate(() => { const R = e => { const r = e.getBoundingClientRect(); return [Math.round(r.left * 2), Math.round((r.top + scrollY) * 2), Math.round(r.width * 2), Math.round(r.height * 2)]; };
    const ps = [...document.querySelectorAll('.article-body p')]; return { h1: R(document.querySelector('h1')), kicker: R(document.querySelector('.article-header')), p1: R(ps[0]), p2: R(ps[1]), box: R(document.querySelector('.highlight-box')), toc: R(document.querySelector('.toc-box')) }; });
  await page.close(); }
fs.writeFileSync('assets/articles/rects.json', JSON.stringify(out)); await b.close(); })();
