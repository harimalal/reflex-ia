const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const out=path.join(__dirname,'frames-A'); fs.mkdirSync(out,{recursive:true});
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>errs.push('fail '+r.url()));
  await p.goto('file://'+path.resolve(__dirname,'scene-A.html')); await p.evaluate(()=>document.fonts.ready);
  const n=await p.evaluate(()=>window.FRAMES.length);
  for (let i=0;i<n;i++){ await p.evaluate(i=>window.__render(i),i); await p.waitForTimeout(120); await p.screenshot({path:path.join(out,`${String(i).padStart(2,'0')}.png`)}); }
  fs.writeFileSync(path.join(out,'times.json'),JSON.stringify(await p.evaluate(()=>window.FRAMES)));
  if(errs.length) console.log('ERREURS',errs); await b.close(); })();
