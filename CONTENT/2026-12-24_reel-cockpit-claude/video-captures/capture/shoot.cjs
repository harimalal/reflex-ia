// Captures réelles du cockpit (page locale servie par serve.cjs, données réelles filtrées)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const URL = 'http://127.0.0.1:8765/';
const W = 560, H = 712;

async function open(browser, ui, w = W, h = H) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, locale: 'fr-FR' });
  await ctx.addInitScript((u) => {
    try { localStorage.setItem('cockpit.token', 'local-demo'); localStorage.setItem('cockpit.ui', JSON.stringify(u)); } catch (e) {}
  }, ui);
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForSelector('.ptab[data-project]');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  return { ctx, page };
}
const shot = async (page, name, opts = {}) => { await page.screenshot({ path: path.join(OUT, name + '.png'), ...opts }); console.log(name); };

(async () => {
  const browser = await chromium.launch();
  const mk = (project, view) => ({ project, view: { [project]: view }, scopes: ['goals', 'todo', 'done', 'deliv', 'ideas'] });

  // 1. Reflex IA : fait & livrables (haut de page, et page entière pour un défilement)
  let { ctx, page } = await open(browser, mk('reflexia', 'fait'));
  await shot(page, '01_reflexia_fait');
  await ctx.close();
  ({ ctx, page } = await open(browser, mk('reflexia', 'fait'), W, 1700));
  await shot(page, '02_reflexia_fait_haut');
  await ctx.close();

  // 2. ArtEasy : liste + tiroir d'un artefact
  ({ ctx, page } = await open(browser, mk('arteasy', 'fait')));
  await shot(page, '03_arteasy_fait');
  const row = page.locator('a.openlink', { hasText: 'Cockpit de lancement' }).first();
  await row.scrollIntoViewIfNeeded();
  await row.click();
  await page.waitForTimeout(700);
  await shot(page, '04_arteasy_tiroir');
  await ctx.close();

  // 3. Master AI : longue liste
  ({ ctx, page } = await open(browser, mk('masterai', 'fait'), W, 1700));
  await shot(page, '05_masterai_fait_haut');
  await ctx.close();

  // 4. Recherche dans tous les projets
  ({ ctx, page } = await open(browser, mk('reflexia', 'fait')));
  await page.fill('#search', 'audit');
  await page.waitForTimeout(600);
  await shot(page, '06_recherche_audit');
  await ctx.close();
  ({ ctx, page } = await open(browser, mk('reflexia', 'fait'), W, 1700));
  await page.fill('#search', 'audit');
  await page.waitForTimeout(600);
  await shot(page, '06b_recherche_audit_haut');
  await ctx.close();

  // 5. AppMee : plan court / moyen / long
  ({ ctx, page } = await open(browser, mk('appmee', 'plan'), W, 1700));
  await shot(page, '07_appmee_plan_haut');
  await ctx.close();
  ({ ctx, page } = await open(browser, mk('appmee', 'plan')));
  await shot(page, '07b_appmee_plan');
  const planBtn = page.locator('button[data-opendrawer]').first();
  await planBtn.scrollIntoViewIfNeeded();
  await planBtn.click();
  await page.waitForTimeout(700);
  await shot(page, '08_appmee_plan_tiroir');
  await ctx.close();

  // 6. Autres projets (coupes rapides sur « rangé par projet »)
  for (const p of ['dropit', 'aifactory', 'worthit', 'arteasy']) {
    ({ ctx, page } = await open(browser, mk(p, 'fait')));
    await shot(page, '09_' + p + '_fait');
    await ctx.close();
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
