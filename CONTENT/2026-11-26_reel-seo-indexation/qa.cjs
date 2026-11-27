/**
 * Contrôle qualité du reel (contenu + mise en page), sur les DEUX versions de hook.
 * Usage : NODE_PATH=$(npm root -g) node qa.cjs      (code de sortie 1 si une règle échoue)
 *
 * Règles (issues de CONTENT_FACTORY/SKILL_VOIX_REFLEXIA.md, SKILL_STYLE_ECRITURE.md et scripts/content-qa.mjs) :
 *  - chaque nombre affiché appartient à la liste autorisée (chiffres de l'artefact « Atelier indexation SEO ») ;
 *  - aucun mot banni, aucun emoji, jamais « reflexi-ai.com », « reflex-ia.com » présent dans la CTA ;
 *  - ≤ 25 mots par scène et ≤ 4 mots par seconde ;
 *  - tout texte visible tient dans les zones sûres (haut 200, bas 380, gauche 84, droite 150) ;
 *  - tout texte visible figure dans le script déclaré de la scène (aucun texte « fantôme »).
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const FILE = 'file://' + path.resolve(__dirname, 'reel.html');
const ALLOWED = new Set(['0', '1', '3', '4', '5', '8', '9', '10', '11', '23', '27', '140', '153', '285', '2026']);
const BANNED = [/révolutionnaire/i, /game[ -]?changer/i, /incroyable/i, /magique/i, /ultime/i, /\b10x\b/i, /\bsecret/i, /fait tout à votre place/i];
const EMOJI = /\p{Extended_Pictographic}/u;
const MAX_WORDS = 25, MAX_WPS = 4.0, TOL = 2;
const norm = s => s.replace(/\s+/g, ' ').replace(/ /g, ' ').trim().toLowerCase();

(async () => {
  const browser = await chromium.launch();
  const report = { hooks: {}, failures: [] };
  const fail = (hook, msg) => { report.failures.push(`[${hook}] ${msg}`); };

  for (const hook of ['A', 'B']) {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(`${FILE}?hook=${hook}`); await page.evaluate(() => document.fonts.ready);
    const reel = await page.evaluate(() => window.REEL);
    const S = reel.safe;
    const hr = { scenes: [], samples: 0 };
    if (errs.length) fail(hook, 'erreurs console : ' + errs.join(' | '));

    // 1) script déclaré : mots, débit, nombres, mots bannis, emoji, domaine
    for (const sc of reel.scenes) {
      const dur = sc.end - sc.start, wps = sc.words / dur;
      hr.scenes.push({ id: sc.id, start: sc.start, dur: +dur.toFixed(2), words: sc.words, wps: +wps.toFixed(2) });
      if (sc.words > MAX_WORDS) fail(hook, `${sc.id} : ${sc.words} mots (> ${MAX_WORDS})`);
      if (wps > MAX_WPS) fail(hook, `${sc.id} : ${wps.toFixed(2)} mots/s (> ${MAX_WPS})`);
      for (const line of sc.copy) {
        if (BANNED.some(b => b.test(line))) fail(hook, `${sc.id} : mot banni dans « ${line} »`);
        if (EMOJI.test(line)) fail(hook, `${sc.id} : emoji dans « ${line} »`);
        if (/reflexi-ai/i.test(line)) fail(hook, `${sc.id} : mauvais domaine dans « ${line} »`);
        if (!line.startsWith('/')) for (const n of (line.match(/\d+/g) || [])) if (!ALLOWED.has(n)) fail(hook, `${sc.id} : nombre non autorisé « ${n} » dans « ${line} »`);
      }
    }
    if (!reel.scenes.some(s => s.copy.some(l => /reflex-ia\.com/.test(l)))) fail(hook, 'CTA : « reflex-ia.com » absent');

    // 2) texte réellement rendu, à des instants clés de chaque scène
    const times = new Set([0.5, 1.2, reel.total - 0.05]);
    reel.scenes.forEach(sc => { const d = sc.end - sc.start; [0.9, d * .5, d - .12].forEach(x => times.add(+(sc.start + Math.min(Math.max(x, .2), d - .05)).toFixed(2))); });
    const allCopy = reel.scenes.map(sc => norm(sc.copy.join(' | ')));
    for (const t of [...times].sort((a, b) => a - b)) {
      const items = await page.evaluate(t => window.__qa(t), t);
      hr.samples++;
      const idx = reel.scenes.reduce((k, sc, i) => (t >= sc.start ? i : k), 0);
      const pool = allCopy[idx] + ' | ' + (idx > 0 ? allCopy[idx - 1] : '');
      for (const it of items) {
        if (!it.bleed) {
          if (it.x0 < S.x0 - TOL || it.x1 > S.x1 + TOL || it.y0 < S.y0 - TOL || it.y1 > S.y1 + TOL)
            fail(hook, `t=${t}s hors zone sûre : « ${it.text.slice(0, 40)} » [${Math.round(it.x0)},${Math.round(it.y0)}→${Math.round(it.x1)},${Math.round(it.y1)}]`);
        }
        if (BANNED.some(b => b.test(it.text))) fail(hook, `t=${t}s mot banni : « ${it.text} »`);
        if (EMOJI.test(it.text)) fail(hook, `t=${t}s emoji : « ${it.text} »`);
        if (/reflexi-ai/i.test(it.text)) fail(hook, `t=${t}s mauvais domaine : « ${it.text} »`);
        if (!it.deco && !it.count) {
          if (!it.typed) for (const n of (it.text.match(/\d+/g) || [])) if (!ALLOWED.has(n) && !it.text.startsWith('/')) fail(hook, `t=${t}s nombre non autorisé « ${n} » dans « ${it.text} »`);
          if (!pool.includes(norm(it.text))) fail(hook, `t=${t}s texte absent du script déclaré : « ${it.text} »`);
        }
      }
    }
    report.hooks[hook] = hr;
    await page.close();
  }
  await browser.close();

  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'out', 'qa-report.json'), JSON.stringify(report, null, 2));
  for (const h of ['A', 'B']) {
    console.log(`\nHook ${h} : ${report.hooks[h].samples} instants contrôlés`);
    console.table(report.hooks[h].scenes);
  }
  if (report.failures.length) { console.log('\nÉCHECS :'); report.failures.forEach(f => console.log(' - ' + f)); process.exit(1); }
  console.log('\nQA OK : aucun échec.');
})();
