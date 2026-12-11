const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 480, height: 1400 }, deviceScaleFactor: 2 }); const out = {};
  const go = async p => { const page = await ctx.newPage(); await page.goto('http://localhost:8765/blog/' + p + '/', { waitUntil: 'load' }); await page.waitForTimeout(1200);
    await page.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } await new Promise(r => setTimeout(r, 1500)); scrollTo(0, 0); }); return page; };
  /* OpenClaw : FAQ, citations, paragraphe de méthode */
  let page = await go('combien-coute-openclaw-prix-reel-alternatives-2026');
  out.claw = await page.evaluate(() => ({ faq: [...document.querySelectorAll('.faq-item')].map(e => (e.querySelector('summary, .faq-q, h3, strong') || e).innerText.trim().split('\n')[0]).slice(0, 6),
    reddit: [...document.querySelectorAll('.reddit-quote')].map(e => ({ meta: (e.querySelector('.reddit-meta') || {}).innerText, body: (e.querySelector('.reddit-body') || e).innerText.trim().slice(0, 200) })),
    intro: [...document.querySelectorAll('.article-body p')].slice(0, 1).map(p => p.innerText.split('. ')[0] + '.') }));
  const r4 = await page.evaluate(() => { const p = [...document.querySelectorAll('.article-body p')].find(e => /cadrage avant de commencer/i.test(e.innerText)); const r = p.getBoundingClientRect(); return { y: Math.round(r.top + scrollY) - 14, h: Math.round(r.height) + 28 }; });
  await page.screenshot({ path: 'assets/articles/claw-p4.png', fullPage: true, clip: { x: 0, y: r4.y, width: 480, height: r4.h } }); await page.close();
  /* HeyGen : trois paragraphes avec un lien interne + position du lien */
  page = await go('heygen-elevenlabs-doublage-video-ia-prix-2026'); out.heygen = { intro: await page.evaluate(() => document.querySelector('.article-body p').innerText.split('. ')[0] + '.'), liens: [] };
  const ls = await page.evaluate(() => [...document.querySelectorAll('.article-body a[href^="/blog/"]')].map(a => { const r = a.getBoundingClientRect(), p = a.closest('p, li') || a.parentElement, pr = p.getBoundingClientRect(); return { t: a.innerText.trim().slice(0, 70), href: a.getAttribute('href'), py: Math.round(pr.top + scrollY) - 12, ph: Math.round(pr.height) + 24, lx: Math.round(r.left), ly: Math.round(r.top + scrollY), lw: Math.round(r.width), lh: Math.round(r.height) }; }));
  let n = 0, last = -1e9; for (const l of ls) { if (l.py - last < 200 || n >= 3) continue; if (l.ph > 420) continue; n++; last = l.py;
    await page.screenshot({ path: `assets/articles/heygen-lien${n}.png`, fullPage: true, clip: { x: 0, y: l.py, width: 480, height: l.ph } });
    out.heygen.liens.push({ n, t: l.t, href: l.href, h: l.ph, bbox: [l.lx, l.ly - l.py, l.lw, l.lh] }); }
  out.heygen.todos = ls.map(l => ({ t: l.t, href: l.href })); await page.close();
  /* Notion : première phrase d'introduction */
  page = await go('notion-ai-suivi-relance-devis-automatise-2026'); out.notion = { intro: await page.evaluate(() => document.querySelector('.article-body p').innerText.split('. ')[0] + '.') }; await page.close();
  fs.writeFileSync('assets/articles/texts.json', JSON.stringify(out, null, 1)); await b.close();
})();
