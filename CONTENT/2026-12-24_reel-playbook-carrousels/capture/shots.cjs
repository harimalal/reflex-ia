/* Captures RÉELLES du playbook publié (dépôt worthit, app/playbooks/carrousels-instagram/index.html), servi en local (file://), thème clair. Lecture seule. */
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const SRC = 'file:///home/user/worthit/app/playbooks/carrousels-instagram/index.html';
const OUT = path.resolve(__dirname, '../img');
const W = +(process.argv[2] || 540), H = +(process.argv[3] || 1080);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, locale: 'fr-FR' });
  const p = await ctx.newPage();
  const go = async (id) => { await p.goto(SRC + '#' + id); await p.evaluate(() => { document.documentElement.setAttribute('data-theme', 'light'); }); await p.waitForTimeout(900); await p.evaluate(() => document.fonts.ready); };
  const shots = [['accueil', 0], ['accueil', 900], ['accueil', 1700], ['methode', 0], ['methode', 700], ['tester', 0], ['tester', 1000], ['carrousel', 0], ['carrousel', 500], ['pepites', 0], ['pepites', 600], ['cas', 0], ['cas', 600]];
  for (const [id, y] of shots) {
    await go(id); await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(300);
    const f = path.join(OUT, `${id}-${y}.png`); await p.screenshot({ path: f }); console.log(f);
  }
  // pages entières (hauteur) pour défilement
  for (const id of ['accueil', 'tester', 'carrousel', 'pepites']) { await go(id); await p.screenshot({ path: path.join(OUT, `full-${id}.png`), fullPage: true }); }
  await b.close();
})();
