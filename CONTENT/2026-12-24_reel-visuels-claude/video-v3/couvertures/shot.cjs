// node couvertures/shot.cjs : option-1..3 de la couverture v3
const {chromium}=require('playwright');const path=require('path');
const O=[[1,'Ton pavé ?<br><span class="hl">Claude le dessine</span>'],[2,'Claude te répond<br><span class="hl">en visuel</span>'],[4,'12 mots.<br><span class="hl">12 visuels.</span>']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(__dirname,'../story.html')+'?m=svg');await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
for(let i=0;i<O.length;i++){await p.evaluate(([n,t])=>window.__cover(n,t),O[i]);await p.waitForTimeout(80);await p.screenshot({path:path.resolve(__dirname,`option-${i+1}.png`)});}
await b.close();})();
