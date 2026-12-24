// node couvertures/shot.cjs <mode> : option-1..4 de la couverture
const {chromium}=require('playwright');const path=require('path');
(async()=>{const m=process.argv[2]||'svg';const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(__dirname,'../story.html')+'?m='+m);await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
for(const n of [1,2,3,4]){await p.evaluate(n=>window.__cover(n),n);await p.waitForTimeout(80);await p.screenshot({path:path.resolve(__dirname,m,`option-${n}.png`)});}
await b.close();})();
