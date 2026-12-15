const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = __dirname;
  const only = process.argv[2] ? new RegExp('^opt('+process.argv[2]+')-\\d\\.html$') : /^opt(16|17|18|19|20)-\d\.html$/;
  const files = fs.readdirSync(dir).filter(f => only.test(f)).sort();
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const f of files) {
    await p.goto('file://' + path.join(dir, f), { waitUntil: 'load' });
    await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(dir, f.replace('.html', '.png')) });
  }
  await b.close(); console.log(files.length);
})();
