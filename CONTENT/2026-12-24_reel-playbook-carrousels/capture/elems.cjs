/* Captures RÉELLES d'éléments du playbook publié (servi en local, thème clair, vignette YouTube de la source masquée). */
const { chromium } = require('playwright'); const path = require('path');
const SRC = 'file:///home/user/worthit/app/playbooks/carrousels-instagram/index.html';
const OUT = path.resolve(__dirname, '../img');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 1500 }, deviceScaleFactor: 4, locale: 'fr-FR' });
  const p = await ctx.newPage();
  const go = async (id) => {
    await p.goto(SRC + '#' + id);
    await p.evaluate(() => { document.documentElement.setAttribute('data-theme', 'light');
      document.querySelectorAll('img').forEach(i => { if (i.src.startsWith('data:image/jpeg')) i.style.visibility = 'hidden'; }); });
    await p.waitForTimeout(900); await p.evaluate(() => document.fonts.ready);
  };
  await go('accueil');
  await (await p.$('#nav')).screenshot({ path: path.join(OUT, 'e-nav.png') });
  await go('pepites');
  const pg = await p.$('#pepites'); await pg.screenshot({ path: path.join(OUT, 'e-pepites.png') });
  await go('accueil');
  const hd = await p.$('#accueil'); await hd.screenshot({ path: path.join(OUT, 'e-accueil.png'), clip: undefined });
  await b.close();
})();
