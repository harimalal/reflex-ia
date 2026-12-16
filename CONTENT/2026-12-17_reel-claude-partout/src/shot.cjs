const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const out=path.join(__dirname,'frames'); fs.mkdirSync(out,{recursive:true});
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.resolve(__dirname,'ouvertures.html')); await p.evaluate(()=>document.fonts.ready);
  for (const v of ['A','B','C']) for (let i=0;i<8;i++){ await p.evaluate(([v,i])=>window.__render(v,i),[v,i]); await p.waitForTimeout(40); await p.screenshot({path:path.join(out,`${v}-${i}.png`)}); }
  if(errs.length) console.log('ERREURS',errs); await b.close(); })();
