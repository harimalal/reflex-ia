const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of [1,2,3,4]){await p.goto('file://'+__dirname+'/cover.html?v='+v);await p.waitForTimeout(500);await p.screenshot({path:__dirname+'/couverture-30-'+v+'.png'});}
await b.close()})()
