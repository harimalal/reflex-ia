// Captures réelles (2e passe) : filtre « Artefacts & articles » pour les projets dont on ne montre que les vrais livrables
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const URL = 'http://127.0.0.1:8765/'; const W = 560, H = 712;
async function open(browser, ui, w = W, h = H) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, locale: 'fr-FR' });
  await ctx.addInitScript((u) => { try { localStorage.setItem('cockpit.token', 'local-demo'); localStorage.setItem('cockpit.ui', JSON.stringify(u)); } catch (e) {} }, ui);
  const page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForSelector('.ptab[data-project]'); await page.evaluate(() => document.fonts.ready); await page.mouse.move(w - 4, 4); await page.waitForTimeout(400);
  return { ctx, page };
}
const shot = async (page, name) => { await page.screenshot({ path: path.join(OUT, name + '.png') }); console.log(name); };
const mk = (project, view) => ({ project, view: { [project]: view }, scopes: ['goals', 'todo', 'done', 'deliv', 'ideas'] });
const deliv = async (page) => { await page.click('button[data-filter="deliv"]'); await page.waitForTimeout(350); };

(async () => {
  const browser = await chromium.launch();
  let ctx, page;
  // vraie vue « Fait & livrables », filtre livrables : 4 projets pour le balayage « rangé par projet »
  for (const p of ['reflexia', 'arteasy', 'dropit', 'aifactory', 'appmee']) {
    ({ ctx, page } = await open(browser, mk(p, 'fait'))); await deliv(page); await shot(page, 'p_' + p); await ctx.close();
  }
  // liste d'ArtEasy (filtre livrables), puis la ligne « Cockpit de lancement » en haut de l'écran
  ({ ctx, page } = await open(browser, mk('arteasy', 'fait'))); await deliv(page);
  await page.locator('a.openlink', { hasText: 'Cockpit de lancement' }).first().evaluate(el => { const h = document.querySelector('.phead'); const y = h.getBoundingClientRect().top + window.scrollY - 14; window.scrollTo(0, y); });
  await page.waitForTimeout(300); await shot(page, 'arteasy_ligne'); await ctx.close();
  // longue liste Master AI et Reflex IA (filtre livrables) pour les défilements doux
  for (const p of ['masterai', 'reflexia']) {
    ({ ctx, page } = await open(browser, mk(p, 'fait'), W, 2200)); await deliv(page); await shot(page, 'tall_' + p); await ctx.close();
  }
  // plan AppMee (haut, page entière) + position des horizons
  ({ ctx, page } = await open(browser, mk('appmee', 'plan'), W, 2400));
  const pos = await page.evaluate(() => [...document.querySelectorAll('.horizon')].map(e => ({ t: (e.querySelector('.h-label') || e).textContent.trim().slice(0, 40), y: Math.round(e.getBoundingClientRect().top + window.scrollY), h: Math.round(e.getBoundingClientRect().height) })));
  console.log(JSON.stringify(pos)); fs.writeFileSync(path.join(OUT, 'appmee_horizons.json'), JSON.stringify(pos));
  await shot(page, 'tall_appmee_plan'); await ctx.close();
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
