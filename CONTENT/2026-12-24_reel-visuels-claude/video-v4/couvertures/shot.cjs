// node couvertures/shot.cjs : couvertures v4 (flat) — option 1 = mise en page du reel, option 2 = pavé → visuel
const {chromium}=require('playwright');const path=require('path');
const T='Ton pavé ?<br><span class="hl">Claude le dessine</span>';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'../story.html')+'?m=svg');await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
await p.evaluate(t=>window.__cover(1,t),T);await p.waitForTimeout(80);await p.screenshot({path:path.resolve(__dirname,'option-1.png')});
await p.evaluate(t=>window.__cover2(t),T);await p.waitForTimeout(80);await p.screenshot({path:path.resolve(__dirname,'option-2.png')});
await b.close();})();
