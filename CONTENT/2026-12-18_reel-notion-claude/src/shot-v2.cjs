const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const out=path.join(__dirname,'frames-v2'); fs.mkdirSync(out,{recursive:true});
  const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>errs.push('fail '+r.url()));
  await p.goto('file://'+path.resolve(__dirname,'scene-29-v2.html')); await p.evaluate(()=>document.fonts.ready);
  const n=await p.evaluate(()=>window.FRAMES.length);
  for (let i=0;i<n;i++){ if(only&&!only.includes(i))continue; await p.evaluate(i=>window.__render(i),i); await p.waitForTimeout(150); await p.screenshot({path:path.join(out,`${String(i).padStart(2,'0')}.png`)}); }
  fs.writeFileSync(path.join(out,'meta.json'),JSON.stringify({t:await p.evaluate(()=>window.FRAMES),mini:await p.evaluate(()=>window.MINI)}));
  if(errs.length) console.log('ERREURS',errs); await b.close(); console.log('ok',n); })();
