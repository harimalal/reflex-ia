const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+path.resolve(__dirname,'../story-voix.html'));await p.evaluate(()=>document.fonts.ready);
for(const n of [1,2,3]){await p.evaluate(n=>window.__cover(n),n);await p.waitForTimeout(80);await p.screenshot({path:path.join(__dirname,`option-${n}.png`)});}
await b.close();})();
