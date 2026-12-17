const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of ['A','B','C']){await p.goto('file://'+path.resolve(__dirname,v+'.html'));await p.waitForTimeout(500);
await p.screenshot({path:path.resolve(__dirname,'..','couverture-28-'+v+'.png')});}
await b.close()})();
