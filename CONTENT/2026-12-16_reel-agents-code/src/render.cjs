(async()=>{
const { chromium } = require('playwright');
const path=require('path');
const dir = path.resolve('.');
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1080,height:1920}});
const jobs=[...Array(12)].map((_,i)=>[i+1,i+1,0]).concat([[13,1,1],[14,10,1]]);
for (const [n,s,y] of jobs){ await p.goto(`file://${dir}/scene.html?s=${s}${y?'&y=1':''}`); await p.waitForTimeout(300);
 await p.screenshot({path:`frames/26.${n}.png`}); }
await b.close();
})();
