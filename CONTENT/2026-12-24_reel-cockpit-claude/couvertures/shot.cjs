// node couvertures/shot.cjs : 3 options de couverture du n°34 (window.__cover(n) dans story.html)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'../story.html'));await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
for(const n of [1,2,3]){await p.evaluate(k=>window.__cover(k),n);await p.waitForTimeout(80);await p.screenshot({path:path.resolve(__dirname,`option-${n}.png`)});}
await b.close();})();
