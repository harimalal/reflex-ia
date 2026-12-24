// Vue de lecture sobre d'un fichier réel (texte non modifié). On ne montre que des plages de lignes choisies.
// Usage : node viewer.cjs <sortie> ; produit les captures du vrai SKILL.md du cockpit et du skill « cockpit-starter ».
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const SKILL = '/home/user/appmee./.claude/skills/cockpit/SKILL.md';
const STARTER = '/home/user/reflex-ia/CONTENT/2026-12-24_reel-cockpit-claude/RESSOURCE_COCKPIT/cockpit-starter/SKILL.md';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function html(file, label, from, to, fs_) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const rows = [];
  for (let n = from; n <= to; n++) {
    const raw = lines[n - 1] ?? '';
    let cls = '';
    if (/^#{1,3} /.test(raw)) cls = 'h'; else if (/^---$/.test(raw)) cls = 'f'; else if (/^(name|description):/.test(raw)) cls = 'k';
    let t = esc(raw).replace(/`([^`]+)`/g, '<code>`$1`</code>').replace(/\*\*([^*]+)\*\*/g, '<b>**$1**</b>');
    rows.push(`<tr class="${cls}"><td class="n">${n}</td><td class="t">${t || '&nbsp;'}</td></tr>`);
  }
  return `<!doctype html><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#F6F5F1;font-family:Inter,sans-serif;color:#1E1D1A}
  .bar{height:46px;background:#EFECE3;border-bottom:1px solid #E1DDD2;display:flex;align-items:center;gap:7px;padding:0 14px}
  .bar i{width:11px;height:11px;border-radius:50%;display:block}
  .tab{margin-left:12px;background:#FFFFFF;border:1px solid #E1DDD2;border-bottom:0;border-radius:8px 8px 0 0;padding:7px 14px;font:600 12.5px Inter;color:#3B392F;align-self:flex-end;margin-bottom:-1px}
  .path{font:500 11.5px 'JetBrains Mono',monospace;color:#8C877B;padding:9px 16px;border-bottom:1px solid #EAE6DC;background:#FBFAF6}
  table{border-collapse:collapse;width:100%;background:#fff}
  td{vertical-align:top;font:${fs_}px/1.62 'JetBrains Mono',ui-monospace,monospace}
  td.n{width:46px;text-align:right;padding:0 12px 0 0;color:#B3AE9F;user-select:none;background:#FBFAF6;border-right:1px solid #EFECE3}
  td.t{padding:0 16px 0 14px;white-space:pre-wrap;word-break:break-word;color:#2B2A26}
  tr.h td.t{font-weight:700;color:#1E1D1A}
  tr.f td.t{color:#A6A196}
  tr.k td.t{color:#33587A}
  code{background:#F1EFE9;border-radius:4px;color:#8A4B2B}
  b{font-weight:700}
  </style><div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span class="tab">${label}</span></div>
  <div class="path">${label === 'SKILL.md' ? '.claude/skills/cockpit/SKILL.md' : 'cockpit-starter/SKILL.md'}</div>
  <table>${rows.join('')}</table>`;
}
async function cap(browser, name, file, label, from, to, fsz, h) {
  const ctx = await browser.newContext({ viewport: { width: 560, height: h }, deviceScaleFactor: 2, locale: 'fr-FR' });
  const page = await ctx.newPage(); await page.setContent(html(file, label, from, to, fsz)); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250);
  const hh = await page.evaluate(() => Math.round(document.querySelector('table').getBoundingClientRect().bottom)); const f = path.join(OUT, 'viewer_sizes.json'); const o = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : {}; o[name] = hh * 2; fs.writeFileSync(f, JSON.stringify(o));
  await page.screenshot({ path: path.join(OUT, name + '.png') }); console.log(name, hh * 2); await ctx.close();
}
(async () => {
  const b = await chromium.launch();
  await cap(b, 'skill_A', SKILL, 'SKILL.md', 1, 6, 17, 712);          // en-tête du fichier (lignes 1 à 6)
  await cap(b, 'skill_B', SKILL, 'SKILL.md', 12, 35, 15.5, 2100);      // quand il se déclenche + ce qu'il écrit (lignes 12 à 35)
  await cap(b, 'skill_C', SKILL, 'SKILL.md', 49, 56, 17, 712);      // la commande en langage naturel (lignes 49 à 56)
  await cap(b, 'starter', STARTER, 'SKILL.md', 1, 32, 15.5, 2100);     // la ressource envoyée (fichier entier)
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
