/* Captures RÉELLES (bureau, thème clair) du playbook publié servi en local. La vignette YouTube de la source (image de Chris Do) est masquée. */
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const SRC = 'file:///home/user/worthit/app/playbooks/carrousels-instagram/index.html';
const OUT = path.resolve(__dirname, '../img'); const info = {};
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 1500 }, deviceScaleFactor: 2, locale: 'fr-FR' });
  const p = await ctx.newPage();
  const go = async (id) => {
    await p.goto(SRC + '#' + id);
    await p.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'light');
      document.querySelectorAll('img').forEach(i => { if (i.src.startsWith('data:image/jpeg')) i.style.visibility = 'hidden'; });
    });
    await p.waitForTimeout(900); await p.evaluate(() => document.fonts.ready);
  };
  for (const id of ['accueil', 'tester', 'carrousel', 'pepites', 'cas']) { await go(id); await p.screenshot({ path: path.join(OUT, `d-${id}.png`) }); }
  for (const id of ['accueil', 'methode', 'tester', 'carrousel', 'cas']) {
    await go(id);
    const els = await p.$$('#' + id + ' figure');
    for (let k = 0; k < els.length; k++) {
      const el = els[k]; await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(250);
      const f = `fig-${id}-${k}.png`; await el.screenshot({ path: path.join(OUT, f) });
      info[f] = await el.evaluate(e => (e.querySelector('figcaption') || {}).textContent || '');
    }
  }
  fs.writeFileSync(path.join(OUT, 'figures.json'), JSON.stringify(info, null, 1));
  await b.close();
})();
