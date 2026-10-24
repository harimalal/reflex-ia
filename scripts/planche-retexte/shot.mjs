import { chromium } from '/home/user/reflex-ia/node_modules/playwright/index.mjs';
const [,, html, out, dsf] = process.argv;
const b = await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const p = await b.newPage({viewport:{width:1080,height:1440}, deviceScaleFactor:+(dsf||1)});
await p.goto('file://'+process.cwd()+'/'+html); await p.waitForTimeout(600);
await p.locator('.s').screenshot({path:out}); await b.close();
