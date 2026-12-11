const { chromium } = require('playwright'); const fs = require('fs');
const arts = { heygen: 'heygen-elevenlabs-doublage-video-ia-prix-2026', claw: 'combien-coute-openclaw-prix-reel-alternatives-2026', notion: 'notion-ai-suivi-relance-devis-automatise-2026' };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 480, height: 1400 }, deviceScaleFactor: 2, isMobile: false }); const meta = {};
  for (const [k, p] of Object.entries(arts)) {
    const page = await ctx.newPage(); await page.goto('http://localhost:8765/blog/' + p + '/', { waitUntil: 'load', timeout: 45000 }).catch(() => {}); await page.waitForTimeout(1500);
    await page.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } await new Promise(r => setTimeout(r, 2500)); scrollTo(0, 0); });
    const R = await page.evaluate(() => {
      const rect = e => { const r = e.getBoundingClientRect(); return { x: 0, y: Math.max(0, Math.round(r.y + scrollY) - 14), w: 480, h: Math.round(r.height) + 28 }; };
      const first = s => document.querySelector(s); const o = {};
      const hdr = first('.article-header, header.article-header, .hero'); const ib = first('.highlight-box'); const toc = first('.toc-box');
      o.top = { x: 0, y: 0, w: 480, h: Math.round(ib.getBoundingClientRect().bottom + scrollY) + 14 };
      o.titre = { x: 0, y: Math.round(hdr.getBoundingClientRect().top + scrollY), w: 480, h: Math.round(hdr.getBoundingClientRect().height) };
      o.toc = rect(toc);
      const svg = [...document.querySelectorAll('.article-body svg')].filter(e => e.getBoundingClientRect().width > 100)[0]; if (svg) o.svg = rect(svg.closest('div') && svg.closest('div').getBoundingClientRect().height < 700 ? svg.closest('div') : svg);
      const tb = first('.comparison-table'); if (tb) o.table = rect(tb.closest('div') && tb.closest('div').getBoundingClientRect().height < 900 ? tb.closest('div') : tb);
      const pr = [...document.querySelectorAll('.pricing-plan')].slice(0, 3); if (pr.length) { const a = pr[0].parentElement; o.pricing = rect(a); }
      const rd = first('.reddit-quote'); if (rd) o.reddit = rect(rd);
      const pq = first('.pullquote'); if (pq) o.pull = rect(pq);
      const links = [...document.querySelectorAll('.article-body a[href^="/blog/"]')]; if (links.length) { const a = links[links.length - 6] || links[0], z = links[links.length - 1]; const ya = a.getBoundingClientRect().top + scrollY - 70, yz = z.getBoundingClientRect().bottom + scrollY + 20; o.liens = { x: 0, y: Math.round(ya), w: 480, h: Math.round(yz - ya) }; }
      const heads = [...document.querySelectorAll('.article-body h2, .article-body h3')]; const src = heads.find(h => /source/i.test(h.innerText)); if (src) { const r = src.getBoundingClientRect(); o.sources = { x: 0, y: Math.round(r.top + scrollY) - 14, w: 480, h: 900 }; o.sourcesTitle = src.innerText; }
      o.H = document.documentElement.scrollHeight; o.title = document.querySelector('h1').innerText; o.words = document.querySelector('.article-body').innerText.split(/\s+/).length;
      o.nSvg = document.querySelectorAll('.article-body svg').length; o.nInternal = links.length; o.h2 = [...document.querySelectorAll('.article-body h2')].slice(0, 8).map(h => h.innerText); o.tocItems = [...document.querySelectorAll('.toc-box li, .toc-box a')].slice(0, 12).map(e => e.innerText.trim()).filter(Boolean);
      o.stand = (document.querySelector('.article-header p, .standfirst') || {}).innerText; return o; });
    meta[k] = R;
    for (const [n, c] of Object.entries(R)) { if (!c || typeof c !== 'object' || c.w === undefined) continue; const h = Math.min(c.h, n === 'top' ? 2600 : 1500); await page.screenshot({ path: `assets/articles/${k}-${n}.png`, fullPage: true, clip: { x: c.x, y: c.y, width: c.w, height: h } }); c.h = h; }
    await page.close();
  }
  fs.writeFileSync('assets/articles/meta.json', JSON.stringify(meta, null, 1)); await b.close();
})();
