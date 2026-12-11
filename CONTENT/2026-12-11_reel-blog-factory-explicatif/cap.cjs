const { chromium } = require('playwright'); const fs = require('fs');
const arts = { deepl: 'deepl-google-translate-claude-traduction-ia-2026', claw: 'combien-coute-openclaw-prix-reel-alternatives-2026', notion: 'notion-ai-suivi-relance-devis-automatise-2026' };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1000, height: 1400 }, deviceScaleFactor: 1 }); const out = {};
  for (const [k, p] of Object.entries(arts)) {
    const page = await ctx.newPage(); await page.goto('http://localhost:8765/blog/' + p + '/', { waitUntil: 'load', timeout: 45000 }).catch(() => {}); await page.waitForTimeout(1500);
    const info = await page.evaluate(() => {
      const q = (s) => [...document.querySelectorAll(s)].slice(0, 6).map(e => { const r = e.getBoundingClientRect(); return { cls: e.className && e.className.baseVal === undefined ? e.className : 'svg', x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height), t: (e.innerText || '').slice(0, 80) }; });
      return { title: document.querySelector('h1')?.innerText, H: document.documentElement.scrollHeight, header: q('.article-header,header.article-header,.hero'), toc: q('.toc-box'), svgs: q('.article-body svg'), highlight: q('.highlight-box'), internal: q('.article-body a[href^="/blog/"]'), tables: q('.comparison-table'), pull: q('.pullquote'), faq: q('.faq-item'), reddit: q('.reddit-quote'), pricing: q('.pricing-plan'), verdict: q('.tool-verdict'), words: document.querySelector('.article-body').innerText.split(/\s+/).length };
    });
    out[k] = info; await page.screenshot({ path: 'assets/articles/' + k + '-full.png', fullPage: true }); await page.close();
  }
  fs.writeFileSync('assets/articles/info.json', JSON.stringify(out, null, 1)); await b.close();
})();
