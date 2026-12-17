const { chromium } = require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of [1,2,3,4]){await p.goto('file://'+path.resolve(__dirname,'cover.html')+'?v='+v);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:path.resolve(__dirname,'..',`couverture-29-${v}.png`)});}
await b.close();})();
